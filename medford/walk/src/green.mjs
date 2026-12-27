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
// Fact and illustration: the position, trunk diameter and species are the City's record; the height,
// crown, branches, leaves and shrubs are illustration and are labelled so. Geometry mode draws no tree.
// A tap on a tree shows its record. With the City layers off there are no tree records and no trees.
//
// Interface: createGreen(ctx) -> {frame(), mode(), streets(), settled(), stats(), record(i)}
import {generateTreeSteps, greenery} from "../../../viewer/green.js";
import {canopyLight} from "../../../viewer/avenue-verge.mjs";
import {finishNow} from "../../../viewer/slices.mjs";
import {BUDGET, STRIDE, chooseShrubs, chooseTrees, gridOf, mergeBatches, polygonGrid, seat, segmentGrid, treePits, treeTable, youngScale, UNRECORDED_DBH} from "./green-plan.mjs";

export const LABELS = {
  wood: "tree trunks and branches: trunk diameter as recorded, height and branching illustrated",
  leaves: "tree crowns: leaf cards in the recorded species' habit, illustrated",
  shade: "ground shade under trees, illustrated",
  shrubs: "shrubs along park edges, illustrated (no record maps them)",
  pits: "planting pits where a recorded tree stands in a mapped sidewalk, illustrated",
};

export function createGreen(ctx) {
  const {THREE, data} = ctx;
  let warmed = 0, warmMs = 0, compiling = false, table = [], grid = null, boxes = null, walkGrid = null, streetGrid = null, block = null, job = null, stats = null;
  const budget = () => (ctx.phone() ? BUDGET.phone : BUDGET.desktop);

  function index() {
    table = treeTable(data.trees || []);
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
    const {near, distant} = chooseTrees(grid, x, y, b);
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
      const t = table[record];
      return {x: t.x, z: -t.y, y: ground(t.x, t.y), s: youngScale(t.dbh > 0 ? t.dbh : UNRECORDED_DBH)};
    };
    seat(trees.wood, base, (px, pz) => ground(px, -pz));
    yield;
    seat(trees.leaves, base, (px, pz) => ground(px, -pz));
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
    const pits = pitMesh(treePits(near.map(p => table[p[5]]), (data.streets && data.streets.walks) || [], walkGrid, streetGrid));
    if (pits) g.add(pits);
    yield;
    for (const m of g.children) {
      if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
      yield;
    }
    return {group: g, pits: pits ? pits.geometry.index.count / 12 : 0, near: near.length, distant: distant.length, shrubs: shrubs.length, shadows: cast};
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

  // The inspector: ui.mjs shows structures, ground and stations and leaves other hits alone, so a tap
  // whose first hit is a tree shows the City's record here. Registered before ui.mjs wires its own.
  const ray = new THREE.Raycaster();
  function recordAt(faceIndex, ranges) {
    for (let k = 0; k < ranges.length; k += 3) if (faceIndex >= ranges[k] && faceIndex < ranges[k + 1]) return ranges[k + 2];
    return -1;
  }
  function record(i) {
    const t = table[i];
    if (!t) return null;
    return {id: t.id, name: t.name || "Species not recorded", dbh: t.dbh, x: t.x, y: t.y, habit: t.form || "broadleaf"};
  }
  ctx.on("pick", ({x, y}) => {
    if (!block || typeof document === "undefined") return;
    const el = ctx.renderer.domElement, r = el.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1), ctx.camera);
    const hit = ray.intersectObjects(ctx.world.children, true)[0];
    if (!hit || hit.object.userData.kind !== "trees" || !hit.object.userData.treeRanges) return;
    const t = record(recordAt(hit.faceIndex, hit.object.userData.treeRanges));
    const info = document.querySelector("#info");
    if (!t || !info) return;
    ctx.W.selected = {tree: t.id};
    const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
    info.innerHTML = `<h2>${esc(t.name)}</h2>` +
      `<p>City of Medford tree inventory, object ${esc(t.id)}. ` +
      (t.dbh > 0 ? `Trunk diameter at breast height: ${esc(t.dbh)} in, as recorded.` : "Trunk diameter not recorded; drawn at 11 in.") +
      `</p><p>Illustration: the height, branches and leaves are drawn, not recorded; the crown follows a ${esc(t.habit)} habit for the species.</p>`;
    info.hidden = false;
  });

  function frame() {
    if (ctx.state.mode !== "illustrated" || !ctx.ready() || !grid) return;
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
    while (performance.now() < until) {
      const r = job.it.next();
      if (!r.done) continue;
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
      triangles: value.group.children.reduce((a, m) => a + m.geometry.index.count / 3, 0)};
    job = null;
    ctx.emit("green", stats);
  }

  ctx.on("layers", () => {
    drop();
    index();
  });

  return {
    frame,
    mode: drop,
    streets() {
      drop();
      index();
    },
    /** True once the trees around the walker are drawn (always true in geometry mode or with no records). */
    settled: () => ctx.state.mode !== "illustrated" || !table.length || (!!block && !job && !compiling),
    stats: () => ({...stats, building: !!job, records: table.length}),
    record,
  };
}
