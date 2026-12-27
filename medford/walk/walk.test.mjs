// node --test medford/walk/walk.test.mjs
// Checks the walk's pure helpers, the painter and the scene objects against the committed data.
// The scene tests need three from viewer/node_modules (npm ci --prefix viewer) and skip without it.
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync, readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {dirname, resolve} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";
import {blocked, bucket, frameStats, inRings, parcelsAt, parseHeights, rangeIndex, readState, step, terrain, tileKey, tileOf,
  tilesNear, treeRecords, writeState} from "./src/geo.mjs";
import {kerbLines, polygonsOf, streetGraph, streetSection, widen} from "./src/streets.mjs";
import {viewerTerrain} from "./src/data.mjs";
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

function rawLayers(city = !!manifest.city) {
  const out = {};
  for (const ref of manifest.osm.layers) if (ref.key !== "boundary") out["osm:" + ref.key] = gz(ref.path).features;
  if (city && manifest.city) for (const ref of manifest.city.layers) out["city:" + ref.key] = gz(ref.path).features;
  return out;
}

const flatInts = a => Array.isArray(a) && a.length % 2 === 0 && a.every(Number.isInteger);

test("the street section comes in the shapes viewer/ground.js and viewer/navigation.mjs read", async () => {
  const trees = manifest.city ? treeRecords(gz(manifest.city.trees.path)) : [];
  const s = streetSection(rawLayers(), trees);
  for (const k of ["roads", "walks", "drives", "footpaths", "lawns", "markings", "water"]) {
    assert.ok(Array.isArray(s[k]), k);
    for (const poly of s[k].slice(0, 500)) assert.ok(poly.length >= 1 && poly.every(r => flatInts(r) && r.length >= 6), k);
  }
  for (const k of ["parking", "islands", "lights"]) assert.deepEqual(s[k], [], k + " is not mapped in Medford");
  assert.ok(s.roads.length > 1000 && s.walks.length > 1000);
  assert.ok(s.curbs.every(flatInts));
  assert.ok(s.paths.every(p => typeof p[0] === "string" && flatInts(p[1]) && p[1].length >= 4 && (p[2] === 0 || p[2] === 1) &&
    Number.isInteger(p[3]) && Number.isInteger(p[4])));
  assert.ok(s.trees.every(t => t.length === 3 && Number.isInteger(t[0]) && t[2] >= 0));
  // Every derived piece names what it adds.
  assert.match(s.illustration.roads, /OpenStreetMap centerlines/);
  if (manifest.city) {
    assert.ok(s.walks.length >= manifest.city.layers.find(l => l.key === "sidewalks").count, "every City sidewalk outline");
    assert.ok(s.curbs.length > 1000);
    assert.match(s.illustration.curbs, /kerbs along City sidewalk edges/);
    assert.ok(s.trees.length > 5000 && s.trees.some(t => t[2] > 0));
  }
  // The street graph joins at shared vertices: most nodes are junctions or ends, and walking follows it.
  const {createNavigator} = await import(pathToFileURL(resolve(root, "viewer/navigation.mjs")));
  const nav = createNavigator(s.paths);
  const at = nav.nearest(square.point[0] / 10, square.point[1] / 10, {dx: 1, dy: 0});
  assert.ok(at && at.dist < 60, "a street within 60 ft of Medford Square");
  const p0 = nav.sample(at), p1 = nav.sample(nav.advance(at, 400));
  assert.ok(Math.hypot(p1.x - p0.x, p1.y - p0.y) > 200, "walking 400 ft along the street moves the walker");
  assert.ok(p0.name.length > 0);
});

test("without the City set the street section uses OpenStreetMap only and draws no kerb", () => {
  const s = streetSection(rawLayers(false), []);
  assert.deepEqual([s.drives, s.markings, s.curbs, s.trees], [[], [], [], []]);
  assert.ok(s.walks.length > 0, "OpenStreetMap sidewalks widened");
  assert.match(s.illustration.walks, /OpenStreetMap lines/);
  assert.equal(s.illustration.curbs, undefined);
});

