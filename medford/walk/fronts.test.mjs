// node --test medford/walk/fronts.test.mjs
// Illustrated fronts (src/fronts.mjs, src/shell.mjs, src/relief.mjs) against the committed Medford data.
// The scene tests need three from viewer/node_modules (npm ci --prefix viewer) and skip without it.
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync, readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {dirname, resolve} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";
import {parseHeights, terrain, tileKey, tileOf} from "./src/geo.mjs";
import {boxOf, buildingMeshes, illustrationsIn} from "./src/meshes.mjs";
import {STYLES} from "./src/style.mjs";
import {bays, frontsTable, orientedBox, outlines, plan, streetIndex, frontWall, facing, levelZ, storeyH, COMMERCIAL,
  frontSegments, segBays, SEG_INSET, matchSigns, signRoom, streetWalls, TRADES, ABBREV, tradeOf, tradeSegment,
  boardText, coveredBays, groundAlong, wallRows} from "./src/fronts.mjs";
import {streetSection} from "./src/streets.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const json = p => JSON.parse(readFileSync(resolve(root, p), "utf8"));
const gz = p => JSON.parse(gunzipSync(readFileSync(resolve(root, p))).toString("utf8"));
const manifest = json("data/medford/walk/manifest.json");
const ground = terrain(json("data/medford/layers/terrain.json"));
const fronts = frontsTable(gz("data/medford/walk/fronts/fronts.json.gz"));
const heights = manifest.city ? parseHeights(readFileSync(resolve(root, manifest.city.heights.path), "utf8")) : null;
const square = manifest.places.find(p => p.key === "medford-square");
const tileAt = (x, y) => {
  const e = manifest.tiles.find(t => tileKey(...t.tile) === tileKey(...tileOf(x, y)));
  return gz("data/medford/walk/" + e.file);
};
const tiles = [tileAt(square.point[0] / 10, square.point[1] / 10), tileAt(1032, 197)];
const all = tiles.flatMap(t => t.b);
const threePath = resolve(root, "viewer/node_modules/three/build/three.module.js");
const THREE = existsSync(threePath) ? await import(pathToFileURL(threePath)) : null;

test("every structure has its rank 1 parcel's assessor fields", () => {
  for (const b of all) {
    const f = fronts.get(b[0]);
    assert.ok(f, "row " + b[0]);
    assert.match(f.loc, /^[FM]_/);
    assert.ok(["house", "threedecker", "apartment", "shop", "office", "industrial", "civic", "outbuilding", "other"].includes(f.front));
  }
});

test("outlines are counter-clockwise and the oriented box holds them", () => {
  for (const b of all.slice(0, 300)) {
    const [s] = outlines(b);
    if (!s) continue;
    let a = 0;
    for (let i = 0, j = s.pts.length - 1; i < s.pts.length; j = i++) a += s.pts[j][0] * s.pts[i][1] - s.pts[i][0] * s.pts[j][1];
    assert.ok(a > 0);
    const o = orientedBox(s.pts, s.area);
    assert.ok(o.L >= o.W && o.fill > 0 && o.fill <= 1.0001);
    for (const [x, y] of s.pts) {
      const u = (x - o.cx) * o.ax + (y - o.cy) * o.ay, v = -(x - o.cx) * o.ay + (y - o.cy) * o.ax;
      assert.ok(Math.abs(u) <= o.L + 1e-6 && Math.abs(v) <= o.W + 1e-6);
    }
  }
});

