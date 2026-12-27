// The Medford Walk viewer. Bundled into medford/walk/app.js by medford/walk/bundle.mjs.
import * as THREE from "three";
import {EYE_FT, TILE_FT, bucket, frameStats, parcelsAt, parseHeights, readState, terrain, tileKey, tileOf,
  tilesNear, treeRecords, writeState} from "./geo.mjs";
import {STYLES, SOURCES} from "./style.mjs";
import {paintTile} from "./paint.mjs";
import {buildingMeshes, groundMesh, illustrationsIn, skyDome, stationMarkers, treeMarkers} from "./meshes.mjs";

const ROOT = "../../";
// The parcel map, relative to medford/walk/ where the bundle runs.
const MAP = "../map/";
const $ = s => document.querySelector(s);
const phone = () => Math.min(innerWidth, innerHeight) < 640 || matchMedia("(pointer: coarse)").matches;

async function getJSON(path) {
  const res = await fetch(ROOT + path);
  if (!res.ok) throw new Error(path + " " + res.status);
  if (!path.endsWith(".gz")) return res.json();
  const text = await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).text();
  return JSON.parse(text);
}
async function getText(path) {
  const res = await fetch(ROOT + path);
  if (!res.ok) throw new Error(path + " " + res.status);
  return res.text();
}

const W = {state: null, workTimes: [], manifest: null, ground: null, frameTimes: [], tiles: new Map(), queue: [], walkTiles: new Map(),
  items: new Map(), heights: null, trees: [], stations: [], ready: false, loading: 0};
window.medfordWalk = W;

