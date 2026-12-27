// Throwaway proof for docs/medford/robots-isaac-notes.md, option (b): replay a recorded trajectory in
// three.js over the Walk's ground. Nothing here is trained or simulated. The "recording" is made up
// by recordMadeUp() in the shape an Isaac Lab export could take (root pose plus joint angles at 50 Hz),
// packed into one Float32Array, then replayed with interpolation. Units are the Walk's: feet, x east,
// y north on the Medford grid (geo.mjs), z up NAVD88. three.js gets (x, z, -y).
import * as THREE from "three";
import {terrain} from "../../../medford/walk/src/geo.mjs";

const HZ = 50;
const JOINTS = ["l_hip_roll", "l_hip_pitch", "l_knee", "l_ankle", "r_hip_roll", "r_hip_pitch", "r_knee", "r_ankle",
  "neck_pitch", "head_pitch"];
const STRIDE = 6 + JOINTS.length; // t, x, y, z, yaw, pitch, then joints
const THIGH = 0.32, SHIN = 0.32, HIP_H = 0.6; // feet; a robot about 1.4 ft (0.43 m) tall

// High Street toward Medford Square, from the Walk's start view (views.mjs "medford-square").
// Made up: a path along the street with a gentle bend. Not a mapped route.
const PATH = [[-1720, -224], [-1650, -246], [-1580, -262], [-1520, -270], [-1470, -268]];

const res = await fetch("../../../data/medford/layers/terrain.json");
const ground = terrain(await res.json());

function along(path) {
  const segs = [];
  let total = 0;
  for (let i = 1; i < path.length; i++) {
    const [ax, ay] = path[i - 1], [bx, by] = path[i];
    const len = Math.hypot(bx - ax, by - ay);
    segs.push({ax, ay, bx, by, len, from: total});
    total += len;
  }
  return {total, at(s) {
    s = Math.max(0, Math.min(total, s));
    const g = segs.find(q => s <= q.from + q.len) || segs[segs.length - 1];
    const u = (s - g.from) / g.len;
    return [g.ax + u * (g.bx - g.ax), g.ay + u * (g.by - g.ay), Math.atan2(g.by - g.ay, g.bx - g.ax)];
  }};
}

/** A made-up recording: 1 ft/s, 2 steps a second, in the frame layout a real export would fill. */
function recordMadeUp() {
  const line = along(PATH), speed = 1.0, stepHz = 2.0;
  const n = Math.floor(line.total / speed * HZ);
  const buf = new Float32Array(n * STRIDE);
  for (let k = 0; k < n; k++) {
    const t = k / HZ, [x, y, yaw] = line.at(t * speed);
    const ph = 2 * Math.PI * stepHz / 2 * t; // one full gait cycle is two steps
    const z0 = ground.surface(x, y), z1 = ground.surface(x + Math.cos(yaw), y + Math.sin(yaw));
    const swingL = Math.max(0, Math.sin(ph)), swingR = Math.max(0, -Math.sin(ph));
    const o = k * STRIDE;
    buf.set([t, x, y, z0 + HIP_H - 0.03 * Math.abs(Math.cos(ph)), yaw, Math.atan(z1 - z0)], o);
    buf.set([
      0.06 * Math.sin(ph), 0.35 * Math.sin(ph) - 0.25, -0.5 - 0.6 * swingL, 0.25 + 0.3 * swingL,
      0.06 * Math.sin(ph), -0.35 * Math.sin(ph) - 0.25, -0.5 - 0.6 * swingR, 0.25 + 0.3 * swingR,
      0.1 * Math.sin(2 * ph), -0.05 * Math.sin(2 * ph)], o + 6);
  }
  return buf;
}

const rec = recordMadeUp();
const frames = rec.length / STRIDE;

// Scene. Origin at the path start so float precision stays fine.
const [ox, oy] = PATH[0], oz = ground.surface(ox, oy);
const toScene = (x, y, z) => new THREE.Vector3(x - ox, z - oz, -(y - oy));
const canvas = document.getElementById("scene");
const renderer = new THREE.WebGLRenderer({canvas, antialias: true});
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
const scene = new THREE.Scene();
scene.background = new THREE.Color("#dfe4e8");
scene.fog = new THREE.Fog("#dfe4e8", 60, 400);
const camera = new THREE.PerspectiveCamera(45, 1, 0.05, 2000);
scene.add(new THREE.HemisphereLight("#ffffff", "#8a8f86", 1.6));
const sun = new THREE.DirectionalLight("#ffffff", 1.4);
sun.position.set(30, 60, 20);
scene.add(sun);

