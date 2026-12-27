// Medford layers in the shapes the shared Cambridge street modules expect (viewer/ground.js,
// viewer/navigation.mjs, viewer/green.js). Pure: no three.js, no DOM.
//
// Every coordinate is an integer in tenths of a US survey foot on the Medford grid (EPSG 2249 minus
// 763,000 E and 2,978,000 N). A polygon is [ring, ...holes], each ring a flat [x, y, x, y, ...].
// A line is a flat [x, y, ...]. Cambridge uses the same units on its own origin; the modules only
// ever see local tenths, so the origin does not matter to them.
//
// What is a record and what is illustration:
//   walks     City sidewalk outlines (record). Without City: OpenStreetMap sidewalk lines widened to
//             5 ft (the width is illustration).
//   drives    City driveway outlines (record).
//   markings  City paint lines (record) widened to 6 in (the width is illustration).
//   lawns     OpenStreetMap parks and City park, open space, cemetery and recreation outlines.
//   water     OpenStreetMap water areas and City ponds and Mystic River outlines.
//   roads     OpenStreetMap street centerlines widened to their mapped `width`, else a class
//             default (illustration: Medford maps no road edges).
//   footpaths OpenStreetMap paths widened to 5 ft (the width is illustration).
//   curbs     City sidewalk edges that face an OpenStreetMap street (illustration: derived).
//   paths     The street graph: [name, line, major, fromNode, toNode], split where streets share a
//             vertex, so viewer/navigation.mjs can follow streets and turn at junctions.
//   trees     City trees [x, y, diameter at breast height in inches or 0] (record).
//   islands, parking, lights: not mapped in Medford, always empty.
//
// Finish of the surfaces (ground.mjs reads these; every one is illustration unless it says record):
//   roads     each side of a centerline reaches the nearest City sidewalk edge when one lies within a
//             plausible distance (fitted to the kerb), else the class default width.
//   walkKinds per walk polygon: 1 concrete, 2 brick, 3 asphalt. Brick and asphalt only where an
//             OpenStreetMap sidewalk tagged surface=bricks/paving_stones or asphalt runs inside the
//             outline (record of the surface); concrete otherwise (illustration).
//   pathKinds per footpath: as walkKinds, plus 5 for dirt, gravel and other unpaved surfaces (from the
//             OpenStreetMap surface tag; untagged paths are drawn as asphalt, illustration).
//   gravel    City driveways typed UNPAVED (record), drawn as gravel.
//   plazas    OpenStreetMap parks and pitches tagged with a paved surface, drawn as paving.
//   wells     a 4 ft square tree pit at each City tree that stands in a City sidewalk (the pit is
//             illustration; the tree is a record).
//   markings  City paint lines (record). Widths are illustration: crosswalk bars 1.5 ft, stop bars 1 ft,
//             parking stalls 4 in, other lines 6 in. markingPaint per marking is 1 where two City road
//             lines run side by side about a foot apart (a double centre line, drawn yellow:
//             illustration), else 0 (white).
import {roadWidth} from "./style.mjs";

export const ILLUSTRATION = {
  roads: "road surface widened from OpenStreetMap centerlines to the City sidewalk edges",
  finish: "asphalt grain and cracks, concrete slab joints, granite kerbs, worn paint and tree pits",
  centreLines: "yellow on paired City road lines",
  curbs: "kerbs along City sidewalk edges beside a street",
  markings: "paint line width",
  footpaths: "path width",
  walksFromLines: "sidewalk width from OpenStreetMap lines",
};

const MAJOR = /^(motorway|trunk|primary|secondary)(_link)?$/;
const DRIVEN = f => f.kind === "line" && roadWidth(f.tags || {}) > 0 && !/^(proposed|construction|raceway)$/.test(f.tags.highway);
const lines = g => (typeof g[0] === "number" ? [g] : g);

/** A closed copy of a flat ring without the repeated last point. */
function open(r) {
  const n = r.length;
  return n > 4 && r[0] === r[n - 2] && r[1] === r[n - 1] ? r.slice(0, n - 2) : r;
}

