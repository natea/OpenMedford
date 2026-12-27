// Medford street map. Reads the OpenStreetMap set (data/medford/osm/) and the City of Medford
// set (data/medford/city/streetscape/) from this server and draws them on a 2D canvas.
// No third-party request, no build step. Formats are in the two README files there.
import {
  Grid, bboxOf, union, pick, search, expand, COVERAGE, osmUrl, sourceLine, fmtFeet, CITY_NOTICE,
} from "./model.mjs";

const OSM_BASE = "../../data/medford/osm/";
const CITY_BASE = "../../data/medford/city/streetscape/";
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const fmt = (n) => Number(n).toLocaleString("en-US");

// ---------- styles ----------
const STREET_FT = {
  motorway: 60, trunk: 56, primary: 50, secondary: 44, tertiary: 38, unclassified: 30, residential: 30, living_street: 26,
  motorway_link: 28, trunk_link: 28, primary_link: 28, secondary_link: 26, tertiary_link: 26,
  service: 16, track: 12, construction: 18, road: 24, busway: 22, raceway: 20, proposed: 14,
};
const STREET_MIN_PX = (c) => (["motorway", "trunk", "primary", "secondary"].includes(c) ? 2.6
  : ["tertiary", "residential", "unclassified", "living_street"].includes(c) || c.endsWith("_link") ? 1.7 : 0.9);

const OSM_LAYERS = [
  { key: "water", label: "Water", swatch: "#b9d5e2", fill: "#b9d5e2", stroke: "#8fb6c9", px: 1 },
  { key: "parks", label: "Parks and pitches", swatch: "#cfe2bd", fill: "#cfe2bdd0", stroke: "#86ad72", px: 1 },
  { key: "boundary", label: "City line", swatch: "#7c6f86", stroke: "#7c6f86", px: 2, dash: [9, 6] },
  { key: "streets", label: "Streets", swatch: "#ffffff", street: true },
  { key: "paths", label: "Paths", swatch: "#a07f55", stroke: "#a07f55", px: 1.3, dash: [4, 3] },
  { key: "sidewalks", label: "Sidewalks", swatch: "#2a74b5", stroke: "#2a74b5", px: 1.7 },
  { key: "crossings", label: "Crossings", swatch: "#e0662c", stroke: "#e0662c", px: 2.4, dot: 3, minK: 0.012 },
  { key: "signals", label: "Signals", swatch: "#c8313b", dot: 4.5, fill: "#c8313b", minK: 0.008 },
];
const CITY_STYLE = {
  water: { fill: "#a3c3da", stroke: "#6b4f8f", px: 0.8 },
  parks: { fill: "#d6dcae", stroke: "#6b4f8f", px: 0.8 },
  trails: { fill: "#e7d6b8", stroke: "#8d6e4c", px: 0.8 },
  bridges: { fill: "#dad4e0", stroke: "#6b4f8f", px: 1 },
  driveways: { fill: "#e7e0d2", stroke: "#b5a88f", px: 0.6, minK: 0.004 },
  sidewalks: { fill: "#dcd0ec", stroke: "#8466a8", px: 0.7 },
  paint: { stroke: "#5a3a88", px: 1.3, minK: 0.004, byType: { CROSSWALK: "#5a3a88", ROAD: "#9b88b8", PARKING: "#b6a6cd" } },
  centerlines: { stroke: "#6b4f8f", px: 1.1, dash: [7, 5] },
};
const CITY_GROUPS = [
  ["water", "Water"], ["parks", "Parks and open space"], ["trails", "Trails"], ["bridges", "Bridges"],
  ["driveways", "Driveways"], ["sidewalks", "Sidewalk outlines"], ["paint", "Crosswalk and road paint"], ["centerlines", "Road centerlines"],
];
const SINGULAR = { streets: "Street or service way", paths: "Path", sidewalks: "Sidewalk", crossings: "Crossing",
  signals: "Traffic signal", parks: "Park, playground or pitch", water: "Water", boundary: "City line" };
// back to front; [set, key]
const ORDER = [
  ["city", "water"], ["osm", "water"], ["city", "parks"], ["osm", "parks"], ["city", "trails"], ["city", "bridges"],
  ["city", "driveways"], ["city", "sidewalks"], ["osm", "boundary"], ["osm", "streets"], ["city", "paint"],
  ["city", "centerlines"], ["osm", "paths"], ["osm", "sidewalks"], ["osm", "crossings"], ["osm", "signals"],
];