const renderer = new THREE.WebGLRenderer({canvas: $("#scene"), antialias: !phone(), powerPreference: "high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio, phone() ? 1.5 : 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.5, 4200);
camera.rotation.order = "YXZ";
const hemi = new THREE.HemisphereLight(0xffffff, 0x8a8170, 0.9);
const sun = new THREE.DirectionalLight(0xffffff, 0.8);
sun.position.set(-0.45, 1, 0.35);
scene.add(hemi, sun);
const world = new THREE.Group();
world.name = "world";
scene.add(world);
let sky = null, stations = null;
let pitch = 0;
const maxAniso = renderer.capabilities.getMaxAnisotropy();
const windowTexture = (() => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d");
  x.fillStyle = "#2f3a48";
  x.fillRect(18, 12, 28, 34);
  x.fillStyle = "#56657a";
  x.fillRect(20, 14, 24, 13);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAniso;
  return t;
})();
const materials = {
  buildings: new THREE.MeshLambertMaterial({vertexColors: true, side: THREE.DoubleSide}),
  windows: new THREE.MeshBasicMaterial({map: windowTexture, transparent: false, alphaTest: 0.5,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2}),
};

function style() {
  return STYLES[W.state.mode];
}
function radius() {
  return phone() ? 1400 : 2000;
}

// ---------- loading ----------

async function loadLayers() {
  const m = W.manifest;
  W.items = new Map();
  const tasks = m.osm.layers.map(async ref => {
    const d = await getJSON(ref.path);
    const lines = d.features.filter(f => f.kind === "line" && (ref.key === "water" || ref.key === "crossings"));
    const rest = d.features.filter(f => !lines.includes(f));
    bucket(rest, W.items, "osm:" + ref.key);
    bucket(lines, W.items, "osm:" + ref.key + "-line");
  });
  const layers = Object.fromEntries(m.layers.map(r => [r.key, r]));
  tasks.push(getJSON(layers["service-shapes"].path).then(d => {
    bucket(d.shapes.map(s => ({g: s.line.flat().map(v => Math.round(v * 10)), route: s.route})), W.items, "mbta:rail");
    W.stations = d.stations;
  }));
  tasks.push(getJSON(layers["bus-routes"].path).then(d => {
    const lines = [];
    for (const r of d.routes) for (const p of r.patterns) if (p.typicality === "typical") lines.push({g: p.line.flat().map(v => Math.round(v * 10)), route: r.name});
    bucket(lines, W.items, "mbta:bus");
    bucket(d.stops.map(s => ({g: s.point.map(v => Math.round(v * 10)), stop: s})), W.items, "mbta:stops");
  }));
  W.heights = null;
  W.trees = [];
  if (W.state.city && m.city) {
    tasks.push(...m.city.layers.map(async ref => bucket((await getJSON(ref.path)).features, W.items, "city:" + ref.key)));
    tasks.push(getText(m.city.heights.path).then(t => (W.heights = parseHeights(t))));
    tasks.push(getJSON(m.city.trees.path).then(d => {
      W.trees = treeRecords(d);
      bucket(W.trees.map(t => ({g: [t.x * 10, t.y * 10], kind: t.kind, tree: t})), W.items, "city:trees");
    }));
  }
  await Promise.all(tasks);
}

async function walkTile(key) {
  if (W.walkTiles.has(key)) return W.walkTiles.get(key);
  const entry = W.manifest.tiles.find(t => tileKey(...t.tile) === key);
  const p = entry ? getJSON("data/medford/walk/" + entry.file) : Promise.resolve({tile: key.split("_").map(Number), b: [], p: []});
  W.walkTiles.set(key, p);
  return p;
}

// ---------- tiles ----------

function dispose(o) {
  o.traverse(x => {
    if (x.geometry) x.geometry.dispose();
    if (x.material && x.material !== materials.buildings && x.material !== materials.windows) {
      if (x.material.map && x.material.map !== windowTexture) x.material.map.dispose();
      x.material.dispose();
    }
  });
}

function dropTile(key) {
  const t = W.tiles.get(key);
  if (!t) return;
  world.remove(t.group);
  dispose(t.group);
  W.tiles.delete(key);
}

function clearTiles() {
  for (const key of [...W.tiles.keys()]) dropTile(key);
}

function inTerrain(i, j) {
  const b = W.ground.bounds;
  return (i + 1) * TILE_FT > b.west && i * TILE_FT < b.east && (j + 1) * TILE_FT > b.south && j * TILE_FT < b.north;
}

function wantRes(d) {
  if (d > 900) return phone() ? 128 : 256;
  if (d > 0) return phone() ? 512 : 1024;
  return phone() ? 1024 : 2048;
}

async function buildTile(want) {
  const {i, j, key} = want;
  const st = style();
  const data = await walkTile(key);
  if (W.state.mode !== st.name) return;
  const old = W.tiles.get(key);
  const res = wantRes(want.d);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = res;
  const drawn = paintTile(canvas.getContext("2d"), res, i, j, W.items.get(key), data.p, st);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  const group = new THREE.Group();
  group.name = "tile " + key;
  const ground = groundMesh(THREE, i, j, W.ground.height, W.ground.step, tex, st);
  ground.userData.painted = drawn;
  ground.userData.parcels = data.p;
  group.add(ground);
  if (old) {
    // Only the ground resolution changed: keep the structures and markers.
    const keep = [old.buildings?.mesh, old.buildings?.windows, old.trees].filter(Boolean);
    if (keep.length) group.add(...keep);
    world.remove(old.group);
    dispose(old.group);
  }
  const t = {group, res, ground, buildings: old ? old.buildings : null, trees: old ? old.trees : null};
  if (!t.buildings && data.b.length) {
    t.buildings = buildingMeshes(THREE, data, W.heights, W.ground.height, st,
      {material: materials.buildings, windowMaterial: materials.windows});
    group.add(t.buildings.mesh);
    if (t.buildings.windows) group.add(t.buildings.windows);
  }
  if (!t.trees && st.name === "illustrated") {
    const items = (W.items.get(key) || []).filter(x => x.layer === "city:trees").map(x => x.f.tree)
      .filter(tr => tileKey(...tileOf(tr.x, tr.y)) === key);
    t.trees = treeMarkers(THREE, items, W.ground.height);
    if (t.trees) group.add(t.trees);
  }
  W.tiles.set(key, t);
  world.add(group);
}

let building = false;
async function pump() {
  if (building || !W.ready) return;
  const x = camera.position.x, y = -camera.position.z;
  const wanted = tilesNear(x, y, radius()).filter(w => inTerrain(w.i, w.j));
  const keys = new Set(wanted.map(w => w.key));
  for (const key of W.tiles.keys()) {
    const [i, j] = key.split("_").map(Number);
    const far = Math.hypot((i + 0.5) * TILE_FT - x, (j + 0.5) * TILE_FT - y) > radius() + 900;
    if (!keys.has(key) && far) dropTile(key);
  }
  const next = wanted.find(w => !W.tiles.has(w.key) || W.tiles.get(w.key).res < wantRes(w.d));
  W.loading = wanted.filter(w => !W.tiles.has(w.key)).length;
  if (!next) return status();
  building = true;
  try {
    await buildTile(next);
  } finally {
    building = false;
  }
  status();
}

// ---------- mode, City switch, places ----------

function applyStyle() {
  const st = style();
  scene.background = new THREE.Color(st.background);
  scene.fog = new THREE.Fog(st.background, phone() ? st.fog[0] * 0.75 : st.fog[0], phone() ? radius() : st.fog[1]);
  hemi.intensity = st.light.hemi;
  sun.intensity = st.light.sun;
  if (sky) {
    scene.remove(sky);
    dispose(sky);
    sky = null;
  }
  if (st.name === "illustrated") {
    sky = skyDome(THREE);
    scene.add(sky);
  }
  document.body.dataset.mode = st.name;
  $("#mode").setAttribute("aria-pressed", String(st.name === "geometry"));
  $("#mode").textContent = st.name === "geometry" ? "Geometry only: on" : "Geometry only: off";
  $("#illustration").hidden = st.name !== "illustrated";
  legend();
}

function setMode(mode) {
  if (W.state.mode === mode) return;
  W.state.mode = mode;
  clearTiles();
  applyStyle();
  saveState();
}

async function setCity(on) {
  W.state.city = on && !!W.manifest.city;
  clearTiles();
  W.ready = false;
  await loadLayers();
  W.ready = true;
  if (stations) world.remove(stations);
  credits();
  legend();
  saveState();
}

function goTo(x, y, heading) {
  camera.position.set(x, W.ground.height(x, y) + EYE_FT, -y);
  camera.rotation.y = (-heading * Math.PI) / 180;
  pitch = 0;
  camera.rotation.x = 0;
  W.state.x = x;
  W.state.y = y;
  W.state.heading = heading;
  saveState();
}

let saveTimer = 0;
function saveState() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => history.replaceState(null, "", location.pathname + writeState(W.state)), 150);
}