test("a roof is fitted inside the recorded height and walls carry whole storeys", {skip: !heights && "no City heights"}, () => {
  let pitched = 0, planned = 0;
  for (const b of all) {
    const box = boxOf(b, heights, ground.height);
    const p = plan(b, box, fronts.get(b[0]), ground.height);
    if (!p) continue;
    planned++;
    if (box.height !== null) {
      assert.ok(p.top <= box.top + 1e-6, "row " + b[0]);
      assert.equal(p.drawnFrom, 0);
    }
    assert.ok(p.eave <= p.top + 1e-6 && p.levels >= 1 && p.storey >= 6 && p.storey <= 15, "row " + b[0]);
    for (const w of p.walls) assert.ok(Math.max(w.z0, w.z1) <= p.top + 1e-6 && Math.min(w.z0, w.z1) >= p.eave - 1e-6);
    if (p.roof.form !== "flat") {
      pitched++;
      assert.ok(p.eave - p.floor >= 7.5 - 1e-6);
      // Each gable wall lies on one side of the ridge, so its top is a straight line.
      const {cx, cy, ax, ay} = p.roof.box;
      for (const w of p.roof.form === "gable" ? p.walls : []) {
        const s0 = -(w.x0 - cx) * ay + (w.y0 - cy) * ax, s1 = -(w.x1 - cx) * ay + (w.y1 - cy) * ax;
        assert.ok(Math.min(Math.abs(s0), Math.abs(s1)) <= 0.051 || s0 * s1 > 0, "a wall crosses the ridge");
      }
    }
  }
  assert.ok(planned > all.length * 0.8 && pitched > 50, `${planned} planned, ${pitched} pitched`);
});

test("storeys stack to the wall height, and a shop or office has the tallest ground storey", () => {
  let shops = 0;
  for (const b of all) {
    const p = plan(b, boxOf(b, heights, ground.height), fronts.get(b[0]), ground.height);
    if (!p) continue;
    assert.ok(Math.abs(levelZ(p, p.levels) - p.wallH) < 1e-6, "row " + b[0]);
    for (let l = 0; l < p.levels; l++) assert.ok(storeyH(p, l) >= 6, "row " + b[0]);
    if (COMMERCIAL.has(p.cls) && p.levels > 1) {
      shops++;
      assert.ok(p.ground >= p.storey - 1e-6 && p.storey >= 8.5 - 1e-6, "row " + b[0]);
    }
  }
  assert.ok(shops > 0);
});

test("a curved run of short walls carries one window rhythm round the curve", () => {
  // A 60 by 40 ft block with a rounded east end of 12 short facets.
  const r = [0, 0, 600, 0];
  for (let i = 1; i < 12; i++) {
    const a = -Math.PI / 2 + Math.PI * i / 12;
    r.push(Math.round(600 + 200 * Math.cos(a)), Math.round(200 + 200 * Math.sin(a)));
  }
  r.push(600, 400, 0, 400, 0, 0);
  const b = [2, "y", "", "", "", [[r]]];
  const p = plan(b, {base: 0, top: 30, height: 30}, {main: true, stories: 2, front: "shop", style: "Mixed Use Comm"}, () => 0);
  const facets = p.walls.filter(w => w.facet);
  assert.ok(facets.length >= 10, facets.length + " facets");
  const total = facets[0].run[1];
  assert.ok(Math.abs(facets.reduce((a, w) => a + w.len, 0) - total) < 1e-6);
  for (const w of facets) assert.ok(w.body && w.run[0] + w.len <= total + 1e-6);
  assert.ok(Math.abs(bays(facets[3]).n * bays(facets[3]).slot - total) < 1e-6);
});

test("with no recorded height only a parcel's largest structure is raised, from its assessor storeys", () => {
  let raised = 0, sheds = 0;
  for (const b of all) {
    const box = boxOf(b, null, ground.height);
    assert.equal(box.height, null);
    const info = fronts.get(b[0]);
    const p = plan(b, box, info, ground.height);
    if (!p) continue;
    if (p.shed) {
      // A small outbuilding with no storeys: one low storey under a roof, labelled as illustration.
      sheds++;
      assert.ok(!(info && info.main && info.stories > 0) && p.cls === "outbuilding" && p.area <= 900);
      assert.equal(p.levels, 1);
      assert.ok(p.top - p.floor <= 14 && p.walls.every(w => !w.body));
      continue;
    }
    raised++;
    assert.ok(info.main && info.stories > 0);
    assert.equal(p.drawnFrom, info.stories);
  }
  assert.ok(raised > 0 && sheds > 0);
});