// ---------- state ----------
const canvas = $("map"), ctx = canvas.getContext("2d");
let W = 1, H = 1, DPR = 1;
let cx = -14000, cy = -3000, k = 0.03; // centre in stored units, pixels per stored unit
const view = { osm: true, city: true, coverage: false, on: {} };
const S = { osm: { layers: {}, manifest: null }, city: { layers: {}, manifest: null, absent: false } };
let places = [], coverage = null, coverageByWay = new Map(), coverageByName = new Map();
let index = new Grid(4000), entries = [], labels = [], selected = null, cityBox = null;
let paths = {}; // cached Path2D per draw key

// ---------- loading ----------
async function readJson(url, gz) {
  const r = await fetch(url);
  if (!r.ok) {
    const e = new Error(`${url}: HTTP ${r.status}`);
    e.status = r.status;
    throw e;
  }
  const buf = new Uint8Array(await r.arrayBuffer());
  if (gz && buf[0] === 0x1f && buf[1] === 0x8b) {
    const stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
    return JSON.parse(await new Response(stream).text());
  }
  return JSON.parse(new TextDecoder().decode(buf));
}

async function load() {
  const osmManifest = await readJson(OSM_BASE + "manifest.json");
  S.osm.manifest = osmManifest;
  const files = osmManifest.layers.map((l) => readJson(OSM_BASE + l.file, true).then((d) => (S.osm.layers[l.layer] = d)));
  const extra = [
    readJson(OSM_BASE + "places.json").then((d) => (places = d.places)),
    readJson(OSM_BASE + "sidewalk-coverage.json").then((d) => (coverage = d)),
  ];
  let cityFiles = [];
  try {
    S.city.manifest = await readJson(CITY_BASE + "manifest.json");
    cityFiles = S.city.manifest.layers.map((l) => readJson(CITY_BASE + l.file, true).then((d) => (S.city.layers[l.key] = d)));
  } catch (e) {
    S.city.absent = true;
  }
  await Promise.all([...files, ...extra, ...cityFiles]);
}

// ---------- preparing ----------
function prepare() {
  for (const l of OSM_LAYERS) view.on["osm:" + l.key] = true;
  for (const [g] of CITY_GROUPS) view.on["city:" + g] = true;
  for (const s of coverage.streets) {
    coverageByName.set(s.name, s);
    for (const w of s.ways) coverageByWay.set(w, s.status);
  }
  // OpenStreetMap features
  for (const l of OSM_LAYERS) {
    const data = S.osm.layers[l.key];
    for (const f of data.features) {
      const box = bboxOf(f);
      f.box = box;
      // The city line is picked by its edge, not its fill, so a click on open ground selects nothing.
      index.add({ set: "osm", layer: l.key, f, box, kind: l.key === "boundary" ? "line" : undefined }, box);
      if (l.key === "boundary") cityBox = box;
    }
  }
  // City features
  for (const [key, layer] of Object.entries(S.city.layers)) {
    for (const f of layer.features) {
      const box = bboxOf({ kind: layer.kind === "polygon" ? "area" : "line", g: f.g });
      f.box = box;
      index.add({ set: "city", layer: key, group: layer.group, kind: layer.kind === "polygon" ? "area" : "line", f, box }, box);
    }
  }
  buildSearch();
  buildLabels();
  buildPaths();
}

function group(list, nameOf) {
  const m = new Map();
  for (const it of list) {
    const n = nameOf(it);
    if (!n) continue;
    if (!m.has(n)) m.set(n, []);
    m.get(n).push(it);
  }
  return m;
}