// Ground: the Walk's surface() sampled every 4 ft over a 480 ft square around the path.
{
  const half = 240, step = 4, n = half * 2 / step + 1, cx = -1595, cy = -250;
  const geo = new THREE.PlaneGeometry(half * 2, half * 2, n - 1, n - 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = cx + pos.getX(i), y = cy + pos.getY(i);
    const v = toScene(x, y, ground.surface(x, y));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({color: "#b9b4a6", roughness: 1, flatShading: false});
  const mesh = new THREE.Mesh(geo, mat);
  scene.add(mesh);
  const grid = new THREE.LineSegments(new THREE.WireframeGeometry(geo), new THREE.LineBasicMaterial({color: "#8f8a7d", transparent: true, opacity: 0.25}));
  scene.add(grid);
}

// The path, draped.
{
  const line = along(PATH), pts = [];
  for (let s = 0; s <= line.total; s += 1) {
    const [x, y] = line.at(s);
    pts.push(toScene(x, y, ground.surface(x, y) + 0.02));
  }
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({color: "#8a3b2e"})));
}

// Stand-in robot: boxes with a joint per hinge. userData.illustration marks it, as Walk does.
function box(w, h, d, color, y = -h / 2) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({color, roughness: 0.6}));
  m.position.y = y;
  return m;
}
const robot = new THREE.Group();
robot.userData.illustration = true;
const pelvis = new THREE.Group();
robot.add(pelvis);
const body = box(0.45, 0.32, 0.62, "#e9e4d8", 0.12);
body.rotation.x = -0.15;
pelvis.add(body);
const neck = new THREE.Group();
neck.position.set(0, 0.25, -0.22);
pelvis.add(neck);
neck.add(box(0.1, 0.32, 0.1, "#e9e4d8", 0.16));
const head = new THREE.Group();
head.position.y = 0.32;
neck.add(head);
head.add(box(0.22, 0.2, 0.26, "#e9e4d8", 0.06));
const beak = box(0.12, 0.05, 0.14, "#d9a441", 0.03);
beak.position.z = -0.18;
head.add(beak);
const joints = {neck_pitch: neck, head_pitch: head};
for (const [side, sx] of [["l", 0.14], ["r", -0.14]]) {
  const roll = new THREE.Group();
  roll.position.set(sx, 0, 0);
  pelvis.add(roll);
  const pitch = new THREE.Group();
  roll.add(pitch);
  pitch.add(box(0.08, THIGH, 0.08, "#3d3a36"));
  const knee = new THREE.Group();
  knee.position.y = -THIGH;
  pitch.add(knee);
  knee.add(box(0.07, SHIN, 0.07, "#3d3a36"));
  const ankle = new THREE.Group();
  ankle.position.y = -SHIN;
  knee.add(ankle);
  const foot = box(0.14, 0.04, 0.24, "#d9a441", -0.02);
  foot.position.z = -0.05;
  ankle.add(foot);
  Object.assign(joints, {[side + "_hip_roll"]: roll, [side + "_hip_pitch"]: pitch, [side + "_knee"]: knee, [side + "_ankle"]: ankle});
}
scene.add(robot);

// Replay: linear interpolation between recorded frames; the clock loops.
const tmp = new Float32Array(STRIDE);
function sample(t) {
  const f = (t * HZ) % (frames - 1), k = Math.floor(f), u = f - k;
  for (let j = 0; j < STRIDE; j++) tmp[j] = rec[k * STRIDE + j] * (1 - u) + rec[(k + 1) * STRIDE + j] * u;
  return tmp;
}
function pose(fr) {
  const [, x, y, z, yaw, pitch] = fr;
  robot.position.copy(toScene(x, y, z));
  // Robot faces -z in its own frame; Walk yaw is from east, counter-clockwise.
  robot.rotation.set(0, yaw - Math.PI / 2, 0);
  pelvis.rotation.x = pitch;
  JOINTS.forEach((name, j) => {
    const g = joints[name], a = fr[6 + j];
    if (name.endsWith("roll")) g.rotation.z = a; else g.rotation.x = -a;
  });
}

const toggle = document.getElementById("toggle");
toggle.onclick = () => {
  robot.visible = !robot.visible;
  toggle.textContent = "Robot: " + (robot.visible ? "on" : "off");
  toggle.setAttribute("aria-pressed", String(robot.visible));
};
document.getElementById("stats").textContent =
  ` ${frames} frames, ${(rec.byteLength / 1024).toFixed(0)} KiB as float32`;

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();

const t0 = performance.now();
renderer.setAnimationLoop(now => {
  const fr = sample((now - t0) / 1000);
  pose(fr);
  const p = robot.position, yaw = fr[4];
  camera.position.set(p.x - Math.cos(yaw) * 3.2 + Math.sin(yaw) * 1.6, p.y + 1.4, p.z + Math.sin(yaw) * 3.2 + Math.cos(yaw) * 1.6);
  camera.lookAt(p.x, p.y + 0.2, p.z);
  renderer.render(scene, camera);
});