test("a front door or shopfront goes on a wall that faces a mapped street", () => {
  const index = streetIndex([["Test St", [0, -200, 2000, -200], 0, 1, 2]]);
  const b = [1, "x", "", "", "", [[[0, 0, 400, 0, 400, 300, 0, 300, 0, 0]]]];
  const p = plan(b, {base: 0, top: 30, height: 30}, {main: true, stories: 2, front: "house", style: "Col/Garr/Tudor"}, () => 0);
  const k = frontWall(p, index);
  assert.ok(k >= 0);
  assert.ok(p.walls[k].ny < -0.99, "the south wall faces the street to the south");
  assert.ok(facing(index, p.walls[k]).d < 25);
  const {n, slot, inset} = bays(p.walls[k]);
  assert.ok(n >= 4 && Math.abs(n * slot + 2 * inset - p.walls[k].len) < 1e-9);
});

test("every street wall in the city meets the ground in front of it", {skip: !heights && "no City heights"}, () => {
  const read = p => p.endsWith(".gz") ? gz(p) : json(p), raw = {};
  for (const r of manifest.osm.layers) if (r.key !== "boundary") raw["osm:" + r.key] = read(r.path).features;
  for (const r of manifest.city.layers) raw["city:" + r.key] = read(r.path).features;
  const index = streetIndex(streetSection(raw, []).paths), z = ground.surface;
  let shopfronts = 0, walls = 0;
  for (const {file} of manifest.tiles)
    for (const b of gz("data/medford/walk/" + file).b) {
      const p = plan(b, boxOf(b, heights, z), fronts.get(b[0]), z, index);
      if (!p || p.shed) continue;
      p.front = frontWall(p, index);
      const shops = COMMERCIAL.has(p.cls) || p.trade?.front ? streetWalls(p, index).filter(k => p.walls[k].len >= 8) : [];
      p.walls.forEach((w, k) => {
        if (!w.body || w.facet) return;
        if (shops.includes(k)) {
          for (const s of frontSegments(p, w, k)) {
            if (s.shut) continue;
            const up = groundAlong(z, w, s.u0, s.u1) - s.floor;
            assert.ok(up <= 1 && up >= -6, `row ${b[0]}: a shopfront is ${up.toFixed(1)} ft under the ground`);
            shopfronts++;
          }
          return;
        }
        const {n, slot, inset} = bays(w), {foot, rows} = wallRows(p, w), street = facing(index, w);
        for (const r of rows)
          coveredBays(p, w, r.z).forEach((covered, i) => assert.ok(covered || i >= n ||
            groundAlong(z, w, inset + slot * i, inset + slot * (i + 1)) - r.z <= 3.5, `row ${b[0]}: a window is under the ground`));
        if (p.look.kind !== "wood" && (k === p.front || (street && street.d < 60)))
          assert.ok(foot - groundAlong(z, w) <= 6, `row ${b[0]}: tall blank wall under the first windows`);
        walls++;
      });
    }
  assert.ok(shopfronts > 1000 && walls > 10000, `${shopfronts} shopfronts, ${walls} walls`);
});

test("a short wall gets no window sliver: whole bays with an end margin, or none", () => {
  for (const len of [3, 4, 5, 5.5, 6, 9, 12, 13, 40]) {
    const {n, slot, inset} = bays({len});
    assert.ok(Math.abs(n * slot + 2 * inset - len) < 1e-9 || (n === 0 && slot === len));
    if (n) assert.ok(slot >= 4.4 / 1.5 && inset >= 0.5, "len " + len);
  }
  assert.equal(bays({len: 4}).n, 0);
});