function inside(x, y, r) {
  let c = false;
  for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2)
    if (r[i + 1] > y !== r[j + 1] > y && x < ((r[j] - r[i]) * (y - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) c = !c;
  return c;
}

/** Even-odd rings (flat tenths) grouped into polygons [outer, ...holes]. */
export function polygonsOf(rings) {
  const rs = rings.map(open).filter(r => r.length >= 6);
  if (rs.length < 2) return rs.map(r => [r]);
  const depth = rs.map((r, i) => rs.reduce((d, o, j) => d + (j !== i && inside(r[0], r[1], o) ? 1 : 0), 0));
  const outers = rs.filter((r, i) => depth[i] % 2 === 0).map(r => [r]);
  rs.forEach((r, i) => {
    if (depth[i] % 2 === 0) return;
    const host = outers.find(o => inside(r[0], r[1], o[0]));
    if (host) host.push(r);
  });
  return outers;
}

function octagon(x, y, r) {
  const o = [];
  for (let k = 0; k < 8; k++) o.push(Math.round(x + r * Math.cos((k * Math.PI) / 4)), Math.round(y + r * Math.sin((k * Math.PI) / 4)));
  return [o];
}

/** A line widened to w feet: one quad a segment, with octagon joins and ends when `joins`. */
export function widen(line, w, joins = true) {
  const out = [], h = w * 5; // half width in tenths
  for (let k = 2; k < line.length; k += 2) {
    const x0 = line[k - 2], y0 = line[k - 1], x1 = line[k], y1 = line[k + 1];
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (len < 1) continue;
    const nx = (-(y1 - y0) / len) * h, ny = ((x1 - x0) / len) * h;
    out.push([[x0 + nx, y0 + ny, x0 - nx, y0 - ny, x1 - nx, y1 - ny, x1 + nx, y1 + ny].map(Math.round)]);
  }
  if (joins && w > 1.5) for (let k = 0; k < line.length; k += 2) out.push(octagon(line[k], line[k + 1], h));
  return out;
}

/** Segments of a set of lines in a 50 ft grid, for nearest-street queries. */
function segmentIndex(items) {
  const cell = 500, grid = new Map();
  for (const {line, half} of items)
    for (let k = 2; k < line.length; k += 2) {
      const s = [line[k - 2], line[k - 1], line[k], line[k + 1], half];
      const i0 = Math.floor(Math.min(s[0], s[2]) / cell), i1 = Math.floor(Math.max(s[0], s[2]) / cell);
      const j0 = Math.floor(Math.min(s[1], s[3]) / cell), j1 = Math.floor(Math.max(s[1], s[3]) / cell);
      for (let i = i0; i <= i1; i++)
        for (let j = j0; j <= j1; j++) {
          const key = cellKey(i, j);
          let list = grid.get(key);
          if (!list) grid.set(key, (list = []));
          list.push(s);
        }
    }
  return {
    /** Distance in tenths from (x, y) to the nearest street edge (negative inside the carriageway). */
    edge(x, y) {
      let best = Infinity;
      const i = Math.floor(x / cell), j = Math.floor(y / cell);
      for (let a = i - 1; a <= i + 1; a++)
        for (let b = j - 1; b <= j + 1; b++)
          for (const [ax, ay, bx, by, half] of grid.get(cellKey(a, b)) || []) {
            const dx = bx - ax, dy = by - ay;
            const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
            const ex = ax + t * dx - x, ey = ay + t * dy - y;
            best = Math.min(best, Math.sqrt(ex * ex + ey * ey) - half);
          }
      return best;
    },
    /** True when (x, y) lies on a street and the unit direction (ux, uy) runs across it. */
    across(x, y, ux, uy) {
      const i = Math.floor(x / cell), j = Math.floor(y / cell);
      for (let a = i - 1; a <= i + 1; a++)
        for (let b = j - 1; b <= j + 1; b++)
          for (const [ax, ay, bx, by, half] of grid.get(cellKey(a, b)) || []) {
            const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1;
            const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / l2));
            if (Math.hypot(ax + t * dx - x, ay + t * dy - y) > half + 50) continue;
            if (Math.abs((dx * ux + dy * uy) / Math.sqrt(l2)) < 0.35) return true;
          }
      return false;
    },
  };
}