// ---------- panels ----------

function credits() {
  const m = W.manifest;
  const city = W.state.city && m.city;
  $("#credits").innerHTML =
    `<span>Map data <a href="${m.osm.copyright_url}">${m.osm.attribution}</a>, ODbL, extract ${m.osm.extract_timestamp.slice(0, 10)}</span>` +
    `<span>Structures and parcels: MassGIS</span><span>Terrain: USGS 3DEP</span><span>Transit: MBTA feed, approximate</span>` +
    (city ? `<span class="notice">${m.city.notice}. Credit: ${m.city.credit}</span>` : `<span>City of Medford layers ${m.city ? "off" : "not in this build"}</span>`);
  $("#city").checked = !!city;
  $("#city").disabled = !m.city;
  $("#city-label").title = m.city ? m.city.notice : "This build has no City of Medford layer (--no-city).";
}

function legend() {
  const st = style();
  const seen = new Map();
  for (const p of st.passes) {
    if (p.source === "City" && !(W.state.city && W.manifest.city)) continue;
    const k = p.source;
    if (!seen.has(k)) seen.set(k, []);
    seen.get(k).push(`<i style="background:${p.color}"></i>${p.layer.split(":")[1]}${p.illustration ? " *" : ""}`);
  }
  const rows = [`<li><b>${SOURCES.MassGIS}</b><span><i style="background:${st.building.wall || st.building.walls[0]}"></i>structure with a City height` +
    `<i style="background:${st.building.slab}"></i>height not mapped: drawn as a 1.5 ft slab</span></li>`];
  for (const [k, v] of seen) rows.push(`<li><b>${SOURCES[k]}</b><span>${v.join("")}</span></li>`);
  $("#legend-list").innerHTML = rows.join("") +
    (st.name === "illustrated" ? `<li class="note">* illustration: ${st.illustrations.join(", ")}.</li>` : "");
}

function status() {
  const n = [...W.tiles.values()].reduce((a, t) => a + (t.buildings ? t.buildings.records.length : 0), 0);
  const fs = frameStats(W.frameTimes.slice(-240));
  $("#status").textContent = `${n.toLocaleString()} of ${W.manifest.counts.buildings.toLocaleString()} structures in view range` +
    (W.loading ? ` · loading ${W.loading} tiles` : "") + (fs.median ? ` · ${fs.median} ms a frame` : "");
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);

