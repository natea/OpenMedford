// Ground and street section.
//
// Far field, both modes: each 1,000 ft tile is a terrain mesh with a painted texture (paint.mjs).
// Geometry mode, near field: tiles within 320 ft (200 ft at phone size) also drape every mapped line
// and area as vector shapes in source colours (drape.mjs). These are records only.
// Illustrated mode, near field: a street section block around the camera, built with the shared
// Cambridge pieces (viewer/ground.js Batch and curb, viewer/finishes.js materials,
// viewer/terrain.js drape): asphalt roads, raised sidewalks, driveways, paths, lawns, water, lane paint
// and stone kerbs. It is rebuilt a slice at a time when the walker moves a stride from its centre.
// Every block mesh carries userData.illustration; geometry mode builds no block.
//
// Interface: createGround(ctx) -> {tile(t), frame(dt), mode(), streets(), stats()}
import {Batch, curb} from "../../../viewer/ground.js";
import {drapeGroundSteps} from "../../../viewer/terrain.js";
import {materials as finishMaterials} from "../../../viewer/finishes.js";
import {drapeTile} from "./drape.mjs";
import {paintTile} from "./paint.mjs";
import {groundMesh, overlayMeshes} from "./meshes.mjs";

const STRIDE = 155; // ft the walker may move before the block is rebuilt, as in viewer/walk-visibility.mjs
const SINK = 0.6;   // ft the far raster ground sits below the street section, so the block always covers it

const boxes = new WeakMap();
function near(items, x, y, r, draw) {
  let b = boxes.get(items);
  if (!b) {
    b = new Float32Array(4 * items.length);
    items.forEach((it, i) => {
      const ring = Array.isArray(it[0]) ? it[0] : it;
      let l = Infinity, rr = -Infinity, s = Infinity, n = -Infinity;
      for (let j = 0; j < ring.length; j += 2) {
        l = Math.min(l, ring[j]); rr = Math.max(rr, ring[j]);
        s = Math.min(s, ring[j + 1]); n = Math.max(n, ring[j + 1]);
      }
      b.set([l, rr, s, n], 4 * i);
    });
    boxes.set(items, b);
  }
  const a = x * 10, c = y * 10, r2 = r * r * 100;
  for (let i = 0; i < items.length; i++) {
    const j = 4 * i, dx = Math.max(0, b[j] - a, a - b[j + 1]), dy = Math.max(0, b[j + 2] - c, c - b[j + 3]);
    if (dx * dx + dy * dy <= r2) draw(items[i]);
  }
}