/**
 * Kerb lines: runs of sidewalk outline edges whose middle lies within `reach` feet of a street edge.
 * Returns flat lines in tenths.
 */
export function kerbLines(walkPolys, streets, reach = 9) {
  const out = [];
  for (const poly of walkPolys) {
    const r = poly[0], n = r.length / 2;
    let run = null;
    const flush = () => {
      if (run && run.length >= 4) out.push(run);
      run = null;
    };
    for (let k = 0; k < n; k++) {
      const ax = r[2 * k], ay = r[2 * k + 1], bx = r[(2 * k + 2) % r.length], by = r[(2 * k + 3) % r.length];
      const d = streets.edge((ax + bx) / 2, (ay + by) / 2);
      if (d <= reach * 10 && Math.hypot(bx - ax, by - ay) >= 3) {
        if (!run) run = [ax, ay];
        run.push(bx, by);
      } else flush();
    }
    flush();
  }
  return out;
}

/**
 * The street graph. OpenStreetMap ways share a vertex where streets meet; each way is split at every
 * shared vertex and its ends, so a path runs from one junction or end to the next.
 * Returns [[name, flat line, major 0 or 1, fromNode, toNode], ...].
 */
export function streetGraph(features) {
  const ways = features.filter(DRIVEN).flatMap(f => lines(f.g).map(line => ({f, line})));
  const uses = new Map();
  for (const {line} of ways)
    for (let k = 0; k < line.length; k += 2) {
      const key = line[k] + "," + line[k + 1];
      uses.set(key, (uses.get(key) || 0) + (k === 0 || k === line.length - 2 ? 2 : 1));
    }
  const ids = new Map();
  const node = (x, y) => {
    const key = x + "," + y;
    if (!ids.has(key)) ids.set(key, ids.size + 1);
    return ids.get(key);
  };
  const paths = [];
  for (const {f, line} of ways) {
    const name = f.tags.name || "", major = MAJOR.test(f.tags.highway) ? 1 : 0;
    let start = 0;
    for (let k = 2; k < line.length; k += 2) {
      const last = k === line.length - 2;
      if (!last && uses.get(line[k] + "," + line[k + 1]) < 2) continue;
      const piece = line.slice(start, k + 2);
      if (piece.length >= 4) paths.push([name, piece, major, node(piece[0], piece[1]), node(piece[piece.length - 2], piece[piece.length - 1])]);
      start = k;
    }
  }
  return paths;
}

const cellKey = (i, j) => (i + 32768) * 65536 + (j + 32768);

/** A grid of polygon edges (tenths) for ray casts and point-in-polygon tests. */
export function edgeGrid(polys, cell = 300) {
  const grid = new Map();
  const add = (i, j, v) => {
    const key = cellKey(i, j);
    let list = grid.get(key);
    if (!list) grid.set(key, (list = []));
    list.push(v);
  };
  polys.forEach((poly, p) => {
    for (const r of poly)
      for (let k = 0; k < r.length; k += 2) {
        const ax = r[k], ay = r[k + 1], bx = r[(k + 2) % r.length], by = r[(k + 3) % r.length];
        const i0 = Math.floor(Math.min(ax, bx) / cell), i1 = Math.floor(Math.max(ax, bx) / cell);
        const j0 = Math.floor(Math.min(ay, by) / cell), j1 = Math.floor(Math.max(ay, by) / cell);
        for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) add(i, j, [ax, ay, bx, by, p]);
      }
  });
  return {
    /** Distance (tenths) along the unit ray (dx, dy) from (x, y) to the first edge within `max`, else Infinity. */
    ray(x, y, dx, dy, max) {
      const ex = x + dx * max, ey = y + dy * max;
      const i0 = Math.floor(Math.min(x, ex) / cell), i1 = Math.floor(Math.max(x, ex) / cell);
      const j0 = Math.floor(Math.min(y, ey) / cell), j1 = Math.floor(Math.max(y, ey) / cell);
      let best = Infinity;
      for (let i = i0; i <= i1; i++)
        for (let j = j0; j <= j1; j++)
          for (const [ax, ay, bx, by] of grid.get(cellKey(i, j)) || []) {
            const sx = bx - ax, sy = by - ay, den = dx * sy - dy * sx;
            if (Math.abs(den) < 1e-9) continue;
            const t = ((ax - x) * sy - (ay - y) * sx) / den, u = ((ax - x) * dy - (ay - y) * dx) / den;
            if (t > 0 && t < best && u >= 0 && u <= 1) best = t;
          }
      return best <= max ? best : Infinity;
    },
    /** Index of a polygon containing (x, y), or -1. */
    within(x, y) {
      const list = grid.get(cellKey(Math.floor(x / cell), Math.floor(y / cell)));
      if (!list) return -1;
      // Even-odd count along +x over every edge of the candidate polygons.
      const seen = new Set(list.map(e => e[4]));
      for (const p of seen) {
        let c = false;
        for (const r of polys[p]) if (inside(x, y, r)) c = !c;
        if (c) return p;
      }
      return -1;
    },
  };
}