test("a shop street wall is a row of storefront buildings that covers it end to end", () => {
  let rows = 0, varied = 0;
  for (const b of all) {
    const box = boxOf(b, heights, ground.height);
    const p = plan(b, box, fronts.get(b[0]), ground.height);
    if (!p || !COMMERCIAL.has(p.cls)) continue;
    p.walls.forEach((w, wi) => {
      if (!w.body || w.len < 34) return;
      const segs = frontSegments(p, w, wi);
      assert.equal(segs[0].u0, 0);
      assert.ok(Math.abs(segs.at(-1).u1 - w.len) < 1e-9);
      for (let i = 1; i < segs.length; i++) assert.equal(segs[i].u0, segs[i - 1].u1);
      for (const sg of segs) {
        assert.ok(sg.u1 - sg.u0 > 12, "segments are storefront wide");
        const {n, slot} = segBays(sg);
        assert.ok(Math.abs(n * slot + 2 * SEG_INSET - (sg.u1 - sg.u0)) < 1e-9);
      }
      rows++;
      if (new Set(segs.map(sg => sg.wall + sg.accent + sg.cornice)).size > 1) varied++;
    });
  }
  assert.ok(rows > 5 && varied / rows > 0.6, `${varied} of ${rows} rows vary`);
});

test("a sign board shows only a name recorded in OpenStreetMap, on the nearest shop front", () => {
  const doc = gz("data/medford/walk/fronts/signs.json.gz");
  assert.match(doc.attribution, /OpenStreetMap contributors/);
  const index = streetIndex([["Test St", [0, -200, 2000, -200], 0, 1, 2]]);
  const b = [1, "x", "", "", "", [[[0, 0, 900, 0, 900, 400, 0, 400, 0, 0]]]];
  const p = plan(b, {base: 0, top: 30, height: 30}, {main: true, stories: 2, front: "shop", style: "Store"}, () => 0);
  p.shopWalls = streetWalls(p, index);
  assert.ok(p.shopWalls.length);
  const far = [[450, 9000, "Far Away", "shop=bakery", "node/2"]];
  const near = [[150, -100, "Corner Cafe", "amenity=cafe", "node/1"], [200, -150, "Second", "shop=florist", "node/3"]];
  assert.equal(matchSigns([p], far), 0);
  assert.equal(p.signs.size, 0);
  assert.equal(matchSigns([p], near), 1, "one name per segment, the nearest");
  assert.equal([...p.signs.values()][0].name, "Corner Cafe");
  assert.equal(signRoom("amenity=cafe"), 0);
  assert.equal(signRoom("amenity=bank"), 2);
  assert.equal(signRoom("shop=florist"), 1);
});

test("shops vary their window display, a wide shop has its own door, and the glass hooks the shared room shader", {skip: !THREE && "three is not installed"}, async () => {
  const {shopDisplay} = await import("./src/relief.mjs");
  const shows = new Set(), kinds = new Set();
  for (let i = 0; i < 200; i++) {
    const [kind, show] = shopDisplay(null, (i * 2654435761) >>> 0, "shop");
    kinds.add(kind);
    shows.add(kind + ":" + show);
  }
  assert.ok(shows.size >= 6 && kinds.size >= 2, `${shows.size} displays`);
  assert.deepEqual(shopDisplay({tag: "shop=florist"}, 1, "shop")[1], 1);
  assert.deepEqual(shopDisplay({tag: "amenity=cafe"}, 1, "shop")[1], 3);
  assert.equal(shopDisplay({tag: "office=insurance"}, 1, "shop")[0], 2);
  // The Medford glass rewrites two lines of viewer/window-sky.js; they must still be there.
  const sky = readFileSync(resolve(root, "viewer/window-sky.js"), "utf8");
  assert.ok(sky.includes("vec3 inside = ocRoom(") && sky.includes("outgoingLight = ocGlass(inside,ocN,ocEye,ocSun,ocHigh,ocLow);"));
  const walls = readFileSync(resolve(root, "medford/walk/src/walls.mjs"), "utf8");
  assert.ok(walls.includes('"vec3 inside = mfRoom("') && walls.includes("mfGlass(inside,ocN,ocEye,vRoom,vRay,vAt)"));
  // A storefront building with room for it gets an entry bay of its own: count wide segments.
  let wide = 0, segs = 0;
  for (const b of all) {
    const box = boxOf(b, heights, ground.height);
    const p = plan(b, box, fronts.get(b[0]), ground.height);
    if (!p || !COMMERCIAL.has(p.cls)) continue;
    p.walls.forEach((w, wi) => {
      if (!w.body || w.len < 34) return;
      for (const sg of frontSegments(p, w, wi)) {
        segs++;
        if (sg.u1 - sg.u0 - 1.4 - 4.8 >= 7.4) wide++;
        assert.ok([0, 1, 2].includes(sg.crown));
      }
    });
  }
  assert.ok(segs && wide / segs > 0.8, `${wide} of ${segs} shops have their own door`);
});