function buildSearch() {
  entries = [];
  for (const p of places)
    entries.push({ name: p.name, type: "Place", set: "osm", box: p.bbox, place: p, rank: -0.5 });
  const streets = group(S.osm.layers.streets.features, (f) => f.tags.name);
  for (const [name, fs] of streets)
    entries.push({ name, type: "Street", set: "osm", box: fs.map((f) => f.box).reduce(union), feats: fs.map((f) => ["osm", "streets", f]) });
  const paths = group(S.osm.layers.paths.features, (f) => f.tags.name);
  for (const [name, fs] of paths)
    if (!streets.has(name))
      entries.push({ name, type: "Path", set: "osm", box: fs.map((f) => f.box).reduce(union), feats: fs.map((f) => ["osm", "paths", f]), rank: 0.4 });
  const parks = group(S.osm.layers.parks.features, (f) => f.tags.name);
  for (const [name, fs] of parks)
    entries.push({ name, type: "Park", set: "osm", box: fs.map((f) => f.box).reduce(union), feats: fs.map((f) => ["osm", "parks", f]), rank: 0.2 });
  const cl = S.city.layers["road-centerlines"];
  if (cl)
    for (const [name, fs] of group(cl.features, (f) => f.p.ROAD_NAME))
      entries.push({ name: titleCase(name), type: "Street", set: "city", box: fs.map((f) => f.box).reduce(union), feats: fs.map((f) => ["city", "road-centerlines", f]), rank: 0.6 });
  for (const [key, field] of [["parks-rec", "NAME"], ["open-space", "Name"], ["cemeteries", "NAME"]]) {
    const layer = S.city.layers[key];
    if (!layer) continue;
    for (const [name, fs] of group(layer.features, (f) => f.p[field]))
      entries.push({ name, type: "Park", set: "city", box: fs.map((f) => f.box).reduce(union), feats: fs.map((f) => ["city", key, f]), rank: 0.6 });
  }
}

function titleCase(s) {
  return String(s).toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
}

function buildLabels() {
  labels = [];
  for (const f of S.osm.layers.streets.features) {
    const name = f.tags.name;
    if (!name) continue;
    let best = null;
    for (const g of f.g)
      for (let i = 0; i + 3 < g.length; i += 2) {
        const L = Math.hypot(g[i + 2] - g[i], g[i + 3] - g[i + 1]);
        if (!best || L > best[3]) best = [(g[i] + g[i + 2]) / 2, (g[i + 1] + g[i + 3]) / 2, Math.atan2(g[i + 3] - g[i + 1], g[i + 2] - g[i]), L];
      }
    if (best) labels.push({ name, x: best[0], y: best[1], a: best[2], L: best[3], major: STREET_MIN_PX(f.tags.highway) > 2 });
  }
  labels.sort((a, b) => b.major - a.major || b.L - a.L);
}

function addGeom(p, f, kind) {
  if (kind === "point") return;
  for (const part of f.g) {
    if (part.length < 4) continue;
    p.moveTo(part[0], part[1]);
    for (let i = 2; i < part.length; i += 2) p.lineTo(part[i], part[i + 1]);
    if (kind === "area" || kind === "polygon") p.closePath();
  }
}

function buildPaths() {
  paths = {};
  const get = (key) => paths[key] || (paths[key] = new Path2D());
  for (const f of S.osm.layers.streets.features) {
    const c = f.tags.highway;
    addGeom(get(`osm:streets:${c}`), f, "line");
    const st = coverageByWay.get(f.id) || "other";
    addGeom(get(`cov:${st}:${c}`), f, "line");
  }
  for (const l of OSM_LAYERS)
    if (!l.street)
      for (const f of S.osm.layers[l.key].features) if (f.kind !== "point") addGeom(get(`osm:${l.key}`), f, f.kind);
  for (const layer of Object.values(S.city.layers)) {
    const kind = layer.kind;
    for (const f of layer.features) {
      const sub = layer.group === "paint" ? `:${f.p.Type || "OTHER"}` : "";
      addGeom(get(`city:${layer.group}${sub}`), f, kind);
    }
  }
}

// ---------- drawing ----------
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  canvas.width = Math.round(W * DPR);
  canvas.height = Math.round(H * DPR);
  draw();
}

const toScreen = (x, y) => [(x - cx) * k + W / 2, H / 2 - (y - cy) * k];
const toWorld = (sx, sy) => [cx + (sx - W / 2) / k, cy - (sy - H / 2) / k];

function worldTransform() {
  ctx.setTransform(k * DPR, 0, 0, -k * DPR, (W / 2 - cx * k) * DPR, (H / 2 + cy * k) * DPR);
}

function visible(set, key) {
  if (set === "osm") return view.osm && view.on["osm:" + key];
  return view.city && !S.city.absent && view.on["city:" + key];
}

function strokePath(p, color, px, dash) {
  ctx.strokeStyle = color;
  ctx.lineWidth = px / k;
  ctx.setLineDash(dash ? dash.map((d) => d / k) : []);
  ctx.stroke(p);
}

