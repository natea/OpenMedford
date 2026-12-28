// A simplified street for trying Walk sounds: an avenue with two lanes, a
// pond, a busy plaza and a flock overhead. Top-down canvas, no three.js and no
// build step. Geometry is illustrative and not taken from municipal layers.
import { createSoundscape, hitTest, pointInPolygon, trafficLevel } from "../viewer/street-sound.mjs";

const $ = (id) => document.getElementById(id);
const canvas = $("view"),
  g = canvas.getContext("2d");
const mobile = matchMedia("(max-width:760px), (pointer:coarse)").matches;
const sound = createSoundscape({ mobile, base: "../audio/sfx/" });
window.__sound = sound; // for checks from the console or a test driver

const MPH = 22 / 15; // ft/s per mph
const WORLD = 900; // ft of avenue before cars wrap
const lanes = [
  { y: -6, dir: 1 }, // eastbound
  { y: 6, dir: -1 }, // westbound
];
const pond = [
  [-210, 40],
  [-150, 30],
  [-95, 48],
  [-80, 95],
  [-120, 135],
  [-190, 140],
  [-235, 100],
];
const plaza = { x: 150, y: -75, w: 130, h: 70 };

const player = { x: 0, y: -22, yaw: 0, vx: 0, vy: 0, r: 1.2, stun: 0, wet: false, slosh: 0 };
const state = { bike: false, perLane: 6, brake: false, respawn: false, hits: 0, flash: 0, birds: true, t: 0 };
let vehicles = [];
let siren = null,
  nextSiren = 20,
  nextBird = 2;
const crowd = Array.from({ length: 34 }, (_, i) => ({
  x: plaza.x + (Math.random() - 0.5) * plaza.w,
  y: plaza.y + (Math.random() - 0.5) * plaza.h,
  a: Math.random() * 6.28,
  s: 2 + Math.random() * 2.5,
  id: i,
}));
const flock = Array.from({ length: 14 }, (_, i) => ({ k: i, a: (i / 14) * 6.28, r: 30 + (i % 4) * 6 }));
let flockCenter = { x: -40, y: 60 },
  flockKind = "crow";

function spawnTraffic() {
  vehicles = [];
  let id = 0;
  for (const [li, lane] of lanes.entries()) {
    for (let i = 0; i < state.perLane; i++) {
      const bus = li === 1 && i === 2;
      vehicles.push({
        id: id++,
        lane: li,
        u: (i / state.perLane) * WORLD + Math.random() * 25,
        cruise: (bus ? 22 : 25 + Math.random() * 6) * MPH,
        speed: 25 * MPH,
        bus,
        length: bus ? 40 : 15,
        width: bus ? 8.5 : 6.2,
        hold: 0,
        paint: `hsl(${(id * 47) % 360} 45% 48%)`,
      });
    }
  }
}

function pose(v) {
  const lane = lanes[v.lane],
    x = lane.dir > 0 ? -WORLD / 2 + v.u : WORLD / 2 - v.u;
  v.x = x;
  // Emergency vehicles take the centre line past queued traffic.
  v.y = v.siren ? 0 : lane.y;
  v.yaw = lane.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
  return v;
}

function sendSiren() {
  siren = {
    id: 999,
    lane: 0,
    u: 0,
    cruise: 48 * MPH,
    speed: 48 * MPH,
    siren: true,
    length: 30,
    width: 8,
    hold: 0,
  };
  pose(siren);
  nextSiren = 45;
}

function driveLane(list, dt) {
  // Simple car following: keep at least a 1.4 s gap to the vehicle ahead.
  list.sort((a, b) => a.u - b.u);
  for (let i = 0; i < list.length; i++) {
    const v = list[i];
    const ahead = list[(i + 1) % list.length];
    let gap = ahead.u - v.u;
    if (gap <= 0) gap += WORLD;
    gap -= (v.length + ahead.length) / 2;
    let target = v.hold > 0 ? 0 : v.cruise;
    if (list.length > 1) target = Math.min(target, Math.max(0, (gap - 8) / 1.4));
    if (state.brake && v.braking) target = 0;
    const accel = target < v.speed ? (v.braking || v.hold > 0 ? 28 : 14) : 6;
    v.speed += Math.sign(target - v.speed) * Math.min(Math.abs(target - v.speed), accel * dt);
    v.hold = Math.max(0, v.hold - dt);
    v.u = (v.u + v.speed * dt) % WORLD;
  }
}

