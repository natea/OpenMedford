// three.js objects for the Medford Walk. THREE is passed in, so Node tests can build a scene
// without a browser. Every object says what it shows: userData.source names its record source,
// and userData.illustration is set on anything drawn as illustration. Geometry mode builds none.
import {SLAB_FT, TILE_FT} from "./geo.mjs";

function hash(n) {
  n = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
  n ^= n >>> 13;
  return Math.imul(n, 0xc2b2ae35) >>> 0;
}

/** Signed area of a flat ring in any unit; positive when counter-clockwise. */
function area(r) {
  let a = 0;
  for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) a += r[j] * r[i + 1] - r[i] * r[j + 1];
  return a / 2;
}

/** The box a structure is drawn as, in feet: base, top and whether its height is mapped. */
export function boxOf(b, heights, ground) {
  let lo = Infinity, hi = -Infinity, sx = 0, sy = 0, n = 0;
  for (const poly of b[5]) {
    const r = poly[0];
    for (let k = 0; k < r.length; k += 2) {
      const z = ground(r[k] / 10, r[k + 1] / 10);
      lo = Math.min(lo, z);
      hi = Math.max(hi, z);
      sx += r[k];
      sy += r[k + 1];
      n++;
    }
  }
  const h = heights ? heights.get(b[0]) : undefined;
  const base = lo - 0.3;
  if (!h) return {base, top: hi + SLAB_FT, height: null};
  const top = Math.max(ground(sx / n / 10, sy / n / 10) + h.ft, base + 2);
  return {base, top, height: h.ft};
}

/**
 * One merged mesh for the structures of a walk tile. Returns {mesh, windows, starts, records}:
 * starts[k] is the first triangle of record k, for picking; windows is the illustrated window
 * overlay or null.
 */
export function buildingMeshes(THREE, tile, heights, ground, style, opts = {}) {
  const pos = [], col = [], starts = [], records = [];
  const win = [], winUv = [];
  const c = new THREE.Color();
  const illustrated = style.name === "illustrated";
  let tris = 0;
  const push = (x, z, y) => pos.push(x, z, -y);
  const color = (hex, n) => {
    c.set(hex);
    for (let k = 0; k < n; k++) col.push(c.r, c.g, c.b);
  };
  for (const b of tile.b) {
    const box = boxOf(b, heights, ground);
    starts.push(tris);
    records.push({row: b[0], struct: b[1], imageryDate: b[2], imagery: b[3], type: b[4], ...box});
    const mapped = box.height !== null;
    const bs = style.building;
    const wall = !mapped ? bs.slab : illustrated ? bs.walls[hash(b[0]) % bs.walls.length] : bs.wall;
    const roof = !mapped ? bs.slabRoof : bs.roof;
    for (const poly of b[5]) {
      for (const r of poly) {
        for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
          const x0 = r[j] / 10, y0 = r[j + 1] / 10, x1 = r[i] / 10, y1 = r[i + 1] / 10;
          push(x0, box.base, y0); push(x1, box.base, y1); push(x1, box.top, y1);
          push(x0, box.base, y0); push(x1, box.top, y1); push(x0, box.top, y0);
          color(wall, 6);
          tris += 2;
        }
      }
      const outer = [], holes = [];
      poly.forEach((r, n) => {
        const pts = [];
        for (let k = 0; k < r.length; k += 2) pts.push(new THREE.Vector2(r[k] / 10, r[k + 1] / 10));
        n ? holes.push(pts) : outer.push(...pts);
      });
      const all = outer.concat(...holes);
      for (const t of THREE.ShapeUtils.triangulateShape(outer, holes)) {
        for (const v of t) push(all[v].x, box.top, all[v].y);
        color(roof, 3);
        tris++;
      }
      // Window rhythm: one textured strip per long outer wall of a mapped structure 12 ft or taller.
      if (illustrated && mapped && box.height >= 12) {
        const r = poly[0];
        const sign = area(r) > 0 ? 1 : -1;
        const z0 = box.top - box.height + 3, z1 = box.top - 1.5;
        for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
          const x0 = r[j] / 10, y0 = r[j + 1] / 10, x1 = r[i] / 10, y1 = r[i + 1] / 10;
          const len = Math.hypot(x1 - x0, y1 - y0);
          if (len < 7 || z1 - z0 < 6) continue;
          const nx = (sign * (y1 - y0)) / len * 0.2, ny = (-sign * (x1 - x0)) / len * 0.2;
          const a = [x0 + nx, y0 + ny], d = [x1 + nx, y1 + ny];
          const u = Math.max(1, Math.round(len / 9)), v = Math.max(1, Math.round((z1 - z0) / 11));
          win.push(a[0], z0, -a[1], d[0], z0, -d[1], d[0], z1, -d[1], a[0], z0, -a[1], d[0], z1, -d[1], a[0], z1, -a[1]);
          winUv.push(0, 0, u, 0, u, v, 0, 0, u, v, 0, v);
        }
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  g.computeBoundingSphere();
  const mesh = new THREE.Mesh(g, opts.material || new THREE.MeshLambertMaterial({vertexColors: true, side: THREE.DoubleSide}));
  mesh.name = "structures " + tile.tile.join("_");
  mesh.userData = {source: "MassGIS", heights: heights ? "City" : null, kind: "structures", starts, records};
  let windows = null;
  if (win.length) {
    const wg = new THREE.BufferGeometry();
    wg.setAttribute("position", new THREE.Float32BufferAttribute(win, 3));
    wg.setAttribute("uv", new THREE.Float32BufferAttribute(winUv, 2));
    windows = new THREE.Mesh(wg, opts.windowMaterial || new THREE.MeshBasicMaterial({color: 0x34404e}));
    windows.name = "window rhythm " + tile.tile.join("_");
    windows.userData = {illustration: "window rhythm", kind: "windows"};
    windows.raycast = () => {};
  }
  return {mesh, windows, starts, records};
}

/** The ground of a tile: the terrain posts inside it, with the tile's painted texture. */
export function groundMesh(THREE, i, j, ground, step, texture, style) {
  const n = Math.round(TILE_FT / step);
  const pos = [], uv = [], idx = [];
  for (let r = 0; r <= n; r++)
    for (let q = 0; q <= n; q++) {
      const x = i * TILE_FT + q * step, y = j * TILE_FT + r * step;
      pos.push(x, ground(x, y), -y);
      uv.push(q / n, r / n);
    }
  for (let r = 0; r < n; r++)
    for (let q = 0; q < n; q++) {
      const a = r * (n + 1) + q, b = a + 1, c = a + n + 1, d = c + 1;
      idx.push(a, b, d, a, d, c);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial(texture ? {map: texture} : {color: style.ground}));
  m.name = "ground " + i + "_" + j;
  m.userData = {source: "USGS", kind: "ground", tile: [i, j]};
  if (style.groundIllustration) m.userData.illustration = "ground and surface colours";
  return m;
}

/** Simple canopy markers for City tree records that are trees. Illustration only. */
export function treeMarkers(THREE, trees, ground) {
  const live = trees.filter(t => t.kind === "tree");
  if (!live.length) return null;
  const group = new THREE.Group();
  group.name = "tree canopies";
  group.userData = {illustration: "tree canopies", source: "City"};
  const canopy = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1),
    new THREE.MeshLambertMaterial({color: 0x5f7f45, flatShading: true}), live.length);
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.7, 1, 6),
    new THREE.MeshLambertMaterial({color: 0x6b5643}), live.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  live.forEach((t, k) => {
    const z = ground(t.x, t.y);
    const r = 7 + (hash(t.id) % 5);
    m.compose(p.set(t.x, z + 9 + r * 0.8, -t.y), q, s.set(r, r * 0.85, r));
    canopy.setMatrixAt(k, m);
    m.compose(p.set(t.x, z + 5, -t.y), q, s.set(1, 10, 1));
    trunk.setMatrixAt(k, m);
  });
  for (const x of [canopy, trunk]) {
    x.userData = {illustration: "tree canopies"};
    x.raycast = () => {};
    group.add(x);
  }
  return group;
}