function drawStreets() {
  const classes = Object.keys(STREET_FT).filter((c) => paths[`osm:streets:${c}`]);
  classes.sort((a, b) => STREET_FT[a] - STREET_FT[b]);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const width = (c) => Math.max(STREET_MIN_PX(c) / k, STREET_FT[c] * 10);
  for (const c of classes) {
    ctx.strokeStyle = "#aeb3a7";
    ctx.lineWidth = width(c) + 1.6 / k;
    ctx.setLineDash([]);
    ctx.stroke(paths[`osm:streets:${c}`]);
  }
  for (const c of classes) {
    if (view.coverage) {
      for (const st of ["other", "none", "no", "tag", "way", "both"]) {
        const p = paths[`cov:${st}:${c}`];
        if (!p) continue;
        ctx.strokeStyle = st === "other" ? "#f4f2ec" : COVERAGE[st][1];
        ctx.lineWidth = width(c);
        ctx.stroke(p);
      }
    } else {
      ctx.strokeStyle = c === "construction" || c === "proposed" ? "#f2e7c9" : ["motorway", "trunk", "primary"].includes(c) ? "#fff3cf" : "#ffffff";
      ctx.lineWidth = width(c);
      ctx.stroke(paths[`osm:streets:${c}`]);
    }
  }
  ctx.lineCap = "butt";
}

function drawPoints(layer, style) {
  if (k < (style.minK || 0)) return;
  const r = style.dot;
  ctx.fillStyle = style.fill || style.stroke;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.2;
  const [x0, y1] = toWorld(-10, -10), [x1, y0] = toWorld(W + 10, H + 10);
  for (const f of S.osm.layers[layer].features) {
    if (f.kind !== "point") continue;
    const [x, y] = f.g;
    if (x < x0 || x > x1 || y < y0 || y > y1) continue;
    const [sx, sy] = toScreen(x, y);
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
  }
}

function drawLayer(set, key) {
  if (!visible(set, key)) return;
  if (set === "osm") {
    const l = OSM_LAYERS.find((x) => x.key === key);
    if (l.street) return drawStreets();
    const p = paths[`osm:${key}`];
    if (p && (key !== "crossings" || k >= l.minK)) {
      if (l.fill && key !== "signals") {
        ctx.fillStyle = l.fill;
        ctx.fill(p, "evenodd");
      }
      if (l.stroke) strokePath(p, l.stroke, l.px, l.dash);
    }
    return;
  }
  const st = CITY_STYLE[key];
  if (k < (st.minK || 0)) return;
  if (key === "paint") {
    for (const [type, color] of Object.entries(st.byType)) {
      const p = paths[`city:paint:${type}`];
      if (p) strokePath(p, color, type === "CROSSWALK" ? st.px * 1.3 : st.px);
    }
    return;
  }
  const p = paths[`city:${key}`];
  if (!p) return;
  const polygon = Object.values(S.city.layers).some((l) => l.group === key && l.kind === "polygon");
  if (polygon && st.fill) {
    ctx.fillStyle = st.fill;
    ctx.fill(p, "evenodd");
  }
  strokePath(p, st.stroke, st.px, st.dash);
}

function drawSelection() {
  if (!selected) return;
  ctx.save();
  worldTransform();
  for (const [set, layer, f] of selected.feats) {
    const p = new Path2D();
    addGeom(p, f, set === "osm" ? f.kind : S.city.layers[layer].kind === "polygon" ? "area" : "line");
    ctx.strokeStyle = "#e4883b";
    ctx.lineWidth = 4 / k;
    ctx.setLineDash([]);
    ctx.stroke(p);
  }
  ctx.restore();
  for (const [, , f] of selected.feats)
    if (f.kind === "point") {
      const [sx, sy] = toScreen(f.g[0], f.g[1]);
      ctx.beginPath();
      ctx.arc(sx, sy, 8, 0, 2 * Math.PI);
      ctx.strokeStyle = "#e4883b";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
}

function drawLabels() {
  const ftPerPx = 1 / (k * 10);
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (view.osm && view.on["osm:streets"] && ftPerPx < 7) {
    const taken = [];
    ctx.font = "600 11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
    let n = 0;
    for (const lb of labels) {
      if (!lb.major && ftPerPx > 3.2) continue;
      const [sx, sy] = toScreen(lb.x, lb.y);
      if (sx < -50 || sy < -20 || sx > W + 50 || sy > H + 20) continue;
      const w = ctx.measureText(lb.name).width;
      if (lb.L * k < w + 10) continue;
      const box = [sx - w / 2 - 4, sy - 9, sx + w / 2 + 4, sy + 9];
      if (taken.some((b) => !(box[2] < b[0] || box[0] > b[2] || box[3] < b[1] || box[1] > b[3]))) continue;
      taken.push(box);
      let a = -lb.a;
      if (a > Math.PI / 2) a -= Math.PI;
      if (a < -Math.PI / 2) a += Math.PI;
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(a);
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#ffffffd8";
      ctx.strokeText(lb.name, 0, 0);
      ctx.fillStyle = "#3c4a5e";
      ctx.fillText(lb.name, 0, 0);
      ctx.restore();
      if (++n > 220) break;
    }
  }
  if (view.osm) {
    ctx.font = "700 13px Georgia, serif";
    for (const p of places) {
      const [sx, sy] = toScreen(p.point[0], p.point[1]);
      if (sx < -80 || sy < -20 || sx > W + 80 || sy > H + 20) continue;
      ctx.lineWidth = 4;
      ctx.strokeStyle = "#fcf4e5e8";
      ctx.strokeText(p.name, sx, sy);
      ctx.fillStyle = "#263752";
      ctx.fillText(p.name, sx, sy);
    }
  }
}

let frame = 0;
function draw() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    render();
  });
}

