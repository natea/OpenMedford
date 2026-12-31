// node --test medford/walk/walk.test.mjs
// Checks the walk's pure helpers, the painter and the scene objects against the committed data.
// The scene tests need three from viewer/node_modules (npm ci --prefix viewer) and skip without it.
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync, readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {createHash} from "node:crypto";
import {dirname, resolve} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";
import {blocked, bucket, frameStats, inRings, parcelsAt, parseHeights, rangeIndex, readState, readTarget, step, terrain, tileKey, tileOf,
  tilesNear, treeRecords, writeState} from "./src/geo.mjs";
import {aprons, crossingPaint, rampPanels} from "./src/streets.mjs"; // [ground r2]
import {cutConvex, lanePaint, offRoad, ringArea, strip} from "./src/streets.mjs"; // [ground r3]
import {aprons as apronsR4, stopBars} from "./src/streets.mjs"; // [ground r4]
import {edgeGrid, fitRoad, kerbLines, paintMarkings, pairedLines, polygonsOf, streetGraph, streetSection, surfaceKind, walkKinds,
  widen} from "./src/streets.mjs";
import {viewerTerrain} from "./src/data.mjs";
import {STYLES, roadWidth} from "./src/style.mjs";
import {paintTile} from "./src/paint.mjs";
import {nearestStreet, outlineRings} from "./src/fullmap.mjs";
import {boxOf, buildingMeshes, groundMesh, illustrationsIn, skyDome, stationMarkers, treeMarkers} from "./src/meshes.mjs";
import {MAX_STOPS, NEAR_FT, STATION_FT, badge, boardKey, catalog, clock, countdown, delayStyle, departures, describe, near,
  predictionUrl, stationBoard} from "./src/departures.mjs";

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

