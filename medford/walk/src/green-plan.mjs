// Trees and greenery, the pure part: which City tree records the Walk draws near the walker and how
// (branched, or a cheaper crown of cards), the illustrative crown habit each recorded species gets,
// shrubs along the edges of mapped parks, and the merge of generated tree buffers into one batch.
// No three.js object here, so node tests can run it. green.mjs draws.
//
// Units: feet east and north on the Medford grid. Trunk diameter is the City's diameter at breast
// height in inches; 0 means the City records none, and the tree is then drawn at an assumed 11 in.
import {treeForm} from "../../../viewer/tree-records.mjs";

/** Distance budgets, as the Cambridge walk uses them (viewer/walk.js blockTrees). */
export const BUDGET = {
  desktop: {near: 85, distant: 300, reach: 520, shrubs: 160, shrubReach: 300},
  phone: {near: 50, distant: 150, reach: 460, shrubs: 80, shrubReach: 220},
};
/** The walker moves this far from the last centre before the trees are chosen again. */
export const STRIDE = 110;
/** Trunk diameter drawn when the City records none, in inches (viewer/walk.js uses the same). */
export const UNRECORDED_DBH = 11;

// Medford's inventory names trees "Maple, Norway", "Pear, Callery". viewer/tree-records.mjs treeForm
// reads the Cambridge labels ("Maple", "Pear") and keys habits by genus; these are the Medford heads it
// does not know, mapped to the habit of their genus in the same table.
const HEADS = {
  plum: "compact", apple: "compact", crabapple: "compact", hawthorn: "compact", redbud: "compact",
  cherry: "compact", lilac: "compact", serviceberry: "compact", dogwood: "compact", magnolia: "compact",
  redcedar: "cone", cedar: "cone", hemlock: "cone", spruce: "cone", pine: "cone", fir: "cone", arborvitae: "cone",
  juniper: "cone", "dawn redwood": "cone", baldcypress: "cone",
  sweetgum: "spire", tupelo: "spire", "tulip tree": "spire", cottonwood: "spire", poplar: "spire", aspen: "spire",
  hornbeam: "spire", hophornbeam: "spire", pear: "spire",
  birch: "airy", "tree of heaven": "airy", "kentucky coffeetree": "airy", yellowwood: "airy", "pagoda tree": "airy",
  honeylocust: "airy", locust: "airy", ash: "airy",
  basswood: "rounded", boxelder: "rounded", maple: "rounded", linden: "rounded",
  walnut: "spreading", hickory: "spreading", hackberry: "spreading", catalpa: "spreading", willow: "spreading",
  oak: "spreading", beech: "spreading", horsechestnut: "spreading", buckeye: "spreading",
  zelkova: "vase", elm: "vase", planetree: "plane", sycamore: "plane", ginkgo: "fan",
};

/** The illustrative crown habit of a recorded common name ("" draws the generic broadleaf). */
export function habit(name) {
  const full = String(name || "").trim();
  if (!full) return "";
  const head = full.split(",")[0].trim();
  return treeForm(head) || HEADS[head.toLowerCase()] || treeForm(full) || "";
}

/** Live trees in a compact form for selection: {x, y, dbh, form, id, name, i}. */
export function treeTable(records) {
  const out = [];
  for (const t of records) {
    if (t.kind !== "tree") continue;
    out.push({x: t.x, y: t.y, dbh: t.dbh, form: habit(t.name), id: t.id, name: t.name, i: out.length});
  }
  return out;
}

/** A coarse grid over the table, so choosing around the walker does not scan 9,000 records. */
export function gridOf(items, cell = 250) {
  const cells = new Map();
  for (const it of items) {
    const k = Math.floor(it.x / cell) + "_" + Math.floor(it.y / cell);
    if (!cells.has(k)) cells.set(k, []);
    cells.get(k).push(it);
  }
  return {cell, cells};
}
export function around(grid, x, y, r) {
  const {cell, cells} = grid, out = [];
  for (let i = Math.floor((x - r) / cell); i <= Math.floor((x + r) / cell); i++)
    for (let j = Math.floor((y - r) / cell); j <= Math.floor((y + r) / cell); j++) {
      const c = cells.get(i + "_" + j);
      if (c) for (const it of c) if ((it.x - x) ** 2 + (it.y - y) ** 2 <= r * r) out.push(it);
    }
  return out;
}

