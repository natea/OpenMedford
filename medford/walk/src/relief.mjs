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
import {bays, doorBay, porchLevels, porchDepth, levelZ, storeyH} from "./fronts.mjs";

const RAIL = "#2f3134";
const SIGNS = ["#e9e1cc", "#d8c9a3", "#c7d2cc", "#efe4c4", "#d6c2b0"];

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
    const shopWalls = new Set(p.shopWalls || []);
    p.walls.forEach((w, wi) => {
      // A facet of a curved run keeps its painted windows (shell.mjs); no relief bays there.
      if (!w.body || w.facet) return;
      const mx = (w.x0 + w.x1) / 2, my = (w.y0 + w.y1) / 2;
      const dist = Math.hypot(mx - eye[0], my - eye[1]);
      const ex = (w.x1 - w.x0) / w.len, ey = (w.y1 - w.y0) / w.len;
      const {n, slot} = bays(w);
      // Frame for one bay: centre u along the wall, bottom z.
      let cu = 0, bz = 0, room = null, shear = null;
      const put = (arr, x, y, z, bw, bh, bd, c) => {
        if (!(bw > 0 && bh > 0 && bd > 0)) return;
        const u = cu + x;
        arr.push([w.x0 + ex * u + w.nx * z, w.y0 + ey * u + w.ny * z, bz + y, w.nx, w.ny, bw, bh, bd, c,
          room, arr === glass ? [room ? x : 0, y, bw, bh] : null, shear]);
      };
      const box = (x, y, z, bw, bh, bd, c) => put(blocks, x, y, z, bw, bh, bd, c);
      // A sloped board: its centre line rises kx ft a foot along the wall and kz ft a foot out from it.
      const slope = (kx, kz, x, y, z, bw, bh, bd, c) => {
        shear = [kx, kz];
        box(x, y, z, bw, bh, bd, c);
        shear = null;
      };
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
      const bodyH = levelZ(p, p.levels);
      if (wood && near)
        for (const s of [-1, 1]) box(s * (w.len / 2 - 0.2), bodyH / 2, 0.06, 0.42, bodyH, 0.12, L.trim);
      const porch = front ? porchLevels(p) : 0;
      const door = front && (p.cls === "house" || p.cls === "threedecker" || p.cls === "apartment" ||
        p.cls === "civic" || (p.cls === "office" && !shopWalls.has(wi))) ? doorBay(p, w) : -1;
      // A two-storey box bay window on some wood houses: the front bay farthest from the door.
      const bayAt = front && wood && !porch && p.cls === "house" && p.levels >= 2 && n >= 3 && L.seed % 3 === 1 ?
        (door <= n / 2 ? n - 1 : 0) : -1;
      for (let level = 0; level < p.levels; level++) {
        bz = p.floor + levelZ(p, level);
        const sh = storeyH(p, level);
        cu = w.len / 2;
        room = null;
        // A pitched roof's eave and fascia finish the top storey; a flat roof gets the cornice from belt().
        if (level < p.levels - 1 || p.roof.form === "flat")
          belt({...style, width: w.len, height: sh, story: level, seed: L.seed + level}, box);
        if (level === 0 && shopWalls.has(wi)) {
          // Shopfront bays on each street wall of a shop or office record (assessor use), with a blank
          // blade sign on every other pier. No lettering: a sign would claim a record.
          const m = Math.max(1, Math.round(w.len / 13)), s = w.len / m;
          if (s < 7.2) continue;
          const H = Math.min(13.6, Math.max(8, sh - 0.4));
          box(0, -0.2, 0.1, w.len, 0.45, 0.22, "#89847a");
          for (let j = 0; j < m; j++) {
            cu = s * (j + 0.5);
            room = [s - 0.1, H, (L.seed % 997) + j * 7.3, p.cls === "office" ? OFFICE : SHOP];
            storefront({width: s - 0.04, height: H, year: L.year || 1925, kind: L.kind, accent: L.accent,
              seed: L.seed + j * 71, door: m < 3 ? j === Math.floor(m / 2) : j % 2 === 0, quality: near ? 1 : 0},
            box, pane);
            room = null;
            // A blank painted sign board on the fascia, so the sign band reads as a sign and not a void.
            const fy1 = H - 0.5, fh = Math.min(1.8, Math.max(1.1, H * 0.13));
            const board = SIGNS[(L.seed + j * 7) % SIGNS.length];
            box(0, fy1 - fh / 2, 0.5, s - 2.4, fh - 0.3, 0.12, board);
            box(0, fy1 - fh / 2, 0.47, s - 2.1, fh - 0.08, 0.1, L.accent);
            if (near && j % 2 === 1 && H > 11) {
              box(-s / 2 + 0.2, H - 3.4, 1.15, 0.14, 1.9, 1.9, L.accent);
              box(-s / 2 + 0.2, H - 3.4, 1.2, 0.2, 1.5, 1.5, "#e9e1cc");
              box(-s / 2 + 0.2, H - 2.3, 0.55, 0.08, 0.08, 0.9, RAIL);
            }
          }
          continue;
        }
        if (porch && level === 0) {
          const db = doorBay(p, w), other = db === 0 ? 1 : db - 1;
          cu = slot * ((Math.min(db, other) + Math.max(db, other)) / 2 + 0.5);
          porchFront(Math.min(2 * slot - 0.4, 17), porch, db < other ? -1 : 1, near);
          cu = w.len / 2;
        }
        for (let i = 0; i < n; i++) {
          cu = slot * (i + 0.5);
          const width = Math.min(10.9, slot - 0.22);
          if (width < 3.2) continue;
          if (level === 0 && i === door) {
            entry(p, w, box, pane, width, near, porch);
            continue;
          }
          if (i === bayAt) {
            if (level === 0) bayWindow(Math.min(slot * 1.1, 9.5), Math.min(2, p.levels), near);
            continue;
          }
          const seed = (L.seed + level * 109 + i * 31) >>> 0;
          room = [Math.max(slot - 0.3, width), sh, (seed % 9973) * 0.37, kind];
          const q = {...style, width, height: Math.min(14, Math.max(6, sh)), story: level, seed, quality: near ? 1 : 0};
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
        const D = porchDepth(p), trim = L.trim, deck = "#8d867c", s = p.storey;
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
        // Porch roof with a fascia, and a pediment over a one-storey porch.
        box(0, levels * s - 0.25, D / 2 + 0.2, pw + 0.6, 0.5, D + 0.4, "#77706a");
        box(0, levels * s - 0.55, D + 0.35, pw + 0.7, 0.6, 0.14, trim);
        if (levels === 1 && near !== null) pediment(0, s, D + 0.3, pw + 0.7, Math.min(3.2, pw * 0.2), trim);
        // Steps from the lowest deck to the ground.
        const steps = Math.min(8, Math.max(1, Math.round(drop / 0.62))), riser = drop / steps;
        for (let j = 1; j < steps; j++)
          box(stepsAt, (-drop - j * riser) / 2, D + (j - 0.5) * 0.95, 4.0, drop - j * riser, 0.95, "#9c958a");
      }
      // A pediment: two rake boards rising to a peak and a stepped tympanum, centred at x, base at y,
      // its face at z out from the wall.
      function pediment(x, y, z, width, rise, trim) {
        const k = rise / (width / 2);
        for (const s of [-1, 1])
          slope(-s * k, 0, x + s * width / 4, y + rise / 2 + 0.2, z, width / 2 + 0.25, 0.42, 0.5, trim);
        for (let j = 0; j < 4; j++) {
          const h = rise * (j + 0.5) / 4, half = (width / 2) * (1 - (j + 1) / 4.4);
          box(x, y + h, z - 0.12, 2 * half, rise / 4 + 0.02, 0.2, trim);
        }
        box(x, y + 0.05, z, width + 0.2, 0.3, 0.5, trim);
      }
      // A box bay window, `storeys` high, projecting 2.2 ft: paint-coloured sides, a pane per storey and a
      // flat cap. Illustration on wood houses only.
      function bayWindow(bw, storeys, near) {
        const D = 2.2, h = storeys * p.storey, trim = L.trim;
        box(0, h / 2 - 0.4, D / 2, bw, h + 0.8, D, L.wall);
        box(0, h + 0.3, D / 2 + 0.15, bw + 0.6, 0.45, D + 0.4, trim);
        box(0, h + 0.62, D / 2 + 0.1, bw + 0.4, 0.2, D + 0.2, "#6e6a66");
        box(0, -0.35, D / 2 + 0.05, bw + 0.3, 0.3, D + 0.15, trim);
        for (const s of [-1, 1]) box(s * (bw / 2 - 0.15), h / 2, D + 0.02, 0.32, h, 0.1, trim);
        for (let l = 0; l < storeys; l++) {
          const y0 = l * p.storey + 2.2, ph = Math.min(5.6, p.storey - 3.4);
          box(0, y0 - 0.15, D + 0.1, bw - 0.9, 0.3, 0.25, trim);
          box(0, y0 + ph + 0.2, D + 0.06, bw - 0.9, 0.4, 0.14, trim);
          for (const s of [-1, 0, 1]) box(s * (bw - 1.6) / 3, y0 + ph / 2, D + 0.05, 0.22, ph, 0.1, trim);
          room = [bw, p.storey, (L.seed % 991) * 0.31 + l, HOME];
          pane(0, y0 + ph / 2, D + 0.02, bw - 1.3, ph, "#2a3640");
          room = null;
          if (l < storeys - 1) box(0, (l + 1) * p.storey, D + 0.05, bw, 0.4, 0.14, trim);
        }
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
        const portico = wood && L.seed % 2 === 0;
        if (portico) {
          // A portico: two columns on the landing, an entablature and a pediment.
          for (const s of [-1, 1]) {
            box(s * (dw / 2 + 0.95), (dh + 1.1) / 2, 2.75, 0.42, dh + 1.1, 0.42, trim);
            box(s * (dw / 2 + 0.95), 0.15, 2.75, 0.6, 0.3, 0.6, trim);
            box(s * (dw / 2 + 0.95), 0.2, 0.15, 0.3, 0.4, 0.3, trim);
          }
          box(0, dh + 1.35, 1.6, dw + 2.9, 0.5, 3.25, trim);
          box(0, dh + 1.62, 1.6, dw + 2.7, 0.08, 3.1, "#77706a");
          pediment(0, dh + 1.6, 3.15, dw + 3.0, 1.35, trim);
        } else {
          // Hood on two brackets.
          box(0, dh + 1.3, 1.25, dw + 2.4, 0.22, 2.6, trim);
          if (near) for (const s of [-1, 1]) box(s * (dw / 2 + 0.7), dh + 0.85, 0.45, 0.22, 0.75, 0.8, trim);
        }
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
            // Iron railing: a newel at the landing edge and at the foot, a level rail over the landing and
            // one sloped rail down the flight, with pickets under both.
            const x = s * (dw / 2 + 1.05), run = steps - 1, foot = 3.2 + run - 0.25;
            const H = 2.9, k = riser; // the flight drops one riser a foot
            box(x, H / 2, 0.25, 0.14, H, 0.14, RAIL);
            box(x, H / 2, 3.05, 0.14, H, 0.14, RAIL);
            box(x, H / 2 - run * k, foot, 0.14, H, 0.14, RAIL);
            box(x, H, 1.65, 0.1, 0.12, 2.8, RAIL);
            slope(0, -k, x, H - (foot - 3.05) / 2 * k, (3.05 + foot) / 2, 0.1, 0.12, foot - 3.05, RAIL);
            slope(0, -k, x, 0.35 - (foot - 3.05) / 2 * k, (3.05 + foot) / 2, 0.06, 0.08, foot - 3.05, RAIL);
            for (let z = 0.7; z < 3.0; z += 0.55) box(x, H / 2, z, 0.05, H, 0.05, RAIL);
            for (let z = 3.5; z < foot - 0.2; z += 0.5) {
              const t = (z - 3.05) * k;
              box(x, (H + 0.35) / 2 - t, z, 0.05, H - 0.35, 0.05, RAIL);
            }
          }
      }
    });
  }
  yield;
  const group = new THREE.Group();
  group.name = "front relief";
  group.userData.illustration = "window bays, doors, stoops, porches, bay windows, belts, shopfronts, awnings and sign boards";
  const m = new THREE.Matrix4();
  for (const [items, isGlass] of [[blocks, false], [glass, true]]) {
    if (!items.length) continue;
    const geo = isGlass ? new THREE.PlaneGeometry() : new THREE.BoxGeometry();
    const mesh = new THREE.InstancedMesh(geo, isGlass ? mats.glassFor(opts.sky) : mats.solid, items.length);
    for (let i = 0; i < items.length; i++) {
      const [X, Y, H, nx, ny, w, h, d, c, , , k] = items[i];
      m.set(-ny * w, 0, nx * d, X, k ? k[0] * w : 0, h, k ? k[1] * d : 0, H, -nx * w, 0, -ny * d, -Y, 0, 0, 0, 1);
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
    mesh.userData = {illustration: isGlass ? "window glass and rooms" : "window bays, doors, stoops, porches, bay windows, belts, shopfronts, awnings and sign boards"};
    mesh.raycast = () => {};
    group.add(mesh);
  }
  group.userData.counts = {boxes: blocks.length, panes: glass.length};
  return group;
}