test("the assessor Style steers the storefront kind, and a board word is that Style, never an invented name", async () => {
  const {shopDisplay} = await import("./src/relief.mjs").catch(() => ({}));
  const raw = gz("data/medford/walk/fronts/fronts.json.gz");
  // Every mapped Style is a value in the Medford assessor table, and its board word is read from it.
  for (const [style, t] of Object.entries(TRADES)) {
    assert.ok(raw.styles.includes(style), style + " is an assessor Style value");
    let spelled = style;
    for (const [a, b] of Object.entries(ABBREV)) spelled = spelled.replace(a, b);
    if (t.word) assert.ok(spelled.toLowerCase().includes(t.word.toLowerCase()), `${t.word} comes from ${style}`);
    assert.ok(Number.isInteger(t.show) && t.show >= -1 && t.show <= 6);
  }
  assert.equal(tradeOf("Col/Garr/Tudor"), null);
  assert.equal(tradeOf(""), null);
  // 509 Main St is a shop record whose Style is Bakery.
  const main509 = raw.parcels.find(r => /^509\s+MAIN ST$/.test(r[8] || ""));
  assert.ok(main509);
  assert.equal(raw.styles[main509[2]], "Bakery");
  assert.equal(raw.fronts[main509[6]], "shop");
  // A shop record planned with the Bakery Style: a bakery display, a warm awning, the trade on one board.
  const b = all.find(b => fronts.get(b[0])?.front === "shop" && fronts.get(b[0]).main);
  const info = {...fronts.get(b[0]), style: "Bakery"};
  const p = plan(b, boxOf(b, heights, ground.height), info, ground.height);
  assert.equal(p.trade.trade, "bakery");
  assert.equal(p.trade.style, "Bakery");
  p.front = p.walls.reduce((k, w, i) => (w.body && !w.facet && (k < 0 || w.len > p.walls[k].len) ? i : k), -1);
  p.shopWalls = [p.front];
  const seg = tradeSegment(p);
  assert.match(seg, /^\d+:\d+$/);
  assert.deepEqual(boardText(null, p.trade, true), {text: "Bakery", from: "assessor"});
  assert.equal(boardText(null, p.trade, false), null, "only one board per record carries the trade word");
  assert.deepEqual(boardText({name: "Bob's Bakery", tag: "shop=bakery"}, p.trade, true), {text: "Bob's Bakery", from: "osm"});
  assert.equal(boardText(null, tradeOf("Store"), true), null, "a Style that names no trade letters nothing");
  assert.equal(boardText(null, null, true), null);
  // The same record with a Style that names no trade keeps its seeded front and plain boards.
  const plainP = plan(b, boxOf(b, heights, ground.height), {...info, style: "Store"}, ground.height);
  assert.equal(plainP.trade, null);
  if (shopDisplay) {
    assert.deepEqual(shopDisplay(null, 12345, "shop", p.trade), [1, 6]);
    assert.deepEqual(shopDisplay(null, 12345, "shop", tradeOf("Restaurant")), [1, 3]);
    assert.equal(shopDisplay(null, 12345, "industrial", tradeOf("Serv Sta 2-bay"))[1], 0);
    // An OpenStreetMap tag that names the shop's kind still wins over the Style.
    assert.deepEqual(shopDisplay({name: "x", tag: "shop=clothes"}, 1, "shop", p.trade), [1, 2]);
  }
  // Relief letters a board only from boardText; buildings.mjs tells the inspector the Style steered it.
  const relief = readFileSync(resolve(root, "medford/walk/src/relief.mjs"), "utf8");
  assert.match(relief, /text: board\.text/);
  assert.doesNotMatch(relief, /text: sign\.name/);
  assert.match(readFileSync(resolve(root, "medford/walk/src/buildings.mjs"), "utf8"), /from the assessor Style/);
  assert.match(readFileSync(resolve(root, "medford/walk/src/walls.mjs"), "utf8"), /A bakery: bread on wood shelves/);
});