test("#to=x,y from the parcel map and atlas loads around the spot and nothing else", () => {
  assert.deepEqual(readTarget("#to=-1200.5,340"), {x: -1200.5, y: 340});
  for (const h of ["", "#to=", "#to=a,b", "#-1398.3,-325.6,250", "#medford-square", "#to=1,2,3"]) assert.equal(readTarget(h), null);
  const s = readState("", "#to=-1200.5,340", manifest.places, manifest.start);
  assert.deepEqual([s.x, s.y, s.place], [-1200.5, 340, null]);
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
  assert.deepEqual([s.drives, s.curbs, s.trees], [[], [], []]);
  // [ground r2] Without City paint the only markings are OpenStreetMap marked crossings, drawn white.
  // [ground r3] the last laneMarks markings are lane paint from OpenStreetMap tags (yellow allowed)
  assert.ok(s.markingPaint.slice(0, s.markingPaint.length - s.laneMarks).every(c => c === 0) && s.aprons.length === 0 && s.ramps.length === 0);
  assert.match(s.illustration.crossings, /OpenStreetMap marked crossings/);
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

// --- walk-feel (controls, movement and feel): wall sliding, street search ---
const {footprintsOf} = await import("./src/movement.mjs");
const {createWalls} = await import(pathToFileURL(resolve(root, "viewer/roam.mjs")));
const {norm, rank, streetIndex} = await import("./src/search.mjs");

test("the walker slides along a slanted wall and never ends inside", () => {
  // A 40 ft square turned 45 degrees, centred on the origin, in tenths of a foot.
  const ring = [0, 283, 283, 0, 0, -283, -283, 0];
  const walls = createWalls(footprintsOf([[1, "s1", "2011", "test", "ROOFPRINT", [[ring]]]]));
  assert.ok(walls.inside(0, 0) && !walls.inside(40, 0));
  // Walk north into the south-west face from below and to the left: the wall turns it east.
  let [x, y] = [-14, -30];
  for (let k = 0; k < 60; k++) {
    [x, y] = walls.move(x, y, 0, 0.5);
    assert.ok(!walls.inside(x, y), "never inside");
  }
  assert.ok(y > -26, "came up to the wall");
  assert.ok(x < -16, "slid along the face instead of stopping dead");
  // Starting inside, the walker may walk out.
  assert.deepEqual(walls.move(0, 0, 30, 0).map(Math.round), [30, 0]);
});

test("search finds a street once, places, and ranks a prefix first", () => {
  const paths = [["Salem Street", [0, 0, 1000, 0, 2000, 0], 1, 1, 2], ["Salem Street", [2000, 0, 2500, 0], 1, 2, 3],
    ["Salem Street Circle", [0, 0, 0, 500], 0, 1, 4], ["Forest Street", [0, 0, 0, -3000], 1, 1, 5]];
  const streets = streetIndex(paths);
  assert.equal(streets.filter(s => s.name === "Salem Street").length, 1);
  const salem = streets.find(s => s.name === "Salem Street");
  assert.deepEqual([salem.x, salem.y], [100, 0], "the middle of its longest piece, in feet");
  assert.equal(norm("Salem Street"), norm("SALEM ST"));
  assert.deepEqual(rank(streets, norm("salem st"), 5).map(s => s.name), ["Salem Street", "Salem Street Circle"]);
  assert.deepEqual(rank(streets, norm("for"), 5).map(s => s.name), ["Forest Street"]);
});

test("the address list holds parcel addresses and label points only", () => {
  const path = resolve(root, "data/medford/walk/feel/addresses.json.gz");
  const d = JSON.parse(gunzipSync(readFileSync(path)).toString());
  assert.ok(d.addresses.length > 10000);
  for (const a of d.addresses.slice(0, 500)) {
    assert.equal(a.length, 4, "address, east, north, LOC_ID: nothing else");
    assert.match(a[0], /^\d/);
    assert.ok(Number.isInteger(a[1]) && Number.isInteger(a[2]));
    assert.match(a[3], /^[FM]_\d+_\d+/);
  }
});

test("each place's opening view stands on the street it names, near its place, facing a real heading", async () => {
  const {VIEWS} = await import("./src/views.mjs");
  const trees = manifest.city ? treeRecords(gz(manifest.city.trees.path)) : [];
  const paths = streetSection(rawLayers(), trees).paths;
  for (const [key, v] of Object.entries(VIEWS)) {
    const place = manifest.places.find(p => p.key === key);
    assert.ok(place, key + " is a manifest place");
    assert.ok(Math.hypot(place.point[0] / 10 - v.x, place.point[1] / 10 - v.y) < 1500, key + " opens within the place bar's reach");
    for (const h of [v.heading, v.portrait ?? 0]) assert.ok(h >= 0 && h < 360);
    let best = Infinity;
    for (const [name, line] of paths) {
      if (name !== v.street) continue;
      for (let i = 0; i + 3 < line.length; i += 2) {
        const [ax, ay, bx, by] = [line[i] / 10, line[i + 1] / 10, line[i + 2] / 10, line[i + 3] / 10];
        const t = Math.max(0, Math.min(1, ((v.x - ax) * (bx - ax) + (v.y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)));
        best = Math.min(best, Math.hypot(ax + t * (bx - ax) - v.x, ay + t * (by - ay) - v.y));
      }
    }
    assert.ok(best < 6, `${key} stands ${best.toFixed(1)} ft from ${v.street}`);
  }
});
// --- end walk-feel ---
// ---- ground and street section finish (round 1, ground builder) ----
test("roads reach the kerb, paint takes its kind of width and the finish is labelled", () => {
  // A street 24 ft wide by default, with sidewalks whose kerbs lie 15 ft either side of the centerline.
  const walksTwo = [[[0, 150, 1000, 150, 1000, 250, 0, 250]], [[0, -250, 1000, -250, 1000, -150, 0, -150]]];
  const g = edgeGrid(walksTwo);
  assert.equal(g.within(500, 200), 0);
  assert.equal(g.within(500, 0), -1);
  assert.equal(Math.round(g.ray(500, 0, 0, 1, 400)), 150);
  const quads = fitRoad([0, 0, 1000, 0], 24, g);
  const ys = quads.slice(0, 5).flatMap(q => q[0].filter((v, i) => i % 2 === 1));
  assert.ok(Math.max(...ys) >= 150 && Math.min(...ys) <= -150, "both sides reach under the kerb");
  assert.ok(Math.max(...ys) <= 160, "and stop just past it");
  // No kerb within reach: the class default.
  const lone = fitRoad([0, 0, 1000, 0], 24, edgeGrid([]));
  assert.equal(Math.max(...lone[0][0].filter((v, i) => i % 2 === 1)), 120);
  // Paint widths: crosswalk bars 2 ft, long crosswalk edges 1 ft [ground r4], a double centre line yellow.
  const feature = (Type, g) => ({p: {Type}, g: [g]});
  const p = paintMarkings([feature("CROSSWALK", [0, 0, 0, 110]), feature("CROSSWALK", [0, 0, 300, 0]),
    feature("ROAD", [0, 500, 2000, 500]), feature("ROAD", [0, 508, 2000, 508]), feature("ROAD", [0, 900, 2000, 900])]);
  const width = q => {
    const r = q[0];
    return Math.round(Math.hypot(r[2] - r[0], r[3] - r[1]));
  };
  assert.deepEqual(p.polys.map(width), [20, 10, 5, 5, 5]); // [ground r4]
  assert.deepEqual(p.paint, [0, 0, 1, 1, 0]);
  assert.ok(p.pads.length === p.polys.length, "asphalt under every line");
  assert.deepEqual(pairedLines([[0, 0, 100, 0], [0, 400, 100, 400]]), [0, 0]);
  // Surface kinds come from OpenStreetMap surface tags only.
  assert.deepEqual(["bricks", "asphalt", "gravel", "concrete", undefined].map(t => surfaceKind(t)), [2, 3, 5, 1, 1]);
  const kinds = walkKinds(walksTwo, [{kind: "line", tags: {surface: "bricks"}, g: [[100, 200, 900, 200]]}]);
  assert.deepEqual(kinds, [2, 1]);
});

test("the street section's finish pieces hold the shapes the ground reads", () => {
  if (!manifest.city) return;
  const trees = treeRecords(gz(manifest.city.trees.path));
  const s = streetSection(rawLayers(), trees);
  assert.equal(s.walkKinds.length, s.walks.length);
  assert.equal(s.pathKinds.length, s.footpaths.length);
  assert.equal(s.markingPaint.length, s.markings.length);
  const city = s.markingPaint.slice(0, s.markingPaint.length - s.laneMarks); // [ground r3] City and crossing paint only
  assert.ok(city.some(v => v === 1) && city.filter(v => v === 1).length < city.length / 4);
  assert.ok(s.wells.length > 1000 && s.wells.every(w => w[0].length === 8 && flatInts(w[0])));
  const fitted = s.fitRoads(square.point[0] / 10, square.point[1] / 10, 300);
  assert.ok(fitted.length > 50 && fitted.every(q => flatInts(q[0])));
  assert.match(s.illustration.finish, /granite kerbs/);
  // Paved lots come from the assessed use, a file the ground builder writes.
  const lots = json("data/medford/walk/ground/parcel-ground.json");
  assert.ok(lots.paved.length > 100 && lots.paved.every(id => typeof id === "string"));
  assert.match(lots.illustration, /illustration/);
});
// ---- ground round 2: driveway aprons, crossing paint, kerb ramps, building skirts ----
test("sidewalks carry across City driveways; mapped crossings get paint and kerb ramps", async () => {
  // Two sidewalk pieces 10 ft apart along a street, a City driveway between them.
  const walksTwo = [[[0, 100, 500, 100, 500, 250, 0, 250]], [[600, 100, 1100, 100, 1100, 250, 600, 250]]];
  const street = {edge: (x, y) => y - 100}; // the carriageway lies below y = 10 ft
  const drive = edgeGrid([[[480, 60, 620, 60, 620, 400, 480, 400]]]);
  const a = aprons(walksTwo, drive, street);
  assert.equal(a.polys.length, 1, "one apron across the driveway");
  const r = a.polys[0][0];
  assert.deepEqual([Math.min(...r.filter((v, i) => i % 2 === 0)), Math.max(...r.filter((v, i) => i % 2 === 0))], [500, 600]);
  assert.deepEqual(a.kerbs[0].filter((v, i) => i % 2 === 1), [100, 100], "a dropped kerb on the street side");
  assert.equal(a.skip.size, 2);
  assert.ok(!kerbLines(walksTwo, street, 9, a.skip).some(l => l.some((v, i) => i % 2 === 0 && v === 500 && l[i + 1] === 250)),
    "no kerb across the walk at the bridged ends");
  // No driveway, a 10 ft gap: the pieces stay apart (a gap can be a path or a lane).
  assert.equal(aprons(walksTwo, edgeGrid([]), street).polys.length, 0);
  // An OpenStreetMap marked crossing across a street 30 ft wide gets bars; an unmarked one does not.
  const across = {edge: (x, y) => Math.abs(y) - 150};
  const way = tags => ({kind: "line", tags, g: [[0, -300, 0, 300]]});
  assert.ok(crossingPaint([way({crossing: "marked", "crossing:markings": "zebra"})], [], across).polys.length >= 4);
  assert.equal(crossingPaint([way({crossing: "unmarked"})], [], across).polys.length, 0);
  // [ground r4] Lead ruling: a marked OSM crossing is painted full width even where the City maps thin
  // crosswalk lines; those lines inside its footprint give way to it.
  const bold = crossingPaint([way({crossing: "marked"})], [{p: {Type: "CROSSWALK"}, g: [[0, -100, 0, 100]]}], across);
  assert.ok(bold.polys.length >= 4 && bold.clears(0, 0) && !bold.clears(300, 0), "full-width crossing; City lines inside give way");
  // A ramp panel lies on the walk side of the kerb where a crossing ends.
  const walk = edgeGrid([[[-500, 150, 500, 150, 500, 250, -500, 250]]]);
  const ramp = rampPanels([[-500, 150, 500, 150]], [[0, 160]], across, walk);
  assert.equal(ramp.length, 1);
  assert.ok(ramp[0][0].filter((v, i) => i % 2 === 1).every(y => y >= 150 && y <= 180));
  // Building skirts: a band outside the footprint, mitred, whichever way the ring runs.
  const {skirt} = await import("./src/ground.mjs");
  for (const ring of [[0, 0, 100, 0, 100, 100, 0, 100], [0, 0, 0, 100, 100, 100, 100, 0]]) {
    const k = skirt(ring, 20);
    assert.equal(k.quads.length, 4);
    assert.deepEqual(k.outer.slice(0, 2).map(Math.abs), [20, 20]);
  }
});
// --- green.mjs (trees and greenery): green-plan.mjs, the pure part of the trees ---
const green = await import("./src/green-plan.mjs");

test("trees: the recorded species picks a crown habit, the record picks the size", () => {
  assert.equal(green.habit("Maple, Norway"), "rounded");
  assert.equal(green.habit("Pear, Callery"), "spire");
  assert.equal(green.habit("Oak, Pin"), "spreading");
  assert.equal(green.habit("Pine, Eastern White"), "cone");
  assert.equal(green.habit("Zelkova, Japanese"), "vase");
  assert.equal(green.habit("Planetree, London"), "plane");
  assert.equal(green.habit("Honeylocust, Thornless"), "airy");
  assert.equal(green.habit("Ginkgo"), "fan");
  assert.equal(green.habit("Plum"), "compact");
  assert.equal(green.habit("Tree, Unknown"), "");
  assert.equal(green.habit(""), "");
  assert.ok(green.youngScale(2) < green.youngScale(4) && green.youngScale(4) < green.youngScale(8));
  assert.equal(green.youngScale(30), 1);
  assert.equal(green.youngScale(0.5), 0.5);
  if (!manifest.city) return;
  const table = green.treeTable(treeRecords(gz(manifest.city.trees.path)));
  assert.ok(table.length > 8000 && table.every(t => t.name !== undefined), "live trees only, with their names");
  const known = table.filter(t => t.form).length / table.length;
  assert.ok(known > 0.9, "most recorded species map to a habit: " + known.toFixed(3));
});

test("trees: distance budgets around the walker follow the Cambridge walk", () => {
  if (!manifest.city) return;
  const table = green.treeTable(treeRecords(gz(manifest.city.trees.path)));
  const grid = green.gridOf(table);
  const [x, y] = [-9106, 2144]; // a dense grove off Grove Street
  for (const b of [green.BUDGET.desktop, green.BUDGET.phone]) {
    const {near, distant} = green.chooseTrees(grid, x, y, b);
    assert.equal(near.length, b.near);
    assert.ok(distant.length <= b.distant && distant.length > 0);
    const d = p => Math.hypot(p[0] - x, -p[1] - y);
    assert.ok(Math.max(...near.map(d)) <= Math.min(...distant.map(d)) + 1e-9, "branched trees are the nearest");
    assert.ok(Math.max(...distant.map(d)) <= b.reach);
    for (const p of near) {
      const t = table[p[5]];
      assert.deepEqual([p[0], p[1], p[3], p[4]], [t.x, -t.y, false, t.form]);
      assert.equal(p[2], t.dbh > 0 ? t.dbh : green.UNRECORDED_DBH, "the recorded diameter, or 11 in when none");
    }
  }
});

test("trees: generated a few at a time, merged into one batch and seated whole", {skip: !THREE && "three is not installed"}, async () => {
  const {generateTreeSteps} = await import("../../viewer/green.js");
  const {finishNow} = await import("../../viewer/slices.mjs");
  const pts = [[10, -20, 2, false, "rounded", 0], [40, -20, 18, false, "spire", 1], [70, -20, 9, true, "cone", 2]];
  const parts = pts.map(p => finishNow(generateTreeSteps(THREE, [p], 0, true)));
  const all = finishNow(generateTreeSteps(THREE, pts, 0, true));
  const wood = green.mergeBatches(parts.map(b => b.wood)), leaves = green.mergeBatches(parts.map(b => b.leaves));
  assert.equal(wood.pos.length, all.wood.pos.length);
  assert.equal(leaves.ix.length, all.leaves.ix.length);
  assert.equal(leaves.crownOffset.length, leaves.pos.length);
  assert.deepEqual([...leaves.ranges].filter((_, i) => i % 3 === 2), [0, 1, 2]);
  const place = r => ({x: pts[r][0], z: pts[r][1], y: 100 + r, s: green.youngScale(pts[r][2])});
  const before = Float32Array.from(wood.pos);
  green.seat(wood, place, () => 0);
  // The 2 in tree is drawn smaller and every tree stands on its own ground height.
  const span = (pos, r) => {
    let lo = Infinity, hi = -Infinity;
    for (let f = wood.ranges[3 * r] * 3; f < wood.ranges[3 * r + 1] * 3; f++) {
      const y = pos[3 * wood.ix[f] + 1];
      lo = Math.min(lo, y);
      hi = Math.max(hi, y);
    }
    return [lo, hi];
  };
  const [lo0, hi0] = span(before, 0), [lo1, hi1] = span(wood.pos, 0);
  assert.ok(Math.abs((hi1 - lo1) / (hi0 - lo0) - green.youngScale(2)) < 1e-3);
  assert.ok(Math.abs(span(wood.pos, 1)[0] - (span(before, 1)[0] + 101)) < 1e-3);
});

test("trees: pits only where a tree stands in a mapped sidewalk; shrubs only on park edges", () => {
  const walk = [[0, 0, 400, 0, 400, 60, 0, 60]]; // a 40 by 6 ft sidewalk, in tenths
  const pits = green.treePits([{x: 10, y: 3, dbh: 6}, {x: 10, y: 30, dbh: 6}], walk, green.polygonGrid(walk));
  assert.equal(pits.length, 1);
  const [x, y, ux, uy, l, w] = pits[0];
  assert.deepEqual([x, y, Math.abs(ux), Math.abs(uy)], [10, 3, 1, 0], "the long side follows the walk");
  assert.ok(w <= 6 && w >= 2.5 && l > w);
  const park = [[0, 0, 1000, 0, 1000, 1000, 0, 1000]]; // 100 ft square
  const shrubs = green.chooseShrubs(park, 50, 50, green.BUDGET.desktop);
  assert.ok(shrubs.length > 4);
  for (const [, sx, sz] of shrubs) {
    const sy = -sz;
    assert.ok(sx > 0 && sx < 100 && sy > 0 && sy < 100, "inside the park");
    assert.ok(Math.min(sx, sy, 100 - sx, 100 - sy) < 6, "along its edge");
  }
  assert.deepEqual(green.chooseShrubs([[0, 0, 100, 0, 100, 100, 0, 100]], 5, 5, green.BUDGET.desktop), [], "not on a 10 ft island");
});

// Round 2: tree crowns from the 2021 USGS lidar (data/medford/walk/green/canopy.json.gz).
const canopyPath = resolve(dirname(fileURLToPath(import.meta.url)), "../../data/medford/walk/green/canopy.json.gz");
const canopyDoc = existsSync(canopyPath) ? JSON.parse(gunzipSync(readFileSync(canopyPath))) : null;

test("trees: lidar crowns are credited, dated, and join the City trees without doubling them", {skip: !canopyDoc && "no canopy file"}, () => {
  assert.match(canopyDoc.credit, /U\.S\. Geological Survey/);
  assert.ok(canopyDoc.flown.length && canopyDoc.flown.every(d => /^2021-0[34]-\d\d$/.test(d)), "flown in spring 2021");
  assert.ok(canopyDoc.tiles.length + canopyDoc.missing.length === 18, "every tile is read or named missing");
  const rows = green.canopyRows(canopyDoc);
  assert.equal(rows.length, canopyDoc.counts.crowns);
  assert.ok(rows.every(r => r.h >= 13 && r.h < 150 && r.w > 0), "heights and widths in feet");
  // City layers off: every crown is drawn from the lidar alone.
  const bare = [];
  assert.equal(green.joinCanopy(bare, rows), rows.length);
  assert.ok(bare.every(t => t.lidarOnly && t.h === rows[t.lidar].h && t.w === rows[t.lidar].w));
  if (!manifest.city) return;
  // City layers on: a linked crown sizes its City tree and is not drawn a second time.
  const table = green.treeTable(treeRecords(gz(manifest.city.trees.path))), city = table.length;
  const added = green.joinCanopy(table, rows);
  assert.equal(added, rows.filter(r => !r.city || !table.slice(0, city).some(t => t.id === r.city)).length);
  const sized = table.slice(0, city).filter(t => t.h);
  assert.ok(sized.length > 1000, "lidar heights for many City trees: " + sized.length);
  assert.ok(sized.every(t => t.dbh === 0 || t.dbh >= 6), "a sapling is never given a big neighbour's crown");
  assert.ok(sized.every(t => t.name !== undefined && t.form !== undefined), "City trees keep their species and habit");
  // Near Vine Street, where the City records no street tree, the lidar gives the walker trees.
  const {near} = green.chooseTrees(green.gridOf(table), 1032, 197, green.BUDGET.phone);
  assert.ok(near.filter(p => table[p[5]].lidarOnly).length > 30);
});

test("trees: each tree is fitted to the lidar height and width, with a lower crown", {skip: !THREE && "three is not installed"}, async () => {
  const {generateTreeSteps} = await import("../../viewer/green.js");
  const {finishNow} = await import("../../viewer/slices.mjs");
  const pts = [[10, -20, 14, false, "rounded", 0], [60, -20, 14, true, "", 1], [110, -20, 3, false, "", 2]];
  const b = finishNow(generateTreeSteps(THREE, pts, 0, false));
  const targets = [{h: 52, w: 44}, {h: 30, w: 18}, {}];
  const place = r => ({x: pts[r][0], z: pts[r][1], y: 5, s: r === 2 ? green.youngScale(3) : 1, form: pts[r][4], ...targets[r]});
  const sizes = green.fit({wood: b.wood, leaves: b.leaves}, place, () => 0);
  const span = (batch, r) => {
    let hi = -Infinity, far = 0;
    for (let f = batch.ranges[3 * r] * 3; f < batch.ranges[3 * r + 1] * 3; f++) {
      const v = batch.ix[f];
      hi = Math.max(hi, batch.pos[3 * v + 1]);
      far = Math.max(far, Math.hypot(batch.pos[3 * v] - pts[r][0], batch.pos[3 * v + 2] - pts[r][1]));
    }
    return [hi - 5, far];
  };
  for (const r of [0, 1]) {
    const [top, reach] = span(b.leaves, r);
    assert.ok(Math.abs(top - targets[r].h) < 0.12 * targets[r].h, `crown top ${top.toFixed(1)} ft against ${targets[r].h}`);
    assert.ok(reach > 0.4 * targets[r].w && reach < 0.75 * targets[r].w, `crown reach ${reach.toFixed(1)} ft against ${targets[r].w / 2}`);
    assert.ok(sizes.get(r).base <= 13.6, "the bare stem is street-pruned, not 15 ft or more");
  }
  const young = sizes.get(2);
  assert.ok(young.h < 30 && young.base < 8, "a 3 in tree is small with a low crown");
});

test("trees: wires and roof edges are not crowns, and a crown stops at the nearest wall (round 3)", {skip: !canopyDoc && "no canopy file"}, async () => {
  assert.ok(canopyDoc.counts.dropped_sparse > 0, "tops with few returns are dropped");
  const rows = green.canopyRows(canopyDoc);
  assert.ok(rows.every(r => r.clear >= 0 && r.clear <= 60), "every crown has its clearance to a structure");
  // Along High Street east of the Medford Square opening view, no crown stands on the street centre:
  // in round 2 these were overhead wires at a steady 17.5 ft.
  const ux = Math.sin(108 * Math.PI / 180), uy = Math.cos(108 * Math.PI / 180);
  const onLine = rows.filter(r => {
    const a = (r.x + 1720) * ux + (r.y + 224) * uy, b = -(r.x + 1720) * uy + (r.y + 224) * ux;
    return a > 480 && a < 750 && Math.abs(b) < 10;
  });
  assert.deepEqual(onLine, []);
  if (!THREE) return;
  const {generateTreeSteps} = await import("../../viewer/green.js");
  const {finishNow} = await import("../../viewer/slices.mjs");
  const b = finishNow(generateTreeSteps(THREE, [[0, 0, 14, false, "", 0]], 0, false));
  const sizes = green.fit({wood: b.wood, leaves: b.leaves}, () => ({x: 0, z: 0, y: 0, s: 1, h: 32, w: 50, clear: 8}), () => 0);
  assert.ok(sizes.get(0).w <= 2 * 8 + 3 + 1, "a 50 ft crown 8 ft from a wall is drawn 19 ft across: " + sizes.get(0).w.toFixed(1));
  // Round 4: a tall tree there carries its crown over the roof, starting above the eaves.
  const b2 = finishNow(generateTreeSteps(THREE, [[0, 0, 14, false, "", 0]], 0, false));
  const tall = green.fit({wood: b2.wood, leaves: b2.leaves}, () => ({x: 0, z: 0, y: 0, s: 1, h: 52, w: 50, clear: 8}), () => 0).get(0);
  assert.ok(tall.base >= 26 && tall.w >= 0.55 * 50, `a 52 ft tree by a house: crown from ${tall.base.toFixed(1)} ft, ${tall.w.toFixed(1)} ft across`);
});

test("trees: a lidar crown names no species, and none stands on the drawn carriageway (round 4)", {skip: !canopyDoc && "no canopy file"}, () => {
  const rows = green.canopyRows(canopyDoc);
  const table = manifest.city ? green.treeTable(treeRecords(gz(manifest.city.trees.path))) : [];
  green.joinCanopy(table, rows, canopyDoc.city_clear);
  // The Winthrop Street tap of round 3: a City Black Oak sized by its lidar crown keeps its City card; a crown
  // with no City record is titled without a species.
  for (const t of table.slice(0, 20000)) {
    const c = green.treeCard(t);
    if (t.lidarOnly) assert.ok(c.lidar === true && /species not recorded/.test(c.name) && c.id === undefined);
    else assert.ok(c.lidar === false && c.name === (t.name || "Species not recorded"));
  }
  if (!manifest.city) return;
  const oak = table.find(t => !t.lidarOnly && t.name === "Oak, Black" && Math.hypot(t.x + 5193, t.y - 2479) < 3);
  assert.ok(oak && oak.lidar != null && green.treeCard(oak).height === 66, "the Winthrop Street oak keeps its species and lidar height");
  // Park Street at Franklin Street: lidar crowns whose tops fall on the fitted carriageway (off the mapped
  // walks) are left undrawn; the City Norway maple there stays, as recorded.
  const s = streetSection(rawLayers(), treeRecords(gz(manifest.city.trees.path)));
  const road = green.polygonTest(s.fitRoads(1471, -314, 200)), walk = green.polygonTest(s.walks);
  const on = (x, y) => road(x, y) && !walk(x, y);
  const here = table.filter(t => Math.hypot(t.x - 1471, t.y + 314) < 150);
  const dropped = here.filter(t => green.dropReason(t, on) === "carriageway");
  assert.ok(dropped.length >= 1 && dropped.every(t => t.lidarOnly), "lidar crowns on the roadway: " + dropped.length);
  const maple = here.find(t => t.name === "Maple, Norway" && Math.hypot(t.x - 1473, t.y + 277) < 3);
  assert.equal(green.dropReason(maple, on), "city on carriageway");
  assert.ok(here.filter(t => !t.lidarOnly).every(t => green.dropReason(t, on) !== "carriageway"), "a City tree is never dropped");
});

test("trees: shrubs only along the street side of a house, on its planted strip (round 4)", () => {
  // A 30 x 40 ft house with its west wall toward a street: shrubs line only that wall, 2 ft out.
  const ring = [0, 0, 300, 0, 300, 400, 0, 400];
  const front = (px, py, nx) => nx < -0.9;
  const out = green.foundationShrubs([ring], 15, 20, green.BUDGET.desktop, front);
  assert.ok(out.length >= 5, "shrubs along the 40 ft front: " + out.length);
  assert.ok(out.every(([k, x, z, w, h]) => k === "shrub" && Math.abs(x + 2.2) < 0.01 && -z > 0 && -z < 40 && h < 4.5));
  // A big block (a commercial building) gets none.
  assert.equal(green.foundationShrubs([[0, 0, 1200, 0, 1200, 600, 0, 600]], 15, 20, green.BUDGET.desktop, () => true).length, 0);
});

test("trees: the far canopy starts where the drawn trees stop", () => {
  const items = [];
  for (let i = 0; i < 400; i++) items.push({x: (i % 20) * 100, y: Math.floor(i / 20) * 100, i});
  const grid = green.gridOf(items), drawn = new Set([0, 1, 2]);
  const far = green.farTrees(grid, 0, 0, 1000, 50, drawn);
  assert.equal(far.length, 50);
  assert.ok(far.every(t => !drawn.has(t.i) && Math.hypot(t.x, t.y) <= 1000));
});
// --- end green.mjs ---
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
  // Signal posts stand behind the kerb, off every carriageway.
  for (const s of signals) for (const a of s.approaches) assert.ok(!onRoad(g, a.post[0], a.post[1]), "signal post off the carriageway");
  // Kerbside furniture follows shop frontage only, off the carriageway and clear of crossings.
  const {frontage, kerbsidePlan} = lifeStreets;
  const shop = signals[0];
  const box = (x, y, w) => [x - w, y - w, x + w, y - w, x + w, y + w, x - w, y + w, x - w, y - w];
  const sides = frontage(g, [box(shop.x + 70, shop.y + 70, 40), box(shop.x - 70, shop.y - 60, 30)]);
  assert.ok(sides.size >= 1, "a frontage for each shop");
  const taken = new Set(), added = [];
  const kerb = kerbsidePlan(g, [...sides.values()], {avoid: crossings, drives, taken, added});
  assert.ok(kerb.length >= 2, "kerbside pieces along a shop frontage");
  for (const k of kerb) {
    assert.ok(!onRoad(g, k.x, k.y), "kerbside furniture off the carriageway");
    assert.ok(!crossings.some(([x, y, r]) => Math.hypot(x - k.x, y - k.y) < r), "kerbside furniture clear of crossings");
  }
  assert.equal(kerbsidePlan(g, [...sides.values()], {taken}).length, 0, "a slot is filled once");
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

test("street life: each mapped signal stands at its own junction; lamps line both sides of a main street", () => {
  const {driveGraph, signalPlan, lampPlanner, polygonIndex, onRoad} = lifeStreets;
  const layers = lifeLayers();
  const g = driveGraph(layers["osm:streets"]);
  const walks = layers["city:sidewalks"] ? polygonIndex(layers["city:sidewalks"]) : null;
  const points = layers["osm:signals"].filter(f => f.kind === "point").map(f => [f.g[0] / 10, f.g[1] / 10]);
  const signals = signalPlan(g, points, {walks});
  // Medford Square: the mapped signals around High, Main, Salem, Forest and Riverside are several
  // junctions, not one.
  const sq = [-1460, -300], inSquare = signals.filter(s => Math.hypot(s.x - sq[0], s.y - sq[1]) < 160);
  assert.ok(inSquare.length >= 3, `${inSquare.length} signalised junctions in Medford Square`);
  assert.ok(inSquare.reduce((n, s) => n + s.approaches.length, 0) >= 6, "posts on the square's approaches");
  for (const s of signals) for (const a of s.approaches) {
    assert.ok(Math.hypot(a.post[0] - s.x, a.post[1] - s.y) < 90, "posts stay at the junction");
    assert.ok(!onRoad(g, a.post[0], a.post[1]) || (walks && walks.hit(a.post[0], a.post[1], 0.5)), "a post stands off the road or on a City sidewalk");
  }
  // High Street west of the square (the opening view): a lamp on each side at least every 200 ft.
  const lamps = lampPlanner(g, {walks}).box(-1800, -340, -1450, -120).filter(l => {
    const e = g.edges[l.edge];
    return e.name === "High Street";
  });
  for (const side of [1, -1]) {
    // The opening view looks along High Street to the east-south-east; split the lamps by the side they face.
    const xs = lamps.filter(l => Math.sign(-l.v * 0.95 + l.u * 0.3) === side).map(l => l.x).sort((a, b) => a - b);
    assert.ok(xs.length >= 2, `lamps on side ${side}`);
    for (let k = 1; k < xs.length; k++) assert.ok(xs[k] - xs[k - 1] < 200, `even spacing on side ${side}`);
  }
});

test("street life: rail track under the MBTA lines, and every piece of it labelled", {skip: !THREE && "three is not installed"}, async () => {
  const {trackMeshes, TRACK} = await import("./src/life-props.mjs");
  const flat = () => 10;
  const run = Array.from({length: 30}, (_, k) => [k * 8, Math.sin(k / 6) * 20]);
  const group = trackMeshes(THREE, [run], flat);
  assert.ok(group, "a run draws track");
  const names = new Set();
  group.traverse(o => {
    if (!o.isMesh) return;
    names.add(o.name);
    assert.equal(o.userData.illustration, lifeStreets.LIFE_ILLUSTRATIONS.track);
  });
  for (const n of ["track ballast", "rails", "ties"]) assert.ok(names.has(n), n);
  assert.ok(TRACK.railTop > TRACK.tie && TRACK.tie > TRACK.ballast, "rails on ties on ballast");
});
test("street life r4: mast arms stop over their lanes; cars in the City's painted stalls; fittings the walker stands in hide",
  {skip: !THREE && "three is not installed"}, async () => {
    const {driveGraph, signalPlan, stallPlan, polygonIndex} = lifeStreets;
    const layers = lifeLayers();
    const g = driveGraph(layers["osm:streets"]);
    const walks = layers["city:sidewalks"] ? polygonIndex(layers["city:sidewalks"]) : null;
    const points = layers["osm:signals"].filter(f => f.kind === "point").map(f => [f.g[0] / 10, f.g[1] / 10]);
    for (const s of signalPlan(g, points, {walks}))
      for (const a of s.approaches) assert.ok(Math.hypot(a.head[0] - a.post[0], a.head[1] - a.post[1]) <= 34.5, "a mast arm no longer than a real one");
    // High Street in Medford Square: the City paints parking stalls on its north side.
    const ticks = [];
    for (const f of layers["city:asphalt-paint"] || [])
      if (f.p && f.p.Type === "ROAD") for (const l of f.g) if (l.length === 4) ticks.push(l.map(v => v / 10));
    if (ticks.length) {
      const stalls = stallPlan(g, ticks);
      assert.ok(stalls.length > 30, `${stalls.length} painted stalls with a car`);
      assert.ok(stalls.some(c => Math.hypot(c.x + 1590, c.y + 246) < 25), "a car in a High Street stall");
      for (const c of stalls) assert.ok(!stalls.some(o => o !== c && Math.hypot(o.x - c.x, o.y - c.y) < 6), "one car a stall");
    }
    const {createHider} = await import("./src/life-props.mjs");
    const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial(), 2);
    mesh.setMatrixAt(0, new THREE.Matrix4().makeTranslation(0, 1, 0));
    mesh.setMatrixAt(1, new THREE.Matrix4().makeTranslation(50, 1, 0));
    const group = new THREE.Group().add(mesh);
    const hider = createHider(THREE);
    hider.register("t", group);
    const scaleOf = n => new THREE.Vector3().setFromMatrixScale(mesh.instanceMatrix.array.length && (() => {
      const m = new THREE.Matrix4();
      mesh.getMatrixAt(n, m);
      return m;
    })()).x;
    assert.equal(hider.update(1, 0), 1, "the fitting the walker stands in is hidden");
    assert.equal(scaleOf(0), 0);
    assert.equal(scaleOf(1), 1, "others stay");
    assert.equal(hider.update(30, 0), 0);
    assert.equal(scaleOf(0), 1, "shown again once the walker moves on");
  });
// --- end street life ---

// --- integration r1: one building slice a frame, shared by the ground, the relief and the trees ---
test("pace shares one slice a frame between builders, each taking at least one step", async () => {
  const {createPace} = await import("./src/pace.mjs");
  const pace = createPace({phone: () => false, W: {workTimes: [4]}, renderer: null});
  pace.frame();
  const busy = ms => (function* () {
    for (;;) {
      const t = performance.now();
      while (performance.now() - t < ms);
      yield;
    }
  })();
  const t0 = performance.now();
  pace.run(busy(0.5));
  const first = performance.now() - t0;
  assert.ok(first >= pace.budget() - 0.6, "the first builder may spend the slice");
  let steps = 0;
  const counted = (function* () {
    for (;;) {
      steps++;
      yield;
    }
  })();
  pace.run(counted);
  assert.equal(steps, 1, "a builder after the slice is spent still takes one step");
  assert.ok(pace.left() <= 0);
  pace.frame();
  assert.ok(pace.left() > 0, "the next frame has a new slice");
});

// ---- ground round 3: ground kept off the carriageway, lane paint from OpenStreetMap tags ----

test("parcel lawn is cut back from the carriageway; lane paint only where OpenStreetMap tags support it", () => {
  const sq = (x, y, s) => [x, y, x + s, y, x + s, y + s, x, y + s];
  // A yard overrunning a road quad loses exactly the overlap.
  const yard = [sq(0, 0, 1000)], road = [sq(600, -200, 600)];
  const pieces = cutConvex(yard[0], road[0]);
  const area = pieces.reduce((a, r) => a + Math.abs(ringArea(r)), 0);
  assert.ok(Math.abs(area - (1e6 - 400 * 400)) < 50, "overlap removed, nothing else");
  assert.equal(cutConvex(yard[0], [sq(2000, 0, 100)][0]), null, "a road clear of the yard leaves it whole");
  const cut = offRoad([yard, [sq(3000, 0, 100)]], [road, [sq(-100, 400, 300)]]);
  assert.ok(cut.every(c => c.from === 0 || c.from === 1) && cut.filter(c => c.from === 1).length === 1);
  const left = cut.filter(c => c.from === 0).reduce((a, c) => a + Math.abs(ringArea(c.poly[0])), 0);
  assert.ok(Math.abs(left - (1e6 - 160000 - 200 * 300)) < 100, "both cutters taken out of the yard");

  // A mitred strip has one quad a segment and no needle: every corner is a full line width apart.
  const bend = strip([0, 0, 1000, 0, 1000, 1000], 0.5);
  assert.equal(bend.length, 2);
  for (const [r] of bend) assert.ok(Math.hypot(r[0] - r[2], r[1] - r[3]) >= 4.9 && Math.hypot(r[4] - r[6], r[5] - r[7]) >= 4.9);

  // Lane paint: a tagged two-way tertiary street gets a double yellow; a residential street gets none;
  // City road paint nearby suppresses it; it stops short of a junction.
  const way = (g, tags) => ({kind: "line", tags, g});
  const main = way([0, 0, 2000, 0, 4000, 0], {highway: "tertiary", lanes: "2"}); // the side street joins at a shared node
  const side = way([2000, 0, 2000, 2000], {highway: "residential", lanes: "2"});
  const one = way([0, 3000, 4000, 3000], {highway: "secondary", lanes: "2", oneway: "yes"});
  const res = way([0, 6000, 4000, 6000], {highway: "residential", lanes: "2"});
  const lp = lanePaint([main, side, one, res], [], []);
  const near = (x, y, r) => lp.polys.filter(([q]) => {
    const xs = q.filter((_, k) => k % 2 === 0), ys = q.filter((_, k) => k % 2 === 1);
    return Math.min(...xs) < x + r && Math.max(...xs) > x - r && Math.min(...ys) < y + r && Math.max(...ys) > y - r;
  });
  assert.ok(lp.paint.some(c => c === 1) && lp.paint.some(c => c === 0), "yellow centre and white lane lines");
  assert.equal(lp.polys.filter(([q]) => q[1] > 5000).length, 0, "no paint on a residential street");
  assert.equal(near(2000, 0, 150).length, 0, "the centre line stops short of the junction");
  assert.ok(near(500, 0, 200).length > 0);
  assert.ok(lp.polys.filter(([q]) => Math.abs(q[1] - 3000) < 200).every((_, i, a) => a.length > 1) && lp.paint.filter(c => c === 0).length > 3,
    "a oneway two-lane street gets a dashed lane line");
  const city = [{kind: "line", p: {Type: "ROAD"}, g: [0, 30, 4000, 30]}];
  assert.equal(lanePaint([main], city, []).polys.length, 0, "the City's own road paint wins");
  const sect = streetSection(rawLayers(), []);
  assert.match(sect.illustration.lanes, /OpenStreetMap lane and cycleway tags, not surveyed/ /* [ground r4] */);
  assert.ok(sect.laneMarks > 0 && sect.laneMarks < sect.markings.length);
});

// [ground r4]
test("stop bars only at mapped signals; bike lanes only from cycleway tags; driveway flares", () => {
  // A crossing 10 ft wide across a two-way street running east, a junction 40 ft east of it.
  const street = {kind: "line", tags: {highway: "tertiary"}, g: [[-1000, 0, 400, 0, 1000, 0]]};
  const side = {kind: "line", tags: {highway: "residential"}, g: [[400, 0, 400, 600]]};
  const rect = {x: 0, y: 0, ux: 0, uy: 1, half: 200, wide: 65};
  assert.equal(stopBars([], [street, side], [rect]).length, 0, "no signal, no stop bar");
  const bars = stopBars([[400, 0]], [street, side], [rect]);
  assert.equal(bars.length, 1, "one bar, on the approach toward the junction");
  const xs = bars[0][0].filter((v, i) => i % 2 === 0), ys = bars[0][0].filter((v, i) => i % 2 === 1);
  assert.ok(Math.max(...xs) < -50, "before the crossing, away from the junction");
  assert.ok(Math.min(...ys) < 0 && Math.max(...ys) <= 0, "across the eastbound (right-hand) lanes only");
  // Oneway westbound: traffic heading east is absent, so no bar.
  const west = {...street, tags: {highway: "tertiary", oneway: "-1"}};
  assert.equal(stopBars([[400, 0]], [west, side], [rect]).length, 0);
  // Bike lane lines from cycleway=lane only.
  const road = tags => ({kind: "line", tags: {highway: "secondary", width: "16", ...tags}, g: [[0, 0, 3000, 0]]});
  assert.equal(lanePaint([road({})], [], []).polys.length, 0);
  assert.ok(lanePaint([road({"cycleway:right": "lane"})], [], []).polys.length > 0);
  assert.equal(lanePaint([road({cycleway: "shared_lane"})], [], []).polys.length, 0);
  // A driveway flare: the apron's kerb-side 3 ft slopes, the rest stays level.
  const walksTwo = [[[0, 100, 500, 100, 500, 250, 0, 250]], [[600, 100, 1100, 100, 1100, 250, 600, 250]]];
  const a = apronsR4(walksTwo, edgeGrid([[[480, 60, 620, 60, 620, 400, 480, 400]]]), {edge: (x, y) => y - 100});
  assert.equal(a.slopes.length, 1);
  assert.ok(Math.min(...a.polys[0][0].filter((v, i) => i % 2 === 1)) >= 129 && Math.max(...a.slopes[0].d) <= 30);
});

// --- integration r4: a City tree on the verge keeps the fitted carriageway off its trunk ---
test("a fitted road stops short of a City tree between its default edge and the kerb, never narrower than the default", () => {
  // Default 24 ft (half 120 tenths); kerbs 20 ft out each side, so the fit reaches 200 + 6.
  const walks = [[[0, 200, 1000, 200, 1000, 300, 0, 300]], [[0, -300, 1000, -300, 1000, -200, 0, -200]]];
  const g = edgeGrid(walks);
  const edgeAt = (quads, x, sign) => Math.max(...quads.filter(q => q[0].length === 8).flatMap(q => {
    const r = q[0], out = [];
    for (let k = 0; k < 8; k += 2) if (Math.abs(r[k] - x) <= 150 && Math.sign(r[k + 1]) === sign) out.push(Math.abs(r[k + 1]));
    return out;
  }));
  const plain = fitRoad([0, 0, 1000, 0], 24, g);
  assert.ok(edgeAt(plain, 500, 1) >= 200, "the fit reaches the kerb");
  // A trunk 16 ft out on the north side: that side stops 2.5 ft short of it; the south side still reaches its kerb.
  const trees = () => [[500, 160]];
  const fit = fitRoad([0, 0, 1000, 0], 24, g, trees);
  assert.ok(edgeAt(fit, 500, 1) <= 135, "pulled in short of the trunk");
  assert.ok(edgeAt(fit, 500, -1) >= 200, "the other side is unchanged");
  // A trunk inside the default half width is left where it is; the road keeps its default width.
  const inside = fitRoad([0, 0, 1000, 0], 24, g, () => [[500, 100]]);
  assert.equal(edgeAt(inside, 500, 1), edgeAt(plain, 500, 1));
});

// ---------- departures ----------

const cat = catalog(json("data/medford/layers/service-shapes.json"), json("data/medford/layers/bus-routes.json"));
const NOW = Date.parse("2026-12-27T01:41:00-05:00");
const at = minutes => new Date(NOW + minutes * 60000).toISOString();
const rel = (type, id) => ({data: id ? {type, id} : null});

/** One prediction with the schedule, trip and stop it names, as the V3 API returns them. */
function feed(list) {
  const data = [], included = new Map();
  for (const p of list) {
    const key = p.trip + "-" + p.stop;
    data.push({type: "prediction", id: "prediction-" + key,
      attributes: {departure_time: p.departs === null ? null : at(p.departs), schedule_relationship: p.relationship ?? null,
        stop_sequence: p.sequence ?? 10, revenue: p.revenue ?? "REVENUE", trip_headsign: p.sign ?? null},
      relationships: {route: rel("route", p.route), trip: rel("trip", p.trip), stop: rel("stop", p.stop),
        schedule: rel("schedule", p.scheduled === undefined ? null : "schedule-" + key)}});
    if (p.scheduled !== undefined) included.set("schedule-" + key, {type: "schedule", id: "schedule-" + key,
      attributes: {departure_time: at(p.scheduled), stop_sequence: p.scheduleSequence ?? p.sequence ?? 10, pickup_type: p.pickup ?? 0, stop_headsign: null},
      relationships: {route: rel("route", p.route), trip: rel("trip", p.scheduleTrip ?? p.trip), stop: rel("stop", p.stop)}});
    included.set("trip-" + p.trip, {type: "trip", id: p.trip, attributes: {headsign: p.headsign ?? "Somewhere"},
      relationships: {route: rel("route", p.tripRoute ?? p.route)}});
    included.set("stop-" + p.stop, {type: "stop", id: p.stop, attributes: {name: p.name ?? "A stop", platform_code: p.platform ?? null},
      relationships: {parent_station: rel("stop", p.parent)}});
  }
  return {data, included: [...included.values()]};
}

test("the board lists the stops within reach of where you stand, nearest first", () => {
  assert.equal(cat.stations.length, 4);
  assert.equal(cat.stops.length, 216);
  const [x, y] = [square.point[0] / 10, square.point[1] / 10];
  const here = near(cat, x, y);
  assert.equal(here.beyond, false);
  assert.ok(here.places.length > 0 && here.places.length <= MAX_STOPS);
  assert.ok(here.places.every((p, k) => p.d <= NEAR_FT && (k === 0 || here.places[k - 1].d <= p.d)));
  assert.match(describe(here), /^\d+ bus stops? within 1,000 ft of you, straight line$/);
  // Walking to another place gives another board.
  const tufts = cat.stations.find(s => s.id === "place-mdftf");
  const there = near(cat, ...tufts.point);
  assert.equal(there.places[0].id, "place-mdftf");
  assert.notEqual(boardKey(there), boardKey(here));
  assert.match(describe(there), /^Medford\/Tufts station/);
  // Far from every stop, the board names the nearest one and how far it is, and never widens silently.
  const far = near(cat, 40000, 40000);
  assert.deepEqual([far.beyond, far.places.length], [true, 1]);
  assert.match(describe(far), /^No stop within 1,000 ft\. Nearest: .+, [\d,]+ ft away$/);
});

test("a station board is the station and the bus stops within 600 ft of its point", () => {
  const b = stationBoard(cat, "place-welln");
  assert.equal(b.places[0].id, "place-welln");
  assert.ok(b.places.slice(1).every(p => !p.station && p.d <= STATION_FT));
  assert.match(describe(b), /^Wellington station.* within 600 ft of the station, straight line$/);
  assert.equal(stationBoard(cat, "place-cntsq"), null, "no Cambridge station is on the Medford list");
});

test("the request names only valid stop ids and asks for no vehicle position", () => {
  const url = new URL(predictionUrl(["place-mdftf", "2379"]));
  assert.equal(url.origin + url.pathname, "https://api-v3.mbta.com/predictions");
  assert.equal(url.searchParams.get("filter[stop]"), "place-mdftf,2379");
  assert.equal(url.searchParams.get("include"), "schedule,trip,stop");
  assert.throws(() => predictionUrl([]));
  assert.throws(() => predictionUrl(["2379&api_key=x"]));
  assert.throws(() => predictionUrl(["a b"]));
});

test("departures are soonest first, one row a trip, with delay only against the matching schedule", () => {
  const rows = departures(feed([
    {trip: "t3", route: "CR-Lowell", stop: "NHRML-0055-02", parent: "place-NHRML-0055", name: "West Medford", platform: "2", departs: 31, scheduled: 31, headsign: "North Station"},
    {trip: "t1", route: "Green-E", stop: "70511", parent: "place-mdftf", name: "Medford/Tufts", departs: 4, scheduled: 1, headsign: "Heath Street"},
    {trip: "t1", route: "Green-E", stop: "70513", parent: "place-balsq", name: "Ball Square", departs: 6, scheduled: 3, headsign: "Heath Street"},
    {trip: "t2", route: "96", stop: "2379", name: "Main St @ High St", departs: 9, headsign: "Harvard", sign: "Harvard via Davis"},
    {trip: "t4", route: "95", stop: "2379", name: "Main St @ High St", departs: 12, scheduled: 14, headsign: "Sullivan"},
  ]), {now: NOW});
  assert.deepEqual(rows.map(r => r.tripId), ["t1", "t2", "t4", "t3"]);
  assert.deepEqual(rows.map(r => r.delay), [3, null, -2, 0]);
  assert.deepEqual([rows[0].stop, rows[0].parent, rows[0].headsign], ["Medford/Tufts", "place-mdftf", "Heath Street"]);
  assert.equal(rows[1].headsign, "Harvard via Davis");
  assert.equal(rows[3].platform, "2");
  assert.deepEqual(rows.map(r => countdown(r.time, NOW)), ["4 min", "9 min", "12 min", "31 min"]);
  assert.deepEqual([clock(rows[0].time), clock(NOW + 12 * 3600000)], ["1:45a", "1:41p"]);
  assert.equal(countdown(NOW + 20000, NOW), "1 min");
  assert.equal(countdown(NOW - 1, NOW), "Due");
});

test("an arrival, a cancelled trip, a past time or a mismatched record is never listed as a departure", () => {
  const rows = departures(feed([
    {trip: "ends", route: "Green-E", stop: "70512", departs: null},
    {trip: "gone", route: "96", stop: "2379", departs: -5},
    {trip: "cancelled", route: "96", stop: "2379", departs: 5, relationship: "CANCELLED"},
    {trip: "skipped", route: "96", stop: "2379", departs: 5, relationship: "SKIPPED"},
    {trip: "empty", route: "96", stop: "2379", departs: 5, revenue: "NON_REVENUE"},
    {trip: "dropoff", route: "96", stop: "2379", departs: 5, scheduled: 5, pickup: 1},
    {trip: "wrongroute", route: "96", stop: "2379", departs: 5, tripRoute: "95"},
    {trip: "bad id!", route: "96", stop: "2379", departs: 5},
    {trip: "kept", route: "96", stop: "2379", departs: 7, scheduled: 2, scheduleTrip: "another"},
    {trip: "kept2", route: "96", stop: "2379", departs: 8, scheduled: 2, sequence: 4, scheduleSequence: 5},
  ]), {now: NOW});
  assert.deepEqual(rows.map(r => r.tripId), ["kept", "kept2"]);
  assert.deepEqual(rows.map(r => r.delay), [null, null], "a schedule of another trip or stop sequence is not compared");
  assert.throws(() => departures({data: "no"}));
  assert.deepEqual(departures({data: []}), []);
});

test("delay words, colours and route badges", () => {
  assert.equal(delayStyle(null).text, "No schedule to compare");
  assert.deepEqual([0, 1, -3, 2, 5].map(m => delayStyle(m).text), ["On time", "1 min late", "3 min early", "2 min late", "5 min late"]);
  assert.notEqual(delayStyle(1).color, delayStyle(2).color);
  assert.notEqual(delayStyle(2).color, delayStyle(5).color);
  assert.deepEqual(badge("Green-E", cat.routeNames), {text: "E", line: "Green"});
  assert.deepEqual(badge("CR-Lowell", cat.routeNames), {text: "Lowell", line: "CR"});
  assert.deepEqual(badge("Orange", cat.routeNames), {text: "Orange", line: "Orange"});
  assert.deepEqual(badge("96", cat.routeNames), {text: "96", line: ""});
});

test("the walk asks no other server unless the board is opened", () => {
  const src = f => readFileSync(resolve(root, "medford/walk/src/" + f), "utf8");
  for (const f of ["app.mjs", "geo.mjs", "meshes.mjs", "paint.mjs", "style.mjs"]) assert.doesNotMatch(src(f), /https?:\/\/(?!www\.openstreetmap\.org)/, f);
  assert.match(src("departures.mjs"), /export const API = "https:\/\/api-v3\.mbta\.com";/);
  assert.equal(src("board.mjs").match(/fetcher\(/g).length, 1, "one request site, inside request()");
  assert.match(src("board.mjs"), /if \(!open \|\| document\.hidden\) return;/);
});

// ---------- live vehicles (openspec change medford-live-vehicles, tasks 1.1 to 1.6) ----------
// Pure rules only. Every MBTA response here is hand-written; none is captured from a live run.

const live = await import("./src/vehicles.mjs");
const {createBudget, resumeAt, BACKOFF_MS, CAP_PER_MINUTE, LIMIT_PER_MINUTE} = await import("./src/budget.mjs");
const liveRail = json("data/medford/layers/service-shapes.json");
const liveBus = json("data/medford/layers/bus-routes.json");
const liveRoutes = [...liveRail.routes, ...liveBus.routes].map(r => r.id);
const liveShapes = live.routeShapes(liveRail, liveBus);

// service-shapes.json does not hold the stations' own longitude and latitude: each station `point` is
// the mean, over the trips of 2026-12-23, of the platform stops the trips call at (layers/shapes.py).
// mbta-stations.json holds those platform stops in longitude and latitude. The parent station node is
// a different point, 136 to 317 ft away, so it is not what this test compares. These are the platforms
// each station's service used, by stop id; the test checks each is a platform of that station.
const PLATFORMS = {
  "place-NHRML-0055": ["NHRML-0055-01", "NHRML-0055-02"],
  "place-balsq": ["70509", "70510"],
  "place-mdftf": ["70511", "70512"],
  "place-welln": ["70032", "70033"],
};
// Tolerances, in feet. The point is a trip-weighted mean, so it lies on the line between its two
// platforms but not always at the midpoint: the plain mean of the two platforms lands within
// MEAN_FT (measured 2.9 ft at worst, Ball Square, where the two directions run unequal trip counts),
// and the station point lies within LINE_FT of the segment joining them (the layer rounds to 0.1 ft).
const MEAN_FT = 5, LINE_FT = 0.5;

test("live vehicles 1.1: EPSG 2249 puts each station's platforms on its service-shapes point", t => {
  const nodes = json("data/medford/layers/mbta-stations.json").nodes;
  const type = new Map(liveRail.routes.map(r => [r.id, r.type]));
  assert.equal(liveRail.stations.length, 4);
  for (const st of liveRail.stations) {
    const ids = PLATFORMS[st.id];
    assert.ok(ids, st.id);
    const pts = ids.map(id => {
      const n = nodes[id];
      assert.equal(n.parent, st.id, id + " is a platform of " + st.id);
      assert.ok(st.routes.some(r => type.get(r) === Number(n.vehicle_type)), id + " serves the station's route");
      return live.project(n.lon, n.lat);
    });
    const mean = [0, 1].map(k => pts.reduce((a, p) => a + p[k], 0) / pts.length);
    const meanErr = Math.hypot(mean[0] - st.point[0], mean[1] - st.point[1]);
    const [a, b] = pts, dx = b[0] - a[0], dy = b[1] - a[1];
    const u = ((st.point[0] - a[0]) * dx + (st.point[1] - a[1]) * dy) / (dx * dx + dy * dy);
    const lineErr = Math.hypot(a[0] + u * dx - st.point[0], a[1] + u * dy - st.point[1]);
    const parent = live.project(nodes[st.id].lon, nodes[st.id].lat);
    t.diagnostic(st.id + ": platform mean " + meanErr.toFixed(2) + " ft, off the platform line " + lineErr.toFixed(2) +
      " ft at " + u.toFixed(3) + " of the way, parent node " + Math.hypot(parent[0] - st.point[0], parent[1] - st.point[1]).toFixed(1) + " ft");
    assert.ok(meanErr <= MEAN_FT, st.id + " mean " + meanErr);
    assert.ok(lineErr <= LINE_FT && u >= 0 && u <= 1, st.id + " line " + lineErr + " at " + u);
  }
  // The published definition: the false origin (41° N, 71°30′ W) is at the false easting and northing.
  const o = live.project(-71.5, 41);
  assert.ok(Math.abs(o[0] - (656166.667 - 763000)) < 0.01 && Math.abs(o[1] - (2460625 - 2978000)) < 0.01, String(o));
});

test("live vehicles 1.2: one /vehicles request for the layer routes, with no key and no position", () => {
  assert.equal(liveRoutes.length, 17);
  const url = new URL(live.vehicleUrl([...liveRoutes, "96"]));
  assert.equal(url.origin + url.pathname, "https://api-v3.mbta.com/vehicles");
  assert.deepEqual([...url.searchParams.keys()], ["filter[route]", "include", "fields[vehicle]", "fields[trip]"]);
  assert.equal(url.searchParams.get("filter[route]"), liveRoutes.join(","), "each route once, in layer order");
  assert.equal(url.searchParams.get("include"), "trip");
  assert.deepEqual(url.searchParams.get("fields[vehicle]").split(","),
    ["latitude", "longitude", "bearing", "current_status", "direction_id", "updated_at", "route", "trip"]);
  assert.equal(url.searchParams.get("fields[trip]"), "headsign");
  assert.doesNotMatch(url.href, /api_key|key=|filter\[(latitude|longitude|radius)\]|-?\d+\.\d{3,}/i);
  assert.throws(() => live.vehicleUrl([]));
  assert.throws(() => live.vehicleUrl(["96&api_key=x"]));
  assert.throws(() => live.vehicleUrl(["96", "a b"]));
  assert.throws(() => live.vehicleUrl(["96", 96]));
});

const LIVE_NOW = Date.parse("2026-12-27T14:00:00Z");
function vehicleFeed(list) {
  const data = list.map(v => ({type: v.type || "vehicle", id: v.id,
    attributes: {latitude: v.lat, longitude: v.lon, bearing: "bearing" in v ? v.bearing : 90, current_status: v.status ?? "IN_TRANSIT_TO",
      direction_id: v.direction ?? 0, updated_at: v.updated === undefined ? new Date(LIVE_NOW - 5000).toISOString() : v.updated},
    relationships: {route: {data: v.route === null ? null : {type: "route", id: v.route}},
      trip: {data: v.trip ? {type: "trip", id: v.trip} : null}}}));
  const included = list.filter(v => v.trip && v.headsign !== undefined)
    .map(v => ({type: "trip", id: v.trip, attributes: {headsign: v.headsign}}));
  return {data, included};
}

test("live vehicles 1.3: a report becomes a plain row, and bad, unplaced, foreign or old reports are dropped", () => {
  // The position is the Wellington Oak Grove platform's own coordinates from mbta-stations.json.
  const platform = json("data/medford/layers/mbta-stations.json").nodes["70033"];
  const at = {lon: platform.lon, lat: platform.lat}, rows = live.readVehicles(vehicleFeed([
    {id: "y1234", route: "96", ...at, trip: "t96", headsign: "Harvard <b>via</b> Davis", bearing: 271, direction: 1},
    {id: "O-5468", route: "Orange", ...at, trip: "tO", headsign: "  Oak Grove  ", status: "STOPPED_AT", direction: 1},
    {id: "y2000", route: "101", ...at, trip: "t101", status: "WEIRD", bearing: null, direction: 7},
    {id: "bad id!", route: "96", ...at},
    {id: "y3000", route: "96", lat: null, lon: at.lon},
    {id: "y3001", route: "96", lat: at.lat, lon: "-71.07"},
    {id: "y3002", route: "77", ...at},
    {id: "y3003", route: null, ...at},
    {id: "y3004", route: "96", ...at, updated: new Date(LIVE_NOW - 91000).toISOString()},
    {id: "y3005", route: "96", ...at, updated: "not a time"},
    {id: "y3006", route: "96", ...at, updated: null},
    {id: "y3007", route: "96", ...at, type: "stop"},
    {id: "y1234", route: "96", ...at, trip: "t96b", headsign: "duplicate"},
  ]), {routes: liveRoutes, now: LIVE_NOW});
  assert.deepEqual(rows.map(r => r.id), ["y1234", "O-5468", "y2000"]);
  const [x, y] = live.project(at.lon, at.lat);
  assert.deepEqual(rows[0], {id: "y1234", route: "96", direction: 1, x, y, bearing: 271, status: "IN_TRANSIT_TO",
    updated: LIVE_NOW - 5000, headsign: "Harvard <b>via</b> Davis", trip: "t96"}, "markup stays plain text");
  assert.equal(rows[1].trip, "tO", "ride along 1.1: the trip id is kept for the ride and the board");
  assert.ok(Math.hypot(x - 7362.6, y + 6377.9) < 30, "a Wellington platform lands at Wellington");
  assert.deepEqual([rows[1].status, rows[1].headsign], ["STOPPED_AT", "Oak Grove"]);
  assert.deepEqual([rows[2].status, rows[2].bearing, rows[2].direction, rows[2].headsign], [null, null, null, ""],
    "no trip record: the sign shows the route alone");
  // Exactly 90 s old is kept; the limit is "more than 90 s".
  assert.equal(live.readVehicles(vehicleFeed([{id: "a", route: "96", ...at, updated: new Date(LIVE_NOW - 90000).toISOString()}]),
    {routes: liveRoutes, now: LIVE_NOW}).length, 1);
  assert.deepEqual(live.readVehicles({data: []}, {routes: liveRoutes}), []);
  assert.deepEqual(live.readVehicles(vehicleFeed([{id: "a", route: "96", ...at}]), {now: LIVE_NOW}), [], "no route list, no vehicle");
  assert.throws(() => live.readVehicles({data: "no"}));
  assert.throws(() => live.readVehicles(null));
});

test("live vehicles 1.4: a report snaps to its own route and direction within tolerance, or is off the mapped route", () => {
  const out = live.routeShapes(liveRail, liveBus);
  assert.equal(out.filter(s => ["Green-E", "Orange", "CR-Lowell"].includes(s.route)).length, 7);
  assert.equal(out.length - 7, liveBus.routes.flatMap(r => r.patterns).filter(p => p.typicality === "typical").length);
  assert.ok(out.every(s => typeof s.route === "string" && (s.direction === 0 || s.direction === 1) && s.len > 0));
  assert.deepEqual([live.toleranceFor("96"), live.toleranceFor("Orange"), live.toleranceFor("CR-Lowell")], [120, 150, 150]);
  const [d0] = liveShapes.filter(s => s.route === "96" && s.direction === 0);
  const [d1] = liveShapes.filter(s => s.route === "96" && s.direction === 1);
  const row = (x, y, direction) => ({id: "y1", route: "96", direction, x, y});
  // On the line, 20 ft to one side of it: placed on the direction 0 shape at that distance along.
  const mid = lifeStreets.along(d0, d0.len / 2, {});
  const on = live.snap(row(mid.x - mid.dy * 20, mid.y + mid.dx * 20, 0), liveShapes);
  assert.equal(on.on, true);
  assert.equal(on.shape, d0);
  assert.ok(Math.abs(on.s - d0.len / 2) < 1 && Math.abs(on.d - 20) < 0.5, JSON.stringify([on.s, on.d]));
  // 500 ft to the side: off the mapped route, not pulled onto it.
  const far = live.snap(row(mid.x - mid.dy * 500, mid.y + mid.dx * 500, 0), liveShapes);
  assert.equal(far.on, false);
  assert.ok(far.d > live.BUS_TOLERANCE_FT && !("shape" in far));
  // The point of the direction 1 line farthest from the direction 0 line (the two run on different
  // streets there): on for direction 1, off for direction 0.
  let other = null;
  for (let s = 0; s <= d1.len; s += 25) {
    const q = lifeStreets.along(d1, s, {}), gap = live.nearestOn(d0, q.x, q.y).d;
    if (!other || gap > other.gap) other = {s, gap, x: q.x, y: q.y};
  }
  assert.ok(other.gap > live.BUS_TOLERANCE_FT, "route 96's two directions part somewhere in Medford");
  const own = live.snap(row(other.x, other.y, 1), liveShapes);
  assert.equal(own.shape, d1);
  assert.ok(Math.abs(own.s - other.s) < 1);
  assert.equal(live.snap(row(other.x, other.y, 0), liveShapes).on, false, "never moved onto the other direction's shape");
  assert.equal(live.snap(row(other.x, other.y, null), liveShapes).shape, d1, "no direction given: any shape of the route");
  // A route with no mapped shape, and the rail tolerance.
  assert.deepEqual(live.snap({route: "77", direction: 0, x: mid.x, y: mid.y}, liveShapes), {on: false, d: Infinity});
  const [orange] = liveShapes.filter(s => s.route === "Orange" && s.direction === 1);
  const q = lifeStreets.along(orange, 2000, {});
  const at = side => live.snap({route: "Orange", direction: 1, x: q.x - q.dy * side, y: q.y + q.dx * side}, liveShapes);
  assert.equal(at(140).on, true);
  assert.equal(at(160).on, false);
});

test("live vehicles 1.5: a vehicle eases to its latest report, never past it, holds when stopped, jumps back", () => {
  const shape = liveShapes[0], other = liveShapes[1], fps = 60;
  const run = (v, seconds, check) => {
    for (let k = 0; k < seconds * fps; k++) {
      v = live.stepVehicle(v, 1 / fps);
      check(v);
    }
    return v;
  };
  // First report: placed at once.
  let v = live.retarget(null, {shape, s: 1000, status: "IN_TRANSIT_TO"});
  assert.deepEqual([v.s, v.target, v.speed], [1000, 1000, 0]);
  v = run(v, 5, w => assert.equal(w.s, 1000, "no report ahead, no motion"));
  // Second report 400 ft on, ten seconds later: it travels the 400 ft in about one poll interval and stops.
  v = live.retarget(v, {shape, s: 1400, status: "IN_TRANSIT_TO"});
  assert.equal(v.s, 1000);
  assert.ok(Math.abs(v.speed - 40) < 1e-9);
  let reached = null, frame = 0;
  v = run(v, 15, w => {
    frame++;
    assert.ok(w.s <= 1400 && w.s >= 1000, "never beyond the report: " + w.s);
    if (reached == null && w.s === 1400) reached = frame / fps;
  });
  assert.equal(v.s, 1400);
  assert.ok(reached > 9.9 && reached < 10.1, "arrives with the next poll, at " + reached);
  // STOPPED_AT: pinned at the report at once, no motion.
  v = live.retarget(v, {shape, s: 1450, status: "STOPPED_AT"});
  assert.equal(v.s, 1450);
  v = run(v, 3, w => assert.equal(w.s, 1450));
  // A step back within the slack is eased back to the report and no further.
  v = live.retarget(v, {shape, s: 1430, status: "IN_TRANSIT_TO"});
  v = run(v, 12, w => assert.ok(w.s >= 1430 && w.s <= 1450));
  assert.equal(v.s, 1430);
  // A backward correction beyond the slack, or a report on another shape: placed there without animating.
  v = live.retarget(v, {shape, s: 1430 - live.BACK_SLACK_FT - 1, status: "IN_TRANSIT_TO"});
  assert.equal(v.s, 1430 - live.BACK_SLACK_FT - 1);
  v = live.retarget(v, {shape: other, s: 50, status: "IN_TRANSIT_TO"});
  assert.deepEqual([v.shape, v.s], [other, 50]);
  // A report far ahead: the speed is capped, so the vehicle lags rather than sweeps, and still stops at it.
  v = live.retarget(v, {shape: other, s: 50 + 5000, status: "IN_TRANSIT_TO"});
  assert.equal(v.speed, live.MAX_SPEED_FT_S);
  v = run(v, 60, w => assert.ok(w.s <= 5050));
  assert.equal(v.s, 5050);
  // The rule mutates nothing it is given.
  const frozen = Object.freeze({shape, s: 10, target: 20, speed: 5, status: "IN_TRANSIT_TO"});
  assert.equal(live.stepVehicle(frozen, 1).s, 15);
  assert.equal(frozen.s, 10);
});

test("live vehicles 1.6: the board and the vehicles together stay within the MBTA limit, and wait after a 429", () => {
  assert.deepEqual([CAP_PER_MINUTE, LIMIT_PER_MINUTE], [18, 20]);
  // Three minutes at 100 ms ticks. Vehicles want a request every 10 s; the board every 20 s and again
  // every 4 s while the walker moves between stops (all the time here). A refused request is retried
  // on every tick until it goes.
  const budget = createBudget(), sent = [];
  const wants = [{every: 10000, next: 0}, {every: 20000, next: 0}, {every: 4000, next: 2000}];
  for (let now = 0; now < 180000; now += 100) {
    for (const w of wants) {
      if (now < w.next) continue;
      if (budget.take(now).ok) {
        sent.push(now);
        w.next = now + w.every;
      }
    }
  }
  let worst = 0;
  for (const start of sent) worst = Math.max(worst, sent.filter(s => s >= start && s < start + 60000).length);
  assert.ok(worst <= LIMIT_PER_MINUTE && worst === CAP_PER_MINUTE, "most in any minute: " + worst);
  assert.ok(sent.length >= 50, "requests keep going under the cap: " + sent.length);
  // A refusal says how long to wait.
  const b = createBudget({cap: 2});
  b.take(0), b.take(1000);
  assert.deepEqual(b.check(5000), {ok: false, wait: 55000, reason: "cap"});
  assert.equal(b.check(60000).ok, true);
  // 429 with x-ratelimit-reset (epoch seconds): wait until then. Without it, or with a useless one, 30 s.
  const t0 = 1798380000000;
  const r = createBudget();
  r.limited(t0, String(t0 / 1000 + 12));
  assert.deepEqual(r.check(t0 + 2000), {ok: false, wait: 10000, reason: "limited"});
  assert.equal(r.check(t0 + 12000).ok, true);
  for (const reset of [undefined, null, "", "soon", String(t0 / 1000 - 5), String(t0 / 1000 + 3600)])
    assert.equal(resumeAt(t0, reset), t0 + BACKOFF_MS, String(reset));
  const q = createBudget();
  q.limited(t0);
  assert.deepEqual(q.take(t0 + 29999), {ok: false, wait: 1, reason: "limited"});
  assert.equal(q.sent(t0 + 29999), 0, "a refused request is not counted");
  assert.equal(q.take(t0 + 30000).ok, true);
  // Pure: time is given, or comes from an injected clock.
  let clockNow = 0;
  const c = createBudget({cap: 1, clock: () => clockNow});
  assert.equal(c.take().ok, true);
  assert.equal(c.take().ok, false);
  clockNow = 60000;
  assert.equal(c.take().ok, true);
  assert.throws(() => createBudget().check());
});

test("live vehicles: the pure modules ask no server and touch no page, clock or storage", () => {
  const src = f => readFileSync(resolve(root, "medford/walk/src/" + f), "utf8");
  for (const f of ["vehicles.mjs", "budget.mjs"]) {
    assert.doesNotMatch(src(f), /\bfetch\(|XMLHttpRequest|\bdocument\.\w|\bwindow\.\w|localStorage|sessionStorage|setTimeout|setInterval|from "three"/, f);
  }
  assert.doesNotMatch(src("budget.mjs"), /Date\.now|performance\.now/);
  assert.doesNotMatch(src("vehicles.mjs"), /https?:\/\//, "the only origin is departures.mjs API");
});

test("live vehicles 2.1: one request site, only while on and visible; nothing kept in the address or storage", () => {
  const src = f => readFileSync(resolve(root, "medford/walk/src/" + f), "utf8");
  const poller = src("live.mjs");
  assert.equal(poller.match(/fetcher\(/g).length, 1, "one request site, inside request()");
  assert.match(poller, /async function request\(\) \{\n\s+clearTimeout\(timer\);\n\s+if \(!on \|\| document\.hidden\) return;\n\s+const may = budget\.take\(Date\.now\(\)\);/,
    "the guard and the budget come before anything is sent");
  assert.doesNotMatch(poller, /localStorage|sessionStorage|history\.|location\.|innerHTML|insertAdjacentHTML|https?:\/\//);
  assert.match(poller, /textContent = text\.line/);
  // The board asks the same budget before its one request site, and tells it about a 429.
  const board = src("board.mjs");
  assert.ok(board.indexOf("budget.take(") > 0 && board.indexOf("budget.take(") < board.indexOf("fetcher(predictionUrl"));
  assert.match(board, /res\.status === 429 && budget\) budget\.limited\(/);
  // Off by default: the switch has no checked attribute, and nothing in the state reads a "live" key.
  const html = readFileSync(resolve(root, "medford/walk/index.html"), "utf8");
  assert.match(html, /<input id="live" type="checkbox" disabled>/);
  assert.doesNotMatch(src("geo.mjs"), /live/i, "readState and writeState know nothing of live vehicles");
});

test("live vehicles: the inverse projection, the phone cap and the status words", () => {
  for (const [x, y] of [[0, 0], [7362.6, -6377.9], [-8000.5, 1119.2], [12000, 9000]]) {
    const back = live.project(...live.unproject(x, y));
    assert.ok(Math.hypot(back[0] - x, back[1] - y) < 0.001, String([x, y]));
  }
  const item = (id, route, x) => ({row: {id, route, x, y: 0}});
  const items = [item("b9", "96", 900), ...Array.from({length: 8}, (_, k) => item("b" + k, "96", k * 100)),
    item("t1", "Orange", 50), item("t2", "Orange", 5000), item("t3", "CR-Lowell", 10)];
  const {kept, capped} = live.nearestCap(items, 0, 0);
  assert.equal(capped, true);
  assert.deepEqual(kept.map(k => k.row.id), ["b0", "t3", "t1", "b1", "b2", "b3", "b4", "b5"]);
  assert.deepEqual(live.nearestCap(items.slice(0, 3), 0, 0).capped, false);
  const at = Date.parse("2026-12-27T14:14:00Z");
  const words = s => live.liveStatus({on: true, failure: "", checked: 0, inArea: 0, off: 0, shown: 0, capped: false, ...s});
  assert.deepEqual(live.liveStatus({on: false}), {line: "", chip: ""});
  assert.equal(words({}).line, "Live vehicles on · asking the MBTA…");
  assert.equal(words({checked: at, inArea: 5, off: 2, shown: 3}).line, "Live vehicles on · 5 in Medford · 2 off the mapped route · checked 9:14a ET");
  assert.equal(words({checked: at, inArea: 10, shown: 6, capped: true}).line, "Live vehicles on · 10 in Medford · nearest 6 of 10 · checked 9:14a ET");
  assert.equal(words({checked: at}).line, "Live vehicles on · none in Medford right now · checked 9:14a ET");
  assert.equal(words({checked: at, inArea: 3, shown: 3}).chip, "Live · 3 in Medford · 9:14a");
  assert.equal(words({failure: "unavailable"}).line, "Live positions unavailable: the MBTA could not be reached. Trying again.");
  assert.equal(words({failure: "delayed", checked: at}).line,
    "Live positions delayed: the MBTA is limiting requests. Waiting before asking again. Last checked 9:14a ET.");
});

test("detailed cars: the three CC0 models are in the repository, credited, and every seed picks one",
  {skip: !THREE && "three is not installed"}, async () => {
    const {SOURCES, PAINT, pick} = await import("./src/cars.mjs");
    const page = resolve(root, "medford/walk/index.html");
    for (const url of SOURCES) assert.ok(existsSync(fileURLToPath(new URL(url, pathToFileURL(page)))), url);
    assert.match(readFileSync(resolve(root, "tour/traffic/README.md"), "utf8"), /CC0 1\.0/);
    const types = new Set();
    for (let seed = 0; seed < 300; seed++) {
      const p = pick(seed);
      types.add(p.type);
      assert.ok(PAINT.includes(p.paint));
      assert.deepEqual(pick(seed), p, "a seed always draws the same car");
    }
    assert.deepEqual([...types].sort(), [0, 1, 2]);
  });

test("collection days: the City booklet's calendar, its holiday delays and the street lists", async () => {
  const {COVERS, LISTED, ROWS_READ, UNRESOLVED, collection, dayNumber, service, streetDay} = await import("./src/waste.mjs");
  const on = d => service(dayNumber(d));
  // The booklet covers 1 July 2026 to 30 June 2027 and nothing else.
  assert.equal(on("2026-06-30"), null);
  assert.equal(on("2027-07-01"), null);
  assert.deepEqual(COVERS, [dayNumber("2026-07-01"), dayNumber("2027-06-30")]);
  assert.equal(dayNumber("28 December"), null);
  assert.equal(service(null), null);
  // Recycling weeks as the calendar colours them.
  for (const [d, week] of [["2026-07-01", "blue"], ["2026-07-06", "green"], ["2026-07-13", "blue"], ["2026-08-31", "green"], ["2026-10-01", "green"],
    ["2026-12-21", "green"], ["2026-12-28", "blue"], ["2027-01-04", "green"], ["2027-03-29", "green"], ["2027-06-28", "blue"]])
    assert.equal(on(d).week, week, d);
  // A weekday is its own collection day; nothing on a weekend of an ordinary week.
  assert.deepEqual([28, 29, 30, 31].map(d => on("2026-12-" + d).weekday), [0, 1, 2, 3]);
  assert.equal(on("2026-07-04").weekday, null); // Independence Day 2026 is a Saturday: no delay that week
  assert.equal(on("2026-07-03").weekday, 4);
  assert.equal(on("2026-07-05").weekday, null);
  // Each delay holiday: no collection that day, each later day served one day on, Friday's streets on Saturday.
  for (const h of ["2026-09-07", "2026-11-26", "2026-12-25", "2027-01-01", "2027-05-31"]) {
    const n = dayNumber(h), dow = (n + 3) % 7, monday = n - dow;
    assert.equal(service(n).weekday, null, h);
    assert.ok(service(n).holiday);
    for (let k = 0; k < dow; k++) assert.equal(service(monday + k).weekday, k, h + " before");
    for (let k = dow + 1; k <= 5; k++) assert.equal(service(monday + k).weekday, k - 1, h + " after");
    assert.equal(service(monday + 6).weekday, null);
    // Every usual day is served exactly once that week.
    assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(k => service(monday + k).weekday).filter(v => v !== null), [0, 1, 2, 3, 4]);
  }
  // Yard and leaves: 1 July to 18 December 2026 and 29 March to 30 June 2027.
  assert.deepEqual(["2026-07-01", "2026-12-18", "2026-12-19", "2027-03-28", "2027-03-29", "2027-06-30"].map(d => on(d).yard), [true, true, false, false, true, true]);
  // The City's sixteen street lists: names as OpenStreetMap writes them and as the City abbreviates them.
  assert.equal(ROWS_READ, 680);
  assert.equal(LISTED, 633);
  assert.equal(UNRESOLVED.length, 23);
  assert.ok(UNRESOLVED.includes("forest street") && UNRESOLVED.includes("commerical street"));
  assert.equal(streetDay("Saint Mary Street").code, "GM"); // "St. Mary St"
  assert.equal(streetDay("Powder House Road").code, "GW"); // "Powderhouse Rd"
  assert.equal(streetDay("Daniels Street").code, "BM"); // the City prints "Dainels St"
  assert.equal(streetDay("Mystic Street").code, "BW"); // two stretches, one day
  assert.equal(streetDay("Main Street").code, "BF");
  assert.deepEqual(streetDay("Fountain Street"), {weekday: 1, lid: "blue", code: "BT"});
  assert.deepEqual(streetDay("Fountain St."), streetDay("fountain street"));
  assert.equal(streetDay("Franklin Ave").code, "GW");
  assert.equal(streetDay("Fairfield Street").weekday, 3);
  // Streets the City splits between two days by house number or stretch, and unlisted names, have no day here.
  for (const name of ["Forest Street", "Fulton Street", "Fellsway", "High Street", "Myrtle Street", "Commercial Street", "Nowhere Street", "", undefined]) assert.equal(streetDay(name), null, String(name));
  // A Green Monday street: trash every Monday, recycling on Green weeks, yard and leaves on Blue weeks in season.
  assert.deepEqual(collection("Franklin Street", dayNumber("2026-12-21")), {trash: true, recycling: true, yard: false, compost: true, lid: "green"});
  assert.deepEqual(collection("Franklin Street", dayNumber("2026-12-28")), {trash: true, recycling: false, yard: false, compost: true, lid: "green"});
  assert.deepEqual(collection("Franklin Street", dayNumber("2026-12-29")), {trash: false, recycling: false, yard: false, compost: false, lid: "green"});
  assert.deepEqual(collection("Franklin Street", dayNumber("2026-10-05")), {trash: true, recycling: false, yard: true, compost: true, lid: "green"});
  assert.deepEqual(collection("Franklin Street", dayNumber("2026-10-12")), {trash: true, recycling: true, yard: false, compost: true, lid: "green"});
  // Labor Day week: Monday's streets are served on Tuesday.
  assert.equal(collection("Franklin Street", dayNumber("2026-09-07")).trash, false);
  assert.equal(collection("Franklin Street", dayNumber("2026-09-08")).trash, true);
  assert.equal(collection("High Street", dayNumber("2026-12-28")), null);
  assert.equal(collection("Franklin Street", dayNumber("2027-07-05")), null);
});

test("detailed trucks and vans: the models are in the repository, credited, sized as the street life expects, and every seed draws one",
  {skip: !THREE && "three is not installed"}, async () => {
    const {TRUCK, FLATBED, SWEEPER, GARBAGE, VAN, TRUCK_PAINT, VAN_PAINT, LIVERIES, FT_PER_M, pickTruck, pickVan} = await import("./src/cars.mjs");
    const {ACTOR_SIZE} = await import("../../viewer/vehicles.js");
    const readme = readFileSync(resolve(root, "tour/traffic/README.md"), "utf8");
    const open = spec => {
      const file = fileURLToPath(new URL(spec.source, pathToFileURL(resolve(root, "medford/walk/index.html"))));
      assert.ok(existsSync(file), spec.source);
      assert.ok(readme.includes(spec.source.split("/").pop()), "the README has a row for " + spec.source);
      const glb = readFileSync(file);
      return JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)).toString("utf8"));
    };
    // Each model's own credit line.
    assert.match(open(TRUCK).asset.copyright, /^CC0-1\.0 \| Cab: Mike C\. Fletcher, blender-vehicles \(fullvan75\)/);
    assert.match(open(FLATBED).asset.copyright, /^CC0-1\.0 \| Cab: Mike C\. Fletcher, blender-vehicles \(fullvan75\)/);
    assert.match(open(SWEEPER).asset.copyright, /^CC0-1\.0 \| Cab: Mike C\. Fletcher, blender-vehicles \(fullvan75\).*Sweeper body/);
    assert.match(open(GARBAGE).asset.copyright, /^CC0-1\.0 \| Cab: Mike C\. Fletcher, blender-vehicles \(fullvan75\).*Refuse body/);
    // The refuse truck's body, arm and blank sign panel are separate materials, so the walk can colour them.
    for (const name of ["refuse", "arm", "box", "paint"]) assert.ok(open(GARBAGE).materials.some(m => m.name === name), name);
    assert.match(open(VAN).asset.copyright, /^CC0-1\.0 \| Mike C\. Fletcher, blender-vehicles /);
    // The street life spaces, queues and parks a truck as 25 ft long, placed by its middle; a van stands in a car's place.
    for (const spec of [TRUCK, FLATBED, SWEEPER, GARBAGE]) {
      assert.ok(Math.abs(spec.lengthM * FT_PER_M - ACTOR_SIZE.truck[0]) < 0.05);
      const wheels = open(spec).nodes.filter(n => /wheel\.(front|rear)\.(left|right)(\.steer)?$/.test(n.name || "") && n.translation);
      assert.equal(wheels.length, 4);
      for (const w of wheels) assert.ok(spec.axlesM.some(z => Math.abs(z - w.translation[2]) < 0.001), w.name);
      assert.ok(Math.abs((spec.axlesM[0] + spec.axlesM[1]) / 2 - spec.centreM) < 0.75, "the axles straddle the middle");
    }
    assert.ok(VAN.lengthM * FT_PER_M < ACTOR_SIZE.car[0] + 1.5, "a van fits a car's place");
    const kinds = new Set(), vans = new Set();
    for (let seed = 0; seed < 2000; seed++) {
      const t = pickTruck(seed);
      kinds.add(t.key);
      assert.ok(t.body === "box" || t.body === "flatbed");
      if (t.livery) {
        assert.equal(LIVERIES[t.livery].on, "box");
        assert.equal(t.paint, LIVERIES[t.livery].cab);
        assert.equal(t.key, "box:" + t.livery);
      } else assert.ok(TRUCK_PAINT.includes(t.paint));
      assert.ok(t.plate >= 100 && t.plate < 1000);
      assert.deepEqual(pickTruck(seed), t, "a seed always draws the same truck");
      const v = pickVan(seed);
      if (!v) continue;
      vans.add(v.key);
      if (v.livery) assert.equal(LIVERIES[v.livery].on, "van");
      else assert.ok(VAN_PAINT.includes(v.paint));
      assert.deepEqual(pickVan(seed), v);
    }
    // Every livery is drawn by some seed, on the body it is made for.
    const box = Object.keys(LIVERIES).filter(k => LIVERIES[k].on === "box"), van = Object.keys(LIVERIES).filter(k => LIVERIES[k].on === "van");
    assert.deepEqual([...kinds].sort(), ["box", ...box.map(k => "box:" + k), "flatbed"].sort());
    assert.deepEqual([...vans].sort(), ["van", ...van.map(k => "van:" + k)].sort());
    let vanCount = 0;
    for (let seed = 0; seed < 800; seed++) vanCount += pickVan(seed) ? 1 : 0;
    assert.equal(vanCount, 100, "one car in eight is a van");
  });

test("motorcycles, mopeds and stand-up scooters: each is built within the size the street life gives it, rider up, and turns its wheels",
  {skip: !THREE && "three is not installed"}, async () => {
    const {RIDES, VARIANTS, createRider} = await import("./src/riders.mjs");
    const material = new THREE.MeshLambertMaterial({vertexColors: true});
    assert.deepEqual(Object.keys(RIDES).sort(), ["kick", "moped", "motorcycle"]);
    assert.throws(() => createRider(THREE, "unicycle", 1, material), RangeError);
    for (const [kind, spec] of Object.entries(RIDES)) {
      for (let seed = 0; seed < VARIANTS; seed++) {
        const r = createRider(THREE, kind, seed, material);
        r.pose(0, 0, 0, 0, 0);
        const box = new THREE.Box3().setFromObject(r.object), size = box.getSize(new THREE.Vector3());
        assert.ok(size.z <= spec.len + 0.05 && size.z > spec.len - 1.2, kind + " is " + size.z.toFixed(2) + " ft long");
        assert.ok(size.x / 2 <= spec.halfW + 0.05, kind + " is " + size.x.toFixed(2) + " ft wide");
        assert.ok(box.max.y > 4.9 && box.max.y < 6.4, kind + " rider stands " + box.max.y.toFixed(2) + " ft");
        assert.ok(box.min.y > -0.01 && box.min.y < 0.05, kind + " sits on the road");
        // Shared geometry outlives one rider.
        r.object.traverse(o => o.isMesh && assert.equal(o.userData.keep, true));
        const again = createRider(THREE, kind, seed + VARIANTS, material);
        assert.equal(again.object.children[0].geometry, r.object.children[0].geometry, "variants repeat and share geometry");
        const wheels = r.object.children.slice(1);
        assert.equal(wheels.length, 2);
        r.pose(10, 20, Math.PI / 2, 3, spec.wheels[0][1] * Math.PI);
        assert.ok(Math.abs(wheels[0].rotation.x + Math.PI) < 1e-9, "half a turn in half a circumference");
        assert.ok(Math.abs(r.object.position.x - 10) < 1e-9 && Math.abs(r.object.position.z + 20) < 1e-9 && r.object.position.y > 3);
      }
    }
  });

test("car detail auto: three slow windows in a row switch the detailed cars off, a fast one resets the count",
  {skip: !THREE && "three is not installed"}, async () => {
    const {SLOW_FRAMES, median, slowStep} = await import("./src/life.mjs");
    assert.equal(median([5, 1, 3]), 3);
    assert.equal(median([4, 1, 3, 2]), 2.5);
    let s = {strikes: 0, slow: false};
    for (const ms of [40, 40]) s = slowStep(s.strikes, ms);
    assert.deepEqual(s, {strikes: 2, slow: false});
    s = slowStep(s.strikes, 10);
    assert.deepEqual(s, {strikes: 0, slow: false}, "a fast window starts the count again");
    for (let i = 0; i < SLOW_FRAMES.strikes; i++) s = slowStep(s.strikes, SLOW_FRAMES.ms + 1);
    assert.equal(s.slow, true);
    assert.equal(slowStep(0, SLOW_FRAMES.ms).strikes, 0, "exactly at the threshold is not slow");
  });

test("parked car body gap", async () => {
  const {bodyGap} = await import("./src/life-streets.mjs");
  const car = {x: 0, y: 0, h: 0}; // facing north: 17 ft long along y, 7.2 ft wide along x
  assert.equal(bodyGap(car, 0, 0), 0);
  assert.equal(bodyGap(car, 3, 8), 0);
  assert.ok(Math.abs(bodyGap(car, 10, 0) - 6.4) < 1e-9); // on the sidewalk beside it
  assert.ok(Math.abs(bodyGap(car, 0, 12) - 3.5) < 1e-9); // behind it
  const east = {x: 0, y: 0, h: Math.PI / 2};
  assert.ok(Math.abs(bodyGap(east, 12, 0) - 3.5) < 1e-9);
  assert.ok(Math.abs(bodyGap(east, 0, 10) - 6.4) < 1e-9);
});

// ---------- ride along (openspec/changes/medford-ride-along) ----------

const ride = await import("./src/ride.mjs");
const rideBoundary = gz("data/medford/osm/boundary.json.gz").features.flatMap(f => f.g);
const busStopIndex = new Map(liveBus.stops.map(s => [s.id, s]));
const shape96 = liveShapes.find(m => m.route === "96" && m.direction === 1);
const orange1 = liveShapes.find(m => m.route === "Orange" && m.direction === 1);

test("ride along 1.1: a bus shape carries its pattern's stops in route order", () => {
  const pattern = liveBus.routes.find(r => r.id === "96").patterns.find(p => p.direction === 1 && p.typicality === "typical");
  assert.deepEqual(shape96.stops, pattern.stops);
  assert.ok(shape96.stops.length > 3);
  assert.ok(liveShapes.filter(m => m.route === "Orange").every(m => !m.stops), "rail shapes carry no stop list: stations are by route");
  // An invalid trip id is dropped, never kept as text.
  const feed = {data: [{type: "vehicle", id: "y1", attributes: {latitude: 42.4184, longitude: -71.1062, updated_at: new Date(LIVE_NOW).toISOString()},
    relationships: {route: {data: {type: "route", id: "96"}}, trip: {data: {type: "trip", id: "bad trip!"}}}}], included: []};
  assert.equal(live.readVehicles(feed, {routes: liveRoutes, now: LIVE_NOW})[0].trip, "");
});

test("ride along 1.2: the chase eye is behind and above, the seat eye ahead of the front, never under the ground", () => {
  const north = {x: 0, y: 0, z: 10, heading: 0, kind: "bus"}, east = {...north, heading: Math.PI / 2};
  const r = ride.startRide({id: "y1", route: "96"});
  assert.equal(r.view, "chase");
  assert.equal(r.kind, "bus");
  let f = ride.follow(north, r);
  assert.ok(Math.abs(f.eye[0]) < 1e-9 && f.eye[1] < -60 && f.eye[2] > 10 + 20, "behind (south of) and above a bus heading north: " + f.eye);
  assert.deepEqual(f.at, [0, 0, 10 + ride.LOOK_FT]);
  f = ride.follow(east, r);
  assert.ok(f.eye[0] < -60 && Math.abs(f.eye[1]) < 1e-9, "west of a bus heading east");
  const a = ride.aim(f.eye, f.at);
  assert.ok(Math.abs(a.yaw - Math.PI / 2) < 1e-9 && a.pitch < 0, "looks east and down at the bus");
  // A train is followed from farther back.
  assert.ok(Math.abs(ride.follow({...north, kind: "rail"}, r).eye[1]) > Math.abs(ride.follow(north, r).eye[1]));
  // The eye stays CLEAR_FT over a hill behind the vehicle.
  f = ride.follow(north, r, () => 200);
  assert.equal(f.eye[2], 200 + ride.CLEAR_FT);
  // Seat: 1 ft ahead of the front (a bus front is 20 ft ahead of its centre), at seat height, looking along.
  const seat = ride.toggleView(r);
  assert.equal(seat.view, "seat");
  f = ride.follow(north, seat);
  assert.deepEqual(f.eye.map(v => +v.toFixed(6)), [0, ride.BUS_HALF_FT + ride.SEAT_AHEAD_FT, 10 + ride.SEAT_FT.bus]);
  assert.ok(f.at[1] > f.eye[1] + 50 && Math.abs(f.at[2] - f.eye[2]) < 1e-9, "level and ahead");
  assert.deepEqual(ride.follow({...north, kind: "rail"}, seat).eye.map(v => +v.toFixed(6)), [0, ride.SEAT_AHEAD_FT, 10 + ride.SEAT_FT.rail],
    "a train's drawn point is its head");
  assert.equal(ride.toggleView(seat).view, "chase");
});

test("ride along 1.2: dragging and zooming change the view within limits, never the vehicle", () => {
  let r = ride.startRide({id: "y1", route: "96", trip: "t1", headsign: "Harvard"});
  const before = {id: r.id, route: r.route, trip: r.trip};
  r = ride.look(r, -10000, 10000);
  assert.ok(r.pitch <= ride.PITCH_MAX && r.pitch >= ride.PITCH_MIN && r.orbit >= -Math.PI && r.orbit <= Math.PI);
  r = ride.zoom(r, 1000);
  assert.equal(r.zoom, ride.ZOOM_MIN);
  r = ride.zoom(r, 0.0001);
  assert.equal(r.zoom, ride.ZOOM_MAX);
  assert.equal(ride.zoom(r, -2).zoom, r.zoom, "a nonsense factor changes nothing");
  const seat = ride.look(ride.toggleView(r), 0, -100000);
  assert.equal(seat.tilt, ride.TILT_MAX);
  assert.deepEqual({id: seat.id, route: seat.route, trip: seat.trip}, before);
});

test("ride along 1.2: the view heading eases the short way round, across north without a jump", () => {
  assert.equal(ride.easeAngle(null, 1), 1);
  let h = 3.0;
  const target = -3.0; // 0.28 rad away across south
  const seen = [];
  for (let k = 0; k < 60; k++) seen.push((h = ride.easeAngle(h, target, 1 / 30)));
  for (let k = 1; k < seen.length; k++) {
    const step = Math.abs(Math.atan2(Math.sin(seen[k] - seen[k - 1]), Math.cos(seen[k] - seen[k - 1])));
    assert.ok(step < 0.05, "no jump: " + step);
  }
  assert.ok(Math.abs(Math.atan2(Math.sin(h - target), Math.cos(h - target))) < 0.01, "arrives");
  assert.equal(ride.easeAngle(0.5, 0.5, 1), 0.5);
});

test("ride along 1.3: the stops ahead of a 96 report, in route order, with passed and distant stops left out", () => {
  const along = shape96.stops.map(id => ({id, s: live.nearestOn(shape96, ...busStopIndex.get(id).point)}));
  const on = along.filter(a => a.s.d <= ride.STOP_TOLERANCE_FT.bus).sort((a, b) => a.s.s - b.s.s);
  assert.ok(on.length >= 5, "the pattern's stops lie on its shape");
  // A report 10 ft past the second stop: the second counts as passed, the next three are listed.
  const s = on[1].s.s + 10;
  const ahead = ride.stopsAhead(shape96, s, {route: "96", stopIndex: busStopIndex});
  assert.deepEqual(ahead.map(a => a.id), on.slice(2, 5).map(a => a.id));
  assert.ok(ahead.every((a, k) => k === 0 || a.ahead >= ahead[k - 1].ahead), "nearest first");
  assert.ok(ahead.every(a => a.ahead % 10 === 0 && a.ahead > ride.PASSED_FT - 10));
  assert.equal(ahead[0].name, busStopIndex.get(ahead[0].id).name);
  // A stop within PASSED_FT ahead is behind the report already.
  assert.ok(!ride.stopsAhead(shape96, on[2].s.s - ride.PASSED_FT + 1, {route: "96", stopIndex: busStopIndex}).some(a => a.id === on[2].id));
  // Past the last stop: nothing.
  assert.deepEqual(ride.stopsAhead(shape96, shape96.len, {route: "96", stopIndex: busStopIndex}), []);
  // A stop far off the shape is not on it.
  const far = new Map([[on[3].id, {...busStopIndex.get(on[3].id), point: [on[3].s.s, 999999]}]]);
  assert.deepEqual(ride.stopsAhead({...shape96, stops: [on[3].id]}, 0, {route: "96", stopIndex: far}), []);
  assert.deepEqual(ride.stopsAhead(null, 0), []);
  assert.deepEqual(ride.stopsAhead(shape96, NaN, {route: "96", stopIndex: busStopIndex}), []);
});

test("ride along 1.3: a northbound Orange Line train has Wellington ahead until it passes it", () => {
  const welln = liveRail.stations.find(s => s.id === "place-welln");
  const hit = live.nearestOn(orange1, ...welln.point);
  assert.ok(hit.d < ride.STOP_TOLERANCE_FT.rail);
  const opts = {route: "Orange", stations: liveRail.stations};
  assert.deepEqual(ride.stopsAhead(orange1, hit.s - 500, opts).map(a => a.id), ["place-welln"]);
  assert.deepEqual(ride.stopsAhead(orange1, hit.s - 500, opts)[0].ahead, 500);
  assert.deepEqual(ride.stopsAhead(orange1, hit.s + 5, opts), [], "no other Orange station in Medford ahead");
  assert.deepEqual(ride.stopsAhead(orange1, hit.s - 500, {route: "Green-E", stations: liveRail.stations}), [], "only stations of the route");
  assert.equal(ride.distanceText(500), "500 ft");
  assert.equal(ride.distanceText(3), "10 ft");
  assert.equal(ride.distanceText(5280), "1.0 mi");
});

test("ride along 1.4: a ride ends for each reason, in order, and goes on otherwise", () => {
  const r = ride.startRide({id: "y1", route: "96", trip: "t1", headsign: "Harvard"});
  const square = manifest.places.find(p => p.key === "medford-square");
  const inside = {row: {x: square.point[0] / 10, y: square.point[1] / 10, trip: "t1"}};
  assert.ok(ride.inMedford(inside.row.x, inside.row.y, rideBoundary), "Medford Square is in Medford");
  // Davis Square, Somerville, is outside: about 9,000 ft south of Medford Square.
  const [dx, dy] = live.project(-71.1218, 42.3967);
  assert.equal(ride.inMedford(dx, dy, rideBoundary), false, "Davis Square is not");
  const base = {liveOn: true, mode: "illustrated", pose: inside, where: "placed", boundary: rideBoundary};
  assert.equal(ride.rideEnd(r, base), "");
  assert.equal(ride.rideEnd(r, {...base, mode: "geometry", liveOn: false}), "geometry", "Geometry first: it also turns live off");
  assert.equal(ride.rideEnd(r, {...base, liveOn: false}), "live");
  assert.equal(ride.rideEnd(r, {...base, pose: null, where: undefined}), "absent");
  assert.equal(ride.rideEnd(r, {...base, pose: null, where: "outside"}), "outside");
  assert.equal(ride.rideEnd(r, {...base, pose: null, where: "off"}), "off");
  assert.equal(ride.rideEnd(r, {...base, pose: null, where: "placed"}), "stale", "placed in the last answer but no longer drawn: aged out");
  assert.equal(ride.rideEnd(r, {...base, pose: {row: {x: dx, y: dy, trip: "t1"}}}), "left");
  assert.equal(ride.rideEnd(r, {...base, pose: {row: {...inside.row, trip: "t2"}}}), "trip");
  assert.equal(ride.rideEnd({...r, trip: ""}, {...base, pose: {row: {...inside.row, trip: "t2"}}}), "", "no trip at the start: no trip test");
  assert.equal(ride.rideEnd(r, {...base, pose: {row: {...inside.row, trip: ""}}}), "", "a report without a trip is not a new trip");
  for (const [reason, text] of [["exit", "You got off. Back where you were walking."], ["live", "Ride ended: Live vehicles is off."],
    ["geometry", "Ride ended: Geometry draws no vehicles."], ["absent", "Ride ended: the MBTA no longer reports this bus."],
    ["left", "Ride ended: this bus left Medford."], ["outside", "Ride ended: this bus left Medford."],
    ["off", "Ride ended: this bus left the mapped route."], ["stale", "Ride ended: this bus's last report is more than 90 seconds old."],
    ["trip", "Ride ended: this bus finished its trip."]]) assert.equal(ride.endMessage(reason), text, reason);
  assert.equal(ride.endMessage("left", "rail"), "Ride ended: this train left Medford.");
  assert.equal(ride.endMessage("nonsense"), "Ride ended.");
  assert.equal(ride.rideTitle(r), "Bus 96 to Harvard");
  assert.equal(ride.rideTitle({kind: "rail", route: "Orange", headsign: "Oak Grove"}, "Orange Line"), "Orange Line to Oak Grove");
  assert.equal(ride.rideTitle({kind: "bus", route: "95", headsign: ""}), "Bus 95");
});

test("ride along 1.4: a board row rides only the drawn vehicle of its own trip", () => {
  const drawn = [{id: "y1", trip: "t1"}, {id: "y2", trip: ""}, {id: "y3", trip: "t3"}];
  assert.equal(ride.vehicleForTrip(drawn, "t3").id, "y3");
  assert.equal(ride.vehicleForTrip(drawn, "t9"), null);
  assert.equal(ride.vehicleForTrip(drawn, ""), null, "an empty trip matches nothing, not the vehicle without a trip");
  assert.equal(ride.vehicleForTrip([], "t1"), null);
});

test("ride along 1.4: followed between two reports, the vehicle never passes the latest one", () => {
  // Two reports 300 ft apart along the 96, 10 s apart; the drawn vehicle steps at 60 frames a second
  // for 20 s with no third report. The ride follows that drawn point and so never runs ahead.
  const first = live.retarget(null, {shape: shape96, s: 1000});
  let v = live.retarget(first, {shape: shape96, s: 1300}), worst = 0;
  const r = {...ride.startRide({id: "y1", route: "96"}), yaw: 0};
  for (let k = 0; k < 1200; k++) {
    v = live.stepVehicle(v, 1 / 60);
    worst = Math.max(worst, v.s);
    const pose = {x: 0, y: v.s, z: 0, heading: 0, kind: "bus"};
    const f = ride.follow(pose, r);
    assert.ok(f.at[1] <= 1300 + 1e-9 && f.eye[1] < f.at[1], "the camera looks at the drawn point and stands behind it");
  }
  assert.equal(worst, 1300, "reaches the report and stops");
  assert.equal(v.s, 1300);
  // Stopped at a stop: it stands still.
  let stopped = live.retarget(v, {shape: shape96, s: 1500, status: "STOPPED_AT"});
  const s0 = stopped.s;
  for (let k = 0; k < 60; k++) stopped = live.stepVehicle(stopped, 1 / 60);
  assert.equal(stopped.s, s0);
});

test("ride along: the pure module asks nothing and keeps nothing; the panel stores nothing and leaves the address", () => {
  const src = f => readFileSync(resolve(root, "medford/walk/src/" + f), "utf8");
  assert.doesNotMatch(src("ride.mjs"), /\bfetch\(|XMLHttpRequest|\bdocument\.|\bwindow\.|localStorage|sessionStorage|setTimeout|setInterval|Date\.now|from "three"|https?:\/\//);
  const panel = src("ride-panel.mjs");
  assert.doesNotMatch(panel, /\bfetch\(|XMLHttpRequest|localStorage|sessionStorage|history\.|location\.|ctx\.save\(|ctx\.state\.[xy]\s*=|ctx\.state\.heading\s*=/);
  // Feed text reaches the panel as text, and the card escapes it.
  assert.doesNotMatch(panel, /\.innerHTML\s*=/);
  assert.match(panel, /esc\(head\)/);
  // The board offers Ride only through its rideable check.
  assert.match(src("board.mjs"), /const v = rideable\(row\.tripId\);\n\s+if \(v\) \{/);
});

// ---------- #here: start where the visitor is ----------
import {askPosition, hereTarget, HERE_NOTICES} from "./src/here.mjs";
import {unproject as hereUnproject} from "./src/vehicles.mjs";

test("#here lands a fix inside the drawn tiles and refuses one outside", () => {
  const area = new Set(manifest.tiles.map(t => tileKey(...t.tile)));
  const sq = manifest.places.find(p => p.key === "medford-square");
  const [lon, lat] = hereUnproject(sq.point[0] / 10, sq.point[1] / 10);
  const at = hereTarget(lon, lat, area);
  assert.ok(!at.outside);
  assert.ok(Math.hypot(at.x - sq.point[0] / 10, at.y - sq.point[1] / 10) < 0.5);
  assert.deepEqual(hereTarget(-71.0589, 42.3601, area), {outside: true}); // Boston City Hall
  assert.deepEqual(hereTarget(NaN, 42.4, area), {outside: true});
});

test("#here reports a refusal, a missing API and a fix", async () => {
  assert.deepEqual(await askPosition(null), {error: "unavailable"});
  assert.deepEqual(await askPosition({getCurrentPosition: (ok, no) => no({code: 1})}), {error: "denied"});
  assert.deepEqual(await askPosition({getCurrentPosition: (ok, no) => no({code: 3})}), {error: "unavailable"});
  assert.deepEqual(await askPosition({getCurrentPosition: ok => ok({coords: {longitude: -71.1, latitude: 42.42}})}),
    {lon: -71.1, lat: 42.42});
  for (const k of ["outside", "denied", "unavailable"]) assert.ok(HERE_NOTICES[k].includes("Medford Square"));
});

// ---------- sound effects (sound.mjs on viewer/street-sound.mjs) ----------
import {CLIP_BASE, RATE, birdKind, createSound, edgeIndex, footfalls} from "./src/sound.mjs";
import {CLIP_FILES, SFX_KEY} from "../../viewer/street-sound.mjs";

// A fake AudioContext as in viewer/street-sound.test.mjs: every node exists, nothing makes sound.
function fakeAudio() {
  const made = {contexts: 0, nodes: 0};
  const param = (value = 0) => ({value, setTargetAtTime(v) {
    if (!Number.isFinite(v)) throw new TypeError("non-finite");
    this.value = v;
  }, setValueAtTime(v) {
    this.value = v;
  }, linearRampToValueAtTime(v) {
    this.value = v;
  }, exponentialRampToValueAtTime(v) {
    this.value = v;
  }});
  const params = ["gain", "frequency", "Q", "pan", "playbackRate", "threshold", "ratio", "positionX", "positionY", "positionZ"];
  function node(kind) {
    made.nodes++;
    const out = {kind, connect: next => next, start() {}, stop() {}, getChannelData: () => new Float32Array(16)};
    for (const p of params) out[p] = param(p === "gain" || p === "playbackRate" ? 1 : 0);
    return out;
  }
  class Ctx {
    constructor() {
      made.contexts++;
      made.ctx = this;
      this.state = "suspended";
      this.currentTime = 0;
      this.sampleRate = 8;
      this.destination = node("destination");
      this.listener = node("listener");
      for (const k of ["forwardX", "forwardY", "forwardZ", "upX", "upY", "upZ"]) this.listener[k] = param();
    }
    async resume() {
      this.state = "running";
    }
    async suspend() {
      this.state = "suspended";
    }
    createBuffer() {
      return node("buffer");
    }
    createBufferSource() {
      return node("source");
    }
    async decodeAudioData() {
      return {duration: 2};
    }
  }
  for (const m of ["createGain", "createBiquadFilter", "createStereoPanner", "createPanner", "createOscillator", "createDynamicsCompressor"])
    Ctx.prototype[m] = () => node(m.slice(6));
  const fetched = [];
  const fetch = async url => {
    fetched.push(url);
    return {ok: true, arrayBuffer: async () => new ArrayBuffer(4)};
  };
  const items = new Map();
  const storage = {getItem: k => items.get(k) ?? null, setItem: (k, v) => items.set(k, v)};
  return {made, Ctx, fetch, fetched, storage, items};
}

// The walk as the sound module sees it: a camera, the movement and life modules, the street areas.
function soundWalk({mode = "illustrated", reduced = false, on = null, life = null} = {}) {
  const audio = fakeAudio();
  if (on !== null) audio.items.set(SFX_KEY, JSON.stringify({on}));
  const handlers = {}, button = {attrs: {}, classes: new Set(), title: "", handlers: {},
    setAttribute(k, v) {
      this.attrs[k] = v;
    }, classList: {toggle: (c, yes) => (yes ? button.classes.add(c) : button.classes.delete(c))},
    addEventListener(t, fn) {
      this.handlers[t] = fn;
    }};
  const doc = {hidden: false, getElementById: id => (id === "sfx" ? button : null), addEventListener() {}};
  const win = {addEventListener: (t, fn) => (handlers[t] = fn), matchMedia: () => ({matches: reduced})};
  // A pond 100 by 100 ft east of the walker, in tenths of a foot as streets.mjs gives it.
  const pond = [[[500, -500, 1500, -500, 1500, 500, 500, 500]]];
  const heard = life || {vehicles: [{id: 1, x: 0, y: 60, yaw: Math.PI, speed: 30, bus: false}, {id: 2, x: -30, y: 0, yaw: 0, speed: 0, bus: true}],
    trains: [{id: 3, x: 200, y: 0, heading: 0, speed: 40, underground: false}], people: [{id: 4, x: 5, y: 3, speed: 4.5}]};
  const mods = {movement: {view: () => "street", riding: () => false}, life: {audible: () => heard}};
  const ctx = {state: {mode}, phone: () => false, W: {}, get: n => mods[n],
    camera: {position: {x: 0, y: 5.5, z: 0}, rotation: {y: 0}},
    data: {streets: {water: pond, pools: [], lawns: []}, nav: null}};
  const sound = createSound(ctx, {doc, win, storage: audio.storage, AudioContext: audio.Ctx, fetch: audio.fetch});
  sound.wire();
  const tap = () => handlers.click({isTrusted: true, type: "click", target: {closest: () => null, tagName: "CANVAS"}});
  return {audio, sound, ctx, button, tap, doc};
}
const settle = () => new Promise(r => setTimeout(r, 0));

test("sound: nothing is created or fetched before the first gesture, then each clip once from audio/sfx", async () => {
  const w = soundWalk();
  for (let i = 0; i < 10; i++) w.sound.frame(0.1);
  assert.equal(w.audio.made.contexts, 0);
  assert.equal(w.audio.fetched.length, 0);
  assert.equal(w.sound.stats().state, "not started");
  w.tap();
  await settle();
  await settle();
  assert.equal(w.audio.made.ctx.state, "running");
  assert.deepEqual(w.audio.fetched.sort(), CLIP_FILES.map(n => CLIP_BASE + n + ".mp3").sort());
  w.tap();
  await settle();
  assert.equal(w.audio.fetched.length, CLIP_FILES.length, "a second tap fetches nothing more");
  // The clips are where the bundle, in medford/walk/, asks for them.
  for (const n of CLIP_FILES) assert.ok(existsSync(resolve(root, "medford/walk", CLIP_BASE + n + ".mp3")), n);
});

test("sound: with Sound effects off a gesture creates and fetches nothing, and the switch keeps the choice", async () => {
  const w = soundWalk({on: false});
  assert.equal(w.button.attrs["aria-pressed"], "false");
  w.tap();
  for (let i = 0; i < 10; i++) w.sound.frame(0.1);
  await settle();
  assert.equal(w.audio.made.contexts, 0);
  assert.equal(w.audio.fetched.length, 0);
  // Switching on (a click on the switch is a gesture) starts it; off again silences, suspends and is kept.
  w.button.handlers.click();
  await settle();
  assert.equal(w.button.attrs["aria-pressed"], "true");
  assert.equal(w.audio.made.ctx.state, "running");
  w.button.handlers.click();
  assert.deepEqual(JSON.parse(w.audio.items.get(SFX_KEY)), {on: false});
  assert.equal(w.button.attrs["aria-pressed"], "false");
  assert.ok(!w.button.classes.has("on"));
  await new Promise(r => setTimeout(r, 350));
  assert.equal(w.audio.made.ctx.state, "suspended");
  const nodes = w.audio.made.nodes, updates = w.sound.stats().updates;
  for (let i = 0; i < 10; i++) w.sound.frame(0.1);
  assert.equal(w.audio.made.nodes, nodes, "no audio work while off");
  assert.equal(w.sound.stats().updates, updates);
});

test("sound: Geometry and reduced motion start nothing", async () => {
  for (const opts of [{mode: "geometry"}, {reduced: true}]) {
    const w = soundWalk(opts);
    w.tap();
    w.button.handlers.click(); // off
    w.button.handlers.click(); // on again: kept, not started
    await settle();
    assert.equal(w.audio.made.contexts, 0, JSON.stringify(opts));
    assert.equal(w.audio.fetched.length, 0);
    assert.deepEqual(JSON.parse(w.audio.items.get(SFX_KEY)), {on: true});
  }
});

test("sound: the walk's vehicles, trains and people get voices; Geometry silences them", async () => {
  const w = soundWalk();
  w.tap();
  await settle();
  await settle();
  for (let i = 0; i < 70; i++) w.sound.frame(RATE + 0.001);
  const s = w.sound.stats();
  assert.equal(s.vehicleVoices, 2);
  assert.equal(s.busVoices, 1);
  assert.equal(s.trainVoices.length, 1);
  assert.equal(s.voices, 3);
  assert.ok(s.steps > 0, "footfalls of the passer-by 6 ft off");
  assert.equal(s.birds, "goose", "water 50 ft off: geese");
  assert.ok(s.log.some(e => e.name === "slosh"), "lapping from the pond's edge");
  assert.ok(s.log.every(e => e.name !== "splash"), "standing on land: no splash");
  w.ctx.state.mode = "geometry";
  w.sound.mode();
  w.sound.frame(RATE + 0.001);
  assert.equal(w.sound.stats().voices, 0);
});

test("sound: stepping into mapped water away from any street splashes once", async () => {
  const w = soundWalk({life: {vehicles: [], trains: [], people: []}});
  w.tap();
  await settle();
  w.sound.frame(RATE + 0.001);
  w.ctx.camera.position.x = 100; // into the pond
  for (let i = 0; i < 5; i++) w.sound.frame(RATE + 0.001);
  assert.equal(w.sound.stats().log.filter(e => e.name === "splash").length, 1);
  assert.ok(w.sound.stats().wet);
});

test("sound: birds by setting, edges of mapped areas and footfalls by stride", () => {
  assert.equal(birdKind(true, true), "goose");
  assert.equal(birdKind(false, true), "song");
  assert.equal(birdKind(false, false), "crow");
  assert.equal(birdKind(false, true, true, () => 0.2), "goose", "now and then a goose over the Fells");
  assert.equal(birdKind(false, true, true, () => 0.5), "song");
  const pond = edgeIndex([[[500, -500, 1500, -500, 1500, 500, 500, 500]]]);
  const near = pond.near(0, 0, 100);
  assert.deepEqual([near.x, near.y, near.d, near.inside], [50, 0, 50, false]);
  assert.equal(pond.near(0, 0, 40), null);
  assert.equal(pond.area(near.k), 10000);
  assert.equal(pond.at(100, 0), 0);
  assert.equal(pond.at(0, 0), -1);
  assert.deepEqual(pond.around(0, 0, 60), [0]);
  assert.deepEqual(pond.around(0, 0, 40), []);
  assert.deepEqual(pond.around(100, 0, 1), [0], "inside, far from an edge");
  assert.equal(pond.near(100, 0, 100).inside, true);
  assert.equal(pond.near(100, 0, 10).d, 0, "in the middle, beyond reach of an edge");
  assert.equal(edgeIndex([]).near(0, 0, 100), null);
  // Holes are not water.
  const ring = edgeIndex([[[0, 0, 1000, 0, 1000, 1000, 0, 1000], [400, 400, 600, 400, 600, 600, 400, 600]]]);
  assert.equal(ring.inside(50, 50), false);
  assert.equal(ring.inside(20, 20), true);
  // A walker at 5 ft/s steps every half second; one beyond reach or standing is not heard.
  const phase = new Map(), people = [{id: 1, x: 3, y: 0, speed: 5}, {id: 2, x: 90, y: 0, speed: 5}, {id: 3, x: 2, y: 2, speed: 0}];
  let steps = 0;
  for (let i = 0; i < 20; i++) steps += footfalls(people, 0, 0, 0.1, phase).length;
  assert.equal(steps, 4);
  assert.deepEqual([...phase.keys()], [1]);
  footfalls([], 0, 0, 0.1, phase);
  assert.equal(phase.size, 0, "those gone are forgotten");
});

test("sound: the switch sits beside the controls and the Sources panel cites the clips", () => {
  const page = readFileSync(resolve(root, "medford/walk/index.html"), "utf8");
  assert.match(page, /<button id="sfx" type="button"[^>]* aria-pressed="true" aria-label="Sound effects"/);
  assert.ok(page.indexOf('id="sfx"') > page.indexOf('id="style"') && page.indexOf('id="sfx"') < page.indexOf('id="display"'));
  const ui = readFileSync(resolve(root, "medford/walk/src/ui.mjs"), "utf8");
  assert.match(ui, /SFX_SOURCES = "\.\.\/\.\.\/audio\/sfx\/SOURCES\.md"/);
  assert.ok(existsSync(resolve(root, "medford/walk", "../../audio/sfx/SOURCES.md")));
  assert.match(ui, /AI-generated clips/);
});

test("a bus turns a square corner in a curve: the rear axle trails the front", () => {
  const {measure, trailAxle} = lifeStreets;
  // North 200 ft, then east 200 ft.
  const line = measure([0, 0, 0, 200, 200, 200]);
  const base = 25.45;
  let rear = null, prev = null, worst = 0, cut = 0;
  for (let s = 40; s <= 360; s += 1) {
    const a = trailAxle(line, s, rear, base);
    assert.ok(Math.abs(Math.hypot(a.front.x - a.rear.x, a.front.y - a.rear.y) - base) < 1e-6, "a wheelbase apart");
    if (prev !== null) worst = Math.max(worst, Math.abs(a.heading - prev));
    cut = Math.max(cut, Math.min(200 - a.rear.y, a.rear.x));
    prev = a.heading;
    rear = a.rear;
  }
  // The old pose swung ~90° over 32 ft at the vertex; trailing, no foot of travel turns more than ~2.5°.
  assert.ok(worst < 0.045, "heading turns gradually, " + worst);
  assert.ok(cut > 3, "the rear cuts inside the corner");
  assert.ok(Math.abs(prev - Math.PI / 2) < 0.01, "and ends heading east");
  // A jump along the route sets the rear straight back on the line.
  const j = trailAxle(line, 120, {x: 0, y: 300}, base);
  assert.deepEqual([j.rear.x, +j.rear.y.toFixed(3)], [0, +(120 - base).toFixed(3)]);
});

test("no car parks in a bus's lane: busLane finds a body that would overlap one", () => {
  const {measure, busLane} = lifeStreets;
  // A bus line running north along x = 0; buses drive 5.5 ft to its right (east), 4.25 ft either side.
  const hit = busLane([measure([0, 0, 0, 400])], 5.5, 4.25);
  assert.equal(hit(11, 200, 3.6), true, "a car at the east kerb of a narrow street is in the way");
  assert.equal(hit(14, 200, 3.6), false, "one farther out clears the bus");
  assert.equal(hit(-9, 200, 3.6), false, "the other side is the other direction's lane, not this one");
  assert.equal(hit(5.5, 450, 3.6), false, "past the line's end");
});

// ---------- People: the Rocketbox avatars (src/avatars.mjs, avatars/) ----------

const castDoc = json("medford/walk/avatars/cast.json");
test("avatars: every cast member's file is the one the build recorded, with its licence beside it", () => {
  const sources = json("medford/walk/avatars/sources.json");
  const digest = f => createHash("sha256").update(readFileSync(resolve(root, "medford/walk/avatars", f))).digest("hex");
  assert.equal(sources.commit, castDoc.avatars.commit, "built from the pinned Rocketbox commit");
  assert.match(castDoc.avatars.commit, /^[0-9a-f]{40}$/);
  assert.equal(new Set(castDoc.people.map(p => p.id)).size, castDoc.people.length, "no id twice");
  for (const who of castDoc.people) {
    const out = sources.avatars[who.id] && sources.avatars[who.id].output;
    assert.ok(out, who.id + " is in sources.json");
    assert.equal(out.file, who.id + ".glb");
    assert.equal(digest(out.file), out.sha256, out.file);
    assert.ok(Object.keys(sources.avatars[who.id].inputs).every(k => k.startsWith(castDoc.avatars.root + "/" + who.from + "/")), who.id + " inputs are its own");
  }
  for (const age of ["adult", "child"]) assert.ok(castDoc.people.some(p => p.age === age), "the cast has a " + age);
  for (const who of castDoc.people) assert.ok(who.share === undefined || (who.share > 0 && who.share <= 1), who.id + " share");
  assert.ok(!castDoc.people.some(p => /^military_/.test(p.id)), "nobody carrying a rifle is in the cast");
  assert.ok(castDoc.people.filter(p => p.runs).length >= 3, "there are people dressed to run");
  // Swimwear is worn at a beach only: those two are dealt to a beach and nobody else is, and none runs.
  const beach = castDoc.people.filter(p => p.at === "beach").map(p => p.id).sort();
  assert.deepEqual(beach, ["sports_female_01", "sports_male_01"]);
  // People dressed for a building site are kept for a work zone: a place the City's permit records show
  // street work at (data/medford/permits).
  const site = castDoc.people.filter(p => p.at === "workzone").map(p => p.id);
  assert.deepEqual(site, castDoc.people.filter(p => /^construction_/.test(p.id)).map(p => p.id));
  assert.equal(site.length, 9);
  assert.ok(castDoc.people.every(p => p.at === undefined || (["beach", "workzone"].includes(p.at) && !p.runs)), "a place is one the Walk knows, and nobody dressed for one jogs");
  const avatarsSrc = readFileSync(resolve(root, "medford/walk/src/avatars.mjs"), "utf8"), lifeSrc = readFileSync(resolve(root, "medford/walk/src/life.mjs"), "utf8");
  assert.match(avatarsSrc, /\(e\.at \?\? null\) === at/, "the cast is dealt by place");
  assert.equal((lifeSrc.match(/cast\.want\([^)]*"beach"\)/g) || []).length, 1, "only the beach asks for beach wear");
  assert.match(lifeSrc, /cast\.want\(a\.kind, a\.pid, doubles\(x, y, a\)\) \?\? cast\.want\(a\.kind, a\.pid, null\)/, "the street never does");
  // Every zone is a permit in the list that this project read as street work, at a place inside the city's extent.
  const zones = json("data/medford/permits/workzones.json"), permitRows = readFileSync(resolve(root, "data/medford/permits/street-work.csv"), "utf8").trim().split("\n").slice(1).map(l => l.split(","));
  assert.equal(permitRows.length, zones.permits);
  const street = new Map(permitRows.map(r => [r[0], r]));
  assert.ok(zones.zones.length > 0 && zones.active_days > 0);
  for (const z of zones.zones) {
    assert.ok(Math.abs(z.x) < 20000 && Math.abs(z.y) < 20000, z.address);
    for (const q of z.permits) {
      assert.equal(street.get(q.permit)?.at(-1), "yes", q.permit + " is read as street work");
      assert.equal(street.get(q.permit)[5], q.issued);
    }
  }
  const placed = zones.zones.flatMap(z => z.permits).length;
  assert.equal(placed + zones.unplaced.length, permitRows.filter(r => r.at(-1) === "yes").length, "a permit is placed or listed as unplaced, never dropped");
  assert.match(lifeSrc, /data\/medford\/permits\/workzones\.json/);
  const licence = readFileSync(resolve(root, "medford/walk/avatars/LICENSE-ROCKETBOX.md"), "utf8");
  assert.match(licence, /MIT License/);
  assert.match(licence, /Copyright \(c\) 2020 Microsoft/);
  assert.ok(licence.includes(castDoc.avatars.commit));
  const readme = readFileSync(resolve(root, "medford/walk/avatars/README.md"), "utf8");
  for (const text of [castDoc.avatars.commit, castDoc.moves.sha256, "CC0", "MIT", castDoc.moves.page, castDoc.avatars.repository])
    assert.ok(readme.includes(text), "the README names " + text);
});

test("avatars: Simple is the default, and the menu, the notes and the credits say what the choice is", () => {
  const html = readFileSync(resolve(root, "medford/walk/index.html"), "utf8");
  const select = html.match(/<select id="peopleDetail">([\s\S]*?)<\/select>/)[1];
  assert.deepEqual([...select.matchAll(/value="(\w+)"/g)].map(m => m[1]), ["simple", "avatars"], "Simple is first, so it is what a new visitor gets");
  assert.ok(html.indexOf('id="peopleDetail"') > html.indexOf('<details id="display"'), "inside the Display menu");
  const app = readFileSync(resolve(root, "medford/walk/src/app.mjs"), "utf8");
  assert.match(app, /medfordWalk\.people/);
  // The two kinds are never drawn together: no built-in figure stands in for an avatar.
  const life = readFileSync(resolve(root, "medford/walk/src/life.mjs"), "utf8");
  assert.match(life, /a\.hidden = avatarsOn\(\) && !made/);
  assert.match(life, /a\.actor\.visible = !a\.hidden/);
  assert.match(life, /!avatarsOn\(\) \? "wheelchair"/);
  const ui = readFileSync(resolve(root, "medford/walk/src/ui.mjs"), "utf8");
  assert.match(ui, /Microsoft Rocketbox, MIT/);
  assert.match(ui, /Quaternius.*CC0/);
});

const avatarsMod = THREE ? await import("./src/avatars.mjs") : null;
test("avatars: every moment plays a clip the build keeps, and the gait follows the ground speed", {skip: !THREE && "three is not installed"}, () => {
  const {MOMENTS, gait, EASE} = avatarsMod;
  for (const name of Object.keys(EASE)) assert.ok(castDoc.moves.clips.includes(name), name + " is a clip the build keeps");
  assert.ok(EASE.Walk_Loop.armsIn > 0 && EASE.Walk_Loop.openHands > 0, "a walker's arms hang at their sides with open hands");
  for (const [name, m] of Object.entries(MOMENTS)) {
    assert.ok(castDoc.moves.clips.includes(m.clip), name + " plays " + m.clip);
    if (m.seconds) assert.ok(m.seconds[0] > 0 && m.seconds[1] >= m.seconds[0], name);
  }
  assert.ok(Object.values(MOMENTS).some(m => m.share > 0));
  // The measured clips: a 0.98 m/s walk and a 6.0 m/s jog (viewer/retarget.test.mjs measures them).
  const walk = {speed: 0.98, duration: 1.2}, jog = {speed: 6, duration: 0.7};
  assert.deepEqual(gait(0.98, walk, jog), {r: 0, cycle: 1.2}, "at the clip's own pace the walk plays as recorded");
  assert.equal(gait(1.2, walk, jog).r, 0, "a brisk walk is still a walk");
  assert.ok(gait(1.2, walk, jog).cycle < 1.2, "with quicker steps");
  assert.ok(Math.abs(gait(0.2, walk, jog).cycle - 1.2 / 0.6) < 1e-9, "a crawl is never slower than 0.6 of the clip");
  const mixed = gait(3, walk, jog);
  assert.ok(mixed.r > 0 && mixed.r < 1, "between them the two are mixed");
  assert.equal(gait(6, walk, jog).r, 1, "at the jog's pace it is all jog");
  assert.ok(Math.abs(gait(6, walk, jog).cycle - 0.7) < 1e-9);
  assert.ok(gait(1, walk, jog, true).r >= 0.34, "a runner keeps a third of the jog at any pace");
  let last = Infinity;
  for (let u = 0.6; u <= 7; u += 0.2) {
    const c = gait(u, walk, jog).cycle;
    assert.ok(c > 0.3 && c <= last + 0.35, "steps do not lurch between paces, at " + u.toFixed(1) + " m/s");
    last = c;
  }
});

// --- Live Medford (light.mjs): the shared Cambridge weather watcher, unchanged ---
import {LOOKS, sourceNote} from "./src/light.mjs";
import * as liveWeather from "../../viewer/live-weather.js";
import * as sharedRain from "../../viewer/rain.js";

test("Live Medford is offered last in the Light list and is not the default", () => {
  assert.deepEqual(LOOKS.at(-1), ["live", "Live Medford"]);
  assert.equal(LOOKS[0][0], "springAfterRain");
  assert.equal(writeState({mode: "illustrated", city: true, light: "live", x: 0, y: 0, heading: 0}), "?light=live#0.0,0.0,0");
});

test("the shared weather and rain modules still export what Live Medford uses", () => {
  assert.equal(typeof liveWeather.watchLiveWeather, "function");
  assert.equal(typeof sharedRain.precipitation, "function");
  // The look the watcher hands over carries what light.mjs reads.
  const look = liveWeather.resolveLiveLook(liveWeather.solarPosition(new Date(Date.UTC(2026, 0, 15, 17))),
    {wet: true, precipitation: "snow", wind: [1, 2], cloudCover: 100, summary: "Snow"});
  assert.equal(look.name, "rain");
  assert.equal(look.precipitation, "snow");
  assert.deepEqual(look.wind, [1, 2]);
  assert.equal(look.nightFactor, 0);
  assert.equal(liveWeather.liveStatus(new Date(), null), "Solar time only (weather offline)");
});

test("the status line says where a reading came from", () => {
  assert.match(sourceNote("NWS KBOS"), /Boston Logan.*not in Medford/);
  assert.match(sourceNote("Open-Meteo"), /estimate for Cambridge/);
  assert.match(sourceNote(undefined), /Sun position only/);
  for (const s of ["NWS KBOS", "Open-Meteo"]) assert.match(sourceNote(s), /illustration/);
});

// ---------- the full map (fullmap.mjs) ----------

test("the full map chooses the nearest street, and a named one over a nearer driveway within a finger", () => {
  const paths = [["High Street", [0, 0, 1000, 0]], [null, [0, 200, 1000, 200]]]; // tenths of a foot
  assert.deepEqual(nearestStreet(paths, 50, 3), {name: "High Street", x: 50, y: 0, d: 3});
  assert.equal(nearestStreet(paths, 50, 18).name, null);
  assert.equal(nearestStreet(paths, 50, 18, 20).name, "High Street");
  assert.deepEqual([nearestStreet(paths, 140, 0).x, nearestStreet(paths, 140, 0).d], [100, 40]); // held at the street's end
  assert.equal(nearestStreet([], 0, 0), null);
});

test("the full map's outline file has every structure of the walk tiles, each corner within a foot", () => {
  const doc = gz("data/medford/walk/map/outlines.json.gz"), rings = outlineRings(doc);
  assert.equal(doc.structures + doc.left_out_small, manifest.massgis.footprints.count);
  assert.ok(rings.every(r => r.length >= 6 && r.length % 2 === 0));
  // The tiles are written in the manifest's order, so the first tile's outlines come first.
  const first = gz("data/medford/walk/" + manifest.tiles[0].file).b.flatMap(b => b[5].flat());
  first.forEach((ring, n) => {
    for (let k = 0; k < rings[n].length; k += 2) {
      let d = Infinity;
      for (let j = 0; j < ring.length; j += 2) d = Math.min(d, Math.hypot(ring[j] / 10 - rings[n][k], ring[j + 1] / 10 - rings[n][k + 1]));
      assert.ok(d < 1, `ring ${n}: ${d} ft`);
    }
  });
});

test("the round map is a button that opens the full map, and every control of it is on the page", () => {
  const page = readFileSync(resolve(root, "medford/walk/index.html"), "utf8");
  assert.match(page, /<button id="map" type="button" aria-haspopup="dialog"/);
  assert.match(page, /<dialog id="fullMap" aria-labelledby="mapTitle">/);
  const source = readFileSync(resolve(root, "medford/walk/src/fullmap.mjs"), "utf8");
  for (const [, id] of source.matchAll(/\$\("#(\w+)"\)/g)) assert.ok(page.includes(`id="${id}"`), id);
});
