// Rocketbox avatars demo: a strip of sidewalk with the cast walking, the cast in a row, and one
// person close up with every clip of street-moves.glb. Units feet. Uses ../src/avatars.mjs.
import * as THREE from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {loadAvatars, MOMENTS} from "../src/avatars.mjs";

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

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xcfdbe4);
scene.add(new THREE.HemisphereLight(0xdfe9f3, 0x6b6450, 1.6));
const sun = new THREE.DirectionalLight(0xfff1dc, 2.4);
sun.position.set(-120, 200, 90);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {left: -130, bottom: -130, right: 130, top: 130, far: 600});
sun.shadow.bias = -0.0004;
scene.add(sun, sun.target);
const flat = (w, d, color, y = 0) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshLambertMaterial({color}));
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  m.receiveShadow = true;
  scene.add(m);
  return m;
};
flat(600, 600, 0x8f9a86, -0.05);
flat(260, 26, 0xc9c5ba);

const people = [];
let mode = "street", solo = null, soloKind = "walk", soloIndex = 0, list = null;
const params = new URLSearchParams(location.search);
const cast = loadAvatars(THREE, {base: "./", anisotropy: 4, all: true, onChange: st => {
  if (st.loaded === st.total - st.failed || st.loaded === 1 || st.loaded % 6 === 0) set(mode);
}});
fetch("cast.json").then(r => r.json()).then(j => {
  list = j;
  for (const name of j.moves.clips) {
    const b = document.createElement("button");
    b.textContent = name.replace(/_Loop$/, "").replace(/_/g, " ");
    b.dataset.clip = name;
    b.addEventListener("click", () => playClip(name));
    $("clips").append(b);
  }
});

function clear() {
  for (const p of people) p.npc.dispose();
  people.length = 0;
  solo = null;
  $("labels").textContent = "";
}
function add(kind, id, who) {
  // With no one named, someone of the cast by its shares (and dressed for it, for a run).
  const npc = cast.create(kind, id, who ?? cast.want(kind, id));
  if (!npc) return null;
  npc.object.traverse(o => (o.castShadow = true));
  scene.add(npc.object);
  const a = {npc, x: 0, y: 0, heading: 0, v: 0, wait: 0, busy: 0};
  people.push(a);
  return a;
}
const ids = () => cast.models.map(m => m.entry.id).sort();
function set(next) {
  mode = next;
  document.body.dataset.mode = mode;
  for (const b of document.querySelectorAll("[data-mode-btn]")) b.classList.toggle("on", b.dataset.modeBtn === mode);
  clear();
  if (!cast.state().ready) return;
  if (mode === "street") {
    const n = +$("crowd").value;
    for (let i = 0; i < n; i++) {
      const a = add(Math.random() < 0.12 ? "run" : "walk", Math.floor(Math.random() * 1e6));
      if (!a) continue;
      a.dir = Math.random() < 0.5 ? 1 : -1;
      a.x = (Math.random() - 0.5) * 240;
      a.y = (Math.random() - 0.5) * 20;
      a.v = a.npc.cruise();
      a.wait = 4 + Math.random() * 25;
    }
    camera.position.set(-30, 14, 46);
    controls.target.set(0, 4, 0);
  } else if (mode === "lineup") {
    ids().forEach((who, i, all) => {
      const a = add("stand", i, who);
      // Rows of 21, each a step behind and above the one in front.
      a.x = ((i % 21) - 10) * 3.4;
      a.y = Math.floor(i / 21) * 9;
      a.lift = Math.floor(i / 21) * 2.2;
      a.heading = Math.PI;
      const tag = document.createElement("div");
      tag.className = "tag";
      tag.textContent = who.replace(/_/g, " ");
      $("labels").append(tag);
      a.tag = tag;
    });
    camera.position.set(0, 16, 46);
    controls.target.set(0, 7, -18);
  } else {
    const all = ids(), who = params.get("who") || all[soloIndex % all.length];
    solo = add(soloKind, 1, who);
    $("who").textContent = solo ? who.replace(/_/g, " ") : "";
    camera.position.set(5, 5.2, 9);
    controls.target.set(0, 3.2, 0);
  }
}
let playing = null;
function playClip(name) {
  if (!solo) return;
  const npc = solo.npc;
  if (playing) playing.setEffectiveWeight(0);
  for (const b of $("clips").children) b.classList.toggle("on", b.dataset.clip === name && playing?.getClip().name !== name);
  if (playing && playing.getClip().name === name) return (playing = null);
  playing = npc.action(name);
  playing.reset().play();
}
for (const b of document.querySelectorAll("[data-mode-btn]")) b.addEventListener("click", () => set(b.dataset.modeBtn));
$("crowd").addEventListener("input", () => mode === "street" && set("street"));
$("next").addEventListener("click", () => (soloIndex++, playing = null, set("model")));
$("runner").addEventListener("click", () => (soloKind = soloKind === "run" ? "walk" : "run", $("runner").classList.toggle("on", soloKind === "run"), playing = null, set("model")));

