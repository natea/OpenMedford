// Street people demo: a block with walkers, joggers, cyclists and people standing about, and a
// stage for looking at one person close up. Units feet. Uses viewer/street-people.mjs.
import * as THREE from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {createNPC, createCastMember, MEDFORD_CAST, NPC_SPEED, npcSpeed} from "../../../viewer/street-people.mjs";

const $ = id => document.getElementById(id);
const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
$("view").appendChild(renderer.domElement);

const camera = new THREE.PerspectiveCamera(50, 1, 0.3, 2000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.49;

function lights(scene) {
  scene.add(new THREE.HemisphereLight(0xdfe9f3, 0x6b6450, 1.6));
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.4);
  sun.position.set(-120, 200, 90);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const c = sun.shadow.camera;
  c.left = c.bottom = -180;
  c.right = c.top = 180;
  c.far = 600;
  sun.shadow.bias = -0.0004;
  scene.add(sun, sun.target);
  return sun;
}
const flat = (w, d, color, y = 0) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({color}));
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  m.receiveShadow = true;
  return m;
};

// ---- The block: a rounded rectangle of sidewalk, road and sidewalk around buildings. ----
const BLOCK = {hw: 110, hh: 70, rc: 14};
function loop(off) {
  const a = BLOCK.hw + off - (BLOCK.rc + off), b = BLOCK.hh + off - (BLOCK.rc + off), r = BLOCK.rc + off;
  const pieces = [
    {len: 2 * a, at: t => [-a + t, -(b + r), 1, 0, 0]}, // along the bottom, east
    {len: (Math.PI / 2) * r, arc: [a, -b, -Math.PI / 2]},
    {len: 2 * b, at: t => [a + r, -b + t, 0, 1, 0]},
    {len: (Math.PI / 2) * r, arc: [a, b, 0]},
    {len: 2 * a, at: t => [a - t, b + r, -1, 0, 0]},
    {len: (Math.PI / 2) * r, arc: [-a, b, Math.PI / 2]},
    {len: 2 * b, at: t => [-(a + r), b - t, 0, -1, 0]},
    {len: (Math.PI / 2) * r, arc: [-a, -b, Math.PI]},
  ];
  const len = pieces.reduce((n, p) => n + p.len, 0);
  // Returns east, north, unit direction (counterclockwise seen from above) and curvature (1/r, left).
  return {len, at(s) {
    s = ((s % len) + len) % len;
    for (const p of pieces) {
      if (s <= p.len) {
        if (p.at) return p.at(s);
        const [cx, cy, a0] = p.arc, th = a0 + s / r;
        return [cx + r * Math.cos(th), cy + r * Math.sin(th), -Math.sin(th), Math.cos(th), 1 / r];
      }
      s -= p.len;
    }
    return pieces[0].at(0);
  }};
}
function ringShape(off0, off1) {
  const shape = (off, hole) => {
    const p = hole ? new THREE.Path() : new THREE.Shape(), L = loop(off), n = 160;
    for (let i = 0; i <= n; i++) {
      const [x, y] = L.at((i / n) * L.len * (hole ? -1 : 1));
      i ? p.lineTo(x, y) : p.moveTo(x, y);
    }
    return p;
  };
  const s = shape(off1, false);
  s.holes.push(shape(off0, true));
  return s;
}
function slab(off0, off1, y, h, color) {
  const g = new THREE.ExtrudeGeometry(ringShape(off0, off1), {depth: h, bevelEnabled: false, curveSegments: 1});
  g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({color}));
  m.position.y = y;
  m.receiveShadow = true;
  return m;
}
const WALK_IN = [0, 11], ROAD = [11, 37], WALK_OUT = [37, 48], KERB = 0.5;

