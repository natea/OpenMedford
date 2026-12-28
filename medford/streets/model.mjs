// Pure helpers for the Medford street map: geometry, picking, search and source lines.
// No DOM and no network. Tested by model.test.mjs with `node --test`.

export const OSM_ATTRIBUTION = "(c) OpenStreetMap contributors";
export const CITY_NOTICE = "City of Medford GIS: reuse terms unconfirmed";

// ---------- geometry (stored units: tenths of a foot on the Medford grid) ----------
export function bboxOf(feature) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const take = (fl) => {
    for (let i = 0; i < fl.length; i += 2) {
      const x = fl[i], y = fl[i + 1];
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  };
  if (feature.kind === "point") take(feature.g);
  else for (const part of feature.g) take(part);
  return [x0, y0, x1, y1];
}

export function union(a, b) {
  if (!a) return b;
  return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
}

export function segDist(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy;
  const u = L2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / L2));
  return Math.hypot(px - (x1 + u * dx), py - (y1 + u * dy));
}

export function lineDist(px, py, flat) {
  let best = Infinity;
  for (let i = 0; i + 3 < flat.length; i += 2) best = Math.min(best, segDist(px, py, flat[i], flat[i + 1], flat[i + 2], flat[i + 3]));
  if (flat.length === 2) best = Math.hypot(px - flat[0], py - flat[1]);
  return best;
}

// Even-odd test over every ring, so inner rings and multipolygon parts both work.
export function insideRings(px, py, rings) {
  let c = false;
  for (const r of rings) {
    for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
      const xi = r[i], yi = r[i + 1], xj = r[j], yj = r[j + 1];
      if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) c = !c;
    }
  }
  return c;
}

// Distance from a point to a feature in stored units. 0 inside an area.
export function featureDist(px, py, f, kind) {
  const k = kind || f.kind;
  if (k === "point") return Math.hypot(px - f.g[0], py - f.g[1]);
  if (k === "area" || k === "polygon") {
    if (insideRings(px, py, f.g)) return 0;
    return Math.min(...f.g.map((r) => lineDist(px, py, r)));
  }
  return Math.min(...f.g.map((l) => lineDist(px, py, l)));
}

// ---------- spatial index ----------
export class Grid {
  constructor(cell = 2000) {
    this.cell = cell;
    this.cells = new Map();
  }
  add(item, box) {
    const c = this.cell;
    for (let i = Math.floor(box[0] / c); i <= Math.floor(box[2] / c); i++)
      for (let j = Math.floor(box[1] / c); j <= Math.floor(box[3] / c); j++) {
        const key = i * 100003 + j;
        let list = this.cells.get(key);
        if (!list) this.cells.set(key, (list = []));
        list.push(item);
      }
  }
  near(x, y, r) {
    const c = this.cell, out = new Set();
    for (let i = Math.floor((x - r) / c); i <= Math.floor((x + r) / c); i++)
      for (let j = Math.floor((y - r) / c); j <= Math.floor((y + r) / c); j++) {
        const list = this.cells.get(i * 100003 + j);
        if (list) for (const it of list) out.add(it);
      }
    return out;
  }
}

// Pick the nearest visible feature within tolerance. Points and lines win over areas, so a
// sidewalk inside a park is still selectable; among areas the smallest wins.
export function pick(candidates, x, y, tol) {
  let best = null, bestScore = Infinity;
  for (const c of candidates) {
    const kind = c.kind || c.f.kind;
    const d = featureDist(x, y, c.f, kind);
    const area = kind === "area" || kind === "polygon";
    if (area ? d > 0 : d > tol) continue;
    const b = c.box;
    const score = area ? 1e9 + (b[2] - b[0]) * (b[3] - b[1]) : d - (kind === "point" ? tol : 0);
    if (score < bestScore) (bestScore = score), (best = c);
  }
  return best;
}

// ---------- search ----------
export function fold(s) {
  return String(s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const ABBR = { st: "street", ave: "avenue", av: "avenue", rd: "road", sq: "square", pk: "park", hwy: "highway",
  pl: "place", ter: "terrace", terr: "terrace", ct: "court", ln: "lane", dr: "drive", blvd: "boulevard", pkwy: "parkway",
  n: "north", s: "south", e: "east", w: "west", mt: "mount" };

export function expand(s) {
  return fold(s).split(" ").map((w) => ABBR[w] || w).join(" ");
}

// entries: [{name, kind, source, box, ...}]. Returns ranked matches.
export function search(entries, query, limit = 12) {
  const q = expand(query);
  if (!q) return [];
  const words = q.split(" ");
  const out = [];
  for (const e of entries) {
    const n = e.key || (e.key = expand(e.name));
    let score;
    if (n === q) score = 0;
    else if (n.startsWith(q)) score = 1;
    else if (n.split(" ").some((w) => w.startsWith(q))) score = 2;
    else if (words.every((w) => n.includes(w))) score = 3;
    else continue;
    out.push([score + (e.rank || 0), n.length, e]);
  }
  out.sort((a, b) => a[0] - b[0] || a[1] - b[1] || (a[2].name < b[2].name ? -1 : 1));
  return out.slice(0, limit).map((x) => x[2]);
}

// ---------- words ----------
export const COVERAGE = {
  both: ["mapped: tag and sidewalk way", "#176e7b"],
  way: ["mapped: sidewalk way", "#3b8fa0"],
  tag: ["mapped: tag only, no position", "#d6a433"],
  no: ["tagged no sidewalk", "#8a7f74"],
  none: ["not mapped", "#c0563b"],
};

export function osmUrl(id) {
  return `https://www.openstreetmap.org/${id}`;
}

export function sourceLine(set, meta) {
  if (set === "osm")
    return `OpenStreetMap, extract of ${meta.extract_timestamp.slice(0, 10)} (${meta.extract_timestamp}). ${OSM_ATTRIBUTION}, ODbL.`;
  return `${meta.credit}. Layer last edited ${String(meta.last_edit).slice(0, 10)}, retrieved ${String(meta.retrieved).slice(0, 10)}. ${CITY_NOTICE}.`;
}

// Which notices the page must show for the sets currently drawn.
export function notices(osmDrawn, cityDrawn) {
  const out = [];
  if (osmDrawn) out.push("osm");
  if (cityDrawn) out.push("city");
  return out;
}

export function fmtFeet(units) {
  return `${Math.round(units / 10).toLocaleString("en-US")} ft`;
}