export function createGround(ctx) {
  const {THREE, data} = ctx;
  const maxAniso = ctx.renderer.capabilities.getMaxAnisotropy();
  let mats = null;
  let block = null, job = null, blockStats = null;
  const toRGBA = (() => {
    const c = new THREE.Color();
    return hex => {
      c.set(hex.slice(0, 7));
      return [c.r, c.g, c.b, hex.length > 7 ? parseInt(hex.slice(7, 9), 16) / 255 : 1];
    };
  })();
  const v2 = r => r.map(p => new THREE.Vector2(p.x, p.y));
  const triangulate = (contour, holes) => THREE.ShapeUtils.triangulateShape(v2(contour), holes.map(v2));
  const RES = {1: [256, 128], 2: [1024, 512], 3: [256, 128]};

  /** The ground of one tile: painted terrain, and in geometry mode near the camera the vector shapes. */
  function tile(t) {
    const st = ctx.style(), illustrated = st.name === "illustrated";
    const res = RES[t.level][ctx.phone() ? 1 : 0];
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = res;
    const paintStyle = t.level === 3 ? {...st, passes: []} : st;
    const drawn = paintTile(canvas.getContext("2d"), res, t.i, t.j, t.items, t.data.p, paintStyle);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    const group = new THREE.Group();
    const height = illustrated ? (x, y) => data.terrain.height(x, y) - SINK : data.terrain.height;
    const ground = groundMesh(THREE, t.i, t.j, height, data.terrain.step, tex, st);
    ground.userData.painted = drawn;
    ground.userData.parcels = t.data.p;
    ground.receiveShadow = true;
    group.add(ground);
    if (t.level === 3) {
      const d = drapeTile(t.i, t.j, t.items, t.data.p, st, data.terrain, triangulate, toRGBA);
      for (const m of overlayMeshes(THREE, d, st, [t.i, t.j])) group.add(m);
      ground.userData.painted = d.passes;
    }
    return group;
  }

  // ---------- the street section block (illustrated mode) ----------

  function materials() {
    if (mats) return mats;
    mats = finishMaterials();
    for (const v of Object.values(mats)) {
      if (v.mat.map) v.mat.map.anisotropy = Math.min(8, maxAniso);
      v.mat.userData.shared = true;
    }
    return mats;
  }

  function* build(x, y) {
    const s = data.streets, m = materials(), r = ctx.phone() ? 420 : 640;
    const grass = new Batch(m.grass), road = new Batch(m.pave), walk = new Batch(m.walk), solid = new Batch(m.solid);
    const white = new THREE.Color(0xffffff), water = new THREE.Color(0x517f93), stripe = new THREE.Color(0xeee9d9);
    let n = 0;
    const lay = function* (items, batch, h, color = white) {
      const list = [];
      near(items, x, y, r, p => list.push(p));
      for (const p of list) {
        batch.plane(p, h, color);
        if (++n % 300 === 0 || ctx.get("pace").due()) yield; // light builder: yield when the slice is spent
      }
    };
    yield* lay(s.lawns, grass, 0.31);
    yield* lay(s.water, solid, -0.13, water);
    yield* lay(s.roads, road, 0);
    yield* lay(s.drives, road, 0.33);
    yield* lay(s.footpaths, walk, 0.365);
    yield* lay(s.walks, walk, 0.39);
    yield* lay(s.markings, solid, 0.025, stripe);
    const kerbs = [];
    near(s.curbs, x, y, r, l => kerbs.push(l));
    for (let i = 0; i < kerbs.length; i++) {
      curb(solid, kerbs[i]);
      if (i % 64 === 63 || ctx.get("pace").due()) yield; // light builder
    }
    const g = new THREE.Group();
    g.name = "street section";
    grass.mount(g, "Lawns and parks");
    yield; // light builder: one mount a step
    road.mount(g, "Roads and driveways");
    yield; // light builder
    walk.mount(g, "Sidewalks and paths");
    yield; // light builder
    solid.mount(g, "Kerbs, paint and water");
    const label = {
      "Lawns and parks": "lawn texture on mapped parks and open space",
      "Roads and driveways": "asphalt texture; " + s.illustration.roads,
      "Sidewalks and paths": "paving texture" + (s.illustration.walks ? "; " + s.illustration.walks : "") + "; " + s.illustration.footpaths,
      "Kerbs, paint and water": (s.illustration.curbs ? s.illustration.curbs + " and kerb height; " : "") + s.illustration.markings + "; water colour",
    };
    for (const mesh of g.children) {
      mesh.userData = {illustration: label[mesh.name], kind: "street section"};
      mesh.raycast = () => {}; // picking reaches the records underneath
    }
    yield;
    yield* drapeGroundSteps(g, data.viewerTerrain, x, y);
    // --- light builder: upload the new block's buffers a frame at a time before the swap ---
    yield* ctx.get("pace").upload(g);
    // --- end light builder ---
    return g;
  }

  function drop() {
    if (block) {
      ctx.world.remove(block.group);
      block.group.traverse(o => o.geometry && o.geometry.dispose());
      block = null;
    }
    job = null;
  }

  /** Builds and swaps the block; spends at most a few milliseconds a frame. */
  function frame() {
    if (ctx.state.mode !== "illustrated" || !data.streets || !ctx.ready()) return;
    const x = ctx.camera.position.x, y = -ctx.camera.position.z;
    if (!job && (!block || Math.hypot(x - block.x, y - block.y) > STRIDE)) {
      job = {x, y, it: build(x, y), t0: performance.now(), work: 0};
    }
    if (!job) return;
    const t = performance.now();
    // --- light builder: pace.mjs gives the slice (what the frame has left) and times each step ---
    {
      const r = ctx.get("pace").run(job.it);
      if (!r.done) {
        job.work += performance.now() - t;
        return;
      }
      // --- end light builder ---
      const old = block;
      block = {x: job.x, y: job.y, group: r.value};
      ctx.world.add(r.value);
      if (old) {
        ctx.world.remove(old.group);
        old.group.traverse(o => o.geometry && o.geometry.dispose());
      }
      job.work += performance.now() - t;
      blockStats = {x: job.x, y: job.y, wallMs: Math.round(performance.now() - job.t0), workMs: Math.round(job.work),
        meshes: r.value.children.length, triangles: r.value.children.reduce((a, m) => a + (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3, 0)};
      ctx.emit("block", blockStats);
      job = null;
      return;
    }
    job.work += performance.now() - t;
  }

  return {
    tile,
    frame,
    mode: drop,
    streets: drop,
    stats: () => ({block: blockStats, building: !!job}),
    /** True once the street section around the camera is drawn (always true in geometry mode). */
    settled: () => ctx.state.mode !== "illustrated" || (!!block && !job),
  };
}