function street() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xc9dcea);
  scene.fog = new THREE.Fog(0xc9dcea, 260, 900);
  lights(scene);
  scene.add(flat(1600, 1600, 0x7e8f5c, -0.02));
  scene.add(slab(ROAD[0], ROAD[1], -0.01, 0.01, 0x4b4f55));
  scene.add(slab(WALK_IN[0] - 60, WALK_IN[1], 0, KERB, 0xc3bfb5));
  scene.add(slab(WALK_OUT[0], WALK_OUT[1], 0, KERB, 0xc3bfb5));
  scene.add(slab(WALK_OUT[1], WALK_OUT[1] + 6, 0, 0.3, 0x6f8a52));
  // Centre line dashes.
  const mid = loop((ROAD[0] + ROAD[1]) / 2), dash = new THREE.MeshLambertMaterial({color: 0xe8c547});
  for (let s = 0; s < mid.len; s += 14) {
    const [x, y, dx, dy] = mid.at(s), m = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 7), dash);
    m.rotation.set(-Math.PI / 2, Math.atan2(-dx, dy), 0, "YXZ");
    m.position.set(x, 0.01, -y);
    scene.add(m);
  }
  // Buildings: a row of shopfronts and houses on the block, a few across the street.
  const wall = [0xa9563f, 0xb8a58a, 0x8e6a52, 0xd2c6ae, 0x7a8a8f, 0x9b4b3a, 0xc9b28c];
  let k = 0;
  const building = (x, z, w, d, h, rot) => {
    const g = new THREE.Group(), body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({color: wall[k++ % wall.length]}));
    body.position.y = h / 2;
    body.castShadow = body.receiveShadow = true;
    g.add(body);
    const glass = new THREE.MeshLambertMaterial({color: 0x34505e});
    for (let i = 0; i < Math.floor(w / 9); i++) for (let f = 0; f < Math.floor(h / 11); f++) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(f === 0 ? 6 : 3.5, f === 0 ? 7 : 5), glass);
      win.position.set(-w / 2 + 4.5 + i * 9, f === 0 ? 4.5 : 6 + f * 11, d / 2 + 0.05);
      g.add(win);
    }
    g.position.set(x, KERB, z);
    g.rotation.y = rot;
    scene.add(g);
  };
  for (let x = -90; x <= 90; x += 30) {
    building(x, -BLOCK.hh + 16, 28, 30, 22 + ((x / 30 + 3) % 3) * 9, Math.PI);
    building(x, BLOCK.hh - 16, 28, 30, 18 + ((x / 30 + 4) % 3) * 10, 0);
  }
  // Street trees.
  const trunk = new THREE.MeshLambertMaterial({color: 0x5a4632}), leaf = new THREE.MeshLambertMaterial({color: 0x4f7a3a});
  for (const off of [WALK_IN[1] - 2.5, WALK_OUT[0] + 2.5]) {
    const L = loop(off);
    for (let s = 20; s < L.len; s += 48) {
      const [x, y] = L.at(s), t = new THREE.Group();
      const a = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, 10, 7), trunk);
      a.position.y = 5;
      const c = new THREE.Mesh(new THREE.IcosahedronGeometry(7, 1), leaf);
      c.position.y = 15;
      c.scale.y = 1.15;
      a.castShadow = c.castShadow = true;
      t.add(a, c);
      t.position.set(x, KERB, -y);
      scene.add(t);
    }
  }
  return scene;
}

// ---- Who is out. ----
const streetScene = street();
const people = [];
let seed = 1;
function spawn(kind, lane, dir, speed, extra = {}, made = null) {
  const npc = made || createNPC(kind, seed++);
  streetScene.add(npc.object);
  const L = loop(lane);
  const rec = {npc, L, lane, dir, speed, vmax: speed, s: Math.random() * L.len, pause: 0, next: 8 + Math.random() * 20, ...extra};
  people.push(rec);
  return rec;
}
// The cast of 30 first (a child walks beside its parent), then anyone at random.
function populateCast(n) {
  const made = [];
  for (let i = 0; i < Math.min(n, MEDFORD_CAST.length); i++) {
    const c = MEDFORD_CAST[i], npc = createCastMember(i);
    let rec;
    if (c.with !== undefined && made[c.with]) {
      const parent = made[c.with];
      parent.vmax = parent.speed = Math.min(parent.vmax, 3.9);
      parent.stopsOk = false;
      rec = spawn(c.kind, parent.lane + (parent.lane > 20 ? -2.4 : 2.4), parent.dir, parent.vmax, {follow: parent}, npc);
    } else if (c.kind === "stand") {
      streetScene.add(npc.object);
      const L = loop(WALK_IN[0] + 2.2);
      rec = {npc, L, lane: WALK_IN[0] + 2.2, dir: 0, speed: 0, vmax: 0, s: (i * 97) % L.len, stand: true};
      people.push(rec);
    } else {
      const dir = i % 2 ? 1 : -1, out = i % 3 === 0;
      const lane = c.kind === "bike" ? (dir > 0 ? ROAD[1] - 4 : ROAD[0] + 4)
        : c.kind === "run" ? R(WALK_OUT[0] + 3, WALK_OUT[1] - 2)
        : out ? R(WALK_OUT[0] + 3, WALK_OUT[1] - 2.5) : R(WALK_IN[0] + 3, WALK_IN[1] - 3);
      rec = spawn(c.kind, lane, dir, npcSpeed(npc), {stops: c.kind === "bike" && i === 26}, npc);
    }
    made[i] = rec;
  }
  return Math.max(0, n - MEDFORD_CAST.length);
}
const R = (a, b) => a + Math.random() * (b - a);
function populate(n) {
  for (const p of people) p.npc.dispose();
  people.length = 0;
  n = populateCast(n);
  const walkers = Math.round(n * 0.55), runners = Math.round(n * 0.15), riders = Math.round(n * 0.2), standers = n - walkers - runners - riders;
  for (let i = 0; i < walkers; i++) {
    const out = Math.random() < 0.5;
    const rec = spawn("walk", out ? R(WALK_OUT[0] + 2.5, WALK_OUT[1] - 1.5) : R(WALK_IN[0] + 2, WALK_IN[1] - 3), Math.random() < 0.5 ? 1 : -1, 4);
    rec.vmax = rec.speed = npcSpeed(rec.npc);
  }
  for (let i = 0; i < runners; i++) spawn("run", R(WALK_OUT[0] + 3, WALK_OUT[1] - 2), Math.random() < 0.5 ? 1 : -1, R(...NPC_SPEED.run));
  for (let i = 0; i < riders; i++) {
    const dir = i % 2 ? 1 : -1;
    // Right-hand traffic: counterclockwise riders keep to the outer edge, clockwise to the inner.
    spawn("bike", dir > 0 ? ROAD[1] - 4 : ROAD[0] + 4, dir, R(13, 18), {stops: i === 0});
  }
  for (let i = 0; i < standers; i++) {
    const L = loop(WALK_IN[0] + 2.2), s = (i / standers) * L.len + 30;
    const npc = createNPC("stand", seed++);
    streetScene.add(npc.object);
    people.push({npc, L, lane: WALK_IN[0] + 2.2, dir: 0, speed: 0, vmax: 0, s, stand: true});
  }
}