/** A tall marker at each station point. The point is the MBTA feed's, so the marker is approximate. */
export function stationMarkers(THREE, stations, ground) {
  const group = new THREE.Group();
  group.name = "stations";
  group.userData = {source: "MBTA", approximate: true};
  const mat = new THREE.MeshLambertMaterial({color: 0x6d2f94});
  for (const st of stations) {
    const z = ground(st.point[0], st.point[1]);
    const post = new THREE.Mesh(new THREE.BoxGeometry(1, 14, 1), mat);
    post.position.set(st.point[0], z + 7, -st.point[1]);
    const sign = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 0.6), mat);
    sign.position.set(st.point[0], z + 14, -st.point[1]);
    for (const x of [post, sign]) {
      x.userData = {source: "MBTA", kind: "station", station: st, approximate: true};
      group.add(x);
    }
  }
  return group;
}

/** A sky dome that follows the camera. Illustration only. */
export function skyDome(THREE) {
  const g = new THREE.SphereGeometry(3800, 24, 12);
  const col = [];
  const top = new THREE.Color(0x5f8fc0), mid = new THREE.Color(0xbcd3e2), c = new THREE.Color();
  const p = g.attributes.position;
  for (let k = 0; k < p.count; k++) {
    const t = Math.max(0, p.getY(k) / 3800);
    c.copy(mid).lerp(top, Math.pow(t, 0.6));
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false}));
  m.name = "sky";
  m.renderOrder = -1;
  m.userData = {illustration: "sky"};
  m.raycast = () => {};
  return m;
}

/** Every object under root that is marked as illustration, as [name, label]. */
export function illustrationsIn(root) {
  const out = [];
  root.traverse(o => {
    if (o.userData && o.userData.illustration) out.push([o.name, o.userData.illustration]);
  });
  return out;
}