/**
 * Choose the trees around (x, y): the nearest `near` get branches, the next `distant` within `reach` a
 * crown of cards. Returns arguments for viewer/green.js tree(x, z, dbh, distant, form, record) in scene
 * coordinates (z is minus north), nearest first, with the record index as `record`.
 */
export function chooseTrees(grid, x, y, budget) {
  const list = around(grid, x, y, budget.reach);
  const d = t => (t.x - x) ** 2 + (t.y - y) ** 2;
  list.sort((a, b) => d(a) - d(b));
  const near = list.slice(0, budget.near), distant = list.slice(budget.near, budget.near + budget.distant);
  const point = (t, far) => [t.x, -t.y, t.dbh > 0 ? t.dbh : UNRECORDED_DBH, far, t.form, t.i];
  return {near: near.map(t => point(t, false)), distant: distant.map(t => point(t, true))};
}

// ---------- shrubs along park edges ----------

function hash2(x, y) {
  let h = (Math.round(x * 7.3) * 374761393 + Math.round(y * 3.1) * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/**
 * Shrubs set just inside the outer edge of mapped parks and open space near (x, y), about every 26 ft
 * with gaps, placed by position alone so they stay put as the walker moves. `lawns` are polygons in
 * tenths of a foot ([outer ring, ...holes] or one flat ring), as streetSection returns them. Returns
 * viewer/green.js shrub(x, z, width, height) arguments, nearest first. Illustration: no record maps a
 * shrub.
 */
export function chooseShrubs(lawns, x, y, budget, boxes) {
  const r = budget.shrubReach, out = [];
  for (let k = 0; k < lawns.length; k++) {
    const ring = Array.isArray(lawns[k][0]) ? lawns[k][0] : lawns[k];
    const b = boxes ? boxes[k] : null;
    if (b && (b[0] / 10 > x + r || b[1] / 10 < x - r || b[2] / 10 > y + r || b[3] / 10 < y - r)) continue;
    // Which way is inside: the sign of the ring's area.
    let area = 0;
    for (let i = 0; i < ring.length; i += 2) {
      const j = (i + 2) % ring.length;
      area += ring[i] * ring[j + 1] - ring[j] * ring[i + 1];
    }
    if (Math.abs(area) / 200 < 900) continue; // under 900 sq ft: a traffic island or a strip, not a park
    const side = area > 0 ? 1 : -1;
    for (let i = 0; i < ring.length; i += 2) {
      const j = (i + 2) % ring.length;
      const ax = ring[i] / 10, ay = ring[i + 1] / 10, bx = ring[j] / 10, by = ring[j + 1] / 10;
      const len = Math.hypot(bx - ax, by - ay);
      if (len < 12) continue;
      const ux = (bx - ax) / len, uy = (by - ay) / len;
      // Inward normal: left of the edge for a counter-clockwise ring.
      const nx = -uy * side, ny = ux * side;
      for (let s = 8; s < len - 6; s += 26) {
        const px = ax + ux * s + nx * 4.5, py = ay + uy * s + ny * 4.5;
        if ((px - x) ** 2 + (py - y) ** 2 > r * r) continue;
        const h = hash2(px, py);
        if (h < 0.3) continue;
        const w = 3.2 + 3.4 * hash2(py, px), tall = 2.4 + 2.2 * h;
        out.push([px, py, w, tall]);
      }
    }
  }
  out.sort((a, b) => (a[0] - x) ** 2 + (a[1] - y) ** 2 - ((b[0] - x) ** 2 + (b[1] - y) ** 2));
  return out.slice(0, budget.shrubs).map(([px, py, w, h]) => ["shrub", px, -py, w, h]);
}

// ---------- merging generated batches ----------

/**
 * Concatenate viewer/green.js batches ({pos, uv, col, ix, ranges?, crownOffset?, leafTone?}) into one,
 * so a block of trees made a few at a time is still one draw call per material. Ranges are face
 * ranges and are shifted with the faces.
 */
export function mergeBatches(parts) {
  parts = parts.filter(Boolean);
  if (!parts.length) return null;
  const sum = k => parts.reduce((a, p) => a + (p[k] ? p[k].length : 0), 0);
  const verts = sum("pos") / 3;
  const out = {
    pos: new Float32Array(sum("pos")), uv: new Float32Array(sum("uv")), col: new Float32Array(sum("col")),
    ix: verts > 65535 ? new Uint32Array(sum("ix")) : new Uint16Array(sum("ix")),
  };
  const leaf = parts.every(p => p.crownOffset);
  if (leaf) {
    out.crownOffset = new Float32Array(sum("crownOffset"));
    out.leafTone = new Float32Array(sum("leafTone"));
  }
  const ranges = [];
  let v = 0, f = 0, o = {pos: 0, uv: 0, col: 0, ix: 0, crownOffset: 0, leafTone: 0};
  for (const p of parts) {
    for (const k of ["pos", "uv", "col"].concat(leaf ? ["crownOffset", "leafTone"] : [])) {
      out[k].set(p[k], o[k]);
      o[k] += p[k].length;
    }
    for (let i = 0; i < p.ix.length; i++) out.ix[o.ix + i] = p.ix[i] + v;
    o.ix += p.ix.length;
    if (p.ranges) for (let i = 0; i < p.ranges.length; i += 3) ranges.push(p.ranges[i] + f, p.ranges[i + 1] + f, p.ranges[i + 2]);
    v += p.pos.length / 3;
    f += p.ix.length / 3;
  }
  if (ranges.length) out.ranges = new Uint32Array(ranges);
  return out;
}

/**
 * The illustrative scale of a tree against viewer/green.js, which draws every trunk under 8 in as a
 * 4 in trunk with a 7.4 ft crown above 14.5 ft of bare stem. A young street tree is smaller: 2 in draws
 * at 0.55 (about 16 ft tall), 4 in at 0.7, 8 in and over at full size. Scaling the whole tree keeps the
 * recorded trunk diameter (a 2 in tree's drawn trunk is then about 2 in across).
 */
export function youngScale(dbh) {
  return Math.min(1, Math.max(0.5, 0.4 + 0.075 * dbh));
}

/**
 * Seat each tree on the ground as one rigid piece: every vertex of a tree's faces is scaled about the
 * trunk by `place(record).s` and rises by the ground height at the trunk, `place(record).y`, so a crown
 * on a slope is not sheared. Vertices outside any range (shrubs, painted shade) rise by the ground under
 * themselves, `under(x, z)`.
 */
export function seat(batch, place, under) {
  if (!batch) return;
  const done = new Uint8Array(batch.pos.length / 3), P = batch.pos;
  const r = batch.ranges || [];
  for (let k = 0; k < r.length; k += 3) {
    const {x, z, y, s} = place(r[k + 2]);
    for (let f = r[k] * 3; f < r[k + 1] * 3; f++) {
      const v = batch.ix[f];
      if (done[v]) continue;
      done[v] = 1;
      P[3 * v] = x + (P[3 * v] - x) * s;
      P[3 * v + 1] = P[3 * v + 1] * s + y;
      P[3 * v + 2] = z + (P[3 * v + 2] - z) * s;
    }
  }
  for (let v = 0; v < done.length; v++) if (!done[v]) P[3 * v + 1] += under(P[3 * v], P[3 * v + 2]);
}

// ---------- tree pits ----------

function inRing(ring, x, y) {
  let inside = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const xi = ring[i], yi = ring[i + 1], xj = ring[j], yj = ring[j + 1];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Street graph lines (viewer/navigation.mjs paths, tenths) as segments on a grid, for nearestSegment. */
export function segmentGrid(paths) {
  const segs = [];
  let reach = 0;
  for (const p of paths) {
    const l = p[1];
    for (let i = 0; i + 3 < l.length; i += 2) {
      const ax = l[i] / 10, ay = l[i + 1] / 10, bx = l[i + 2] / 10, by = l[i + 3] / 10;
      const len = Math.hypot(bx - ax, by - ay);
      if (len < 1) continue;
      reach = Math.max(reach, len / 2);
      segs.push({x: (ax + bx) / 2, y: (ay + by) / 2, ax, ay, bx, by, len});
    }
  }
  return {grid: gridOf(segs), reach};
}
/** The direction [ux, uy] of the street segment nearest (x, y) within r feet, or null. */
export function nearestSegment(sg, x, y, r) {
  let best = null, bd = r;
  for (const s of around(sg.grid, x, y, r + sg.reach)) {
    const dx = s.bx - s.ax, dy = s.by - s.ay;
    const u = Math.max(0, Math.min(1, ((x - s.ax) * dx + (y - s.ay) * dy) / (s.len * s.len)));
    const d = Math.hypot(s.ax + u * dx - x, s.ay + u * dy - y);
    if (d < bd) [bd, best] = [d, [dx / s.len, dy / s.len]];
  }
  return best;
}

/**
 * Polygons (tenths of a foot) on a grid of `cell` ft: every cell a polygon's box overlaps lists it, so a
 * point finds the polygons that may hold it by its own cell alone.
 */
export function polygonGrid(polys, cell = 100) {
  const cells = new Map();
  polys.forEach((p, k) => {
    const ring = Array.isArray(p[0]) ? p[0] : p;
    let l = Infinity, r = -Infinity, s = Infinity, n = -Infinity;
    for (let j = 0; j < ring.length; j += 2) {
      l = Math.min(l, ring[j]); r = Math.max(r, ring[j]);
      s = Math.min(s, ring[j + 1]); n = Math.max(n, ring[j + 1]);
    }
    for (let i = Math.floor(l / 10 / cell); i <= Math.floor(r / 10 / cell); i++)
      for (let j = Math.floor(s / 10 / cell); j <= Math.floor(n / 10 / cell); j++) {
        const key = i + "_" + j;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(k);
      }
  });
  return {cell, cells};
}

/**
 * A planting pit for each tree that stands in a mapped sidewalk. The long side follows the street when
 * one runs within 60 ft (`streets`, a segmentGrid), else the nearest long edge of the sidewalk polygon.
 * `walks` are polygons in tenths of a foot and `walkGrid` their polygonGrid. Returns [x, y, ux, uy,
 * length, width] in feet, where (ux, uy) is the long direction. Illustration: the City maps the tree,
 * not the pit.
 */
export function treePits(trees, walks, walkGrid, streets = null) {
  const out = [];
  for (const t of trees) {
    const X = t.x * 10, Y = t.y * 10;
    let best = null;
    const here = walkGrid.cells.get(Math.floor(t.x / walkGrid.cell) + "_" + Math.floor(t.y / walkGrid.cell)) || [];
    for (const k of here) {
      const ring = Array.isArray(walks[k][0]) ? walks[k][0] : walks[k];
      if (!inRing(ring, X, Y)) continue;
      for (let i = 0; i < ring.length; i += 2) {
        const j = (i + 2) % ring.length;
        const ax = ring[i], ay = ring[i + 1], dx = ring[j] - ax, dy = ring[j + 1] - ay;
        const l2 = dx * dx + dy * dy;
        if (l2 < 150 * 150) continue; // a long edge: the kerb or the property line, not a corner cut
        const u = Math.max(0, Math.min(1, ((X - ax) * dx + (Y - ay) * dy) / l2));
        const d = Math.hypot(ax + u * dx - X, ay + u * dy - Y);
        if (!best || d < best.d) best = {d, ux: dx / Math.sqrt(l2), uy: dy / Math.sqrt(l2)};
      }
      break;
    }
    if (!best) continue;
    // The long side follows the street when one runs within 60 ft: sidewalk polygons are often cut at
    // corners and driveways, the street line is not.
    const street = streets ? nearestSegment(streets, t.x, t.y, 60) : null;
    if (street) [best.ux, best.uy] = street;
    // A pit fits the walk: no wider than twice the distance to the nearest edge, nor under 2.5 ft.
    const width = Math.max(2.5, Math.min(4, (best.d / 10) * 2 - 0.3));
    const length = t.dbh > 14 ? 7 : 5.5;
    out.push([t.x, t.y, best.ux, best.uy, length, width]);
  }
  return out;
}
