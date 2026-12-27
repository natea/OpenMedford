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
import {roadWidth} from "./style.mjs";

export const ILLUSTRATION = {
  roads: "road surface widened from OpenStreetMap centerlines",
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
          const key = i + "," + j;
          if (!grid.has(key)) grid.set(key, []);
          grid.get(key).push(s);
        }
    }
  return {
    /** Distance in tenths from (x, y) to the nearest street edge (negative inside the carriageway). */
    edge(x, y) {
      let best = Infinity;
      const i = Math.floor(x / cell), j = Math.floor(y / cell);
      for (let a = i - 1; a <= i + 1; a++)
        for (let b = j - 1; b <= j + 1; b++)
          for (const [ax, ay, bx, by, half] of grid.get(a + "," + b) || []) {
            const dx = bx - ax, dy = by - ay;
            const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
            best = Math.min(best, Math.hypot(ax + t * dx - x, ay + t * dy - y) - half);
          }
      return best;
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

/**
 * The street section in Cambridge's shapes. `layers` maps "osm:streets", "city:sidewalks" and so on to
 * feature arrays; City keys are simply absent when the City set is off. `trees` are City tree records
 * ({x, y, dbh, kind} in feet) or [].
 */
export function streetSection(layers, trees = []) {
  const get = k => layers[k] || [];
  const city = get("city:sidewalks").length > 0;
  const areas = keys => keys.flatMap(k => get(k).filter(f => f.kind !== "line" && f.kind !== "point").flatMap(f => polygonsOf(lines(f.g))));
  const streets = get("osm:streets").filter(DRIVEN);
  const roads = streets.flatMap(f => lines(f.g).flatMap(l => widen(l, roadWidth(f.tags))));
  const index = segmentIndex(streets.flatMap(f => lines(f.g).map(line => ({line, half: roadWidth(f.tags) * 5}))));
  const walks = city ? areas(["city:sidewalks"]) : get("osm:sidewalks").flatMap(f => lines(f.g).flatMap(l => widen(l, 5)));
  const illustration = {roads: ILLUSTRATION.roads, markings: ILLUSTRATION.markings, footpaths: ILLUSTRATION.footpaths};
  if (city) illustration.curbs = ILLUSTRATION.curbs;
  else illustration.walks = ILLUSTRATION.walksFromLines;
  return {
    roads,
    walks,
    drives: areas(["city:driveways"]),
    parking: [],
    footpaths: get("osm:paths").filter(f => f.kind === "line" && f.tags.highway !== "steps").flatMap(f => lines(f.g).flatMap(l => widen(l, 5))),
    lawns: areas(["osm:parks", "city:parks-rec", "city:open-space", "city:cemeteries", "city:recreation"]),
    islands: [],
    markings: get("city:asphalt-paint").flatMap(f => lines(f.g).flatMap(l => widen(l, 0.5, false))),
    curbs: city ? kerbLines(walks, index) : [],
    paths: streetGraph(get("osm:streets")),
    lights: [],
    water: areas(["osm:water", "city:ponds", "city:mystic-river"]),
    trees: trees.filter(t => t.kind === "tree").map(t => [Math.round(t.x * 10), Math.round(t.y * 10), t.dbh || 0]),
    illustration,
  };
}