const held = new Set();
let pointer = null;
addEventListener("keydown", (e) => {
  if (e.target.closest?.("input,select")) return;
  held.add(e.key.toLowerCase());
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(e.key.toLowerCase())) e.preventDefault();
  begin();
});
addEventListener("keyup", (e) => held.delete(e.key.toLowerCase()));
canvas.addEventListener("pointerdown", (e) => {
  canvas.setPointerCapture(e.pointerId);
  pointer = e;
  begin();
});
canvas.addEventListener("pointermove", (e) => pointer && (pointer = e));
canvas.addEventListener("pointerup", () => (pointer = null));
canvas.addEventListener("pointercancel", () => (pointer = null));

let view = { s: 2, cx: 0, cy: 0 };
function toWorld(px, py) {
  const r = canvas.getBoundingClientRect();
  return { x: view.cx + (px - r.left - r.width / 2) / view.s, y: view.cy - (py - r.top - r.height / 2) / view.s };
}

function movePlayer(dt) {
  if (player.stun > 0) {
    player.stun -= dt;
    player.x += player.vx * dt;
    player.y += player.vy * dt;
    player.vx *= Math.exp(-4 * dt);
    player.vy *= Math.exp(-4 * dt);
    return;
  }
  const top = (state.bike ? 17.6 : 5) * (player.wet ? 0.4 : 1);
  let fwd = 0;
  if (held.has("w") || held.has("arrowup")) fwd = 1;
  if (held.has("s") || held.has("arrowdown")) fwd = -0.6;
  if (held.has("a") || held.has("arrowleft")) player.yaw -= 2 * dt;
  if (held.has("d") || held.has("arrowright")) player.yaw += 2 * dt;
  if (pointer) {
    const p = toWorld(pointer.clientX, pointer.clientY),
      dx = p.x - player.x,
      dy = p.y - player.y;
    if (Math.hypot(dx, dy) > 2) {
      player.yaw = Math.atan2(dx, dy);
      fwd = 1;
    }
  }
  player.vx = Math.sin(player.yaw) * top * fwd;
  player.vy = Math.cos(player.yaw) * top * fwd;
  player.x = Math.max(-WORLD / 2, Math.min(WORLD / 2, player.x + player.vx * dt));
  player.y = Math.max(-170, Math.min(170, player.y + player.vy * dt));
}

function collide(list) {
  if (player.stun > 0) return;
  for (const v of list) {
    if (v.speed < 2) continue;
    const hit = hitTest(player, v);
    if (!hit) continue;
    const impactMph = Math.round(v.speed / MPH);
    state.hits++;
    state.flash = 1;
    sound.crash(player.x, player.y);
    v.hold = 3; // the driver stops and waits
    v.speed *= 0.2;
    if (state.respawn) {
      player.x = 0;
      player.y = -22;
      player.vx = player.vy = 0;
      player.stun = 1;
    } else {
      // Knock the player out of the lane at a fraction of the vehicle speed.
      const k = 6 + v.speed * 0.35;
      player.vx = hit.nx * k;
      player.vy = hit.ny * k;
      player.x += hit.nx * hit.depth;
      player.y += hit.ny * hit.depth;
      player.stun = 1.2;
    }
    if (navigator.vibrate) navigator.vibrate(120);
    lastHit = { at: state.t, vehicle: v.siren ? "fire truck" : v.bus ? "bus" : "car", mph: impactMph };
    break;
  }
}
let lastHit = null;

function water(dt) {
  const inside = pointInPolygon(player.x, player.y, pond);
  if (inside && !player.wet) sound.splash(player.x, player.y, state.bike ? 1.2 : 0.9);
  player.wet = inside;
  if (inside && Math.hypot(player.vx, player.vy) > 1) {
    player.slosh -= dt;
    if (player.slosh <= 0) {
      sound.splash(player.x, player.y, 0.35);
      player.slosh = state.bike ? 0.35 : 0.6;
    }
  }
}

function birds(dt) {
  flockCenter.x += Math.cos(state.t * 0.07) * 6 * dt;
  flockCenter.y += Math.sin(state.t * 0.05) * 6 * dt;
  if (!state.birds) return;
  nextBird -= dt;
  if (nextBird > 0) return;
  const b = flock[Math.floor(Math.random() * flock.length)];
  const x = flockCenter.x + Math.cos(b.a) * b.r,
    y = flockCenter.y + Math.sin(b.a) * b.r;
  const roll = Math.random();
  sound.bird(x, y, 45, roll < 0.55 ? flockKind : "song");
  nextBird = flockKind === "goose" ? 0.6 + Math.random() * 1.5 : 0.8 + Math.random() * 2.2;
}

