// The Illustrated shell of a tile's structures: walls with their finish and painted windows, the
// foundation course, gables, pitched, hipped and flat roofs with eaves, and cornices. One mesh per
// material; each mesh carries kind "structures" with starts and records, so the inspector picks a
// structure from any of them. THREE is passed in, so Node tests can build it without a browser.
import {bays, doorBay, COMMERCIAL} from "./fronts.mjs";

const OVERHANG = 0.9;

function bucket() {
  return {pos: [], uv: [], col: [], wb: [], wi: [], fp: [], site: [], starts: [], tris: 0};
}

/**
 * plans: from fronts.plan (with .record and .front set); mats: walls.mjs materials.
 * Returns a Group of meshes, each userData {kind: "structures", starts, records, illustration}.
 */
export function shellMeshes(THREE, plans, mats, name = "") {
  const buckets = new Map();
  const c = new THREE.Color(), t = new THREE.Color(), q = new THREE.Color();
  const records = plans.map(p => p.record);
  let k = -1;
  const get = key => {
    if (!buckets.has(key)) buckets.set(key, bucket());
    const b = buckets.get(key);
    while (b.starts.length <= k) b.starts.push(b.tris);
    return b;
  };
  let cur = null; // per plan: paint, frame, site, base, info
  function tri(b, pts, uvs) {
    for (let i = 0; i < 3; i++) {
      const [x, y, z] = pts[i];
      b.pos.push(x, z, -y);
      b.uv.push(uvs[i][0], uvs[i][1]);
      b.col.push(cur.col.r, cur.col.g, cur.col.b);
      b.wb.push(cur.base);
      b.wi.push(cur.eaveRel, cur.interior);
      b.fp.push(cur.frame.r, cur.frame.g, cur.frame.b);
      b.site.push(cur.cx, cur.cy);
    }
    b.tris++;
  }
  // A vertical quad on a wall: along a from u0 to u1 (feet from the wall start), z from za to zb at each end.
  function wallQuad(b, w, u0, u1, za0, za1, zb0, zb1, uv) {
    const ex = (w.x1 - w.x0) / w.len, ey = (w.y1 - w.y0) / w.len;
    const P = (u, z) => [w.x0 + ex * u, w.y0 + ey * u, z];
    const a = P(u0, za0), bq = P(u1, za1), cq = P(u1, zb1), d = P(u0, zb0);
    const A = uv(u0, za0), B = uv(u1, za1), C = uv(u1, zb1), D = uv(u0, zb0);
    tri(b, [a, bq, cq], [A, B, C]);
    tri(b, [a, cq, d], [A, C, D]);
  }
  // A board standing out of a wall: from u0 to u1 along it, z0 to z1, d out from the face.
  // faces: f front, t top, b bottom, s start end, e far end (each two triangles; leave out the hidden ones).
  function prism(b, w, u0, u1, z0, z1, d, faces = "ftbse") {
    const ex = (w.x1 - w.x0) / w.len, ey = (w.y1 - w.y0) / w.len;
    const P = (u, o, z) => [w.x0 + ex * u + w.nx * o, w.y0 + ey * u + w.ny * o, z];
    const quads = {
      f: [P(u0, d, z0), P(u1, d, z0), P(u1, d, z1), P(u0, d, z1)],
      t: [P(u0, d, z1), P(u1, d, z1), P(u1, 0, z1), P(u0, 0, z1)],
      b: [P(u0, 0, z0), P(u1, 0, z0), P(u1, d, z0), P(u0, d, z0)],
      s: [P(u0, 0, z0), P(u0, d, z0), P(u0, d, z1), P(u0, 0, z1)],
      e: [P(u1, d, z0), P(u1, 0, z0), P(u1, 0, z1), P(u1, d, z1)],
    };
    for (const f of faces) {
      const Q = quads[f];
      tri(b, [Q[0], Q[1], Q[2]], [[0, 0], [1, 0], [1, 1]]);
      tri(b, [Q[0], Q[2], Q[3]], [[0, 0], [1, 1], [0, 1]]);
    }
  }
  function poly2(b, pts2, z, uv) {
    const v = pts2.map(([x, y]) => new THREE.Vector2(x, y));
    for (const f of THREE.ShapeUtils.triangulateShape(v, [])) {
      const P = f.map(i => [pts2[i][0], pts2[i][1], z(pts2[i])]);
      tri(b, P, P.map(uv));
    }
  }

  for (const p of plans) {
    k++;
    const L = p.look;
    const masonry = L.finish === "brick" || L.finish === "tan";
    c.set(L.wall);
    t.set(L.trim);
    cur = {col: c.clone(), frame: t.clone(), base: p.base, eaveRel: p.eave - p.base,
      interior: (p.cls === "house" || p.cls === "threedecker" || p.cls === "apartment" ? 0 : 2) + ((p.row * 0.618) % 1) * 0.4,
      cx: p.roof.box.cx, cy: p.roof.box.cy};
    const paint = cur.col, trimCol = cur.frame;
    const footing = new THREE.Color(masonry ? "#b9a99a" : L.finish === "block" ? "#a8a39a" : "#9d978d");
    const zG = p.floor + p.ground, zBody = zG + (p.levels - 1) * p.storey;
    const shopWalls = new Set(p.shopWalls || []);
    const big = !COMMERCIAL.has(p.cls) && (p.cls === "apartment" || p.cls === "office" || p.cls === "civic") && p.levels >= 4;
    const wood = L.kind === "wood";
    const accent = new THREE.Color(L.accent);
    const site = [cur.cx, cur.cy];
    p.walls.forEach((w, wi) => {
      const feet = (u, z) => [u / 8, (z - p.base) / 8];
      // A wall standing well above its own ground (a slope) gets lower storeys of windows down to it.
      let foot = p.floor;
      if (w.body && p.floor - w.g > 6.5) {
        const nb = Math.floor((p.floor - w.g - 1.2) / p.storey);
        if (nb >= 1) foot = p.floor - nb * p.storey;
      }
      // Foundation: below the lowest storey, rough and darker.
      cur.col = footing;
      wallQuad(get("plain:stucco"), w, 0, w.len, p.base, p.base, foot, foot, feet);
      cur.col = paint;
      const top0 = w.z0, top1 = w.z1;
      if (w.body) {
        const {slot} = bays(w);
        const off = w.run ? w.run[0] : 0;
        // A facet of a curved run keeps its painted windows close up too: the relief draws no bays there.
        if (w.facet) [cur.cx, cur.cy] = [1e7, 1e7];
        const mask = "mask:" + L.finish + ":" + L.shape;
        if (foot < p.floor)
          wallQuad(get(mask), w, 0, w.len, foot, foot, p.floor, p.floor, (u, z) => [(u + off) / slot, (z - p.floor) / p.storey]);
        if (shopWalls.has(wi)) {
          // Shopfront bays seen from afar: glass over a low base, piers and a sign band in the shop colour.
          const m = Math.max(1, Math.round(w.len / 13)), s13 = w.len / m;
          cur.frame = accent;
          wallQuad(get("mask:" + L.finish + ":shop"), w, 0, w.len, p.floor, p.floor, zG, zG, (u, z) => [u / s13, (z - p.floor) / p.ground]);
          cur.frame = trimCol;
        } else if (big) {
          // A base storey in a lighter stone under a tall block.
          cur.col = q.set("#d6cdbd");
          wallQuad(get("mask:stucco:" + L.shape), w, 0, w.len, p.floor, p.floor, zG, zG, (u, z) => [(u + off) / slot, (z - p.floor) / p.ground]);
          cur.col = paint;
        } else if (Math.abs(p.ground - p.storey) < 1e-6) {
          // Even storeys: one quad for the whole body.
          wallQuad(get(mask), w, 0, w.len, p.floor, p.floor, zBody, zBody, (u, z) => [(u + off) / slot, (z - p.floor) / p.storey]);
        } else wallQuad(get(mask), w, 0, w.len, p.floor, p.floor, zG, zG, (u, z) => [(u + off) / slot, (z - p.floor) / p.ground]);
        if (p.levels > 1 && (shopWalls.has(wi) || big || Math.abs(p.ground - p.storey) >= 1e-6)) wallQuad(get(mask), w, 0, w.len, zG, zG, zBody, zBody, (u, z) => [(u + off) / slot, (z - zG) / p.storey]);
        // Above the window storeys: the parapet strip of a flat roof or the gable of a pitched one.
        if (top0 > zBody + 0.02 || top1 > zBody + 0.02)
          wallQuad(get("plain:" + L.finish), w, 0, w.len, zBody, zBody, top0, top1, (u, z) => [(u + off) / slot, (z - zG) / p.storey]);
        [cur.cx, cur.cy] = site;
        // Trim that reads from down the street: corner boards on wood, a cornice over shopfronts, a stone
        // belt over a tall block's base and piers up its face.
        const tb = get("trim");
        if (wood && !w.facet && w.len >= 6) {
          // One board at the start of each wall; its end face shows on the wall before it.
          cur.col = trimCol;
          prism(tb, w, 0, 0.5, p.floor - 0.2, zBody, 0.12, "fs");
        }
        if (shopWalls.has(wi) && p.levels > 1) {
          cur.col = masonry ? q.set("#d8cfbf") : trimCol;
          prism(tb, w, -0.3, w.len + 0.3, zG - 0.55, zG + 0.2, 0.85, "ftbse");
        }
        if (big && !w.facet) {
          cur.col = q.set("#d6cdbd");
          prism(tb, w, -0.2, w.len + 0.2, zG - 0.5, zG + 0.15, 0.6, "ftb");
          if (w.len >= 20) {
            cur.col = q.copy(paint).multiplyScalar(0.86);
            const step = 2 * slot;
            for (let u = step; u < w.len - slot * 0.9; u += step) prism(tb, w, u - 0.6, u + 0.6, zG + 0.15, zBody, 0.3, "fse");
          }
        }
        cur.col = paint;
      } else {
        wallQuad(get("plain:" + L.finish), w, 0, w.len, p.floor, p.floor, top0, top1, (u, z) => [u / 8.1, (z - p.floor) / 10.5]);
      }
    });
    // ---- roofs ----
    const R = p.roof, box = R.box;
    const {ax, ay, cx, cy, L: hl, W: hw} = box;
    const toWorld = (a, s) => [cx + ax * a - ay * s, cy + ay * a + ax * s];
    cur.col = q.setRGB(...L.roofTint);
    if (R.form === "gable" || R.form === "hip") {
      const rect = box.fill > 0.86;
      const rb = get("roof");
      if (rect || R.form === "hip") {
        // A rectangle with eaves: the roof planes run past the walls and drop below the eave line.
        const o = OVERHANG, ea = R.form === "hip" ? o : 0.8;
        const zAt = s => p.eave + R.rise * (1 - Math.abs(s) / hw);
        const ridge = R.form === "hip" ? Math.max(0, hl - hw) : hl + ea;
        const slopeLen = Math.hypot(hw, R.rise);
        const uvp = (a, s) => [a / 10, ((hw - Math.abs(s)) / hw) * slopeLen / 8];
        for (const side of [1, -1]) {
          const s0 = side * (hw + o), z0 = zAt(hw + o);
          const quad = [[-(hl + ea), s0], [hl + ea, s0], [ridge, 0], [-ridge, 0]];
          const P = quad.map(([a, s]) => [...toWorld(a, s), s === 0 ? p.eave + R.rise : z0]);
          const U = quad.map(([a, s]) => uvp(a, s));
          tri(rb, [P[0], P[1], P[2]], [U[0], U[1], U[2]]);
          tri(rb, [P[0], P[2], P[3]], [U[0], U[2], U[3]]);
          if (R.form === "hip") {
            // Hip ends: a triangle from the two eave corners to the ridge end.
            const e = side * (hl + o);
            const zE = p.eave - R.rise * o / hw;
            const H = [[e, -(hw + o)], [e, hw + o], [side * ridge, 0]];
            const PH = H.map(([a, s], i) => [...toWorld(a, s), i === 2 ? p.eave + R.rise : zE]);
            const UH = H.map(([a, s]) => [s / 10, ((hl + o - Math.abs(a)) / hw) * slopeLen / 8]);
            tri(rb, PH, UH);
          }
        }
        // Fascia and rake boards in the trim colour.
        cur.col = trimCol;
        const fb = get("trim");
        const zE = zAt(hw + o);
        for (const side of [1, -1]) {
          const s0 = side * (hw + o);
          const A = [...toWorld(-(hl + ea), s0), zE], B = [...toWorld(hl + ea, s0), zE];
          const A2 = [A[0], A[1], zE - 0.55], B2 = [B[0], B[1], zE - 0.55];
          tri(fb, [A2, B2, B], [[0, 0], [1, 0], [1, 1]]);
          tri(fb, [A2, B, A], [[0, 0], [1, 1], [0, 1]]);
          if (R.form === "gable")
            for (const end of [1, -1]) {
              const a = end * (hl + ea);
              const E = [...toWorld(a, s0), zE], F = [...toWorld(a, 0), p.eave + R.rise];
              tri(fb, [[E[0], E[1], E[2] - 0.5], [F[0], F[1], F[2] - 0.5], F], [[0, 0], [1, 0], [1, 1]]);
              tri(fb, [[E[0], E[1], E[2] - 0.5], F, E], [[0, 0], [1, 1], [0, 1]]);
            }
        }
        cur.col = paint;
      } else {
        // An irregular outline: two planes clipped to the outline itself, no eaves.
        const ring = p.rings.find(r => r.main);
        const side = ([x, y]) => -(x - cx) * ay + (y - cy) * ax;
        for (const sgn of [1, -1]) {
          const half = ring.pts.filter(pt => sgn * side(pt) >= -0.06);
          if (half.length < 3) continue;
          poly2(rb, half, pt => p.eave + R.rise * Math.max(0, 1 - Math.abs(side(pt)) / hw),
            P => [(P[0] - cx) * ax / 10 + (P[1] - cy) * ay / 10, side(P) / 8]);
        }
      }
    } else {
      // Flat roof: a membrane on every outline at the top of the walls.
      const fb = get("flat");
      cur.col = q.setScalar(L.flatTint);
      for (const r of p.rings) poly2(fb, r.pts, () => p.top - 0.05, P => [P[0] / 12, P[1] / 12]);
      cur.col = paint;
      // Cornice: a projecting band around the main outline for flat-roofed blocks and three-deckers; a
      // deeper one with a frieze under it on shops, offices and tall blocks.
      if (p.cls !== "outbuilding" && p.cls !== "industrial" && p.top - p.floor > 12) {
        const cb = get("trim");
        const ring = p.rings.find(r => r.main);
        const heavy = COMMERCIAL.has(p.cls) || p.cls === "apartment" || p.cls === "civic" || big;
        const deep = heavy ? 1.5 : p.cls === "threedecker" ? 1.3 : 0.85;
        const z0 = p.top - (heavy ? 1.0 : p.cls === "threedecker" ? 1.5 : 1.1), z1 = p.top + 0.35;
        const capCol = masonry ? new THREE.Color("#d8cfbf") : trimCol.clone();
        for (const w of p.walls) {
          if (!w.body && w.len < 2) continue;
          if (w.ring !== p.rings.indexOf(ring)) continue;
          const ext = w.facet ? 0.05 : deep;
          cur.col = capCol;
          prism(cb, w, -ext, w.len + ext, z0, z1, deep, w.facet || !heavy ? "ftb" : "ftbse");
          if (heavy) {
            // Frieze and a moulding under the cap.
            prism(cb, w, -0.3, w.len + 0.3, z0 - 0.35, z0, deep * 0.55, "fb");
            cur.col = q.copy(paint).multiplyScalar(masonry ? 0.8 : 0.92);
            prism(cb, w, 0, w.len, z0 - 1.15, z0 - 0.35, 0.18, "fb");
          }
        }
        cur.col = paint;
      }
    }
  }
  k = plans.length;
  const group = new THREE.Group();
  group.name = "fronts " + name;
  for (const [key, b] of buckets) {
    if (!b.tris) continue;
    while (b.starts.length < plans.length) b.starts.push(b.tris);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(b.pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(b.uv, 2));
    g.setAttribute("color", new THREE.Float32BufferAttribute(b.col, 3));
    g.setAttribute("wallBase", new THREE.Float32BufferAttribute(b.wb, 1));
    g.setAttribute("wallInfo", new THREE.Float32BufferAttribute(b.wi, 2));
    if (key.startsWith("mask:")) {
      g.setAttribute("framePaint", new THREE.Float32BufferAttribute(b.fp, 3));
      g.setAttribute("site", new THREE.Float32BufferAttribute(b.site, 2));
    }
    g.computeVertexNormals();
    g.computeBoundingSphere();
    const [kind, finish, shape] = key.split(":");
    const material = kind === "mask" ? mats.masked(finish, shape) : kind === "plain" ? mats.plain(finish) :
      kind === "roof" ? mats.roof : kind === "flat" ? mats.flat : mats.trim;
    const mesh = new THREE.Mesh(g, material);
    mesh.name = "fronts " + key + " " + name;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData = {kind: "structures", source: "MassGIS", starts: b.starts, records,
      illustration: kind === "roof" || kind === "flat" ? "roof form and cover" :
        kind === "trim" ? "eaves, rakes and cornices" : "wall finish, paint and painted windows"};
    group.add(mesh);
  }
  return group;
}

export {doorBay};
