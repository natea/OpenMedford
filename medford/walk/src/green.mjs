// Trees and greenery.
//
// Illustrated mode draws every City tree record near the walker as a tree from the Cambridge walk's
// generator (viewer/green.js): a trunk sized by the recorded diameter at breast height, branches, and
// leaf cards painted locally, with the crown habit of the recorded species (green-plan.mjs habit).
// Distance budgets follow viewer/walk.js: the nearest 85 trees (50 on a phone) get branches, the next
// 300 (150) within 520 ft (460) a crown of cards, and nothing beyond, where the fog closes. Shrubs
// line the edges of mapped parks and open space near the walker. The choice is remade when the walker
// has moved 110 ft, built a few trees a frame, and swapped in whole.
//
// Round 2: tree crowns detected in the 2021 USGS lidar (data/medford/walk/green/canopy.json.gz, built
// by medford_walk/canopy.py) fill the streets and lots the City inventory does not cover. Each is drawn
// at its recorded position, height and crown width; its habit, trunk, branches and leaves are
// illustration (the lidar holds no species). A crown the builder linked to a City tree gives that tree
// its height and width, and the City record keeps its species and trunk. Where a lidar tile is not yet
// downloaded the file has no crowns and nothing is drawn. Beyond the drawn crowns, out to 1,500 ft
// (1,000 on a phone), a far canopy of simple instanced crowns at the same recorded sizes.
//
// Fact and illustration: the position, trunk diameter and species are the City's record, and position,
// height and crown width are the lidar's; branches, leaves, crown habit of lidar trees, the stem height
// below the crown, stakes, pits and shrubs are illustration and are labelled so. Geometry mode draws the
// lidar crowns as neutral markers (a record) and no tree. A tap on a tree shows its record. With the City
// layers off the lidar crowns are still drawn (USGS public domain), and no City tree.
//
// Interface: createGreen(ctx) -> {frame(), mode(), streets(), settled(), stats(), record(i), inspect(hit)}
import {generateTreeSteps, greenery} from "../../../viewer/green.js";
import {canopyLight} from "../../../viewer/avenue-verge.mjs";
import {finishNow} from "../../../viewer/slices.mjs";
import {BUDGET, FAR, STRIDE, canopyRows, standOff, chooseShrubs, chooseTrees, farTrees, fit, gridOf, joinCanopy, mergeBatches, polygonGrid, seat, segmentGrid, treePits, treeTable, youngScale, UNRECORDED_DBH} from "./green-plan.mjs";

const CANOPY = "../../data/medford/walk/green/canopy.json.gz";

export const LABELS = {
  wood: "tree trunks and branches: City trunk diameter and lidar height as recorded; branching and the stem below the crown illustrated",
  leaves: "tree crowns: lidar height and width as recorded; leaf cards and habit (the City species' or, for lidar crowns, a broadleaf guess) illustrated",
  far: "far tree crowns: simple shapes at lidar and City positions and sizes, illustrated",
  stakes: "stakes beside young City trees, illustrated",
  foot: "mulch rings and contact shade at the foot of trees outside pits, illustrated",
  marker: "tree crowns detected in the 2021 USGS lidar: position, height and width as recorded",
  shade: "ground shade under trees, illustrated",
  shrubs: "shrubs along park edges, illustrated (no record maps them)",
  pits: "planting pits where a recorded tree stands in a mapped sidewalk, illustrated",
};