function render() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = "#eef0e8";
  ctx.fillRect(0, 0, W, H);
  if (!S.osm.manifest) return;
  ctx.save();
  worldTransform();
  for (const [set, key] of ORDER) drawLayer(set, key);
  ctx.restore();
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  for (const l of OSM_LAYERS) if (l.dot && visible("osm", l.key)) drawPoints(l.key, l);
  drawSelection();
  drawLabels();
  credits();
  scaleBar();
  remember();
}

function scaleBar() {
  const ft = 1 / (k * 10);
  const target = 110 * ft;
  const steps = [50, 100, 200, 500, 1000, 2000, 5000, 10000];
  const s = steps.find((v) => v >= target / 1.6) || 10000;
  $("scale").textContent = `${fmt(s)} ft ≈ ${Math.round(s / ft)} px`;
}

function credits() {
  const osmDrawn = view.osm && OSM_LAYERS.some((l) => view.on["osm:" + l.key]);
  const cityDrawn = view.city && !S.city.absent && CITY_GROUPS.some(([g]) => view.on["city:" + g]);
  $("creditOsm").hidden = !osmDrawn;
  $("creditCity").hidden = !cityDrawn;
}

// ---------- panel ----------
function countIn(set, key) {
  if (set === "osm") return S.osm.layers[key].count;
  return Object.values(S.city.layers).filter((l) => l.group === key).reduce((a, l) => a + l.count, 0);
}

function buildPanel() {
  const m = S.osm.manifest;
  $("osmWhen").textContent = `Extract of ${m.extract_timestamp.replace("T", " ").replace("Z", " UTC")}. Every mapped feature in each layer is drawn.`;
  $("osmLayers").innerHTML = OSM_LAYERS.map((l) =>
    `<label><input type="checkbox" data-k="osm:${l.key}" checked /><i style="background:${l.swatch};${l.key === "streets" ? "border:1px solid #aeb3a7" : ""}"></i>${l.label}<small>${fmt(countIn("osm", l.key))}</small></label>`).join("");
  $("coverageKey").innerHTML = Object.entries(COVERAGE).map(([, [label, color]]) => `<span><i style="background:${color}"></i>${label}</span>`).join("")
    + `<span class="help">${coverage.summary.mapped} of ${coverage.summary.names} named streets have a mapped sidewalk. Not mapped is not the same as absent.</span>`;
  if (S.city.absent) {
    $("cityOn").checked = false;
    $("cityOn").disabled = true;
    view.city = false;
    $("citySet").classList.add("off");
    $("cityWhen").textContent = "The City set is not built in this copy (a build with --no-city or without the City snapshot). Nothing from the City is drawn.";
    $("cityLayers").innerHTML = "";
  } else {
    const c = S.city.manifest;
    const edits = c.layers.map((l) => l.last_edit.slice(0, 10)).sort();
    $("cityWhen").textContent = `${c.credit}. Snapshot retrieved ${c.layers[0].retrieved.slice(0, 10)}; layers last edited ${edits[0]} to ${edits[edits.length - 1]}.`;
    $("cityLayers").innerHTML = CITY_GROUPS.map(([g, label]) => {
      const st = CITY_STYLE[g];
      return `<label><input type="checkbox" data-k="city:${g}" checked /><i style="background:${st.fill || st.stroke};border:1px solid ${st.stroke}"></i>${label}<small>${fmt(countIn("city", g))}</small></label>`;
    }).join("");
  }
  for (const input of document.querySelectorAll("[data-k]"))
    input.addEventListener("change", () => {
      view.on[input.dataset.k] = input.checked;
      if (selected && !selected.feats.some(([s, l]) => visibleFeature(s, l))) closeInfo();
      draw();
    });
  $("osmOn").addEventListener("change", (e) => {
    view.osm = e.target.checked;
    $("osmSet").classList.toggle("off", !view.osm);
    if (!view.osm && selected?.set === "osm") closeInfo();
    draw();
  });
  $("cityOn").addEventListener("change", (e) => {
    view.city = e.target.checked;
    $("citySet").classList.toggle("off", !view.city);
    if (!view.city && selected?.set === "city") closeInfo();
    draw();
  });
  $("coverage").addEventListener("change", (e) => {
    view.coverage = e.target.checked;
    $("coverageKey").hidden = !view.coverage;
    draw();
  });
  const totalOsm = OSM_LAYERS.reduce((a, l) => a + countIn("osm", l.key), 0);
  const totalCity = S.city.absent ? 0 : Object.values(S.city.layers).reduce((a, l) => a + l.count, 0);
  $("status").textContent = `${fmt(totalOsm)} OpenStreetMap features` + (S.city.absent ? ". City set not built." : ` and ${fmt(totalCity)} City features.`) + " Click any feature to see its source.";
}