function showBuilding(rec) {
  const m = W.manifest;
  const h = rec.height !== null
    ? `${rec.height.toFixed(1)} ft<br><small>Basis: ${esc(m.city.heights.basis)}. Unit not stated by the City; read as feet.</small>`
    : `Not mapped. Drawn as a ${(1.5).toFixed(1)} ft slab. No height is invented.`;
  $("#info").innerHTML = `<h2>Structure ${esc(rec.struct)}</h2><dl>
    <dt>Snapshot and row</dt><dd>${esc(m.snapshot)}, row ${rec.row}</dd>
    <dt>Outline</dt><dd>${esc(rec.type)}, traced from ${esc(rec.imagery || "imagery not stated")} (${esc(rec.imageryDate || "no year")})</dd>
    <dt>Height</dt><dd>${h}</dd></dl>
    <p class="links"><a href="${MAP}#struct=${encodeURIComponent(rec.struct)}">Open in the parcel map</a></p>
    <p class="small">Outline: MassGIS Building Structures. The imagery year is when the picture was taken, not when the building was built.</p>`;
  $("#info").hidden = false;
}

function showGround(x, y, ground) {
  const parts = parcelsAt({p: ground.userData.parcels || []}, x * 10, y * 10);
  const lots = parts.map(p => `<li><b>${esc(p[0])}</b>${p[1] ? " · " + esc(p[1]) : ""}${p[2] ? " · " + esc(p[2]) : ""}` +
    ` <a href="${MAP}#lot=${encodeURIComponent(p[0])}">Open in the parcel map</a></li>`);
  $("#info").innerHTML = `<h2>Ground</h2><dl><dt>Point</dt><dd>${x.toFixed(1)} ft east, ${y.toFixed(1)} ft north of the Medford origin;
    ground ${W.ground.height(x, y).toFixed(1)} ft NAVD88 (USGS 3DEP)</dd>
    <dt>Parcel LOC_ID</dt><dd>${lots.length ? `<ul>${lots.join("")}</ul>` : "No MassGIS parcel here (street, water or outside the town)."}</dd></dl>
    <p class="small">Parcel lines are for planning, not legal or surveyed boundaries.</p>`;
  $("#info").hidden = false;
}

// ---------- input ----------

const keys = new Set();
const pad = {f: 0, s: 0, t: 0};
addEventListener("keydown", e => {
  if (e.target.closest && e.target.closest("input, select, textarea")) return;
  keys.add(e.code);
  if (e.code.startsWith("Arrow") || e.code === "Space") e.preventDefault();
});
addEventListener("keyup", e => keys.delete(e.code));
addEventListener("blur", () => keys.clear());

const ray = new THREE.Raycaster();
let drag = null;
const el = renderer.domElement;
el.addEventListener("pointerdown", e => {
  el.setPointerCapture(e.pointerId);
  drag = {x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false};
});
el.addEventListener("pointermove", e => {
  if (!drag) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  drag.x = e.clientX;
  drag.y = e.clientY;
  if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) drag.moved = true;
  camera.rotation.y += dx * 0.004;
  pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * 0.004));
  camera.rotation.x = pitch;
  W.state.heading = ((-camera.rotation.y * 180) / Math.PI % 360 + 360) % 360;
  saveState();
});
el.addEventListener("pointerup", e => {
  if (drag && !drag.moved) pick(e.clientX, e.clientY);
  drag = null;
});
el.addEventListener("pointercancel", () => (drag = null));

function pick(cx, cy) {
  const r = el.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), camera);
  const hit = ray.intersectObjects(world.children, true)[0];
  if (!hit) return ($("#info").hidden = true);
  const u = hit.object.userData;
  if (u.kind === "structures") {
    let lo = 0, hi = u.starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      u.starts[mid] <= hit.faceIndex ? (lo = mid) : (hi = mid - 1);
    }
    W.selected = u.records[lo];
    showBuilding(u.records[lo]);
  } else if (u.kind === "ground") {
    W.selected = {ground: [hit.point.x, -hit.point.z]};
    showGround(hit.point.x, -hit.point.z, hit.object);
  } else if (u.kind === "station") {
    $("#info").innerHTML = `<h2>${esc(u.station.name)} station</h2><p>MBTA schedule feed station point, approximate. Routes: ${esc(u.station.routes.join(", "))}.</p>`;
    $("#info").hidden = false;
  }
}