/**
 * A centerline widened to `w` feet, each side reaching out to the nearest kerb (`edges.ray`) where one
 * lies within 12 ft beyond the default half width (never narrower than the default: the raised
 * sidewalk covers any overlap). Sides without a kerb take the nearest
 * fitted value along the same side within 60 ft, else the default. One quad a sample step; the line's
 * ends get an octagon so junctions close.
 */
export function fitRoad(line, w, edges) {
  const h = w * 5, lo = h * 0.45, hi = h + 120, step = 150;
  const pts = [];
  for (let k = 0; k < line.length; k += 2) {
    const x = line[k], y = line[k + 1];
    if (k) {
      const px = line[k - 2], py = line[k - 1], len = Math.hypot(x - px, y - py);
      if (len < 1) continue;
      const n = Math.ceil(len / step);
      for (let s = 1; s < n; s++) pts.push([px + ((x - px) * s) / n, py + ((y - py) * s) / n, k]);
    }
    pts.push([x, y, k, true]);
  }
  if (pts.length < 2) return [];
  // The direction at a sample: the segment it lies on, or the bisector at a vertex.
  const dir = i => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    return [dx / len, dy / len];
  };
  const left = [], right = [], norms = [];
  for (let i = 0; i < pts.length; i++) {
    const [dx, dy] = dir(i), nx = -dy, ny = dx;
    norms.push([nx, ny]);
    const a = edges ? edges.ray(pts[i][0], pts[i][1], nx, ny, hi) : Infinity;
    const b = edges ? edges.ray(pts[i][0], pts[i][1], -nx, -ny, hi) : Infinity;
    left.push(a < Infinity && a >= lo ? Math.max(h, a + 6) : null);
    right.push(b < Infinity && b >= lo ? Math.max(h, b + 6) : null);
  }
  const fill = side => {
    const out = side.slice();
    for (let i = 0; i < side.length; i++) {
      if (side[i] != null) continue;
      let best = null, d = Infinity;
      for (let j = Math.max(0, i - 4); j <= Math.min(side.length - 1, i + 4); j++)
        if (side[j] != null && Math.abs(j - i) < d) (d = Math.abs(j - i)), (best = side[j]);
      out[i] = best ?? h;
    }
    // A short median keeps a missed ray from notching the edge.
    return out.map((v, i) => [out[Math.max(0, i - 1)], v, out[Math.min(out.length - 1, i + 1)]].sort((p, q) => p - q)[1]);
  };
  const L = fill(left), R = fill(right);
  const quads = [];
  const at = (i, side) => {
    const [nx, ny] = norms[i], d = side > 0 ? L[i] : -R[i];
    return [Math.round(pts[i][0] + nx * d), Math.round(pts[i][1] + ny * d)];
  };
  for (let i = 1; i < pts.length; i++) {
    const a = at(i - 1, 1), b = at(i - 1, -1), c = at(i, -1), d = at(i, 1);
    quads.push([[...a, ...b, ...c, ...d]]);
  }
  if (w > 1.5) {
    const first = 0, last = pts.length - 1;
    quads.push(octagon(pts[first][0], pts[first][1], Math.max(L[first], R[first])));
    quads.push(octagon(pts[last][0], pts[last][1], Math.max(L[last], R[last])));
    // Bends sharper than about 25 degrees get a joint so the outside corner stays closed.
    for (let i = 1; i < last; i++) if (pts[i][3]) quads.push(octagon(pts[i][0], pts[i][1], Math.min(L[i], R[i])));
  }
  return quads;
}