function visibleFeature(set, layer) {
  if (set === "osm") return visible("osm", layer);
  return visible("city", S.city.layers[layer]?.group);
}

// ---------- info ----------
function closeInfo() {
  selected = null;
  $("info").hidden = true;
  draw();
}

function row(k, v) {
  return `<tr><td>${esc(k)}</td><td>${v}</td></tr>`;
}

function showFeature(hit) {
  const { set, layer, f } = hit;
  selected = { set, feats: [[set, layer, f]], area: hit.kind === "area" };
  const info = $("info");
  info.hidden = false;
  const badge = $("badge");
  let facts = "";
  if (set === "osm") {
    badge.textContent = "OpenStreetMap";
    badge.className = "badge";
    const data = S.osm.layers[layer];
    const name = f.tags.name;
    $("title").textContent = name || `${SINGULAR[layer]} (no name)`;
    $("sub").textContent = `${data.label} · ${f.kind}`;
    facts += row("Source id", `<a href="${osmUrl(f.id)}" target="_blank" rel="noopener">${esc(f.id)}</a>`);
    facts += row("Extract date", esc(data.extract_timestamp));
    for (const [tk, tv] of Object.entries(f.tags)) if (tk !== "name") facts += row(tk, esc(tv));
    if (layer === "streets" && name) {
      const cov = coverageByName.get(name);
      const status = coverageByWay.get(f.id);
      facts += row("Sidewalk coverage", cov ? `${esc(COVERAGE[cov.status][0])} (whole street)${status ? "" : "; this way is outside the counted streets"}`
        : "not counted: outside Medford, unnamed or a motorway or service way");
    }
    if (f.in === 0) facts += row("Inside Medford", "no, this element's mean point lies outside the OpenStreetMap city line");
    $("from").textContent = sourceLine("osm", data);
  } else {
    badge.textContent = "City of Medford GIS";
    badge.className = "badge city";
    const data = S.city.layers[layer];
    const name = f.p.NAME || f.p.Name || (f.p.ROAD_NAME && titleCase(f.p.ROAD_NAME));
    $("title").textContent = name || data.label;
    $("sub").textContent = `${data.label} · ${data.kind}`;
    facts += row("Source", `${esc(data.layer)} OBJECTID ${esc(f.id)}`);
    facts += row("Layer URL", `<a href="${esc(data.url)}" target="_blank" rel="noopener">${esc(data.url.replace("https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/", ""))}</a>`);
    for (const [pk, pv] of Object.entries(f.p)) facts += row(pk, esc(pv));
    facts += row("Notice", `<strong>${esc(CITY_NOTICE)}</strong>`);
    $("from").textContent = sourceLine("city", data);
  }
  $("facts").innerHTML = facts;
  draw();
}