export function createGreen(ctx) {
  const {THREE, data} = ctx;
  let canopy = null, lidar = 0, marks = null, warmed = 0, warmMs = 0, compiling = false, table = [], grid = null, boxes = null, walkGrid = null, streetGrid = null, block = null, job = null, stats = null;
  const budget = () => (ctx.phone() ? BUDGET.phone : BUDGET.desktop);

  function index() {
    table = treeTable(data.trees || []);
    lidar = canopy ? joinCanopy(table, canopy, (canopyDoc && canopyDoc.city_clear) || []) : 0;
    grid = gridOf(table);
    const lawns = (data.streets && data.streets.lawns) || [];
    boxes = lawns.map(p => {
      const ring = Array.isArray(p[0]) ? p[0] : p;
      let l = Infinity, r = -Infinity, s = Infinity, n = -Infinity;
      for (let j = 0; j < ring.length; j += 2) {
        l = Math.min(l, ring[j]); r = Math.max(r, ring[j]);
        s = Math.min(s, ring[j + 1]); n = Math.max(n, ring[j + 1]);
      }
      return [l, r, s, n];
    });
    streetGrid = segmentGrid((data.streets && data.streets.paths) || []);
    walkGrid = polygonGrid((data.streets && data.streets.walks) || []);
  }

  // Planting pits: a sheet of mulch inside a granite edging, just above the sidewalk (laid 0.39 ft up).
  let mulch = null;
  function mulchSheet() {
    if (mulch || typeof document === "undefined") return mulch;
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d");
    g.fillStyle = "#3b2c20";
    g.fillRect(0, 0, 128, 128);
    let a = 1234567;
    const r = () => ((a = (a * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    for (let i = 0; i < 900; i++) {
      const l = 30 + r() * 70, w = 1 + r() * 3, h = 1 + r() * 1.5;
      g.fillStyle = `rgb(${l + 18 | 0},${l * 0.78 | 0},${l * 0.55 | 0})`;
      g.save();
      g.translate(r() * 128, r() * 128);
      g.rotate(r() * Math.PI);
      g.fillRect(-w / 2, -h / 2, w, h);
      g.restore();
    }
    mulch = new THREE.CanvasTexture(c);
    mulch.colorSpace = THREE.SRGBColorSpace;
    mulch.wrapS = mulch.wrapT = THREE.RepeatWrapping;
    mulch.userData = {shared: true};
    return mulch;
  }
  function pitMesh(pits) {
    if (!pits.length) return null;
    const pos = [], col = [], uv = [], ix = [], edge = [];
    const soil = [1, 1, 1], rim = [3.1, 3.0, 2.85];
    const quad = (x, y, ux, uy, l, w, h, c) => {
      const i = pos.length / 3, vx = -uy, vy = ux, z = data.terrain.surface(x, y) + h;
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        pos.push(x + ux * a * l / 2 + vx * b * w / 2, z, -(y + uy * a * l / 2 + vy * b * w / 2));
        uv.push((a * l) / 6, (b * w) / 6);
        col.push(...c);
      }
      ix.push(i, i + 1, i + 2, i, i + 2, i + 3);
    };
    for (const [x, y, ux, uy, l, w] of pits) {
      quad(x, y, ux, uy, l, w, 0.415, soil);
    }
    const soilCount = ix.length;
    for (const [x, y, ux, uy, l, w] of pits) quad(x, y, ux, uy, l + 0.6, w + 0.6, 0.405, rim);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(ix);
    g.computeVertexNormals();
    // Two groups: mulch, then the granite edging drawn untextured.
    g.addGroup(0, soilCount, 0);
    g.addGroup(soilCount, ix.length - soilCount, 1);
    const flat = {side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2};
    const m = new THREE.Mesh(g, [new THREE.MeshLambertMaterial({map: mulchSheet(), ...flat}),
      new THREE.MeshLambertMaterial({color: 0x9a968e, ...flat})]);
    m.name = "Tree pits";
    m.receiveShadow = true;
    m.userData.illustration = LABELS.pits;
    return m;
  }

  function release(g) {
    if (!g) return;
    ctx.world.remove(g);
    g.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      for (const m of [].concat(o.material || [])) m.dispose();
    });
  }
  function drop() {
    if (job) job.it.return();
    job = null;
    if (block) release(block.group);
    block = null;
  }

  const shadows = () => {
    const l = ctx.get("light");
    return !!(l && l.stats && l.stats().shadows);
  };

  function* build(x, y) {
    const b = budget(), cast = shadows();
    const chosen = chooseTrees(grid, x, y, b);
    // A lidar crown over a street grows from behind the sidewalk: its trunk is set back and leans to the
    // recorded crown (standOff). A crown more than 14 ft out over the street is most likely the merged
    // edge of trees on both sides; it is left to them rather than drawn on a long lean.
    const stand = new Map();
    const keep = p => {
      const t = table[p[5]];
      if (!t.lidarOnly) return true;
      if (t.stand === undefined) {
        const st = standOff(streetGrid, t.x, t.y);
        t.stand = st && Math.hypot(st[0] - t.x, st[1] - t.y) > 14 ? false : st;
      }
      if (t.stand) stand.set(p[5], t.stand);
      return t.stand !== false;
    };
    const near = chosen.near.filter(keep), distant = chosen.distant.filter(keep);
    yield;
    const lawns = (data.streets && data.streets.lawns) || [];
    const shrubs = chooseShrubs(lawns, x, y, b, boxes);
    const parts = {wood: [], leaves: [], shadows: []}, bush = {leaves: [], shadows: []};
    const add = (into, out) => {
      for (const k of Object.keys(into)) if (out[k]) into[k].push(out[k]);
    };
    // generateTreeSteps pauses only every 8 trees; a branched tree costs about half a millisecond, so
    // three at a time keeps a slice near 2 ms. Distant crowns are cheap.
    for (let i = 0; i < near.length; i += 3) {
      add(parts, finishNow(generateTreeSteps(THREE, near.slice(i, i + 3), 0, cast)));
      yield;
    }
    for (let i = 0; i < distant.length; i += 40) {
      add(parts, finishNow(generateTreeSteps(THREE, distant.slice(i, i + 40), 0, cast)));
      yield;
    }
    for (let i = 0; i < shrubs.length; i += 40) {
      add(bush, finishNow(generateTreeSteps(THREE, shrubs.slice(i, i + 40), 0, cast)));
      yield;
    }
    const ground = (px, py) => data.terrain.surface(px, py);
    const trees = {};
    for (const k of ["wood", "leaves", "shadows"]) {
      trees[k] = mergeBatches(parts[k]);
      yield;
    }
    const base = record => {
      const t = table[record], st = stand.get(record);
      const o = {x: t.x, z: -t.y, y: ground(t.x, t.y), s: t.lidarOnly ? 1 : youngScale(t.dbh > 0 ? t.dbh : UNRECORDED_DBH),
        h: t.h, w: t.w, form: t.form, clear: t.clear};
      if (!st) return o;
      // Move the whole generated tree to the trunk; the crown leans back toward the recorded top, at
      // most a third of its width, so the trunk stays upright under it.
      const dx = t.x - st[0], dy = t.y - st[1], d = Math.hypot(dx, dy), k = d > 0 ? Math.min(1, (0.33 * (t.w || 20)) / d) : 0;
      return {...o, y: ground(st[0], st[1]), shift: [st[0] - t.x, t.y - st[1]], lean: [dx * k, -dy * k]};
    };
    // Each tree is fitted to its recorded height and crown width (lidar) or kept at its generated height
    // with a lower crown; the stem below the crown is illustration.
    const sizes = fit({wood: trees.wood, leaves: trees.leaves}, base, (px, pz) => ground(px, -pz));
    // Painted shade (no shadow map, as on a phone) lies just above the sidewalk, the highest paving.
    seat(trees.shadows, base, (px, pz) => ground(px, -pz) + 0.42);
    yield;
    const shrubBatch = {leaves: mergeBatches(bush.leaves), shadows: mergeBatches(bush.shadows)};
    // Shrubs stand on the lawn plane (ground.mjs lays lawns 0.31 ft up).
    seat(shrubBatch.leaves, base, (px, pz) => ground(px, -pz) + 0.31);
    seat(shrubBatch.shadows, base, (px, pz) => ground(px, -pz) + 0.42);
    yield;

    const g = new THREE.Group();
    g.name = "trees and greenery";
    g.userData.illustration = "trees and greenery";
    const lit = new THREE.Group();
    if (trees.wood && trees.leaves) greenery(THREE, lit, 0, {castShadows: cast}).finish({wood: trees.wood, leaves: trees.leaves, shadows: null});
    if (shrubBatch.leaves) {
      const s = new THREE.Group();
      greenery(THREE, s, 0, {castShadows: cast}).finish({wood: null, leaves: shrubBatch.leaves, shadows: null});
      for (const m of s.children) {
        m.name = "Shrubs";
        m.userData.shrubs = true;
        lit.add(m);
      }
    }
    yield;
    canopyLight(lit);
    const light = ctx.get("light");
    if (light && light.tintTrees) light.tintTrees(lit);
    for (const m of [...lit.children]) {
      m.castShadow = cast;
      m.receiveShadow = true;
      m.userData.illustration = m.userData.shrubs ? LABELS.shrubs : m.material.userData.crownSun ? LABELS.leaves : LABELS.wood;
      m.userData.kind = "trees";
      if (m.userData.treeRanges && m.material.alphaTest) m.raycast = leafRaycast;
      g.add(m);
    }
    const shade = mergeBatches([trees.shadows, shrubBatch.shadows]);
    if (shade) {
      const s = new THREE.Group();
      greenery(THREE, s, 0, {castShadows: false}).finish({wood: null, leaves: null, shadows: shade});
      for (const m of [...s.children]) {
        m.userData.illustration = LABELS.shade;
        m.raycast = () => {};
        g.add(m);
      }
    }
    yield;
    // [integration r1] Pits at every tree drawn (branched and card crowns): the ground no longer lays its own.
    // Only City trees: a lidar crown's top is not its trunk, and most stand on private lots.
    const city = [...near, ...distant].map(p => table[p[5]]).filter(t => !t.lidarOnly);
    const pits = pitMesh(treePits(city, (data.streets && data.streets.walks) || [], walkGrid, streetGrid));
    if (pits) g.add(pits);
    // A soft dark foot under every near tree that has no pit: a mulch ring at a City tree in a lawn or
    // verge, a contact shade at a lidar tree (illustration).
    const pitted = new Set(treePitsKeys(city));
    const foot = footMesh(near.map(p => table[p[5]]).filter(t => !pitted.has(t.x + "," + t.y)));
    if (foot) g.add(foot);
    const stakes = stakeMesh(near.map(p => table[p[5]]).filter(t => !t.lidarOnly && t.dbh > 0 && t.dbh <= 4));
    if (stakes) g.add(stakes);
    yield;
    // Thin trunks are hard to tap: the wood also answers a ray passing within 1.5 ft of a near trunk.
    const wood = g.children.find(m => m.userData.kind === "trees" && !m.material.userData.crownSun && !m.userData.shrubs);
    if (wood) {
      wood.userData.trunks = near.map(p => {
        const t = table[p[5]], z = sizes.get(p[5]), [sx, sy] = t.stand || [t.x, t.y];
        return [sx, -sy, ground(sx, sy), z ? z.base : 8, p[5]];
      });
      wood.raycast = trunkRaycast;
    }
    const drawn = new Set([...chosen.near, ...chosen.distant].map(p => p[5]));
    const far = yield* farMesh(x, y, drawn);
    if (far) g.add(far);
    for (const m of g.children) {
      if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
      yield;
    }
    const lidarDrawn = [...near, ...distant].filter(p => table[p[5]].lidar != null).length;
    return {group: g, pits: pits ? pits.geometry.index.count / 12 : 0, near: near.length, distant: distant.length, shrubs: shrubs.length, shadows: cast,
      far: far ? far.count : 0, lidar: lidarDrawn, stakes: stakes ? stakes.userData.count : 0};
  }

  function treePitsKeys(trees) {
    return treePits(trees, (data.streets && data.streets.walks) || [], walkGrid, streetGrid).map(p => p[0] + "," + p[1]);
  }
  let footSheet = null;
  function footMesh(trees) {
    if (!trees.length || typeof document === "undefined") return null;
    if (!footSheet) {
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 2, 32, 32, 32);
      r.addColorStop(0, "rgba(255,255,255,0.95)");
      r.addColorStop(0.55, "rgba(255,255,255,0.8)");
      r.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = r;
      g.fillRect(0, 0, 64, 64);
      footSheet = new THREE.CanvasTexture(c);
      footSheet.userData = {shared: true};
    }
    const pos = [], uv = [], col = [], ix = [];
    for (const t of trees) {
      const [x, y] = t.stand || [t.x, t.y], z = data.terrain.surface(x, y) + 0.34;
      const mulch = !t.lidarOnly, r = mulch ? 2.6 : Math.min(5, 2 + 0.06 * (t.w || 20));
      const c = mulch ? [0.24, 0.17, 0.11] : [0.1, 0.12, 0.08];
      const i = pos.length / 3;
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        pos.push(x + a * r, z, -(y + b * r));
        uv.push((a + 1) / 2, (b + 1) / 2);
        col.push(...c);
      }
      ix.push(i, i + 2, i + 1, i, i + 3, i + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(ix);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({map: footSheet, vertexColors: true, transparent: true, opacity: 0.75,
      depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1}));
    m.name = "Tree feet";
    m.renderOrder = 1;
    m.raycast = () => {};
    m.userData = {illustration: LABELS.foot};
    return m;
  }

  // Stakes: two thin posts and a tie beside a young City tree (planted trees are staked for their first
  // years). Illustration.
  function stakeMesh(trees) {
    if (!trees.length) return null;
    const pos = [], ix = [];
    const box = (cx, y0, cz, w, h, d) => {
      const i = pos.length / 3;
      for (const [a, b, c] of [[-1, 0, -1], [1, 0, -1], [1, 0, 1], [-1, 0, 1], [-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]])
        pos.push(cx + (a * w) / 2, y0 + b * h, cz + (c * d) / 2);
      for (const f of [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7]]) ix.push(i + f[0], i + f[1], i + f[2], i + f[0], i + f[2], i + f[3]);
    };
    for (const t of trees) {
      const y = data.terrain.surface(t.x, t.y) + 0.3, a = (t.i * 2.399) % Math.PI, ux = Math.cos(a), uz = Math.sin(a);
      for (const side of [-1, 1]) box(t.x + ux * side * 1.1, y, -t.y + uz * side * 1.1, 0.14, 5.6, 0.14);
      box(t.x, y + 4.2, -t.y, Math.abs(ux) * 2.2 + 0.08, 0.12, Math.abs(uz) * 2.2 + 0.08);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(ix);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({color: 0x8a6a48}));
    m.name = "Tree stakes";
    m.castShadow = shadows();
    m.userData = {illustration: LABELS.stakes, count: trees.length};
    return m;
  }

  // The far canopy: one instanced draw of low crowns at recorded positions and sizes beyond the trees
  // drawn in full. A record without a lidar size takes a typical street tree's.
  let blob = null;
  function* farMesh(x, y, drawn) {
    const f = ctx.phone() ? FAR.phone : FAR.desktop;
    const list = farTrees(grid, x, y, f.to, f.max, drawn);
    yield;
    if (!list.length) return null;
    blob ??= new THREE.IcosahedronGeometry(1, 1);
    const m = new THREE.InstancedMesh(blob, new THREE.MeshLambertMaterial({color: 0xffffff}), list.length);
    const mat = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(), c = new THREE.Color();
    for (let k = 0; k < list.length; k++) {
      const t = list[k], h = t.h || 38, w = t.w || 28, b = Math.min(13, Math.max(4.5, 0.26 * h));
      v.set(t.x, data.terrain.surface(t.x, t.y) + (b + h) / 2, -t.y);
      sc.set(w / 2, (h - b) / 2, w / 2);
      mat.compose(v, q, sc);
      m.setMatrixAt(k, mat);
      const tone = 0.8 + 0.4 * (((t.i * 2654435761) >>> 0) / 4294967296);
      m.setColorAt(k, c.setRGB(0.26 * tone, 0.36 * tone, 0.18 * tone));
      if (k % 800 === 799) yield;
    }
    m.name = "Far tree crowns";
    m.castShadow = false;
    m.receiveShadow = false;
    m.userData = {illustration: LABELS.far, far: true};
    m.raycast = () => {};
    m.computeBoundingSphere();
    return m;
  }

  // Leaf cards are alpha tested: a ray through the gaps between leaves goes on to what is behind.
  const masks = new WeakMap();
  function leafRaycast(ray, hits) {
    const start = hits.length;
    THREE.Mesh.prototype.raycast.call(this, ray, hits);
    const map = this.material.map;
    if (!map || !map.image || !map.image.getContext) return;
    if (!masks.has(map)) masks.set(map, map.image.getContext("2d").getImageData(0, 0, map.image.width, map.image.height).data);
    const px = masks.get(map), {width, height} = map.image;
    for (let i = hits.length - 1; i >= start; i--) {
      const uv = hits[i].uv;
      if (!uv) continue;
      const u = Math.min(width - 1, Math.max(0, Math.floor(uv.x * width)));
      const v = Math.min(height - 1, Math.max(0, Math.floor((1 - uv.y) * height)));
      if (px[4 * (v * width + u) + 3] < 255 * this.material.alphaTest) hits.splice(i, 1);
    }
  }

  // Vertical cylinders of radius 1.5 ft from the ground to the crown base, one per near trunk; a hit is
  // reported on the wood mesh at the first face of that tree, so the inspector finds its record.
  const ray2 = new THREE.Ray(), inv = new THREE.Matrix4();
  function trunkRaycast(raycaster, hits) {
    const start = hits.length;
    THREE.Mesh.prototype.raycast.call(this, raycaster, hits);
    if (hits.length > start) return;
    inv.copy(this.matrixWorld).invert();
    ray2.copy(raycaster.ray).applyMatrix4(inv);
    const o = ray2.origin, d = ray2.direction, a = d.x * d.x + d.z * d.z;
    if (a < 1e-9) return;
    let best = null;
    for (const [tx, tz, ty, top, rec] of this.userData.trunks) {
      // Closest approach of the ray to the trunk axis, in plan.
      const t = ((tx - o.x) * d.x + (tz - o.z) * d.z) / a;
      if (t <= 0) continue;
      const px = o.x + d.x * t, pz = o.z + d.z * t, py = o.y + d.y * t;
      if ((px - tx) ** 2 + (pz - tz) ** 2 > 2.25 || py < ty || py > ty + top) continue;
      if (!best || t < best.distance) best = {distance: t, rec, point: new THREE.Vector3(px, py, pz)};
    }
    if (!best) return;
    const r = this.userData.treeRanges;
    for (let k = 0; k < r.length; k += 3) if (r[k + 2] === best.rec) {
      hits.push({distance: best.distance, point: best.point.applyMatrix4(this.matrixWorld), object: this, faceIndex: r[k]});
      return;
    }
  }

  function recordAt(faceIndex, ranges) {
    for (let k = 0; k < ranges.length; k += 3) if (faceIndex >= ranges[k] && faceIndex < ranges[k + 1]) return ranges[k + 2];
    return -1;
  }
  function record(i) {
    const t = table[i];
    if (!t) return null;
    const sized = t.lidar != null ? {height: Math.round(t.h), crown: Math.round(t.w), lidar: canopy[t.lidar]} : {};
    if (t.lidarOnly) return {lidar: true, name: "Tree (species not recorded)", x: t.x, y: t.y, habit: t.form || "broadleaf", stand: !!t.stand, ...sized};
    return {id: t.id, name: t.name || "Species not recorded", dbh: t.dbh, x: t.x, y: t.y, habit: t.form || "broadleaf", ...sized};
  }
  // [integration r1] ui.mjs asks each module to inspect the first hit (inspect(hit) -> {selected, html}),
  // so one tap shows one card, with the inspector's close button.
  function inspect(hit) {
    if (!block || hit.object.userData.kind !== "trees" || !hit.object.userData.treeRanges) return null;
    const t = record(recordAt(hit.faceIndex, hit.object.userData.treeRanges));
    if (!t) return null;
    const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
    const flown = (canopyDoc && canopyDoc.flown || []).join(", ");
    const sized = t.height ? `<p>USGS 3DEP lidar, flown ${esc(flown)} (leaf off): crown top ${esc(t.height)} ft above the ground, ` +
      `crown about ${esc(t.crown)} ft across, as detected.</p>` : "";
    if (t.lidar) return {selected: {lidar: [Math.round(t.x), Math.round(t.y)]}, html: `<h2>${esc(t.name)}</h2>` + sized +
      `<p>Not in the City tree inventory. Illustration: the species is unknown, so the trunk, branches and leaves follow a ${esc(t.habit)} habit.` +
      (t.stand ? " The crown top is over the street, so the trunk is drawn behind the sidewalk and the crown reaches out toward it." : "") + `</p>`};
    return {selected: {tree: t.id}, html: `<h2>${esc(t.name)}</h2>` +
      `<p>City of Medford tree inventory, object ${esc(t.id)}. ` +
      (t.dbh > 0 ? `Trunk diameter at breast height: ${esc(t.dbh)} in, as recorded.` : "Trunk diameter not recorded; drawn at 11 in.") +
      `</p>` + sized + `<p>Illustration: ${t.height ? "the branches" : "the height, branches"} and leaves are drawn, not recorded; the crown follows a ${esc(t.habit)} habit for the species.</p>`};
  }

  // Geometry mode: the lidar crowns as neutral grey markers (a record), rebuilt on the same stride.
  function markers() {
    const x = ctx.camera.position.x, y = -ctx.camera.position.z;
    if (marks && Math.hypot(x - marks.x, y - marks.y) < STRIDE) return;
    dropMarks();
    const list = farTrees(grid, x, y, ctx.phone() ? 700 : 1000, ctx.phone() ? 800 : 2000, new Set()).filter(t => t.lidar != null);
    if (!list.length) return;
    blob ??= new THREE.IcosahedronGeometry(1, 1);
    const m = new THREE.InstancedMesh(blob, new THREE.MeshLambertMaterial({color: 0xa9aba4, transparent: true, opacity: 0.55, depthWrite: false}), list.length);
    const mat = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    list.forEach((t, k) => {
      // An ellipsoid from half the height to the top, as wide as the recorded crown: the top and the
      // width are the record, the lower half of the crown is left open.
      v.set(t.x, data.terrain.surface(t.x, t.y) + t.h * 0.75, -t.y);
      mat.compose(v, q, sc.set(t.w / 2, t.h / 4, t.w / 2));
      m.setMatrixAt(k, mat);
    });
    m.name = "Lidar tree crowns";
    m.userData = {record: LABELS.marker, kind: "lidar"};
    m.raycast = () => {};
    m.computeBoundingSphere();
    marks = {x, y, mesh: m};
    ctx.world.add(m);
  }
  function dropMarks() {
    if (!marks) return;
    ctx.world.remove(marks.mesh);
    marks.mesh.material.dispose();
    marks.mesh.dispose();
    marks = null;
  }

  function frame() {
    if (ctx.state.mode !== "illustrated") {
      if (ctx.ready() && grid && lidar) markers();
      return;
    }
    if (marks) dropMarks();
    if (!ctx.ready() || !grid) return;
    if (warmed < 3) {
      // viewer/green.js paints its bark, leaf and shade sheets once, on first use. Paint one a frame
      // before the first block, so no single frame carries all three.
      const w0 = performance.now();
      const one = finishNow(generateTreeSteps(THREE, [[0, 0, 11, false, "", 0]], 0, false));
      const only = ["wood", "leaves", "shadows"][warmed++];
      const g = new THREE.Group();
      greenery(THREE, g, 0, {}).finish({wood: null, leaves: null, shadows: null, [only]: one[only]});
      release(g);
      warmMs = Math.max(warmMs, Math.round(performance.now() - w0));
      return;
    }
    const x = ctx.camera.position.x, y = -ctx.camera.position.z;
    if (!job && (!block || Math.hypot(x - block.x, y - block.y) > STRIDE)) job = {x, y, it: build(x, y), t0: performance.now(), work: 0};
    if (!job || compiling) return;
    const t = performance.now(), until = t + (ctx.phone() ? 3 : 4);
    // [integration r1] Trees share the frame's building slice with the ground and the relief (pace.mjs).
    const pace = ctx.get("pace");
    while (performance.now() < until) {
      const r = pace ? pace.run(job.it) : job.it.next();
      if (!r.done) {
        if (pace) break;
        continue;
      }
      job.work += performance.now() - t;
      const done = job, value = r.value;
      const swap = () => {
        compiling = false;
        if (job !== done) return release(value.group);
        const old = block;
        block = {x: done.x, y: done.y, group: value.group};
        ctx.world.add(value.group);
        if (old) release(old.group);
        finish(done, value);
      };
      // The first block compiles the bark, leaf and pit shaders off the frame where the browser can.
      if (!block && ctx.renderer.compileAsync) {
        compiling = true;
        ctx.renderer.compileAsync(value.group, ctx.camera, ctx.scene).then(swap, swap);
      } else swap();
      return;
    }
    job.work += performance.now() - t;
  }

  function finish(done, value) {
    stats = {x: done.x, y: done.y, warmMs, pits: value.pits, near: value.near, distant: value.distant, shrubs: value.shrubs,
      shadows: value.shadows, wallMs: Math.round(performance.now() - done.t0), workMs: Math.round(done.work),
      triangles: value.group.children.reduce((a, m) => a + (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3 * (m.count || 1), 0),
      far: value.far, lidar: value.lidar, stakes: value.stakes};
    job = null;
    ctx.emit("green", stats);
  }

  ctx.on("layers", () => {
    drop();
    dropMarks();
    index();
  });

  // The lidar crowns load once; until they arrive (or if the file is missing) only City trees are drawn.
  let canopyDoc = null, canopyDone = typeof fetch === "undefined";
  if (!canopyDone)
    fetch(CANOPY).then(async res => {
      if (!res.ok) throw new Error(CANOPY + " " + res.status);
      canopyDoc = JSON.parse(await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).text());
      canopy = canopyRows(canopyDoc);
      drop();
      dropMarks();
      index();
    }).catch(err => console.warn("The lidar tree crowns could not load: " + err.message)).finally(() => (canopyDone = true));

  return {
    frame,
    mode() {
      drop();
      dropMarks();
    },
    streets() {
      drop();
      index();
    },
    /** True once the trees around the walker are drawn (always true in geometry mode or with no records). */
    settled: () => canopyDone && (ctx.state.mode !== "illustrated" || !table.length || (!!block && !job && !compiling)),
    stats: () => ({...stats, building: !!job, records: table.length, lidarRecords: lidar, canopyLoaded: !!canopy,
      missingTiles: canopyDoc ? canopyDoc.missing.length : null, markers: marks ? marks.mesh.count : 0}),
    record,
    inspect,
  };
}