function drawWorld() {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    dpr = devicePixelRatio || 1;
  if (canvas.width !== Math.round(w * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  view.s = Math.max(1.1, Math.min(3, Math.min(w, h) / 200));
  view.cx = player.x;
  view.cy = player.y * 0.5;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.fillStyle = "#cfe0c4";
  g.fillRect(0, 0, w, h);
  g.save();
  g.translate(w / 2, h / 2);
  g.scale(view.s, -view.s);
  g.translate(-view.cx, -view.cy);
  // sidewalks, road, lane line
  g.fillStyle = "#e7e1d3";
  g.fillRect(-WORLD, -26, WORLD * 2, 52);
  g.fillStyle = "#5d6168";
  g.fillRect(-WORLD, -14, WORLD * 2, 28);
  g.strokeStyle = "#f3d36b";
  g.lineWidth = 0.5;
  g.setLineDash([]);
  g.beginPath();
  g.moveTo(-WORLD, 0);
  g.lineTo(WORLD, 0);
  g.stroke();
  // crosswalk
  g.fillStyle = "#f4f4f0";
  for (let y = -13; y < 14; y += 3) g.fillRect(-60, y, 10, 1.6);
  // plaza
  g.fillStyle = "#d9c9ae";
  g.fillRect(plaza.x - plaza.w / 2, plaza.y - plaza.h / 2, plaza.w, plaza.h);
  // pond
  g.fillStyle = "#6fa7c8";
  g.beginPath();
  pond.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
  g.fill();
  // people
  g.fillStyle = "#7a4e8c";
  for (const p of crowd) {
    g.beginPath();
    g.arc(p.x, p.y, 1.3, 0, 6.28);
    g.fill();
  }
  // vehicles
  for (const v of all()) {
    g.save();
    g.translate(v.x, v.y);
    g.rotate(-v.yaw);
    g.fillStyle = v.siren ? "#c8282d" : v.bus ? "#f2b21b" : v.paint;
    g.fillRect(-v.width / 2, -v.length / 2, v.width, v.length);
    g.fillStyle = "#1d2733";
    g.fillRect(-v.width / 2 + 0.8, v.length / 2 - 5, v.width - 1.6, 2.4);
    if (v.siren) {
      g.fillStyle = Math.floor(state.t * 6) % 2 ? "#3f7bff" : "#ff3b3b";
      g.fillRect(-v.width / 2, 0, v.width, 2);
    }
    g.restore();
  }
  // player
  g.save();
  g.translate(player.x, player.y);
  g.rotate(-player.yaw);
  g.fillStyle = player.stun > 0 ? "#ff5a4f" : "#14353f";
  g.beginPath();
  g.moveTo(0, state.bike ? 4 : 3);
  g.lineTo(-1.8, -2);
  g.lineTo(1.8, -2);
  g.closePath();
  g.fill();
  g.restore();
  // hearing radius
  g.strokeStyle = "#14353f33";
  g.lineWidth = 0.6;
  g.beginPath();
  g.arc(player.x, player.y, 120, 0, 6.28);
  g.stroke();
  // flock overhead (drawn last, as shadows on the map)
  g.fillStyle = "#222b";
  for (const b of flock) {
    b.a += 0.004 + (b.k % 3) * 0.001;
    const x = flockCenter.x + Math.cos(b.a) * b.r,
      y = flockCenter.y + Math.sin(b.a) * b.r;
    g.beginPath();
    g.moveTo(x - 2.4, y + 0.6);
    g.lineTo(x, y - 0.4);
    g.lineTo(x + 2.4, y + 0.6);
    g.lineTo(x, y);
    g.closePath();
    g.fill();
  }
  g.restore();
  if (state.flash > 0) {
    g.fillStyle = `rgba(220,30,30,${0.45 * state.flash})`;
    g.fillRect(0, 0, w, h);
  }
}

function all() {
  return siren ? [...vehicles, siren] : vehicles;
}

function hud() {
  const s = sound.stats();
  const tl = trafficLevel(all(), player.x, player.y);
  const rows = [
    ["AudioContext", s.state],
    ["Panning", s.panningModel + (s.sampleRate ? ` · ${s.sampleRate} Hz` : "")],
    ["Nodes created", s.nodesCreated],
    ["Vehicle voices", `${s.vehicleVoices} of ${s.voicePool}`],
    ["Cars within 260 ft", tl.count],
    ["Traffic bed gain", s.trafficGain],
    ["Siren", s.sirenActive ? `${s.sirenPitchHz} Hz · Doppler ×${s.sirenDoppler}` : `next in ${Math.max(0, nextSiren).toFixed(0)} s`],
    ["In water", player.wet ? "yes" : "no"],
    ["Hits", state.hits + (lastHit ? ` · last: ${lastHit.vehicle} at ${lastHit.mph} mph` : "")],
    ["Last sound event", s.lastEvent],
  ];
  $("stats").innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
  $("start").textContent = s.state === "running" ? "Mute" : s.muted ? "Unmute" : "Start sound";
}

let last = performance.now(),
  hudWait = 0;
function frame(now) {
  try {
    step(now);
  } catch (e) {
    console.error(e);
  }
  requestAnimationFrame(frame);
}
function step(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  state.t += dt;
  movePlayer(dt);
  for (const [li] of lanes.entries()) {
    const list = vehicles.filter((v) => v.lane === li);
    for (const v of list) {
      pose(v);
      v.braking = state.brake && threatAhead(v);
    }
    driveLane(list, dt);
  }
  vehicles.forEach(pose);
  if (siren) {
    siren.u += siren.speed * dt;
    pose(siren);
    if (siren.u > WORLD) siren = null;
  } else if ((nextSiren -= dt) <= 0) sendSiren();
  for (const p of crowd) {
    p.a += (Math.random() - 0.5) * dt;
    p.x += Math.cos(p.a) * p.s * dt;
    p.y += Math.sin(p.a) * p.s * dt;
    if (Math.abs(p.x - plaza.x) > plaza.w / 2) p.a = Math.PI - p.a;
    if (Math.abs(p.y - plaza.y) > plaza.h / 2) p.a = -p.a;
  }
  collide(all());
  water(dt);
  birds(dt);
  state.flash = Math.max(0, state.flash - dt * 1.6);
  sound.setListener(player.x, player.y, player.yaw);
  sound.update({ player, vehicles: all() });
  drawWorld();
  if ((hudWait -= dt) <= 0) {
    hud();
    hudWait = 0.2;
  }
}

function threatAhead(v) {
  const lane = lanes[v.lane];
  const ahead = (player.x - v.x) * lane.dir;
  return ahead > 0 && ahead < v.speed * 2.2 + 10 && Math.abs(player.y - lane.y) < 6;
}

async function begin() {
  if (sound.stats().state === "not started" && !sound.muted) await sound.start();
}

$("start").onclick = async () => {
  const s = sound.stats().state;
  if (s === "running") sound.setMuted(true);
  else {
    if (sound.muted) sound.setMuted(false);
    await sound.start();
  }
  hud();
};
$("siren").onclick = () => {
  sendSiren();
  begin();
};
$("mode").onchange = (e) => (state.bike = e.target.value === "bike");
$("traffic").oninput = (e) => {
  state.perLane = Number(e.target.value);
  $("trafficOut").value = state.perLane * 2;
  spawnTraffic();
};
$("brake").onchange = (e) => (state.brake = e.target.checked);
$("respawn").onchange = (e) => (state.respawn = e.target.checked);
$("birds").onchange = (e) => {
  state.birds = e.target.value !== "off";
  if (state.birds) flockKind = e.target.value;
};
$("jump").onclick = () => {
  // Stand in the eastbound lane facing the oncoming cars.
  player.x = 40;
  player.y = -6;
  player.yaw = -Math.PI / 2;
  player.stun = 0;
  begin();
};
$("pond").onclick = () => {
  player.x = -150;
  player.y = 20;
  player.yaw = 0;
  player.stun = 0;
  begin();
};

// Browsers restore form values on reload. Read them back into the scene.
for (const id of ["mode", "birds", "brake", "respawn"]) $(id).onchange({ target: $(id) });
state.perLane = Number($("traffic").value);
$("trafficOut").value = state.perLane * 2;
window.__world = () => ({ player, vehicles: all(), hits: state.hits });
spawnTraffic();
requestAnimationFrame(frame);