const BRICK = /^(bricks|paving_stones|sett|cobblestone|unhewn_cobblestone)$/;
const ASPHALT = /^asphalt$/;
const LOOSE = /^(dirt|ground|unpaved|gravel|fine_gravel|crushed_stone|compacted|earth|mud|sand|grass|woodchips|pebblestone)$/;
const PAVED_AREA = /^(paved|asphalt|concrete|paving_stones|bricks|concrete:plates)$/;

/** Kind of a surface tag: 1 concrete, 2 brick, 3 asphalt, 5 loose; `fallback` when untagged or other. */
export function surfaceKind(surface, fallback = 1) {
  if (!surface) return fallback;
  return BRICK.test(surface) ? 2 : ASPHALT.test(surface) ? 3 : LOOSE.test(surface) ? 5 : 1;
}

/** Per walk polygon, the kind recorded by OpenStreetMap sidewalk lines running inside it (else 1). */
export function walkKinds(walks, sidewalkLines, grid = edgeGrid(walks)) {
  const votes = walks.map(() => [0, 0, 0, 0, 0, 0]);
  for (const f of sidewalkLines) {
    const kind = surfaceKind(f.tags && f.tags.surface, 0);
    if (!kind || kind === 1) continue;
    for (const l of lines(f.g))
      for (let k = 2; k < l.length; k += 2) {
        const p = grid.within((l[k - 2] + l[k]) / 2, (l[k - 1] + l[k + 1]) / 2);
        if (p >= 0) votes[p][kind] += Math.hypot(l[k] - l[k - 2], l[k + 1] - l[k - 1]);
      }
  }
  return votes.map(v => {
    let best = 1, n = 0;
    for (const k of [2, 3, 5]) if (v[k] > n) (n = v[k]), (best = k === 5 ? 1 : k);
    return best;
  });
}

/** 1 where a road line runs beside another, about a foot apart, along most of its length. */
export function pairedLines(lineList) {
  const cell = 200, grid = new Map();
  lineList.forEach((l, id) => {
    for (let k = 2; k < l.length; k += 2) {
      const key = cellKey(Math.floor((l[k - 2] + l[k]) / 2 / cell), Math.floor((l[k - 1] + l[k + 1]) / 2 / cell));
      if (!grid.has(key)) grid.set(key, []);
      grid.get(key).push([l[k - 2], l[k - 1], l[k], l[k + 1], id]);
    }
  });
  return lineList.map((l, id) => {
    let total = 0, paired = 0;
    for (let k = 2; k < l.length; k += 2) {
      const ax = l[k - 2], ay = l[k - 1], bx = l[k], by = l[k + 1], len = Math.hypot(bx - ax, by - ay);
      if (len < 1) continue;
      total += len;
      const mx = (ax + bx) / 2, my = (ay + by) / 2, ux = (bx - ax) / len, uy = (by - ay) / len;
      const i = Math.floor(mx / cell), j = Math.floor(my / cell);
      let hit = false;
      for (let a = i - 1; a <= i + 1 && !hit; a++)
        for (let b = j - 1; b <= j + 1 && !hit; b++)
          for (const [cx, cy, dx, dy, other] of grid.get(cellKey(a, b)) || []) {
            if (other === id) continue;
            const sx = dx - cx, sy = dy - cy, sl = Math.hypot(sx, sy);
            if (sl < 1 || Math.abs((sx * ux + sy * uy) / sl) < 0.97) continue;
            const t = Math.max(0, Math.min(1, ((mx - cx) * sx + (my - cy) * sy) / (sl * sl)));
            const d = Math.hypot(cx + t * sx - mx, cy + t * sy - my);
            if (d >= 3 && d <= 16) {
              hit = true;
              break;
            }
          }
      if (hit) paired += len;
    }
    return total > 0 && paired / total > 0.6 ? 1 : 0;
  });
}