const clock = new THREE.Clock(), v = new THREE.Vector3();
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
function frame() {
  const dt = Math.min(clock.getDelta(), 0.1) * ($("slow").checked ? 0.25 : 1);
  const look = $("look").checked ? camera.position : null;
  if (mode === "street") {
    for (const a of people) {
      // A moment now and then; two walkers who meet head-on may stop for a chat.
      a.wait -= dt;
      if (a.busy > 0) a.busy -= dt;
      else if (a.npc.kind === "walk") {
        if (a.wait <= 0) {
          const names = Object.keys(MOMENTS).filter(k => MOMENTS[k].share), total = names.reduce((s, k) => s + MOMENTS[k].share, 0);
          let roll = Math.random() * total;
          a.busy = a.npc.begin(names.find(k => (roll -= MOMENTS[k].share) < 0));
          a.wait = a.busy + 12 + Math.random() * 40;
          a.face = null;
        } else for (const b of people) {
          if (b === a || b.busy > 0 || b.npc.kind !== "walk" || b.dir === a.dir || a.met === b) continue;
          if (Math.hypot(b.x - a.x, b.y - a.y) > 4.5 || Math.random() > 0.3) continue;
          const t = 5 + Math.random() * 6;
          a.busy = a.npc.begin("chat", t);
          b.busy = b.npc.begin("chat", t);
          a.face = b;
          b.face = a;
          a.met = b;
          b.met = a;
        }
      }
      const going = a.busy > 0 ? 0 : a.v;
      a.x += a.dir * going * dt;
      if (Math.abs(a.x) > 125) a.x = -Math.sign(a.x) * 125;
      const want = a.busy > 0 && a.face ? Math.atan2(a.face.x - a.x, a.face.y - a.y) : a.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      a.heading += wrap(want - a.heading) * Math.min(1, dt * 5);
      a.npc.place(a.x, a.y, a.heading, 0).update(dt, {speed: going, look});
    }
  } else if (mode === "lineup") {
    for (const a of people) {
      a.npc.place(a.x, a.y, a.heading, a.lift).update(dt, {speed: 0, look});
      v.set(a.x, 6.6 + a.lift, -a.y).project(camera);
      a.tag.style.transform = `translate(${((v.x + 1) / 2) * innerWidth}px, ${((1 - v.y) / 2) * innerHeight}px) translate(-50%, -100%)`;
    }
  } else if (solo) {
    const speed = playing ? 0 : +$("speed").value;
    $("speedOut").textContent = speed.toFixed(1) + " ft/s (" + (speed * 0.6818).toFixed(1) + " mph)";
    solo.npc.place(0, 0, Math.PI, 0).update(dt, {speed, look});
    if (playing) {
      // Show the clip alone, over whatever the walk left.
      for (const a of solo.npc.actions.values()) a.setEffectiveWeight(a === playing ? 1 : 0);
      solo.npc.mixer.update(0);
    }
  }
  controls.update();
  renderer.render(scene, camera);
  const st = cast.state(), info = renderer.info.render;
  $("stats").textContent = `${st.loaded}/${st.total} avatars${st.failed ? ", " + st.failed + " failed" : ""} · ${st.groups} fits · ${people.length} drawn · ${info.triangles.toLocaleString()} triangles · ${info.calls} calls`;
  window.demo = {cast, people, camera, controls, ready: st.loaded + st.failed === st.total && st.total > 0, set, playClip, solo: () => solo, speed: s => ($("speed").value = s)};
  requestAnimationFrame(frame);
}
function resize() {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();
set(params.get("mode") || "street");
frame();