function stepStreet(dt) {
  for (const p of people) {
    let speed = p.vmax;
    if (p.follow) {
      p.s = p.follow.s - p.follow.dir * 1.2;
      p.speed = p.follow.speed;
    } else if (!p.stand) {
      // Now and then a walker stops to look about, and one rider waits at a stop line.
      p.next -= dt;
      if (p.next <= 0 && p.pause <= 0 && ((p.npc.kind === "walk" && p.stopsOk !== false) || p.stops)) {
        p.pause = p.npc.kind === "walk" ? R(2, 5) : 4;
        p.next = R(15, 40);
      }
      if (p.pause > 0) {
        p.pause -= dt;
        speed = 0;
      }
      p.speed += (speed - p.speed) * Math.min(1, dt * (speed < p.speed ? 2.5 : 1.2));
      p.s += p.dir * p.speed * dt;
    }
    const [x, y, dx, dy, k] = p.L.at(p.s);
    let heading;
    if (p.stand) heading = Math.atan2(dy, -dx); // facing out, to the street
    else heading = Math.atan2(dx * p.dir, dy * p.dir);
    const opts = {speed: p.stand ? 0 : p.speed, look: state.look ? camera.position : null};
    if (p.npc.kind === "bike" && k) {
      opts.steer = p.dir * Math.atan(3.6 * k) * 0.8;
      opts.lean = -p.dir * Math.atan((p.speed * p.speed * k) / 32.2);
    }
    if (p.follow) heading = Math.atan2(dx * p.dir, dy * p.dir);
    p.npc.place(x, y, heading, p.lane < ROAD[0] || p.lane > ROAD[1] ? KERB : 0).update(dt * state.slow, opts);
  }
}

// ---- The stage: one person, the floor running under their feet. ----
function stage() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe9e4da);
  scene.fog = new THREE.Fog(0xe9e4da, 40, 120);
  const sun = lights(scene);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -12;
  sun.shadow.camera.right = sun.shadow.camera.top = 12;
  sun.position.set(-14, 30, 18);
  const floor = flat(400, 400, 0xd8d2c4, 0);
  scene.add(floor);
  const stripes = new THREE.Group(), mat = new THREE.MeshLambertMaterial({color: 0xbdb5a4});
  for (let i = -10; i <= 10; i++) {
    const m = flat(14, 0.3, mat.color, 0.005);
    m.position.z = i * 4;
    stripes.add(m);
  }
  scene.add(stripes);
  return {scene, stripes};
}
const stageSet = stage();
let solo = null;
function newSolo() {
  if (solo) solo.dispose();
  const kind = state.gait;
  // Next person steps through the cast members of this kind, then strangers.
  const ofKind = MEDFORD_CAST.map((c, i) => [c, i]).filter(([c]) => c.kind === kind);
  solo = state.soloSeed < ofKind.length ? createCastMember(ofKind[state.soloSeed][1]) : createNPC(kind, 1000 + state.soloSeed);
  $("who").textContent = solo.label || "Someone at random (" + solo.me.age + ")";
  stageSet.scene.add(solo.object);
}

