// The Medford Walk shell. Bundled into medford/walk/app.js by medford/walk/bundle.mjs.
//
// The shell owns the renderer, scene, camera, view state and the frame loop, and wires the modules.
// It knows nothing about what a module draws. Each module is created with the shared context `ctx`
// and may return any of these hooks (README.md, "Modules"):
//   tile(t)   -> Object3D | null   what it draws for one 1,000 ft tile; the shell adds it and disposes it
//   frame(dt, now)                 work each frame (a block builder, the sky, the minimap)
//   mode()                         the drawing mode changed; tiles are rebuilt by the shell
//   streets()                      the layer set changed (City switch); data.streets is new
import * as THREE from "three";
import {frameStats, readState, readTarget, tileKey, tileOf, writeState} from "./geo.mjs";
import {STYLES} from "./style.mjs";
import {illustrationsIn} from "./meshes.mjs";
import {createData} from "./data.mjs";
import {createGround} from "./ground.mjs";
import {createBuildings} from "./buildings.mjs";
import {createLight} from "./light.mjs";
// --- light builder: pacing for sliced building (pace.mjs) ---
import {createPace} from "./pace.mjs";
import {createDistance} from "./distance.mjs";
// --- end light builder ---
import {createGreen} from "./green.mjs";
import {createMovement} from "./movement.mjs";
import {createLife} from "./life.mjs";
import {createUI} from "./ui.mjs";
import {catalog} from "./departures.mjs";
import {createBoard} from "./board.mjs";
import {createBudget} from "./budget.mjs";
import {routeShapes} from "./vehicles.mjs";
import {createLive} from "./live.mjs";
import {createReports} from "./reports.mjs";
import {createListings} from "./listings-panel.mjs";
import {medfordLocal} from "../../../seeclickfix/scf.mjs";
import {createRide} from "./ride-panel.mjs";
import {createSound} from "./sound.mjs";
import {HERE_HASH, HERE_NOTICES, askPosition, hereTarget} from "./here.mjs";

const $ = s => document.querySelector(s);
const phone = () => Math.min(innerWidth, innerHeight) < 640 || matchMedia("(pointer: coarse)").matches;

const W = {state: null, workTimes: [], buildTimes: [], frameTimes: [], tiles: new Map(), ready: false, loading: -1};
window.medfordWalk = W;