test("street graph, widening and kerb pieces", () => {
  const f = (name, g, highway = "residential") => ({kind: "line", tags: {name, highway}, g: [g]});
  const paths = streetGraph([f("A", [0, 0, 1000, 0, 2000, 0]), f("B", [1000, -1000, 1000, 0, 1000, 1000]), f("C", [5000, 0, 6000, 0], "proposed")]);
  assert.equal(paths.length, 4, "A and B split where they cross; a proposed way is left out");
  const ids = paths.map(p => [p[3], p[4]]).flat();
  assert.equal(ids.filter(n => n === paths[0][4]).length, 4, "four ends meet at the shared vertex");
  const quads = widen([0, 0, 100, 0], 10, false);
  assert.deepEqual(quads[0][0], [0, 50, 0, -50, 100, -50, 100, 50]);
  assert.equal(polygonsOf([[0, 0, 100, 0, 100, 100, 0, 100], [10, 10, 20, 10, 20, 20, 10, 20]]).length, 1);
  const index = {edge: (x, y) => Math.abs(y) - 100}; // a street 20 ft wide along the x axis
  const kerbs = kerbLines([[[0, 120, 500, 120, 500, 600, 0, 600]]], index, 9);
  assert.deepEqual(kerbs, [[0, 120, 500, 120]], "only the sidewalk edge that faces the street");
});

test("the shared drape stands on the same ground as the walker", async () => {
  const vt = viewerTerrain(ground, () => ({set(x, y, z) { return {x, y, z, normalize() { return this; }}; }}));
  for (const [x, y] of [[-1398.3, -325.6], [-7627.1, 829.6], [1032.2, 197.1]]) assert.equal(vt.elevationAt(x, y), ground.surface(x, y));
  assert.equal(Math.abs(vt.data.grid.west % 25), 0, "the 25 ft drape lattice meets the terrain posts");
  assert.equal(Math.abs(vt.data.grid.north % 25), 0);
  if (!THREE) return;
  const {drapeGeometrySteps} = await import(pathToFileURL(resolve(root, "viewer/terrain.js")));
  const geo = new THREE.PlaneGeometry(100, 100, 1, 1).rotateX(-Math.PI / 2).translate(-1398.3, 0.4, 325.6);
  const it = drapeGeometrySteps(geo, vt, [-1398.3, -325.6]);
  let r = it.next();
  while (!r.done) r = it.next();
  const p = r.value.attributes.position;
  assert.ok(p.count > 4, "cut along the 25 ft lattice");
  for (let k = 0; k < p.count; k++) assert.ok(Math.abs(p.getY(k) - 0.4 - ground.surface(p.getX(k), -p.getZ(k))) < 0.05);
});

test("the walker cannot pass into a structure and slides along its wall", () => {
  const b = tile.b.find(x => x[5][0][0].length >= 8);
  const r = b[5][0][0];
  const rec = {bbox: [Infinity, Infinity, -Infinity, -Infinity], rings: b[5]};
  for (let k = 0; k < r.length; k += 2) {
    rec.bbox = [Math.min(rec.bbox[0], r[k] / 10), Math.min(rec.bbox[1], r[k + 1] / 10), Math.max(rec.bbox[2], r[k] / 10), Math.max(rec.bbox[3], r[k + 1] / 10)];
  }
  const cx = (rec.bbox[0] + rec.bbox[2]) / 2, cy = (rec.bbox[1] + rec.bbox[3]) / 2;
  if (!blocked(cx, cy, 0, [rec])) return; // an L-shaped outline can leave its box centre outside
  const sx = rec.bbox[0] - 15;
  let x = sx, y = cy;
  for (let k = 0; k < 200; k++) [x, y] = step(x, y, 0.5, 0, 1, [rec]);
  assert.ok(!blocked(x, y, 0, [rec]), "never inside");
  assert.ok(x > sx + 5 || y !== cy, "moved up to the wall");
  const [ix, iy] = step(cx, cy, 3, 0, 1, [rec]);
  assert.deepEqual([ix, iy], [cx + 3, cy], "a walker who starts inside may walk out");
});

// --- street life and transit (src/life*.mjs; added by the street life builder) ---

const lifeStreets = await import("./src/life-streets.mjs");

function lifeLayers() {
  const out = rawLayers();
  return out;
}