/** A square of side `s` tenths centred on (x, y), turned to the unit axis (u, v). */
function square(x, y, s, u = 1, v = 0) {
  const h = s / 2, r = [];
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) r.push(Math.round(x + (a * u - b * v) * h), Math.round(y + (a * v + b * u) * h));
  return [r];
}

/** City paint lines as polygons with illustrated widths, their paint (0 white, 1 yellow), and the road pads under them. */
export function paintMarkings(features, streetIndex) {
  const polys = [], paint = [], pads = [];
  const road = [];
  for (const f of features) for (const l of lines(f.g)) if ((f.p && f.p.Type) === "ROAD") road.push(l);
  const pairs = pairedLines(road);
  let r = 0;
  for (const f of features) {
    const type = (f.p && f.p.Type) || "ROAD";
    for (const l of lines(f.g)) {
      const len = l.length === 4 ? Math.hypot(l[2] - l[0], l[3] - l[1]) / 10 : Infinity;
      let w = 0.5, color = 0;
      if (type === "CROSSWALK") w = len <= 16 ? 1.5 : 0.5;
      else if (type === "PARKING") w = 0.33;
      else {
        color = pairs[r++];
        // A short line across the street at a junction approach: a stop bar.
        if (!color && streetIndex && len >= 8 && len <= 40) {
          const d = streetIndex.across((l[0] + l[2]) / 2, (l[1] + l[3]) / 2, (l[2] - l[0]) / (len * 10), (l[3] - l[1]) / (len * 10));
          if (d) w = 1;
        }
      }
      for (const q of widen(l, w, false)) {
        polys.push(q);
        paint.push(color);
      }
      // Paint lies on asphalt: a pad of road under every line closes wide junctions the centerline
      // widths miss.
      for (const q of widen(l, type === "CROSSWALK" ? 4 : 10, false)) pads.push(q);
    }
  }
  return {polys, paint, pads};
}

/**
 * The street section in Cambridge's shapes. `layers` maps "osm:streets", "city:sidewalks" and so on to
 * feature arrays; City keys are simply absent when the City set is off. `trees` are City tree records
 * ({x, y, dbh, kind} in feet) or [].
 */