const renderer = new THREE.WebGLRenderer({canvas: $("#scene"), antialias: !phone(), powerPreference: "high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio, phone() ? 1.5 : 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, 1, 0.5, 4200);
camera.rotation.order = "YXZ";
const world = new THREE.Group();
world.name = "world";
scene.add(world);

// ---------- the shared context ----------

const listeners = new Map();
const modules = {};
let saveTimer = 0;
const ctx = {
  THREE, renderer, scene, camera, world, W, phone,
  state: null,
  style: () => STYLES[ctx.state.mode],
  ready: () => W.ready,
  on(event, fn) {
    if (!listeners.has(event)) listeners.set(event, []);
    listeners.get(event).push(fn);
  },
  emit(event, payload) {
    for (const fn of listeners.get(event) || []) fn(payload);
  },
  get: name => modules[name],
  save() {
    // [gauntlet feel] At most every 150 ms, and still while walking (a timer reset every frame never fired),
    // so a copied link puts you where you are.
    if (saveTimer) return;
    saveTimer = setTimeout(() => {
      saveTimer = 0;
      history.replaceState(null, "", location.pathname + writeState(ctx.state));
    }, 150);
  },
  setMode, setCity,
};
const data = (ctx.data = createData(ctx));

// ---------- tiles ----------

function dispose(o) {
  o.traverse(x => {
    if (x.userData.dispose) x.userData.dispose();
    if (x.geometry) x.geometry.dispose();
    const mats = Array.isArray(x.material) ? x.material : x.material ? [x.material] : [];
    for (const m of mats) {
      if (m.userData.shared) continue;
      if (m.map) m.map.dispose();
      m.dispose();
    }
  });
}

function dropTile(key) {
  const t = W.tiles.get(key);
  if (!t) return;
  world.remove(t.group);
  dispose(t.group);
  W.tiles.delete(key);
  ctx.emit("untile", key);
}

function clearTiles() {
  for (const key of [...W.tiles.keys()]) dropTile(key);
}

async function buildTile(want) {
  const mode = ctx.state.mode;
  const tileData = await data.walkTile(want.key);
  if (ctx.state.mode !== mode || !W.ready) return;
  const t0 = performance.now();
  const t = {...want, data: tileData, items: data.items.get(want.key) || []};
  const old = W.tiles.get(want.key);
  const group = old ? old.group : new THREE.Group();
  group.name = "tile " + want.key;
  const parts = old ? old.parts : {};
  // A detail change rebuilds only the ground; everything else is built once per tile.
  for (const [name, m] of Object.entries(modules)) {
    if (!m.tile || (old && name !== "ground")) continue;
    if (parts[name]) {
      group.remove(parts[name]);
      dispose(parts[name]);
    }
    parts[name] = m.tile(t) || null;
    if (parts[name]) group.add(parts[name]);
  }
  if (!old) world.add(group);
  W.tiles.set(want.key, {group, parts, level: want.level, data: tileData});
  W.buildTimes.push({key: want.key, level: want.level, ms: +(performance.now() - t0).toFixed(1)});
  ctx.emit("tile", want.key);
}

let building = false;
async function pump() {
  if (building || !W.ready) return;
  const x = camera.position.x, y = -camera.position.z;
  const {wanted, drop} = data.plan(x, y, ctx.state.mode, W.tiles.keys());
  for (const key of drop) dropTile(key);
  const next = wanted.find(w => !W.tiles.has(w.key) || W.tiles.get(w.key).level !== w.level && (w.level > W.tiles.get(w.key).level || w.d > 500));
  // [gauntlet feel r3] Ask for the next few tiles' data at once, so their fetches overlap the builds.
  for (const w of wanted.slice(0, 8)) if (!W.tiles.has(w.key)) data.walkTile(w.key);
  W.loading = wanted.filter(w => !W.tiles.has(w.key)).length;
  if (!next) return;
  building = true;
  try {
    await buildTile(next);
  } finally {
    building = false;
  }
}

// ---------- mode and City set ----------

function setMode(mode) {
  if (ctx.state.mode === mode) return;
  ctx.state.mode = mode;
  clearTiles();
  for (const m of Object.values(modules)) m.mode && m.mode();
  ctx.save();
}

async function setCity(on) {
  ctx.state.city = on && !!data.manifest.city;
  clearTiles();
  W.ready = false;
  W.loading = -1;
  await data.loadLayers(ctx.state.city);
  ctx.emit("layers");
  for (const m of Object.values(modules)) m.streets && m.streets();
  W.ready = true;
  modules.ui.credits();
  modules.ui.legend();
  ctx.save();
}

// ---------- frame loop ----------

let last = performance.now(), compiling = false; // [gauntlet feel r3] compiling: see frame()
// [integration r3] renderer.compileAsync, but a material disposed while it waits (a tile dropped under
// the cover) counts as done: three's own check throws on it from a timer and never resolves, which left
// `compiling` set and raised a page error.
function compileSafe() {
  const mats = renderer.compile(scene, camera);
  return new Promise(resolve => {
    const check = () => {
      for (const m of mats) {
        const program = renderer.properties.get(m).currentProgram;
        if (!program || program.isReady()) mats.delete(m);
      }
      if (mats.size) setTimeout(check, 10);
      else resolve();
    };
    check();
  });
}
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  if (W.ready) W.frameTimes.push(now - last);
  if (W.frameTimes.length > 2000) W.frameTimes.splice(0, 1000);
  last = now;
  for (const m of Object.values(modules)) m.frame && m.frame(dt, now);
  pump();
  // [gauntlet feel r3] Under the cover (and the held frame of a mode switch) nothing drawn is seen: compile
  // new materials in parallel (KHR_parallel_shader_compile) instead of stalling frames on them, and draw
  // again once it lifts. W.compiledFrom: when the last finished compile began.
  if (W.covered) {
    if (!compiling) {
      compiling = true;
      const from = performance.now();
      compileSafe().then(() => {
        compiling = false;
        W.compiledFrom = from;
      }, () => (compiling = false));
    }
  } else modules.light.render();
  if (W.ready) W.workTimes.push(performance.now() - now);
  if (W.workTimes.length > 2000) W.workTimes.splice(0, 1000);
  requestAnimationFrame(frame);
}

function resize() {
  const css = document.documentElement.style;
  css.setProperty("--bar", $(".bar").offsetHeight + "px");
  css.setProperty("--foot", $(".foot").offsetHeight + "px");
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
if (window.ResizeObserver) new ResizeObserver(() => resize()).observe(document.querySelector(".foot"));

// ---------- test hooks and the frame time report ----------

W.stats = () => ({mode: ctx.state.mode, city: ctx.state.city, tiles: W.tiles.size, loading: W.loading,
  structures: modules.buildings.count(), settled: W.ready && W.loading === 0 && modules.ground.settled() &&
    // --- green.mjs (trees): settled waits for the trees; stats report them ---
    (!modules.green.settled || modules.green.settled()),
  green: modules.green.stats ? modules.green.stats() : null,
  // --- end green.mjs ---
  block: modules.ground.stats().block, light: modules.light.stats(),
  illustrations: illustrationsIn(scene), frame: frameStats(W.frameTimes.slice(-300)), work: frameStats(W.workTimes.slice(-300)),
  calls: renderer.info.render.calls, triangles: renderer.info.render.triangles});
Object.assign(W, {setMode, setCity, camera, scene, ctx, modules,
  goTo: (x, y, h) => modules.movement.goTo(x, y, h),
  pick: (x, y) => modules.ui.pick(x, y),
  inside: (x, y) => modules.movement.inside(x, y),
  nearbyStructures: (x, y) => modules.buildings.near(x, y, 60)});

async function start() {
  resize();
  // #here (the home page's "Start where I am"): ask now, so the browser's prompt shows while the walk loads.
  const here = location.hash === HERE_HASH ? askPosition(navigator.geolocation) : null;
  await data.load();
  const m = data.manifest;
  W.manifest = m;
  W.ground = data.terrain;
  ctx.state = W.state = readState(location.search, location.hash, m.places, m.start);
  if (!m.city) ctx.state.city = false;
  // Order matters only for frame(): movement first, the light last before render.
  modules.movement = createMovement(ctx);
  // --- light builder: pace runs before the builders that ask it for a slice ---
  modules.pace = createPace(ctx);
  // --- end light builder ---
  modules.ground = createGround(ctx);
  modules.buildings = createBuildings(ctx);
  modules.green = createGreen(ctx);
  modules.life = createLife(ctx);
  // Ride along runs after the street life has moved the live vehicles and before the light renders.
  modules.ride = W.ride = createRide(ctx);
  // Street sound effects follow the moved camera and street life; silent until a gesture (sound.mjs).
  modules.sound = W.sound = createSound(ctx);
  modules.ui = createUI(ctx);
  // --- light builder: the distance beyond the loaded range (distance.mjs) ---
  modules.distance = createDistance(ctx);
  // --- end light builder ---
  modules.light = createLight(ctx);
  modules.ui.wire();
  modules.sound.wire();
  // "Open in the Walk" from the atlas: stand on the nearest street, facing the spot, as
  // an address search does. The streets come with the layers, so a link that arrives first waits for them.
  let layersIn = false, target = readTarget(location.hash);
  const faceTarget = () => {
    if (!target || !layersIn) return;
    modules.movement.goAddress(target.x, target.y);
    target = null;
  };
  addEventListener("hashchange", () => {
    if ((target = readTarget(location.hash))) return faceTarget();
    const s = readState(location.search, location.hash, m.places, m.start);
    if (Math.hypot(s.x - ctx.state.x, s.y - ctx.state.y) > 1 || Math.abs(s.heading - ctx.state.heading) > 1) modules.movement.goTo(s.x, s.y, s.heading);
  });
  modules.movement.goTo(ctx.state.x, ctx.state.y, ctx.state.heading);
  for (const mod of Object.values(modules)) mod.mode && mod.mode();
  modules.ui.credits();
  requestAnimationFrame(frame);
  await data.loadLayers(ctx.state.city);
  ctx.emit("layers");
  layersIn = true;
  faceTarget();
  if (here) here.then(fix => {
    const area = new Set(m.tiles.map(t => tileKey(...t.tile)));
    const at = fix.error ? null : hereTarget(fix.lon, fix.lat, area);
    // Stand on the nearest street, facing the spot, as an address search does.
    if (at && !at.outside) return modules.movement.goAddress(at.x, at.y);
    modules.ui.notice(HERE_NOTICES[fix.error || "outside"], 6000);
  });
  // Opt-in: the board asks the MBTA only while it is open, Live vehicles only while it is on. Nothing is
  // requested here. The two share one request budget.
  W.budget = createBudget();
  W.board = createBoard({catalog: catalog(data.transit.rail, data.transit.bus), position: () => [ctx.state.x, ctx.state.y],
    goTo: (x, y, place) => {
      // A bus stop: stand on the sidewalk 4 ft along from its pole, facing the street, not at the feed's
      // stop point, which can lie under a building or in a yard. A station, a stop with no pole, or a
      // pole spot inside a structure: the nearest street, facing the stop.
      const m = modules.movement, pole = place && !place.station && modules.life.stopAt(place.id);
      if (!pole) return m.goAddress(x, y);
      const px = pole.x - pole.v * 4, py = pole.y + pole.u * 4;
      if (m.inside(px, py)) return m.goAddress(pole.x, pole.y);
      m.goTo(px, py, ((Math.atan2(pole.u, pole.v) * 180) / Math.PI + 360) % 360);
    }, budget: W.budget,
    rideable: trip => W.ride.rideable(trip), ride: id => W.ride.start(id)});
  const {rail, bus} = data.transit;
  W.live = createLive({routes: [...rail.routes, ...bus.routes].map(r => r.id), shapes: routeShapes(rail, bus),
    area: new Set(m.tiles.map(t => tileKey(...t.tile))), budget: W.budget, life: modules.life,
    position: () => {
      // While riding, the phone cap counts from the ridden vehicle, so it is never the one left out.
      const p = W.ride.on && modules.life.livePose(W.ride.ride.id);
      return p ? [p.row.x, p.row.y] : [ctx.state.x, ctx.state.y];
    }, phone});
  modules.ui.liveSwitch();
  // Opt-in SeeClickFix reports near the walker; asks seeclickfix.com only while its panel is open.
  W.reports = createReports({position: () => [ctx.state.x, ctx.state.y], heading: () => ctx.state.heading,
    goTo: (lat, lng) => modules.movement.goAddress(...medfordLocal(lng, lat)), onOpen: () => {
      W.board.close();
      W.listings.close();
    }});
  // Opt-in RentCast listings near the walker. Opening the panel asks this site once for its saved copy
  // (/api/listings, refreshed weekly by the Worker); the browser never asks RentCast.
  const walkArea = new Set(m.tiles.map(t => tileKey(...t.tile)));
  modules.listings = W.listings = createListings({ctx, toLocal: medfordLocal, inArea: (x, y) => walkArea.has(tileKey(...tileOf(x, y))),
    goTo: (x, y) => modules.movement.goAddress(x, y), onOpen: () => {
      W.board.close();
      W.reports.close();
    }});
  $("#departures").addEventListener("click", () => {
    W.reports.close();
    W.listings.close();
  });
  // Car detail: Auto, Detailed or Simple (life.mjs setCarDetail). The choice is kept in this browser only.
  const carSelect = $("#carDetail"), carNote = $("#cars-note");
  const showCars = st => {
    carNote.hidden = !(st.mode === "auto" && st.autoOff);
    carNote.textContent = "Simple cars: frames were running slow with detailed ones. Choose Detailed to keep them anyway.";
  };
  let carPref = "auto";
  try {
    carPref = localStorage.getItem("medfordWalk.cars") || "auto";
  } catch {}
  carSelect.value = ["auto", "detailed", "simple"].includes(carPref) ? carPref : "auto";
  showCars(modules.life.setCarDetail(carSelect.value));
  carSelect.addEventListener("change", () => {
    try {
      localStorage.setItem("medfordWalk.cars", carSelect.value);
    } catch {}
    showCars(modules.life.setCarDetail(carSelect.value));
  });
  ctx.on("cars", showCars);
  // People: Simple (the built-in figures) or Rocketbox avatars (life.mjs setPeopleDetail). Kept in this
  // browser only. The avatars are fetched only once chosen, and the note says how far that has got.
  const peopleSelect = $("#peopleDetail"), peopleNote = $("#people-note");
  const showPeople = st => {
    const none = st.mode === "avatars" && !!st.error, waiting = st.mode === "avatars" && !none && (!st.total || st.waiting > 0);
    peopleNote.hidden = !(none || waiting);
    peopleNote.textContent = none ? "The avatars did not load. The simple figures are drawn instead."
      : !st.total ? "Fetching the avatars. The simple figures are drawn until they are ready."
        : `Fetching avatars: ${st.waiting} ${st.waiting === 1 ? "person" : "people"} still to appear.`;
  };
  let peoplePref = "simple";
  try {
    peoplePref = localStorage.getItem("medfordWalk.people") || "simple";
  } catch {}
  peopleSelect.value = ["simple", "avatars"].includes(peoplePref) ? peoplePref : "simple";
  showPeople(modules.life.setPeopleDetail(peopleSelect.value));
  peopleSelect.addEventListener("change", () => {
    try {
      localStorage.setItem("medfordWalk.people", peopleSelect.value);
    } catch {}
    showPeople(modules.life.setPeopleDetail(peopleSelect.value));
  });
  ctx.on("people", showPeople);
  W.ready = true;
  modules.ui.credits();
  modules.ui.legend();
  resize();
  $("#loading").hidden = true;
}

start().catch(err => {
  $("#loading").textContent = "The walk could not load: " + err.message;
  console.error(err);
});