function showEntry(e) {
  selected = e.feats ? { set: e.set, feats: e.feats, area: e.type === "Park" } : null;
  const info = $("info");
  info.hidden = false;
  const badge = $("badge");
  badge.textContent = e.set === "osm" ? "OpenStreetMap" : "City of Medford GIS";
  badge.className = e.set === "osm" ? "badge" : "badge city";
  $("title").textContent = e.name;
  let facts = "";
  if (e.place) {
    $("sub").textContent = "Place · for search";
    for (const s of e.place.source)
      facts += row("Location from", `<a href="${s.url}" target="_blank" rel="noopener">${esc(s.id)}</a> ${esc(s.osm_name)} (${esc(s.place)})`);
    facts += row("Position", esc(e.place.position));
    $("from").textContent = sourceLine("osm", S.osm.manifest);
    selected = null;
  } else {
    $("sub").textContent = `${e.type} · ${e.feats.length} ${e.set === "osm" ? "OpenStreetMap element" : "City feature"}${e.feats.length === 1 ? "" : "s"}`;
    if (e.set === "osm") {
      facts += row("Source ids", e.feats.slice(0, 8).map(([, , f]) => `<a href="${osmUrl(f.id)}" target="_blank" rel="noopener">${esc(f.id)}</a>`).join(", ") + (e.feats.length > 8 ? ` and ${e.feats.length - 8} more` : ""));
      facts += row("Extract date", esc(S.osm.manifest.extract_timestamp));
      if (e.type === "Street") {
        const cov = coverageByName.get(e.name);
        facts += row("Sidewalk coverage", cov ? esc(COVERAGE[cov.status][0]) : "not counted: outside Medford or not a counted street class");
        const tags = new Set(e.feats.map(([, , f]) => ["sidewalk", "sidewalk:both", "sidewalk:left", "sidewalk:right"].map((t) => f.tags[t] && `${t}=${f.tags[t]}`).filter(Boolean).join(" ")).filter(Boolean));
        facts += row("Sidewalk tags", tags.size ? esc([...tags].join("; ")) : "none on any way");
      }
      $("from").textContent = sourceLine("osm", S.osm.manifest);
    } else {
      const data = S.city.layers[e.feats[0][1]];
      facts += row("Source", `${esc(data.layer)} OBJECTID ${e.feats.map(([, , f]) => f.id).slice(0, 10).join(", ")}`);
      facts += row("Notice", `<strong>${esc(CITY_NOTICE)}</strong>`);
      $("from").textContent = sourceLine("city", data);
    }
  }
  $("facts").innerHTML = facts;
  fitBox(e.box, e.place && e.box[0] === e.box[2] ? 0.08 : null);
}

// ---------- navigation ----------
function fitBox(box, zoom) {
  cx = (box[0] + box[2]) / 2;
  cy = (box[1] + box[3]) / 2;
  const wide = W < 700;
  const usableW = wide ? W - 20 : W - 400, usableH = wide ? H * 0.45 : H - 60;
  const span = Math.max((box[2] - box[0]) / usableW, (box[3] - box[1]) / usableH);
  k = zoom || Math.min(0.12, Math.max(0.0015, 0.85 / (span || 1e-9)));
  if (!wide) cx -= 190 / k;
  if (wide) cy -= (H * 0.18) / k;
  draw();
}

function zoomAt(sx, sy, factor) {
  const [wx, wy] = toWorld(sx, sy);
  k = Math.min(0.5, Math.max(0.001, k * factor));
  cx = wx - (sx - W / 2) / k;
  cy = wy + (sy - H / 2) / k;
  draw();
}

let hashTimer = 0;
function remember() {
  clearTimeout(hashTimer);
  hashTimer = setTimeout(() => {
    const h = `#${Math.round(cx)},${Math.round(cy)},${k.toPrecision(3)}`;
    if (location.hash !== h) history.replaceState(null, "", h);
  }, 250);
}

function restore() {
  const m = /^#(-?\d+),(-?\d+),([\d.e-]+)$/.exec(location.hash);
  if (!m) return false;
  [cx, cy, k] = [Number(m[1]), Number(m[2]), Number(m[3])];
  return true;
}

// Canvas position from client coordinates; offsetX is unreliable for some synthetic events.
function canvasXY(e) {
  const r = canvas.getBoundingClientRect();
  return [e.clientX - r.left, e.clientY - r.top];
}