export function streetSection(layers, trees = []) {
  const get = k => layers[k] || [];
  const city = get("city:sidewalks").length > 0;
  const shapes = f => f.kind !== "line" && f.kind !== "point";
  const areas = (keys, keep = () => true) => keys.flatMap(k => get(k).filter(f => shapes(f) && keep(f)).flatMap(f => polygonsOf(lines(f.g))));
  const streets = get("osm:streets").filter(DRIVEN);
  const index = segmentIndex(streets.flatMap(f => lines(f.g).map(line => ({line, half: roadWidth(f.tags) * 5}))));
  const walks = city ? areas(["city:sidewalks"]) : get("osm:sidewalks").flatMap(f => lines(f.g).flatMap(l => widen(l, 5)));
  // The finish (kerb fitting, surface kinds, tree pits, paint pairs) costs a few hundred milliseconds,
  // so each piece is worked out the first time a block asks for it.
  let grid;
  const walkGrid = () => (city ? (grid ??= edgeGrid(walks)) : null);
  const roadLines = streets.flatMap(f => lines(f.g).map(line => ({line, w: roadWidth(f.tags)})));
  const roads = roadLines.flatMap(r => widen(r.line, r.w));
  // Fitting every street to its kerbs takes most of a second, so it is done for a block at a time.
  const fitted = new Map();
  const fitRoads = (x, y, r) => {
    const out = [];
    for (const rl of roadLines) {
      if (!rl.box) rl.box = bounds(rl.line);
      const [l, s, e, n] = rl.box, a = x * 10, c = y * 10, d = r * 10;
      if (l > a + d || e < a - d || s > c + d || n < c - d) continue;
      if (!fitted.has(rl)) fitted.set(rl, fitRoad(rl.line, rl.w, walkGrid()));
      for (const q of fitted.get(rl)) out.push(q);
    }
    return out;
  };
  const illustration = {roads: ILLUSTRATION.roads, markings: ILLUSTRATION.markings, footpaths: ILLUSTRATION.footpaths,
    finish: ILLUSTRATION.finish, centreLines: ILLUSTRATION.centreLines};
  if (city) illustration.curbs = ILLUSTRATION.curbs;
  else illustration.walks = ILLUSTRATION.walksFromLines;
  const sidewalkLines = get("osm:sidewalks").filter(f => f.kind === "line");
  const kindsOfWalks = () => city ? walkKinds(walks, sidewalkLines, walkGrid())
    : sidewalkLines.flatMap(f => lines(f.g).flatMap(l => widen(l, 5).map(() => surfaceKind(f.tags.surface === "asphalt" || BRICK.test(f.tags.surface || "") ? f.tags.surface : null))));
  const footpaths = [], pathKinds = [];
  for (const f of get("osm:paths")) {
    if (f.kind !== "line" || f.tags.highway === "steps") continue;
    const kind = surfaceKind(f.tags.surface, 3);
    for (const l of lines(f.g)) for (const q of widen(l, 5)) footpaths.push(q), pathKinds.push(kind);
  }
  const paved = f => PAVED_AREA.test((f.tags && f.tags.surface) || "");
  let paint;
  const painted = () => (paint ??= paintMarkings(get("city:asphalt-paint"), index));
  // Tree pits: a City tree standing in a City sidewalk, squared to the walk's long side.
  const pits = () => {
    const wells = [], g = walkGrid();
    if (g)
      for (const t of trees) {
        if (t.kind !== "tree") continue;
        const x = Math.round(t.x * 10), y = Math.round(t.y * 10), p = g.within(x, y);
        if (p < 0) continue;
        const [u, v] = longSide(walks[p][0]);
        wells.push(square(x, y, 40, u, v));
      }
    return wells;
  };
  const lazy = (o, key, make) => {
    let v;
    Object.defineProperty(o, key, {enumerable: true, get: () => (v ??= make())});
  };
  const out = {
    roads,
    fitRoads,
    walks,
    drives: areas(["city:driveways"], f => !(f.p && f.p.Type === "UNPAVED")),
    gravel: areas(["city:driveways"], f => !!(f.p && f.p.Type === "UNPAVED")),
    parking: [],
    footpaths,
    pathKinds,
    plazas: areas(["osm:parks"], paved),
    lawns: [...areas(["osm:parks"], f => !paved(f)), ...areas(["city:parks-rec", "city:open-space", "city:cemeteries", "city:recreation"])],
    islands: [],
    curbs: city ? kerbLines(walks, index) : [],
    paths: streetGraph(get("osm:streets")),
    lights: [],
    water: areas(["osm:water", "city:ponds", "city:mystic-river"]),
    trees: trees.filter(t => t.kind === "tree").map(t => [Math.round(t.x * 10), Math.round(t.y * 10), t.dbh || 0]),
    illustration,
  };
  lazy(out, "walkKinds", kindsOfWalks);
  lazy(out, "markings", () => painted().polys);
  lazy(out, "markingPaint", () => painted().paint);
  lazy(out, "paintPads", () => painted().pads);
  lazy(out, "wells", pits);
  return out;
}

function bounds(l) {
  let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
  for (let k = 0; k < l.length; k += 2) {
    a = Math.min(a, l[k]); c = Math.max(c, l[k]);
    b = Math.min(b, l[k + 1]); d = Math.max(d, l[k + 1]);
  }
  return [a, b, c, d];
}

/** Unit direction of the longest edge of a flat ring. */
function longSide(r) {
  let best = 0, u = 1, v = 0;
  for (let k = 0; k < r.length; k += 2) {
    const dx = r[(k + 2) % r.length] - r[k], dy = r[(k + 3) % r.length] - r[k + 1], l = Math.hypot(dx, dy);
    if (l > best) (best = l), (u = dx / l), (v = dy / l);
  }
  return [u, v];
}
