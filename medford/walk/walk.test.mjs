// node --test medford/walk/walk.test.mjs
// Checks the walk's pure helpers, the painter and the scene objects against the committed data.
// The scene tests need three from viewer/node_modules (npm ci --prefix viewer) and skip without it.
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync, readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {dirname, resolve} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";
import {bucket, frameStats, inRings, parcelsAt, parseHeights, rangeIndex, readState, terrain, tileKey, tileOf,
  tilesNear, treeRecords, writeState} from "./src/geo.mjs";
import {STYLES, roadWidth} from "./src/style.mjs";
import {paintTile} from "./src/paint.mjs";
import {boxOf, buildingMeshes, groundMesh, illustrationsIn, skyDome, stationMarkers, treeMarkers} from "./src/meshes.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const json = p => JSON.parse(readFileSync(resolve(root, p), "utf8"));
const gz = p => JSON.parse(gunzipSync(readFileSync(resolve(root, p))).toString("utf8"));
const manifest = json("data/medford/walk/manifest.json");
const ground = terrain(json("data/medford/layers/terrain.json"));
const square = manifest.places.find(p => p.key === "medford-square");
const [si, sj] = tileOf(square.point[0] / 10, square.point[1] / 10);
const entry = manifest.tiles.find(t => tileKey(...t.tile) === tileKey(si, sj));
const tile = gz("data/medford/walk/" + entry.file);
const threePath = resolve(root, "viewer/node_modules/three/build/three.module.js");
const THREE = existsSync(threePath) ? await import(pathToFileURL(threePath)) : null;

function items() {
  const into = new Map();
  for (const ref of manifest.osm.layers) {
    const d = gz(ref.path);
    const lines = d.features.filter(f => f.kind === "line" && (ref.key === "water" || ref.key === "crossings"));
    bucket(d.features.filter(f => !lines.includes(f)), into, "osm:" + ref.key);
    bucket(lines, into, "osm:" + ref.key + "-line");
  }
  if (manifest.city) {
    for (const ref of manifest.city.layers) bucket(gz(ref.path).features, into, "city:" + ref.key);
    const trees = treeRecords(gz(manifest.city.trees.path));
    bucket(trees.map(t => ({g: [t.x * 10, t.y * 10], kind: t.kind, tree: t})), into, "city:trees");
  }
  return into;
}

function recorder() {
  const calls = [];
  return new Proxy({calls}, {
    get: (t, k) => (k in t ? t[k] : (...a) => calls.push([k, ...a])),
    set: (t, k, v) => ((t[k] = v), true),
  });
}

test("the address keeps position, heading, mode and the City switch", () => {
  const s = readState("?mode=geometry&city=0", "#-1398.3,-325.6,250", manifest.places);
  assert.deepEqual([s.mode, s.city, s.x, s.y, s.heading], ["geometry", false, -1398.3, -325.6, 250]);
  assert.equal(writeState(s), "?mode=geometry&city=0#-1398.3,-325.6,250");
  const d = readState("", "", manifest.places, manifest.start);
  assert.equal(d.place, "medford-square");
  assert.deepEqual([d.mode, d.city, d.x, d.y], ["illustrated", true, square.point[0] / 10, square.point[1] / 10]);
  assert.equal(writeState(d), "#-1398.3,-325.6," + manifest.start.heading_deg);
  assert.equal(readState("?mode=nonsense", "#west-medford", manifest.places).place, "west-medford");
  assert.equal(readState("?mode=nonsense", "", manifest.places).mode, "illustrated");
});