function wire() {
  const pointers = new Map();
  let moved = 0, start = null, pinch = null;
  canvas.addEventListener("pointerdown", (e) => {
    try { canvas.setPointerCapture(e.pointerId); } catch { /* synthetic or ended pointer */ }
    pointers.set(e.pointerId, [...canvasXY(e)]);
    moved = 0;
    start = [...canvasXY(e)];
    canvas.classList.add("drag");
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), k };
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, [...canvasXY(e)]);
    if (pointers.size === 2 && pinch) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      zoomAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (pinch.k * d) / pinch.d / k);
      moved = 99;
      return;
    }
    const [px, py] = canvasXY(e);
    const dx = px - prev[0], dy = py - prev[1];
    moved += Math.abs(dx) + Math.abs(dy);
    cx -= dx / k;
    cy += dy / k;
    draw();
  });
  const up = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    canvas.classList.remove("drag");
    if (moved < 6 && start && e.type === "pointerup") click(start[0], start[1]);
    start = null;
  };
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomAt(...canvasXY(e), Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0015)));
  }, { passive: false });
  canvas.addEventListener("keydown", (e) => {
    const step = 80 / k;
    if (e.key === "ArrowLeft") cx -= step;
    else if (e.key === "ArrowRight") cx += step;
    else if (e.key === "ArrowUp") cy += step;
    else if (e.key === "ArrowDown") cy -= step;
    else if (e.key === "+" || e.key === "=") return zoomAt(W / 2, H / 2, 1.4);
    else if (e.key === "-") return zoomAt(W / 2, H / 2, 1 / 1.4);
    else if (e.key === "Escape") return closeInfo();
    else return;
    e.preventDefault();
    draw();
  });
  window.addEventListener("resize", resize);
  $("close").addEventListener("click", closeInfo);
  $("fit").addEventListener("click", () => fitBox(cityBox));
  $("square").addEventListener("click", () => {
    const p = places.find((x) => x.key === "medford-square");
    cx = p.point[0];
    cy = p.point[1];
    k = 0.06;
    if (W >= 700) cx -= 190 / k;
    draw();
  });
  $("panelToggle").addEventListener("click", () => {
    const panel = $("panel");
    const open = panel.classList.toggle("closed") === false;
    $("panelToggle").setAttribute("aria-expanded", String(open));
  });
  // search
  const q = $("q"), list = $("results");
  let found = [], at = -1;
  const show = () => {
    found = search(entries.filter((e) => (e.set === "osm" ? view.osm : view.city && !S.city.absent)), q.value, 12);
    at = -1;
    list.hidden = !found.length || !q.value.trim();
    list.innerHTML = found.map((e, i) =>
      `<button role="option" data-i="${i}"><span>${esc(e.name)}</span><small>${e.type} · ${e.set === "osm" ? "OpenStreetMap" : "City GIS"}</small></button>`).join("");
    if (q.value.trim() && !found.length) {
      list.hidden = false;
      list.innerHTML = `<p class="help" style="padding:10px 12px">No mapped street, park or place matches "${esc(q.value)}" in the layers that are switched on.</p>`;
    }
  };
  const choose = (i) => {
    const e = found[i];
    if (!e) return;
    list.hidden = true;
    q.value = e.name;
    showEntry(e);
  };
  q.addEventListener("input", show);
  q.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      at = Math.max(0, Math.min(found.length - 1, at + (e.key === "ArrowDown" ? 1 : -1)));
      list.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-selected", String(i === at)));
    } else if (e.key === "Enter") choose(at < 0 ? 0 : at);
    else if (e.key === "Escape") list.hidden = true;
  });
  list.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) choose(Number(b.dataset.i));
  });
}

function click(sx, sy) {
  const [x, y] = toWorld(sx, sy);
  const tol = 7 / k;
  const cands = [...index.near(x, y, tol)].filter((c) => (c.set === "osm" ? visible("osm", c.layer) : visible("city", c.group)))
    .filter((c) => !(c.layer === "crossings" && c.f.kind === "point" && k < 0.012) && !(c.layer === "signals" && k < 0.008));
  const hit = pick(cands, x, y, tol);
  if (hit) showFeature(hit);
  else closeInfo();
}

// ---------- start ----------
async function main() {
  resize();
  try {
    await load();
  } catch (e) {
    $("status").textContent = `Could not load the layers (${e.message}). Serve the repository root with a static server, for example python3 -m http.server 8000.`;
    return;
  }
  prepare();
  buildPanel();
  wire();
  if (window.innerWidth < 700) {
    $("panel").classList.add("closed");
    $("panelToggle").setAttribute("aria-expanded", "false");
  }
  if (!restore()) {
    const p = places.find((x) => x.key === "medford-square");
    cx = p.point[0];
    cy = p.point[1];
    k = W < 700 ? 0.035 : 0.045;
    if (W >= 700) cx -= 190 / k;
  }
  draw();
  window.__streets = { S, view, entries, places, get k() { return k; } };
}

main();
