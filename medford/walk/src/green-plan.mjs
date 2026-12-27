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
 * Seat each tree on the ground as one rigid piece: every vertex of a tree's faces rises by the ground
 * height at that tree's trunk, so a crown on a slope is not sheared. `base(record)` gives the height.
 * Vertices outside any range (shrubs) rise by the ground under themselves via `under(x, z)`.
 */
export function seat(batch, base, under) {
  if (!batch) return;
  const done = new Uint8Array(batch.pos.length / 3);
  const r = batch.ranges || [];
  for (let k = 0; k < r.length; k += 3) {
    const lift = base(r[k + 2]);
    for (let f = r[k] * 3; f < r[k + 1] * 3; f++) {
      const v = batch.ix[f];
      if (done[v]) continue;
      done[v] = 1;
      batch.pos[3 * v + 1] += lift;
    }
  }
  for (let v = 0; v < done.length; v++) if (!done[v]) batch.pos[3 * v + 1] += under(batch.pos[3 * v], batch.pos[3 * v + 2]);
}