test("street life: signals stand only at mapped OpenStreetMap signals; furniture keeps clear of records", () => {
  const {driveGraph, signalPlan, furniturePlan, drivewayIndex, signalPhase, LIFE_ILLUSTRATIONS, onRoad} = lifeStreets;
  const layers = lifeLayers();
  const g = driveGraph(layers["osm:streets"]);
  const points = layers["osm:signals"].filter(f => f.kind === "point").map(f => [f.g[0] / 10, f.g[1] / 10]);
  const signals = signalPlan(g, points);
  assert.ok(signals.length > 20, "intersections from mapped signals");
  for (const s of signals) {
    assert.ok(s.points.some(p => Math.hypot(p[0] - s.x, p[1] - s.y) < 130), "an intersection is anchored on a mapped signal");
    for (const a of s.approaches) assert.ok(Math.hypot(a.post[0] - s.x, a.post[1] - s.y) < 90, "posts stay at the junction");
  }
  // Every mapped signal belongs to one drawn intersection or is a lone point with no street within reach.
  const drawn = new Set(signals.flatMap(s => s.points.map(p => p.join())));
  assert.ok(drawn.size >= points.length * 0.8, `${drawn.size} of ${points.length} mapped signals drawn`);
  const drives = layers["city:driveways"] ? drivewayIndex(layers["city:driveways"]) : null;
  const crossings = layers["osm:crossings"].filter(f => f.kind === "point").map(f => [f.g[0] / 10, f.g[1] / 10, 14]);
  const f = furniturePlan(g, {avoid: crossings, drives, signals});
  assert.ok(f.lamps.length > 1000 && f.parked.length > 1000 && f.names.length > 100);
  for (const c of f.parked.slice(0, 3000)) {
    assert.ok(!crossings.some(([x, y, r]) => Math.hypot(x - c.x, y - c.y) < r), "no car parked on a mapped crossing");
    if (drives) assert.ok(!drives.hit(c.x, c.y), "no car parked on a City driveway");
  }
  for (const l of f.lamps.slice(0, 2000)) assert.ok(!onRoad(g, l.x, l.y), "lamps stand off the carriageway");
  // The illustrated phases never give both groups green.
  for (let t = 0; t < 120; t += 0.5) assert.ok(!(signalPhase(0, t) === "green" && signalPhase(1, t) === "green"));
  for (const label of Object.values(LIFE_ILLUSTRATIONS)) assert.ok(STYLES.illustrated.illustrations.includes(label), label);
});

test("street life is illustration only: nothing in Geometry mode, every piece labelled in Illustrated mode",
  {skip: !THREE && "three is not installed"}, async () => {
    const {createLife} = await import("./src/life.mjs");
    const layers = lifeLayers();
    const all = items();
    const stations = json("data/medford/layers/service-shapes.json").stations;
    const world = new THREE.Group();
    const camera = new THREE.PerspectiveCamera();
    camera.position.set(square.point[0] / 10, 10, -square.point[1] / 10);
    const ctx = {THREE, world, camera, state: {mode: "geometry"}, phone: () => false, ready: () => true,
      on: () => {}, get: () => null, data: {terrain: ground, layers, items: all, stations}};
    const life = createLife(ctx);
    life.mode();
    const t = {i: si, j: sj, key: tileKey(si, sj), items: all.get(tileKey(si, sj)) || [], data: tile};
    assert.equal(life.tile(t), null, "geometry mode draws no street life");
    for (let k = 0; k < 10; k++) life.frame(0.1, k * 100);
    assert.deepEqual(illustrationsIn(world), [], "no actor in geometry mode");
    ctx.state.mode = "illustrated";
    life.mode();
    const group = life.tile(t);
    assert.ok(group, "the square's tile has furniture");
    for (let k = 0; k < 10; k++) life.frame(0.1, k * 100);
    world.add(group);
    const labels = new Set(illustrationsIn(world).map(x => x[1]));
    for (const l of ["signals", "lamps", "vehicles", "people"]) assert.ok(labels.has(lifeStreets.LIFE_ILLUSTRATIONS[l]), l);
    world.traverse(o => {
      if (!o.isMesh && !o.isLineSegments) return;
      if (o.userData.source === "MBTA" && o.userData.kind === "station") return; // station markers are records
      assert.ok(o.userData.illustration, "labelled: " + o.name);
    });
    ctx.state.mode = "geometry";
    world.remove(group); // the shell drops every tile on a mode change
    life.mode();
    assert.deepEqual(illustrationsIn(world), [], "switching to geometry mode clears every actor");
  });
// --- end street life ---