// ---- The lineup: all 30 of the cast, each moving in place at their own pace. ----
const lineup = (() => {
  const {scene} = stage(), cast = [], labels = $("labels");
  MEDFORD_CAST.forEach((c, i) => {
    const npc = createCastMember(i), col = i % 6, row = Math.floor(i / 6);
    scene.add(npc.object);
    const el = document.createElement("div");
    el.className = "tag";
    el.textContent = c.label;
    labels.appendChild(el);
    cast.push({npc, x: (col - 2.5) * 7.5, z: (row - 2) * 9, speed: npcSpeed(npc, () => 0.5), el});
  });
  return {scene, cast};
})();
const _p = new THREE.Vector3();

// ---- UI and loop. ----
const state = {mode: "street", gait: "walk", speed: 4.5, look: true, slow: 1, soloSeed: 0};
const defaults = {stand: 0, walk: 4.5, run: 9.5, bike: 15, wheelchair: 3.6, stroller: 3.8, dog: 3.6};
function setMode(mode) {
  state.mode = mode;
  document.body.dataset.mode = mode;
  for (const b of document.querySelectorAll("[data-mode-btn]")) b.classList.toggle("on", b.dataset.modeBtn === mode);
  $("labels").style.display = mode === "lineup" ? "block" : "none";
  if (mode === "lineup") {
    camera.position.set(0, 26, 52);
    controls.target.set(0, 2, 2);
    controls.maxDistance = 150;
  } else if (mode === "street") {
    camera.position.set(-BLOCK.hw - 80, 34, BLOCK.hh + 70);
    controls.target.set(-BLOCK.hw + 10, 3, BLOCK.hh - 10);
    controls.maxDistance = 600;
  } else {
    if (!solo) newSolo();
    camera.position.set(9, 6, 11);
    controls.target.set(0, 3, 0);
    controls.maxDistance = 60;
  }
  controls.update();
}
function setGait(g) {
  state.gait = g;
  state.soloSeed = 0;
  state.speed = defaults[g];
  $("speed").max = g === "bike" ? 25 : g === "wheelchair" || g === "stroller" || g === "dog" ? 7 : 14;
  $("speed").value = state.speed;
  for (const b of document.querySelectorAll("[data-gait]")) b.classList.toggle("on", b.dataset.gait === g);
  newSolo();
}
for (const b of document.querySelectorAll("[data-mode-btn]")) b.onclick = () => setMode(b.dataset.modeBtn);
for (const b of document.querySelectorAll("[data-gait]")) b.onclick = () => setGait(b.dataset.gait);
$("speed").oninput = e => (state.speed = +e.target.value);
$("next").onclick = () => {
  state.soloSeed++;
  newSolo();
};
$("look").onchange = e => (state.look = e.target.checked);
$("slow").onchange = e => (state.slow = e.target.checked ? 0.25 : 1);
$("crowd").oninput = e => populate(+e.target.value);

function resize() {
  const w = $("view").clientWidth, h = $("view").clientHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);

const clock = new THREE.Clock();
let fpsT = 0, frames = 0;
function frame() {
  const dt = Math.min(clock.getDelta(), 0.1);
  controls.update();
  if (state.mode === "lineup") {
    const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight;
    for (const c of lineup.cast) {
      c.npc.place(c.x, -c.z, Math.PI, 0).update(dt * state.slow, {speed: c.speed, look: state.look ? camera.position : null});
      _p.set(c.x, c.npc.kind === "wheelchair" ? 5.6 : c.npc.me.H + 0.9, c.z).project(camera);
      c.el.style.visibility = _p.z < 1 ? "visible" : "hidden";
      c.el.style.transform = `translate(-50%, -100%) translate(${(_p.x * 0.5 + 0.5) * w}px, ${(-_p.y * 0.5 + 0.5) * h}px)`;
    }
    renderer.render(lineup.scene, camera);
  } else if (state.mode === "street") {
    stepStreet(dt);
    renderer.render(streetScene, camera);
  } else {
    const v = state.gait === "stand" ? 0 : state.speed;
    $("speedOut").textContent = v.toFixed(1) + " ft/s (" + (v * 0.6818).toFixed(1) + " mph)";
    stageSet.stripes.position.z -= v * dt * state.slow;
    stageSet.stripes.position.z %= 4;
    solo.place(0, 0, Math.PI, 0).update(dt * state.slow, {speed: v, look: state.look ? camera.position : null});
    renderer.render(stageSet.scene, camera);
  }
  frames++;
  fpsT += dt;
  if (fpsT > 0.5) {
    const info = renderer.info.render;
    $("stats").textContent = (state.mode === "street" ? people.length + " people · " : "") + info.calls + " draw calls · " +
      Math.round(info.triangles / 1000) + "k triangles · " + Math.round(frames / fpsT) + " fps";
    frames = fpsT = 0;
  }
  requestAnimationFrame(frame);
}
populate(+$("crowd").value);
setGait("walk");
setMode(new URLSearchParams(location.search).get("mode") || "street");
resize();
frame();
window.__people = {state, people, setMode, setGait, camera, controls, get solo() { return solo; }};