test("the shell labels every mesh and picks back to its records", {skip: !THREE && "three is not installed"}, async () => {
  const {shellMeshes} = await import("./src/shell.mjs");
  const {reliefSteps} = await import("./src/relief.mjs");
  const m = () => new THREE.MeshLambertMaterial();
  const mats = {masked: m, plain: m, roof: m(), flat: m(), trim: m(), solid: m(), glassFor: m};
  const plans = [];
  for (const b of [...tiles[0].b, ...tiles[1].b]) {
    const box = boxOf(b, heights, ground.height);
    const p = plan(b, box, fronts.get(b[0]), ground.height);
    if (!p) continue;
    // The longest body wall stands for the street wall, 40 ft from a centreline: porches, porticoes, bay
    // windows and (on shop and office records) shopfronts all get drawn.
    p.front = p.walls.reduce((k, w, i) => (w.body && !w.facet && (k < 0 || w.len > p.walls[k].len) ? i : k), -1);
    if (p.front >= 0) p.walls[p.front].streetD = 40;
    p.shopWalls = COMMERCIAL.has(p.cls) && p.front >= 0 ? [p.front] : [];
    p.record = {row: b[0]};
    plans.push(p);
  }
  const shell = shellMeshes(THREE, plans, mats, "test");
  const scene = new THREE.Scene();
  scene.add(shell);
  assert.ok(shell.children.length >= 4);
  for (const mesh of shell.children) {
    assert.equal(mesh.userData.kind, "structures");
    assert.ok(mesh.userData.illustration);
    assert.equal(mesh.userData.starts.length, plans.length);
    assert.ok(mesh.userData.starts.every((s, i, a) => !i || s >= a[i - 1]));
  }
  const near = [...plans.filter(p => p.shopWalls.length).slice(0, 12), ...plans.filter(p => p.cls === "house").slice(0, 40)];
  assert.ok(near.some(p => p.shopWalls.length));
  const gen = reliefSteps(THREE, near, {eye: [near[0].roof.box.cx, near[0].roof.box.cy], fine: 100, mats, ground: ground.height});
  let r;
  do r = gen.next();
  while (!r.done);
  scene.add(r.value);
  assert.ok(r.value.userData.counts.boxes > 0 && r.value.userData.counts.panes > 0);
  const labels = illustrationsIn(scene);
  for (const [name, label] of labels)
    assert.ok(STYLES.illustrated.illustrations.some(x => label.includes(x.split(" ")[0])), name + ": " + label);
});

test("geometry mode draws records only: no front is planned and nothing is labelled", {skip: !THREE && "three is not installed"}, () => {
  // buildings.mjs plans fronts only in Illustrated mode; Geometry mode builds buildingMeshes alone.
  const b = buildingMeshes(THREE, tiles[1], heights, ground.height, STYLES.geometry);
  const scene = new THREE.Scene();
  scene.add(b.mesh);
  if (b.outlines) scene.add(b.outlines);
  assert.deepEqual(illustrationsIn(scene), []);
  const src = readFileSync(resolve(root, "medford/walk/src/buildings.mjs"), "utf8");
  assert.match(src, /style\.name === "illustrated" && fronts/);
});