test("eight Medford places, Medford Square first by default", () => {
  assert.equal(manifest.places.length, 8);
  assert.equal(manifest.start.place, "medford-square");
  assert.ok(manifest.places.every(p => /^https:\/\/www\.openstreetmap\.org\//.test(p.source)));
});

test("terrain is bilinear between posts and equals each post", () => {
  const t = json("data/medford/layers/terrain.json");
  const g = t.grid;
  const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-4, a + " " + b);
  near(ground.height(g.west, g.north), t.values[0][0] / 10);
  near(ground.height(g.west + 10 * g.step, g.north - 7 * g.step), t.values[7][10] / 10);
  const mid = ground.height(g.west + 10.5 * g.step, g.north - 7 * g.step);
  assert.ok(Math.abs(mid - (t.values[7][10] + t.values[7][11]) / 20) < 1e-4);
  const h = ground.height(square.point[0] / 10, square.point[1] / 10);
  assert.ok(h > t.min_ft && h < t.max_ft);
});

test("tiles load nearest first and only within the radius", () => {
  const near = tilesNear(500, 500, 2000);
  assert.deepEqual(near[0].key, "0_0");
  assert.ok(near.every((t, k) => t.d <= 2000 && (k === 0 || near[k - 1].d <= t.d)));
  assert.ok(near.length < 25);
});

test("heights, trees and parcels read from their own files", () => {
  if (!manifest.city) return;
  const h = parseHeights(readFileSync(resolve(root, manifest.city.heights.path), "utf8"));
  assert.equal(h.size, manifest.city.heights.count);
  const trees = treeRecords(gz(manifest.city.trees.path));
  assert.equal(trees.length, manifest.city.trees.count);
  assert.ok(trees.filter(t => t.kind === "vacant").length > 0 && trees.filter(t => t.kind === "stump").length > 0);
  assert.ok(trees.every(t => !("Location_or_Address" in t)));
  const p = tile.p[0];
  const r = p[3][0][0];
  // A point just inside the first vertex of the first ring is found by its LOC_ID.
  let cx = 0, cy = 0;
  for (let k = 0; k < r.length; k += 2) (cx += r[k]), (cy += r[k + 1]);
  cx /= r.length / 2;
  cy /= r.length / 2;
  if (inRings(cx, cy, p[3][0])) assert.ok(parcelsAt(tile, cx, cy).some(q => q[0] === p[0]));
  assert.equal(rangeIndex([0, 4, 10], 0), 0);
  assert.equal(rangeIndex([0, 4, 10], 9), 1);
  assert.equal(rangeIndex([0, 4, 10], 99), 2);
  assert.deepEqual(frameStats([10, 20, 30, 40]), {frames: 4, median: 30, p95: 40});
});

test("geometry mode paints records only; illustrated mode labels what it adds", () => {
  const its = items().get(tileKey(si, sj));
  for (const p of STYLES.geometry.passes) assert.equal(p.illustration, undefined, p.layer);
  assert.equal(STYLES.geometry.groundIllustration, undefined);
  const g = paintTile(recorder(), 256, si, sj, its, tile.p, STYLES.geometry);
  assert.ok(g.length > 5);
  assert.deepEqual(g.filter(d => d.illustration), []);
  assert.ok(g.some(d => d.layer === "massgis:parcels"));
  assert.ok(g.some(d => d.layer === "osm:streets"));
  const i = paintTile(recorder(), 256, si, sj, its, tile.p, STYLES.illustrated);
  assert.ok(i.some(d => d.illustration === "street width (class default where OpenStreetMap maps none)"));
  assert.equal(roadWidth({highway: "residential", width: "10"}).toFixed(1), "32.8");
  assert.equal(roadWidth({highway: "footway"}), 0);
});

test("a structure with no height is a slab; a height is never invented", () => {
  const heights = new Map([[tile.b[0][0], {ft: 30}]]);
  const a = boxOf(tile.b[0], heights, ground.height);
  assert.equal(a.height, 30);
  assert.ok(a.top - a.base >= 30);
  const b = boxOf(tile.b[0], null, ground.height);
  assert.equal(b.height, null);
  assert.ok(b.top - b.base < 30 && b.top - b.base > 1.5);
});

test("geometry mode builds no illustrative object", {skip: !THREE && "three is not installed"}, () => {
  const heights = manifest.city ? parseHeights(readFileSync(resolve(root, manifest.city.heights.path), "utf8")) : null;
  const scene = new THREE.Scene();
  const b = buildingMeshes(THREE, tile, heights, ground.height, STYLES.geometry);
  scene.add(groundMesh(THREE, si, sj, ground.height, ground.step, null, STYLES.geometry), b.mesh);
  scene.add(stationMarkers(THREE, json("data/medford/layers/service-shapes.json").stations, ground.height));
  assert.equal(b.windows, null);
  assert.equal(b.records.length, tile.b.length);
  assert.deepEqual(illustrationsIn(scene), []);
  assert.equal(b.starts.length, tile.b.length);
  assert.ok(b.records.some(r => r.height === null) || b.records.every(r => r.height !== null));
});

test("illustrated mode labels every addition", {skip: !THREE && "three is not installed"}, () => {
  const heights = manifest.city ? parseHeights(readFileSync(resolve(root, manifest.city.heights.path), "utf8")) : null;
  const scene = new THREE.Scene();
  const b = buildingMeshes(THREE, tile, heights, ground.height, STYLES.illustrated);
  scene.add(skyDome(THREE), groundMesh(THREE, si, sj, ground.height, ground.step, null, STYLES.illustrated), b.mesh);
  if (b.windows) scene.add(b.windows);
  if (manifest.city) {
    const trees = treeRecords(gz(manifest.city.trees.path)).filter(t => tileKey(...tileOf(t.x, t.y)) === tileKey(si, sj));
    const t = treeMarkers(THREE, trees, ground.height);
    if (t) scene.add(t);
  }
  const labels = new Set(illustrationsIn(scene).map(x => x[1]));
  assert.ok(labels.has("sky") && labels.has("ground and surface colours"));
  if (heights) assert.ok(labels.has("window rhythm"));
  for (const l of labels) assert.ok(STYLES.illustrated.illustrations.some(x => l.includes(x.split(" ")[0])) || l === "ground and surface colours", l);
});