for (const b of document.querySelectorAll("[data-pad]")) {
  const [axis, v] = b.dataset.pad.split(":");
  const on = e => {
    e.preventDefault();
    pad[axis] = Number(v);
  };
  const off = () => (pad[axis] = 0);
  b.addEventListener("pointerdown", on);
  b.addEventListener("pointerup", off);
  b.addEventListener("pointerleave", off);
  b.addEventListener("pointercancel", off);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  if (W.ready) W.frameTimes.push(now - last);
  if (W.frameTimes.length > 2000) W.frameTimes.splice(0, 1000);
  last = now;
  const run = keys.has("ShiftLeft") || keys.has("ShiftRight") ? 4 : 1;
  const f = (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) + pad.f;
  const s = (keys.has("KeyD") ? 1 : 0) - (keys.has("KeyA") ? 1 : 0) + pad.s;
  const t = (keys.has("ArrowLeft") || keys.has("KeyQ") ? 1 : 0) - (keys.has("ArrowRight") || keys.has("KeyE") ? 1 : 0) + pad.t;
  if (t) {
    camera.rotation.y += t * dt * 1.4;
    W.state.heading = ((-camera.rotation.y * 180) / Math.PI % 360 + 360) % 360;
    saveState();
  }
  if ((f || s) && W.ground) {
    const speed = 7 * run * dt, yaw = camera.rotation.y;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    camera.position.x += (fx * f - fz * s) * speed;
    camera.position.z += (fz * f + fx * s) * speed;
    W.state.x = camera.position.x;
    W.state.y = -camera.position.z;
    saveState();
  }
  if (W.ground) camera.position.y = W.ground.height(camera.position.x, -camera.position.z) + EYE_FT;
  if (sky) sky.position.copy(camera.position);
  if (W.ready && !stations && W.stations.length) {
    stations = stationMarkers(THREE, W.stations, W.ground.height);
    world.add(stations);
  }
  pump();
  renderer.render(scene, camera);
  if (W.ready) W.workTimes.push(performance.now() - now);
  if (W.workTimes.length > 2000) W.workTimes.splice(0, 1000);
  requestAnimationFrame(frame);
}

function resize() {
  const w = innerWidth, h = innerHeight;
  const css = document.documentElement.style;
  css.setProperty("--bar", $(".bar").offsetHeight + "px");
  css.setProperty("--foot", $(".foot").offsetHeight + "px");
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
if (window.ResizeObserver) new ResizeObserver(() => resize()).observe(document.querySelector(".foot"));

/** For tests and the frame time report. */
W.stats = () => ({mode: W.state.mode, city: W.state.city, tiles: W.tiles.size, loading: W.loading,
  structures: [...W.tiles.values()].reduce((a, t) => a + (t.buildings ? t.buildings.records.length : 0), 0),
  illustrations: illustrationsIn(scene), frame: frameStats(W.frameTimes.slice(-300)), work: frameStats(W.workTimes.slice(-300)),
  calls: renderer.info.render.calls, triangles: renderer.info.render.triangles});
W.setMode = setMode;
W.setCity = setCity;
W.goTo = goTo;
W.pick = pick;
W.camera = camera;

async function start() {
  resize();
  W.manifest = await getJSON("data/medford/walk/manifest.json");
  const m = W.manifest;
  W.state = readState(location.search, location.hash, m.places, m.start);
  if (!m.city) W.state.city = false;
  const layers = Object.fromEntries(m.layers.map(r => [r.key, r]));
  W.ground = terrain(await getJSON(layers.terrain.path));
  const sel = $("#place");
  sel.innerHTML = `<option value="">Go to a place…</option>` +
    m.places.map(p => `<option value="${p.key}">${esc(p.name)}</option>`).join("");
  sel.addEventListener("change", () => {
    const p = m.places.find(q => q.key === sel.value);
    if (p) goTo(p.point[0] / 10, p.point[1] / 10, 0);
    sel.value = "";
    sel.blur();
  });
  $("#mode").addEventListener("click", () => setMode(W.state.mode === "geometry" ? "illustrated" : "geometry"));
  $("#city").addEventListener("change", e => setCity(e.target.checked));
  $("#info").addEventListener("click", e => {
    if (e.target.matches(".close")) $("#info").hidden = true;
  });
  addEventListener("hashchange", () => {
    const s = readState(location.search, location.hash, m.places, m.start);
    if (Math.hypot(s.x - W.state.x, s.y - W.state.y) > 1 || Math.abs(s.heading - W.state.heading) > 1) goTo(s.x, s.y, s.heading);
  });
  goTo(W.state.x, W.state.y, W.state.heading);
  applyStyle();
  credits();
  requestAnimationFrame(frame);
  await loadLayers();
  W.ready = true;
  credits();
  legend();
  resize();
  $("#loading").hidden = true;
}

start().catch(err => {
  $("#loading").textContent = "The walk could not load: " + err.message;
  console.error(err);
});
