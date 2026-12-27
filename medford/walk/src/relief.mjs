// Relief near the walker: window bays with casings, sills, heads and sashes, glass that opens onto a
// room, storey belts and cornices, corner boards, the front door with its hood and stoop, and
// shopfronts on the street wall of a structure whose assessor use is retail or mixed use. All of it is
// illustration, built from the shared Cambridge bay generators: viewer/details.js (detailBay, belt),
// viewer/shop.js (storefront), viewer/depth.js (deepBay) and viewer/rooms.js (instanceRooms).
// The bays sit exactly where shell.mjs paints windows on far walls (fronts.mjs bays()).
//
// reliefSteps(THREE, plans, opts) is a generator: it yields between structures so a frame never spends
// long on it, and returns a Group of instanced meshes. opts: {eye: [x, y], fine, mats, sky, ground,
// mobile}.
import {detailBay, belt} from "../../../viewer/details.js";
import {storefront} from "../../../viewer/shop.js";
import {deepBay, depthLimits} from "../../../viewer/depth.js";
import {HOME, SHOP, OFFICE, instanceRooms} from "../../../viewer/rooms.js";
import {bays, doorBay, porchLevels} from "./fronts.mjs";

const RAIL = "#2f3134";

export function* reliefSteps(THREE, plans, opts) {
  const {eye, fine, mats, ground, mobile} = opts;
  const lim = depthLimits(mobile);
  const blocks = [], glass = [];
  const colors = new Map();
  const color = c => (colors.has(c) ? colors.get(c) : (colors.set(c, new THREE.Color(c)), colors.get(c)));
  let count = 0;
  for (const p of plans) {
    if (++count % 6 === 0) yield;
    const L = p.look;
    const kind = p.cls === "shop" ? SHOP : p.cls === "house" || p.cls === "threedecker" || p.cls === "apartment" ? HOME : OFFICE;
    p.walls.forEach((w, wi) => {
      if (!w.body) return;
      const mx = (w.x0 + w.x1) / 2, my = (w.y0 + w.y1) / 2;
      const dist = Math.hypot(mx - eye[0], my - eye[1]);
      const ex = (w.x1 - w.x0) / w.len, ey = (w.y1 - w.y0) / w.len;
      const {n, slot} = bays(w);
      // Frame for one bay: centre u along the wall, bottom z.
      let cu = 0, bz = 0, room = null;
      const put = (arr, x, y, z, bw, bh, bd, c) => {
        if (!(bw > 0 && bh > 0 && bd > 0)) return;
        const u = cu + x;
        arr.push([w.x0 + ex * u + w.nx * z, w.y0 + ey * u + w.ny * z, bz + y, w.nx, w.ny, bw, bh, bd, c,
          room, arr === glass ? [room ? x : 0, y, bw, bh] : null]);
      };
      const box = (x, y, z, bw, bh, bd, c) => put(blocks, x, y, z, bw, bh, bd, c);
      const pane = (x, y, z, bw, bh, c) => put(glass, x, y, z, bw, bh, 0.01, c);
      const near = dist < fine;
      const front = p.front === wi;
      const wood = L.kind === "wood";
      const style = {kind: L.kind === "stucco" ? "stucco" : L.kind, style: L.style, year: L.year,
        trim: L.trim, accent: L.accent, front, levels: p.levels};
      // Water table and corner boards on wood; a stone base course on masonry.
      cu = w.len / 2;
      bz = p.floor;
      box(0, 0.08, 0.06, w.len + (wood ? 0.3 : 0), 0.18, wood ? 0.16 : 0.12, wood ? L.trim : "#c9c0b0");
      if (wood && near)
        for (const s of [-1, 1]) box(s * (w.len / 2 - 0.2), p.levels * p.storey / 2, 0.06, 0.42, p.levels * p.storey, 0.12, L.trim);
      for (let level = 0; level < p.levels; level++) {
        bz = p.floor + level * p.storey;
        cu = w.len / 2;
        room = null;
        // A pitched roof's eave and fascia finish the top storey; a flat roof gets the cornice from belt().
        if (level < p.levels - 1 || p.roof.form === "flat")
          belt({...style, width: w.len, height: p.storey, story: level, seed: L.seed + level}, box);
        if (level === 0 && front && p.cls === "shop") {
          // Shopfront bays on the street wall: only for a retail or mixed-use assessor record.
          const m = Math.max(1, Math.round(w.len / 13)), s = w.len / m;
          if (s < 7.2) continue;
          box(0, -0.2, 0.1, w.len, 0.45, 0.22, "#89847a");
          for (let j = 0; j < m; j++) {
            cu = s * (j + 0.5);
            room = [s - 0.1, Math.min(13.6, p.storey - 0.4), (L.seed % 997) + j * 7.3, SHOP];
            storefront({width: s - 0.04, height: Math.min(13.6, Math.max(8, p.storey - 0.4)), year: L.year || 1925,
              kind: L.kind, accent: L.accent, seed: L.seed + j * 71, door: j === Math.floor(m / 2), quality: near ? 1 : 0},
            box, pane);
          }
          room = null;
          continue;
        }
        const porch = front ? porchLevels(p) : 0;
        if (porch && level === 0) {
          const db = doorBay(p, w), other = db === 0 ? 1 : db - 1;
          cu = slot * ((Math.min(db, other) + Math.max(db, other)) / 2 + 0.5);
          porchFront(Math.min(2 * slot - 0.4, 17), porch, db < other ? -1 : 1, near);
          cu = w.len / 2;
        }
        const door = level === 0 && front && (p.cls === "house" || p.cls === "threedecker" || p.cls === "apartment" ||
          p.cls === "office" || p.cls === "civic") ? doorBay(p, w) : -1;
        for (let i = 0; i < n; i++) {
          cu = slot * (i + 0.5);
          const width = Math.min(10.9, slot - 0.22);
          if (width < 3.2) continue;
          if (i === door) {
            entry(p, w, box, pane, width, near, porch);
            continue;
          }
          const seed = (L.seed + level * 109 + i * 31) >>> 0;
          room = [Math.max(slot - 0.3, width), p.storey, (seed % 9973) * 0.37, kind];
          const q = {...style, width, height: Math.min(14, Math.max(6, p.storey)), story: level, seed, quality: near ? 1 : 0};
          const deep = near && dist < lim.bayFt ? deepBay(box, pane, lim) : null;
          detailBay(q, deep ? deep.box : box, deep ? deep.pane : pane);
          deep?.flush();
          room = null;
        }
      }
      // The front door: a casing, a panelled door with a lit transom, a hood on brackets and a stoop down
      // to the ground in front of it.
      // A front porch on the door's two bays, one deck a storey up to `levels`, under a flat porch roof:
      // turned columns, railings with balusters, a lattice skirt and steps down from the lowest deck.
      function porchFront(pw, levels, doorSide, near) {
        const D = 6.5, trim = L.trim, deck = "#8d867c", s = p.storey;
        const gx = w.x0 + ex * cu + w.nx * D, gy = w.y0 + ey * cu + w.ny * D;
        const drop = Math.max(0.6, p.floor - ground(gx, gy));
        box(0, -drop / 2 - 0.4, D / 2, pw - 0.3, drop - 0.8, D - 0.3, "#6f685f");
        const stepsAt = doorSide * (pw / 4);
        for (let l = 0; l < levels; l++) {
          const y = l * s;
          box(0, y - 0.35, D / 2, pw, 0.7, D, l ? trim : deck);
          box(0, y - 0.35, D - 0.05, pw + 0.1, 0.75, 0.12, trim);
          for (const x of pw > 13 ? [-pw / 2 + 0.35, 0, pw / 2 - 0.35] : [-pw / 2 + 0.35, pw / 2 - 0.35])
            box(x, y + s / 2, D - 0.35, 0.5, s - 0.7, 0.5, trim);
          // Railings: front (with a gap for the steps on the lowest deck) and both ends.
          const runs = l ? [[-pw / 2 + 0.6, pw / 2 - 0.6]] :
            [[-pw / 2 + 0.6, stepsAt - 2.2], [stepsAt + 2.2, pw / 2 - 0.6]];
          for (const [a, b] of runs) {
            if (b - a < 0.6) continue;
            box((a + b) / 2, y + 3.0, D - 0.35, b - a, 0.22, 0.3, trim);
            box((a + b) / 2, y + 0.45, D - 0.35, b - a, 0.18, 0.25, trim);
            if (near) for (let x = a + 0.25; x < b - 0.1; x += 0.45) box(x, y + 1.72, D - 0.35, 0.12, 2.35, 0.12, trim);
            else box((a + b) / 2, y + 1.72, D - 0.38, b - a, 2.3, 0.06, trim);
          }
          for (const sg of [-1, 1]) {
            box(sg * (pw / 2 - 0.35), y + 3.0, (D - 0.35) / 2, 0.3, 0.22, D - 0.6, trim);
            if (near) for (let z = 0.3; z < D - 0.6; z += 0.45) box(sg * (pw / 2 - 0.35), y + 1.72, z, 0.12, 2.35, 0.12, trim);
            else box(sg * (pw / 2 - 0.35), y + 1.72, (D - 0.35) / 2, 0.06, 2.3, D - 0.6, trim);
          }
        }
        // Porch roof with a fascia.
        box(0, levels * s - 0.25, D / 2 + 0.2, pw + 0.6, 0.5, D + 0.4, "#77706a");
        box(0, levels * s - 0.55, D + 0.35, pw + 0.7, 0.6, 0.14, trim);
        // Steps from the lowest deck to the ground.
        const steps = Math.min(8, Math.max(1, Math.round(drop / 0.62))), riser = drop / steps;
        for (let j = 1; j < steps; j++)
          box(stepsAt, (-drop - j * riser) / 2, D + (j - 0.5) * 0.95, 4.0, drop - j * riser, 0.95, "#9c958a");
      }
      function entry(p, w, box, pane, width, near, porch = 0) {
        const dw = 3.1, dh = Math.min(7.2, p.storey - 1.6);
        const trim = L.trim, door = L.accent;
        box(-(dw / 2 + 0.22), dh / 2 + 0.25, 0.1, 0.44, dh + 0.5, 0.2, trim);
        box(dw / 2 + 0.22, dh / 2 + 0.25, 0.1, 0.44, dh + 0.5, 0.2, trim);
        box(0, dh + 0.75, 0.14, dw + 1.1, 0.5, 0.28, trim);
        box(0, dh / 2 - 0.15, 0.03, dw, dh - 0.3, 0.06, door);
        if (near) {
          for (const y of [dh * 0.27, dh * 0.62]) box(0, y, 0.07, dw - 0.9, dh * 0.24, 0.04, door);
          box(dw / 2 - 0.45, dh * 0.47, 0.09, 0.12, 0.12, 0.12, "#c9b27a");
        }
        room = [dw + 4, p.storey, (L.seed % 977) * 0.41, HOME];
        pane(0, dh + 0.25, 0.05, dw - 0.3, 0.42, "#2a3640");
        room = null;
        if (porch) return;
        // Hood on two brackets.
        box(0, dh + 1.3, 1.25, dw + 2.4, 0.22, 2.6, trim);
        if (near) for (const s of [-1, 1]) box(s * (dw / 2 + 0.7), dh + 0.85, 0.45, 0.22, 0.75, 0.8, trim);
        // Stoop: risers from the first floor down to the ground at the foot of the steps.
        const gx = w.x0 + ex * cu + w.nx * 4, gy = w.y0 + ey * cu + w.ny * 4;
        const drop = Math.max(0, p.floor - ground(gx, gy));
        const steps = Math.min(8, Math.max(1, Math.round(drop / 0.62)));
        const riser = drop / steps;
        const stone = wood ? "#b8b0a2" : "#a9a196";
        box(0, -drop / 2, 1.6, dw + 2.2, drop, 3.2, stone);
        for (let j = 1; j < steps; j++)
          box(0, -drop + (steps - j) * riser / 2, 3.2 + j * 1.0 - 0.5, dw + 2.2 + j * 0.02, (steps - j) * riser, 1.0, stone);
        if (near && steps >= 3)
          for (const s of [-1, 1]) {
            // Iron railing: a post at the top and the foot, and a rail stepping down with the treads.
            const x = s * (dw / 2 + 1.05);
            box(x, 1.4, 0.3, 0.12, 2.8, 0.12, RAIL);
            box(x, 1.4 - drop, 3.2 + (steps - 1) - 0.3, 0.12, 2.8, 0.12, RAIL);
            box(x, 2.8, 1.6, 0.1, 0.1, 3.2, RAIL);
            for (let j = 1; j < steps; j++) box(x, 2.8 - j * riser, 3.2 + j - 0.5, 0.1, 0.1, 1.0, RAIL);
          }
      }
    });
  }
  yield;
  const group = new THREE.Group();
  group.name = "front relief";
  group.userData.illustration = "window bays, doors, stoops, belts and shopfronts";
  const m = new THREE.Matrix4();
  for (const [items, isGlass] of [[blocks, false], [glass, true]]) {
    if (!items.length) continue;
    const geo = isGlass ? new THREE.PlaneGeometry() : new THREE.BoxGeometry();
    const mesh = new THREE.InstancedMesh(geo, isGlass ? mats.glassFor(opts.sky) : mats.solid, items.length);
    for (let i = 0; i < items.length; i++) {
      const [X, Y, H, nx, ny, w, h, d, c] = items[i];
      m.set(-ny * w, 0, nx * d, X, 0, h, 0, H, -nx * w, 0, -ny * d, -Y, 0, 0, 0, 1);
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, isGlass ? color(c).clone().lerp(color("#eaf1f2"), 0.67) : color(c));
      if (i && i % 4096 === 0) yield;
    }
    if (isGlass) {
      const {room, pane} = instanceRooms(items.map(q => q[9] || [0, 0, 0, -1]), items.map(q => q[10] || [0, 0, 0, 0]));
      geo.setAttribute("room", room);
      geo.setAttribute("pane", pane);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.castShadow = !isGlass;
    mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    mesh.name = isGlass ? "front glazing" : "front trim";
    mesh.userData = {illustration: isGlass ? "window glass and rooms" : "window bays, doors, stoops, belts and shopfronts"};
    mesh.raycast = () => {};
    group.add(mesh);
  }
  group.userData.counts = {boxes: blocks.length, panes: glass.length};
  return group;
}
