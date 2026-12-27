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
//             illustration), else 0 (white). Where the City maps no crosswalk, OpenStreetMap crossing ways
//             tagged as marked are painted as bars inside the carriageway (the pattern is illustration).
//   aprons    the walk carried across each City driveway that splits a City sidewalk (illustration),
//             with a dropped kerb (apronKerbs) on the street side instead of a kerb across the walk.
//   ramps     a detectable warning panel where a mapped crossing meets a kerb (illustration).
//   bands     a 2.5 ft brick band inside the kerb of sidewalks 9 ft wide or more (illustration).
import {roadWidth} from "./style.mjs";

export const ILLUSTRATION = {
  roads: "road surface widened from OpenStreetMap centerlines to the City sidewalk edges",
  finish: "asphalt grain and cracks, concrete slab joints, granite kerbs and worn paint; walks carried across driveway aprons; kerb ramp panels at mapped crossings; a brick band inside the kerb of wide sidewalks",
  crossings: "crossing bars on OpenStreetMap marked crossings where the City maps no crosswalk",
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
export function kerbLines(walkPolys, streets, reach = 9, skip = null, owners = null) {
  const out = [];
  walkPolys.forEach((poly, pi) => {
    const r = poly[0], n = r.length / 2;
    let run = null;
    const flush = () => {
      if (run && run.length >= 4) out.push(run), owners && owners.push(pi);
      run = null;
    };
    for (let k = 0; k < n; k++) {
      const ax = r[2 * k], ay = r[2 * k + 1], bx = r[(2 * k + 2) % r.length], by = r[(2 * k + 3) % r.length];
      const d = skip && skip.has(pi * 65536 + k) ? Infinity : streets.edge((ax + bx) / 2, (ay + by) / 2);
      if (d <= reach * 10 && Math.hypot(bx - ax, by - ay) >= 3) {
        if (!run) run = [ax, ay];
        run.push(bx, by);
      } else flush();
    }
    flush();
  });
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
 * Driveway aprons. The City cuts its sidewalk outlines wherever a driveway crosses them, so on the
 * ground each sidewalk would stop in a square slab at every drive. Where two sidewalk pieces face each
 * other across a City driveway (or across a hairline gap under 4 ft), the walk is carried across: the
 * apron is a quad joining the two facing end edges (illustration: the City records the driveway, not
 * the surface of its crossing). `kerbs` is the kerb-side edge of each apron (a dropped kerb), and
 * `skip` names the bridged end edges (polygon * 65536 + edge) so no kerb is drawn across the walk.
 */
export function aprons(walks, driveGrid, streets) {
  const ends = [], cell = 500, grid = new Map();
  walks.forEach((poly, p) => {
    const r = poly[0], n = r.length / 2;
    if (n < 3) return;
    const [u, v] = longSide(r);
    let cx = 0, cy = 0;
    for (let k = 0; k < r.length; k += 2) (cx += r[k]), (cy += r[k + 1]);
    cx /= n;
    cy /= n;
    for (let k = 0; k < n; k++) {
      const ax = r[2 * k], ay = r[2 * k + 1], bx = r[(2 * k + 2) % r.length], by = r[(2 * k + 3) % r.length];
      const len = Math.hypot(bx - ax, by - ay);
      if (len < 25 || len > 220 || Math.abs(((bx - ax) * u + (by - ay) * v) / len) > 0.8) continue;
      const mx = (ax + bx) / 2, my = (ay + by) / 2, s = Math.sign((mx - cx) * u + (my - cy) * v) || 1;
      const e = {p, k, ax, ay, bx, by, mx, my, ox: u * s, oy: v * s, len};
      ends.push(e);
      const key = cellKey(Math.floor(mx / cell), Math.floor(my / cell));
      if (!grid.has(key)) grid.set(key, []);
      grid.get(key).push(e);
    }
  });
  const polys = [], kerbs = [], skip = new Set(), used = new Set();
  for (const e of ends) {
    if (used.has(e)) continue;
    let best = null, bd = Infinity;
    const i = Math.floor(e.mx / cell), j = Math.floor(e.my / cell);
    for (let a = i - 1; a <= i + 1; a++)
      for (let b = j - 1; b <= j + 1; b++)
        for (const f of grid.get(cellKey(a, b)) || []) {
          if (f.p === e.p || used.has(f)) continue;
          const dx = f.mx - e.mx, dy = f.my - e.my, d = Math.hypot(dx, dy);
          if (d < 2 || d > 450 || d >= bd) continue;
          if ((dx * e.ox + dy * e.oy) / d < 0.85 || e.ox * f.ox + e.oy * f.oy > -0.85) continue;
          if (Math.abs(dx * e.oy - dy * e.ox) > Math.max(30, 0.75 * Math.min(e.len, f.len))) continue;
          best = f;
          bd = d;
        }
    if (!best) continue;
    const mx = (e.mx + best.mx) / 2, my = (e.my + best.my) / 2;
    // A driveway must lie across the gap (at its middle, or 3 ft to either side across the walk).
    const lx = -e.oy * 30, ly = e.ox * 30;
    if (bd >= 40 && (!driveGrid || [[0, 0], [lx, ly], [-lx, -ly]].every(([a, b]) => driveGrid.within(mx + a, my + b) < 0))) continue;
    used.add(e);
    used.add(best);
    skip.add(e.p * 65536 + e.k);
    skip.add(best.p * 65536 + best.k);
    // Pair the end points that lie on the same side of the walk so the quad does not twist.
    const side = (x, y) => (x - mx) * -e.oy + (y - my) * e.ox;
    const straight = side(best.bx, best.by) - side(best.ax, best.ay) > 0 === side(e.ax, e.ay) - side(e.bx, e.by) > 0;
    const [qax, qay, qbx, qby] = straight ? [best.bx, best.by, best.ax, best.ay] : [best.ax, best.ay, best.bx, best.by];
    polys.push([[e.ax, e.ay, e.bx, e.by, qbx, qby, qax, qay].map(Math.round)]);
    if (streets) {
      const da = streets.edge(e.ax, e.ay), db = streets.edge(e.bx, e.by);
      if (Math.min(da, db) <= 90) kerbs.push(da < db ? [e.ax, e.ay, qax, qay].map(Math.round) : [e.bx, e.by, qbx, qby].map(Math.round));
    }
  }
  return {polys, kerbs, skip};
}

const MARKED = /^(marked|zebra|traffic_signals)/;

/**
 * Crossing paint from OpenStreetMap crossing ways tagged as marked, where the City maps no crosswalk
 * paint within 25 ft (the City paint is the better record where it exists). Only the stretch inside the
 * carriageway is painted: bars 2 ft wide and 9 ft long every 4.5 ft, or two 6 in rails for
 * crossing:markings=lines (the bar pattern and sizes are illustration).
 * Returns {polys, pads} like paintMarkings.
 */
export function crossingPaint(crossings, cityCrosswalks, streets) {
  const polys = [], pads = [];
  if (!streets) return {polys, pads};
  // City crosswalk points in a 25 ft grid.
  const cell = 250, near = new Map();
  for (const f of cityCrosswalks)
    for (const l of lines(f.g))
      for (let k = 0; k < l.length; k += 2) {
        const key = cellKey(Math.floor(l[k] / cell), Math.floor(l[k + 1] / cell));
        if (!near.has(key)) near.set(key, []);
        near.get(key).push(l[k], l[k + 1]);
      }
  const cityWithin = (x, y, r) => {
    const i = Math.floor(x / cell), j = Math.floor(y / cell);
    for (let a = i - 1; a <= i + 1; a++)
      for (let b = j - 1; b <= j + 1; b++) {
        const list = near.get(cellKey(a, b)) || [];
        for (let k = 0; k < list.length; k += 2) if (Math.hypot(list[k] - x, list[k + 1] - y) < r) return true;
      }
    return false;
  };
  for (const f of crossings) {
    if (f.kind !== "line") continue;
    const t = f.tags || {}, marks = t["crossing:markings"];
    if (marks === "no" || t.crossing === "unmarked" || (!MARKED.test(t.crossing || "") && !marks)) continue;
    for (const l of lines(f.g)) {
      // The run of the way inside the carriageway, sampled every foot.
      const pts = [];
      for (let k = 2; k < l.length; k += 2) {
        const len = Math.hypot(l[k] - l[k - 2], l[k + 1] - l[k - 1]), n = Math.max(1, Math.ceil(len / 10));
        for (let s = 0; s <= n; s++) {
          const x = l[k - 2] + ((l[k] - l[k - 2]) * s) / n, y = l[k - 1] + ((l[k + 1] - l[k - 1]) * s) / n;
          if (streets.edge(x, y) < -5) pts.push([x, y]);
        }
      }
      if (pts.length < 2) continue;
      const [x0, y0] = pts[0], [x1, y1] = pts[pts.length - 1], len = Math.hypot(x1 - x0, y1 - y0);
      if (len < 60) continue;
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      if (cityWithin(mx, my, 250)) continue;
      const ux = (x1 - x0) / len, uy = (y1 - y0) / len, vx = -uy, vy = ux;
      const rect = (cx, cy, a, b) => [[cx - ux * a - vx * b, cy - uy * a - vy * b, cx + ux * a - vx * b, cy + uy * a - vy * b,
        cx + ux * a + vx * b, cy + uy * a + vy * b, cx - ux * a + vx * b, cy - uy * a + vy * b].map(Math.round)];
      if (marks === "lines") for (const s of [-45, 45]) polys.push(rect(mx + vx * s, my + vy * s, len / 2, 2.5));
      else {
        const n = Math.max(1, Math.floor((len - 10) / 45));
        for (let s = 0; s <= n; s++) {
          const d = -len / 2 + 10 + ((len - 20) * s) / Math.max(1, n);
          polys.push(rect(mx + ux * d, my + uy * d, 10, 45));
        }
      }
      pads.push(rect(mx, my, len / 2, 60));
    }
  }
  return {polys, pads};
}

/**
 * Kerb ramps: where a crossing (City crosswalk rails longer than 16 ft, or an OpenStreetMap crossing
 * way) ends within 8 ft of a kerb, a 5 ft by 2 ft detectable warning panel lies on the walk at the kerb
 * (illustration: neither record maps the ramp). Panels closer than 6 ft merge. Returns flat polygons.
 */
export function rampPanels(curbs, crossingEnds, streets, walkGrid = null) {
  const cell = 300, grid = new Map();
  curbs.forEach(l => {
    for (let k = 2; k < l.length; k += 2) {
      const key = cellKey(Math.floor((l[k - 2] + l[k]) / 2 / cell), Math.floor((l[k - 1] + l[k + 1]) / 2 / cell));
      if (!grid.has(key)) grid.set(key, []);
      grid.get(key).push([l[k - 2], l[k - 1], l[k], l[k + 1]]);
    }
  });
  const spots = [];
  for (const [x, y] of crossingEnds) {
    let best = null, bd = 80;
    const i = Math.floor(x / cell), j = Math.floor(y / cell);
    for (let a = i - 1; a <= i + 1; a++)
      for (let b = j - 1; b <= j + 1; b++)
        for (const [ax, ay, bx, by] of grid.get(cellKey(a, b)) || []) {
          const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
          if (l2 < 100) continue;
          const t = Math.max(0.05, Math.min(0.95, ((x - ax) * dx + (y - ay) * dy) / l2));
          const px = ax + t * dx, py = ay + t * dy, d = Math.hypot(px - x, py - y);
          if (d < bd) (bd = d), (best = [px, py, dx / Math.sqrt(l2), dy / Math.sqrt(l2)]);
        }
    if (!best) continue;
    const old = spots.find(s => Math.hypot(s[0] - best[0], s[1] - best[1]) < 60);
    if (old) {
      old[0] = (old[0] + best[0]) / 2;
      old[1] = (old[1] + best[1]) / 2;
    } else spots.push(best);
  }
  const out = [];
  for (const [px, py, ux, uy] of spots) {
    let nx = -uy, ny = ux; // toward the walk: the side a City sidewalk lies on, else away from the street
    if (walkGrid) {
      // The whole panel must lie on one side's walk; otherwise (an island, a corner, no walk) no ramp.
      const on = d => [-20, 0, 20].every(t => walkGrid.within(px + ux * t + nx * 12 * d, py + uy * t + ny * 12 * d) >= 0);
      const a = on(1), b = on(-1);
      if (a === b) continue;
      if (b) (nx = -nx), (ny = -ny);
    } else if (streets && streets.edge(px + nx * 20, py + ny * 20) < streets.edge(px - nx * 20, py - ny * 20)) (nx = -nx), (ny = -ny);
    const a = [px - ux * 25 + nx * 3, py - uy * 25 + ny * 3], b = [px + ux * 25 + nx * 3, py + uy * 25 + ny * 3];
    out.push([[a[0], a[1], b[0], b[1], b[0] + nx * 20, b[1] + ny * 20, a[0] + nx * 20, a[1] + ny * 20].map(Math.round)]);
  }
  return out;
}

/**
 * A brick band 2.5 ft wide just inside the kerb of every sidewalk at least `minWidth` ft wide (a
 * commercial-width walk; the band is illustration). `owners` names the walk polygon of each kerb line.
 */
export function kerbBands(walks, kerbs, owners, minWidth = 9) {
  const width = new Map(), out = [];
  const wide = p => {
    if (!width.has(p)) {
      const r = walks[p][0];
      let area = 0, per = 0;
      for (let k = 0; k < r.length; k += 2) {
        const j = (k + 2) % r.length;
        area += r[k] * r[j + 1] - r[j] * r[k + 1];
        per += Math.hypot(r[j] - r[k], r[j + 1] - r[k + 1]);
      }
      width.set(p, per > 0 ? Math.abs(area) / 2 / per : 0);
    }
    return width.get(p) * 2 >= minWidth * 10; // area / perimeter is about half the width of a long strip
  };
  kerbs.forEach((l, i) => {
    const p = owners[i];
    if (!wide(p)) return;
    const ring = walks[p][0];
    for (let k = 2; k < l.length; k += 2) {
      const ax = l[k - 2], ay = l[k - 1], bx = l[k], by = l[k + 1], len = Math.hypot(bx - ax, by - ay);
      if (len < 10) continue;
      let nx = -(by - ay) / len, ny = (bx - ax) / len;
      if (!inside((ax + bx) / 2 + nx * 15, (ay + by) / 2 + ny * 15, ring)) (nx = -nx), (ny = -ny);
      const a = 3.5, b = 28.5;
      out.push([[ax + nx * a, ay + ny * a, bx + nx * a, by + ny * a, bx + nx * b, by + ny * b, ax + nx * b, ay + ny * b].map(Math.round)]);
    }
  });
  return out;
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
    finish: ILLUSTRATION.finish, centreLines: ILLUSTRATION.centreLines, crossings: ILLUSTRATION.crossings};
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
  const crossings = get("osm:crossings").filter(f => f.kind === "line");
  const cityCrosswalks = get("city:asphalt-paint").filter(f => f.p && f.p.Type === "CROSSWALK");
  const painted = () => {
    if (paint) return paint;
    const own = paintMarkings(get("city:asphalt-paint"), index), osm = crossingPaint(crossings, cityCrosswalks, index);
    return (paint = {polys: [...own.polys, ...osm.polys], paint: [...own.paint, ...osm.polys.map(() => 0)], pads: [...own.pads, ...osm.pads]});
  };
  // Driveway aprons carry the walk across City driveways; their end edges get no kerb.
  let apr;
  let driveGrid;
  const drivesGrid = () => (driveGrid ??= edgeGrid([...out.drives, ...out.gravel]));
  const apronsOf = () => (apr ??= city ? aprons(walks, drivesGrid(), index) : {polys: [], kerbs: [], skip: null});
  const ramps = () => {
    const ends = [];
    for (const f of cityCrosswalks)
      for (const l of lines(f.g)) if (l.length === 4 && Math.hypot(l[2] - l[0], l[3] - l[1]) > 160) ends.push([l[0], l[1]], [l[2], l[3]]);
    for (const f of crossings) if ((f.tags || {}).crossing !== "no") for (const l of lines(f.g)) ends.push([l[0], l[1]], [l[l.length - 2], l[l.length - 1]]);
    return rampPanels(out.curbs, ends, index, walkGrid());
  };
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
  let kerbOwners = [];
  lazy(out, "curbs", () => (city ? kerbLines(walks, index, 9, apronsOf().skip, (kerbOwners = [])) : []));
  lazy(out, "bands", () => (city ? kerbBands(walks, out.curbs, kerbOwners) : []));
  lazy(out, "aprons", () => apronsOf().polys);
  lazy(out, "apronKerbs", () => apronsOf().kerbs);
  lazy(out, "ramps", ramps);
  lazy(out, "driveGrid", () => (city ? drivesGrid() : null));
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
