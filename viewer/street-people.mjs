// Street people for the Medford Walk: walkers, joggers, cyclists and people standing about.
// Original illustration. No person is traced, and nothing here counts or places real people.
//
// Each person is one THREE.SkinnedMesh on a small skeleton (one draw call, bicycle included):
// hips, spine, chest, neck, head, two-bone arms and legs, feet, and on a bicycle two wheels, a
// steering fork, a crank and two pedals. The gait is procedural. Feet are planted by two-bone IK, so
// they do not slide at any speed; walking blends into running with speed; the head turns toward a
// target (the walker's camera) when it comes close, and glances about otherwise.
//
// Geometry is in feet. place() takes the same east/north/heading as poseActor in viewer/vehicles.js
// (heading in radians clockwise from north, north is three.js -Z), so a person drops in for an actor.
//
//   const p = createNPC("walk", seed);      // "walk" | "run" | "bike" | "stand"
//   scene.add(p.object);
//   // every frame:
//   p.place(east, north, heading, ground).update(dt, {speed, look: camera.position});
//   p.dispose();                            // when it leaves
import * as THREE from "three";

const TAU = 2 * Math.PI;
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const frac = x => x - Math.floor(x);
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const damp = (rate, dt) => 1 - Math.exp(-rate * dt);

export const NPC_KINDS = ["walk", "run", "bike", "stand"];
// Typical speeds in ft/s, for callers that spawn people: [min, max].
export const NPC_SPEED = {walk: [3.6, 5.0], run: [8, 11], bike: [12, 19], stand: [0, 0]};

function rng(seed) {
  let n = 2027;
  for (const c of String(seed)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return () => {
    n = (Math.imul(n ^ (n >>> 16), 0x45d9f3b) + 0x17b77) | 0;
    return (n >>> 0) / 4294967296;
  };
}
const pick = (random, list) => list[Math.floor(random() * list.length)];

// Bone indices. The model is authored facing +Z with up +Y; a pivot turns it to face three.js -Z,
// the forward of viewer/vehicles.js. So in authoring space +X is the person's left.
const B = {base: 0, hips: 1, spine: 2, chest: 3, neck: 4, head: 5, armL: 6, foreL: 7, armR: 8, foreR: 9,
  thighL: 10, shinL: 11, footL: 12, thighR: 13, shinR: 14, footR: 15, wheelR: 16, fork: 17, wheelF: 18,
  crank: 19, pedalL: 20, pedalR: 21};
const SIDES = [-1, 1]; // -1: authoring -X (the person's right), +1: +X (the person's left)
const LIMB = {
  [-1]: {arm: B.armR, fore: B.foreR, thigh: B.thighR, shin: B.shinR, foot: B.footR, off: 0},
  [1]: {arm: B.armL, fore: B.foreL, thigh: B.thighL, shin: B.shinL, foot: B.footL, off: 0.5},
};

const SKIN = [0xf4d5bd, 0xeac0a0, 0xd9a882, 0xc28a62, 0xa06c48, 0x7d4f33, 0x5e3a26, 0x463022];
const HAIR = [0x17120f, 0x2b1d14, 0x4a2f1d, 0x6e4526, 0x9a6a3a, 0xc7a064, 0xe0cc9a, 0x8c8782, 0xd9d6d0, 0x7b2f1b];
const COATS = [0x2d3b4e, 0x5b2b2b, 0x3c553d, 0x7a6a55, 0x1d262e, 0x93412e, 0x5d6b78, 0xc4ad82, 0x41364a, 0x2a4d5e,
  0xd7d2c6, 0x6f5a3c, 0x8a8f94, 0x1f3d63];
const TOPS = [0xc94f3d, 0x3d6f8f, 0xe3b54a, 0x6c8e4a, 0xe9e5dc, 0x8a5a8c, 0x2e2e33, 0xd98c6a, 0x5aa0a8];
const TROUSERS = [0x29344a, 0x3b4c69, 0x202024, 0x58504a, 0x6c7074, 0x43382e, 0x7c6a52, 0x31453a];
const SPORT = [0xff5a3c, 0x2fa6d9, 0xf2c14e, 0x7ac74f, 0xe84a8a, 0xf3f3ef, 0x3a3f8f, 0x15b8a6];
const SHOES = [0x2a2a2e, 0x6b4a33, 0xe8e6df, 0x7d2a2a, 0x3a3f4a, 0x9c7b56];
const ACCENT = [0xc8402e, 0xe2b33c, 0x2e6f8e, 0x6a8f3a, 0xe8e2d4, 0x7a3d8a, 0xd76a2c, 0x2f3a4a];
const FRAMES = [0xc24432, 0x2e6768, 0xe19d36, 0x697d89, 0x456991, 0x2b2b30, 0xe8e6df, 0x6b8f3f, 0x8b2d4f];
const steel = 0x8a9092, dark = 0x202327, tyre = 0x1c1d21, eye = 0x15161a;

function measure(random, kind) {
  const H = 5.0 + ((random() + random() + random()) / 3) * 1.45; // 5'0" to 6'5"
  const s = H / 5.75, w = 0.86 + random() * 0.34, legs = 0.97 + random() * 0.06;
  const me = {H, s, w, l1: 1.42 * s * legs, l2: 1.38 * s * legs, ankle: 0.26 * s, ua: 1.02 * s, fa: 0.9 * s};
  me.hipX = 0.27 * s * Math.sqrt(w);
  me.shX = 0.6 * s * (0.9 + 0.1 * w);
  me.hipY = me.ankle + me.l1 + me.l2;
  me.spineY = me.hipY + 0.35 * s;
  me.chestY = me.hipY + 0.9 * s;
  me.shY = me.chestY + 0.72 * s;
  me.neckY = me.chestY + 0.8 * s;
  me.headY = me.neckY + 0.2 * s;
  me.leg = me.l1 + me.l2;
  me.reach = me.fa + 0.15 * s; // elbow to the middle of the hand
  if (kind === "run") me.w = Math.min(me.w, 1.02);
  return me;
}

function outfit(random, kind) {
  const o = {skin: pick(random, SKIN), hair: pick(random, HAIR), accent: pick(random, ACCENT)};
  o.hairStyle = pick(random, ["short", "short", "crop", "long", "long", "bun", "pony", "curly", "bald"]);
  o.beard = o.hairStyle !== "long" && random() < 0.18;
  o.shoe = pick(random, SHOES);
  o.sole = random() < 0.6 ? 0xe9e7e0 : 0x3a3532;
  if (kind === "run") {
    o.top = pick(random, SPORT);
    o.sleeves = random() < 0.55 ? "long" : "short";
    o.legs = random() < 0.5 ? "shorts" : "tights";
    o.bottom = random() < 0.6 ? 0x22242a : pick(random, [0x3a3f8f, 0x2d3b4e, 0x5a5a60]);
    o.shoe = pick(random, SPORT);
    o.sole = 0xf1f0ea;
    o.hat = pick(random, ["none", "none", "band", "cap"]);
    o.pack = "none";
    o.coat = false;
    o.dress = false;
  } else {
    o.coat = random() < (kind === "bike" ? 0.15 : 0.45);
    o.top = o.coat ? pick(random, COATS) : pick(random, random() < 0.6 ? COATS : TOPS);
    o.dress = !o.coat && kind !== "bike" && random() < 0.12;
    o.sleeves = random() < 0.88 ? "long" : "short";
    o.legs = o.dress ? "tights" : random() < 0.06 ? "shorts" : "trousers";
    o.bottom = o.dress ? pick(random, [0x1d1d22, 0x3a2e2a, o.skin]) : pick(random, TROUSERS);
    if (o.dress) o.dressColor = pick(random, [...TOPS, ...COATS]);
    o.hat = kind === "bike" ? (random() < 0.78 ? "helmet" : "beanie") : pick(random, ["none", "none", "none", "beanie", "cap"]);
    o.pack = kind === "bike" ? (random() < 0.45 ? "backpack" : "none") : pick(random, ["none", "none", "backpack", "bag"]);
    o.scarf = kind !== "bike" && random() < 0.25;
    o.phone = (kind === "stand" && random() < 0.55) || (kind === "walk" && random() < 0.1);
  }
  o.helmet = pick(random, [0xe8e6df, 0x2b2b30, 0xc24432, 0x2fa6d9, 0xf2c14e, 0x6b8f3f]);
  return o;
}

// One indexed, vertex-coloured, skinned buffer built from three.js primitives in authoring space.
class Mesher {
  constructor() {
    this.pos = [];
    this.nor = [];
    this.col = [];
    this.si = [];
    this.sw = [];
    this.idx = [];
    this.colors = new Map();
  }
  add(geo, matrix, hex, skin) {
    if (matrix) geo.applyMatrix4(matrix);
    if (!this.colors.has(hex)) this.colors.set(hex, new THREE.Color(hex));
    const c = this.colors.get(hex), p = geo.attributes.position, n = geo.attributes.normal, base = this.pos.length / 3;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      this.pos.push(x, y, z);
      this.nor.push(n.getX(i), n.getY(i), n.getZ(i));
      this.col.push(c.r, c.g, c.b);
      const w = typeof skin === "function" ? skin(x, y, z) : [[skin, 1]];
      for (let k = 0; k < 4; k++) {
        this.si.push(w[k] ? w[k][0] : 0);
        this.sw.push(w[k] ? w[k][1] : 0);
      }
    }
    if (geo.index) for (let i = 0; i < geo.index.count; i++) this.idx.push(base + geo.index.getX(i));
    else for (let i = 0; i < p.count; i++) this.idx.push(base + i);
    geo.dispose();
  }
  finish() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute("skinIndex", new THREE.Uint16BufferAttribute(this.si, 4));
    g.setAttribute("skinWeight", new THREE.Float32BufferAttribute(this.sw, 4));
    g.setIndex(this.pos.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(this.idx, 1) : new THREE.Uint16BufferAttribute(this.idx, 1));
    return g;
  }
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _up = V(0, 1, 0);
function seg(m, a, b, r0, r1, hex, skin, radial = 8) {
  const d = b.clone().sub(a), len = d.length();
  if (len < 1e-4) return;
  _m.compose(a.clone().addScaledVector(d, 0.5), _q.setFromUnitVectors(_up, d.normalize()), _s.set(1, 1, 1));
  m.add(new THREE.CylinderGeometry(r1, r0, len, radial, 1, false), _m, hex, skin);
}
function ball(m, c, rx, ry, rz, hex, skin, opts = {}) {
  const {w = 10, h = 7, theta = Math.PI, tilt = 0, yaw = 0} = opts;
  _m.compose(c, _q.setFromEuler(new THREE.Euler(tilt, yaw, 0, "YXZ")), _s.set(rx, ry, rz));
  m.add(new THREE.SphereGeometry(1, w, h, 0, TAU, 0, theta), _m, hex, skin);
}
function box(m, c, sx, sy, sz, hex, skin, rot) {
  _m.compose(c, _q.setFromEuler(rot || new THREE.Euler()), _s.set(1, 1, 1));
  m.add(new THREE.BoxGeometry(sx, sy, sz), _m, hex, skin);
}
function lathe(m, pts, hex, skin, sx, sz, segs = 14, c = V()) {
  const geo = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-3), y)), segs);
  _m.compose(c, _q.identity(), _s.set(sx, 1, sz));
  m.add(geo, _m, hex, skin);
}
function ring(m, c, R, r, hex, skin, rot, arc = TAU, radial = 6, tubular = 24, sx = 1, sy = 1) {
  _m.compose(c, _q.setFromEuler(rot || new THREE.Euler()), _s.set(sx, sy, 1));
  m.add(new THREE.TorusGeometry(R, r, radial, tubular, arc), _m, hex, skin);
}

// The torso bends at the waist and the chest: vertices share the hips, spine and chest bones by height.
function torsoSkin(me) {
  const s = me.s, a0 = me.hipY + 0.1 * s, a1 = me.spineY + 0.2 * s, b0 = me.chestY - 0.18 * s, b1 = me.chestY + 0.16 * s;
  return (x, y) => {
    if (y <= a0) return [[B.hips, 1]];
    if (y < a1) {
      const t = smooth(a0, a1, y);
      return [[B.hips, 1 - t], [B.spine, t]];
    }
    if (y <= b0) return [[B.spine, 1]];
    if (y < b1) {
      const t = smooth(b0, b1, y);
      return [[B.spine, 1 - t], [B.chest, t]];
    }
    return [[B.chest, 1]];
  };
}

function buildPerson(m, me, o, kind) {
  const s = me.s, w = me.w, sx = s * w, sz = s * 0.64 * (0.93 + 0.07 * w);
  const torso = torsoSkin(me), hipY = me.hipY, shY = me.shY;
  const top = o.dress ? o.dressColor : o.top;
  // Pelvis and the top of the trousers.
  const waist = hipY + 0.17 * s;
  lathe(m, [[0, hipY - 0.36 * s], [0.25, hipY - 0.35 * s], [0.41, hipY - 0.18 * s], [0.46, hipY + 0.03 * s], [0.445, waist]],
    o.dress ? o.dressColor : o.bottom, torso, sx, sz);
  // Body: waist, chest, shoulders, neck opening.
  lathe(m, [[0.445, waist], [0.41, hipY + 0.42 * s], [0.45, hipY + 0.8 * s], [0.5, hipY + 1.12 * s], [0.56, shY - 0.1 * s],
    [0.52, shY + 0.02 * s], [0.36, shY + 0.1 * s], [0.18, shY + 0.15 * s]], top, torso, sx, sz);
  if (o.coat) {
    lathe(m, [[0.53, hipY - 0.62 * s], [0.5, hipY - 0.3 * s], [0.485, hipY], [0.47, waist + 0.05 * s]], top, B.hips, sx, sz * 1.06);
    box(m, V(0, hipY + 0.35 * s, 0.47 * sz), 0.035 * s, 1.85 * s, 0.03 * s, darker(top), torso);
    seg(m, V(0, shY + 0.02 * s, 0), V(0, shY + 0.17 * s, 0), 0.26 * s, 0.2 * s, top, B.chest, 10);
  } else if (!o.dress && kind !== "run") {
    // A belt, squashed onto the oval waist.
    ring(m, V(0, waist - 0.02 * s, 0), 0.45, 0.03, dark, B.hips, new THREE.Euler(Math.PI / 2, 0, 0), TAU, 4, 18, sx, sz);
  }
  if (o.dress) lathe(m, [[0.6, hipY - 1.0 * s], [0.53, hipY - 0.55 * s], [0.47, hipY - 0.15 * s], [0.445, waist]], o.dressColor, B.hips, sx, sz * 1.1);
  if (kind === "run") box(m, V(0, hipY + 0.6 * s, 0.31 * s), 0.5 * s, 0.42 * s, 0.02 * s, 0xf3f3ef, torso); // race bib
  if (o.scarf) {
    ring(m, V(0, shY + 0.07 * s, 0.01), 0.21 * s, 0.075 * s, o.accent, B.chest, new THREE.Euler(Math.PI / 2, 0, 0), TAU, 6, 14);
    box(m, V(0.07 * s, shY - 0.22 * s, 0.33 * s), 0.13 * s, 0.42 * s, 0.05 * s, o.accent, B.chest, new THREE.Euler(-0.12, 0, 0.05));
  }

  // Neck and head.
  seg(m, V(0, shY + 0.02 * s, 0), V(0, me.headY + 0.12 * s, 0.01), 0.15 * s, 0.135 * s, o.skin, B.neck, 8);
  const hc = V(0, me.headY + 0.31 * s, 0.02 * s), H = B.head;
  ball(m, hc, 0.265 * s, 0.33 * s, 0.3 * s, o.skin, H, {w: 12, h: 9});
  ball(m, hc.clone().add(V(0, -0.15 * s, 0.06 * s)), 0.2 * s, 0.17 * s, 0.21 * s, o.skin, H);
  ball(m, hc.clone().add(V(0, -0.02 * s, 0.3 * s)), 0.045 * s, 0.08 * s, 0.07 * s, darker(o.skin, 0.93), H, {w: 6, h: 5});
  for (const x of [-1, 1]) {
    ball(m, hc.clone().add(V(x * 0.1 * s, 0.05 * s, 0.265 * s)), 0.04 * s, 0.045 * s, 0.03 * s, eye, H, {w: 6, h: 4});
    box(m, hc.clone().add(V(x * 0.1 * s, 0.125 * s, 0.27 * s)), 0.11 * s, 0.025 * s, 0.03 * s, darker(o.hair, 0.9), H);
    ball(m, hc.clone().add(V(x * 0.262 * s, 0, -0.01 * s)), 0.05 * s, 0.09 * s, 0.065 * s, o.skin, H, {w: 6, h: 5});
  }
  box(m, hc.clone().add(V(0, -0.18 * s, 0.275 * s)), 0.1 * s, 0.018 * s, 0.02 * s, mix(o.skin, 0x8a3e38, 0.45), H);
  hair(m, me, o, hc);
  if (o.beard) ball(m, hc.clone().add(V(0, -0.15 * s, 0.07 * s)), 0.215 * s, 0.19 * s, 0.225 * s, o.hair, H,
    {w: 10, h: 6, theta: Math.PI * 0.55, tilt: Math.PI * 0.62});
  hat(m, me, o, hc);

  // Arms: the sleeve to the wrist, or skin below the elbow.
  for (const side of SIDES) {
    const L = LIMB[side], sh = V(side * me.shX, shY, 0), el = sh.clone().add(V(0, -me.ua, 0)), wr = el.clone().add(V(0, -me.fa, 0));
    const sleeve = o.sleeves === "long" ? top : o.skin;
    ball(m, V(side * me.shX * 0.95, shY - 0.07 * s, 0), 0.18 * s * Math.sqrt(w), 0.17 * s, 0.17 * s, top, L.arm);
    if (o.sleeves === "long") seg(m, sh, el, 0.165 * s * Math.sqrt(w), 0.135 * s, top, L.arm);
    else {
      const cut = sh.clone().add(V(0, -0.45 * me.ua, 0));
      seg(m, sh, cut, 0.175 * s * Math.sqrt(w), 0.16 * s, top, L.arm);
      seg(m, cut, el, 0.145 * s, 0.13 * s, o.skin, L.arm);
    }
    ball(m, el, 0.13 * s, 0.13 * s, 0.13 * s, sleeve, L.fore, {w: 8, h: 6});
    seg(m, el, wr, 0.125 * s, 0.095 * s, sleeve, L.fore);
    if (o.coat) seg(m, wr.clone().add(V(0, 0.12 * s, 0)), wr.clone().add(V(0, -0.02 * s, 0)), 0.115 * s, 0.115 * s, darker(top), L.fore);
    ball(m, wr.clone().add(V(0, -0.16 * s, 0.01 * s)), 0.08 * s, 0.17 * s, 0.115 * s, o.skin, L.fore, {w: 8, h: 6});
    ball(m, wr.clone().add(V(-side * 0.055 * s, -0.08 * s, 0.07 * s)), 0.04 * s, 0.08 * s, 0.04 * s, o.skin, L.fore, {w: 6, h: 4});
    if (o.phone && side === -1) box(m, wr.clone().add(V(0, -0.2 * s, 0.11 * s)), 0.16 * s, 0.3 * s, 0.03 * s, 0x1b1c20, L.fore);
  }

  // Legs.
  for (const side of SIDES) {
    const L = LIMB[side], hp = V(side * me.hipX, hipY, 0), kn = hp.clone().add(V(0, -me.l1, 0)), an = V(side * me.hipX, me.ankle, 0);
    const thighC = o.legs === "tights" || o.legs === "trousers" ? o.bottom : o.bottom;
    const shinC = o.legs === "shorts" ? o.skin : o.bottom;
    ball(m, hp, 0.25 * s * Math.sqrt(w), 0.24 * s, 0.24 * s, o.dress ? o.bottom : thighC, L.thigh);
    if (o.legs === "shorts") {
      const cut = hp.clone().add(V(0, -me.l1 * 0.5, 0));
      seg(m, hp, cut, 0.255 * s * Math.sqrt(w), 0.215 * s, thighC, L.thigh);
      seg(m, cut, kn, 0.205 * s, 0.17 * s, o.skin, L.thigh);
    } else seg(m, hp, kn, 0.245 * s * Math.sqrt(w), 0.175 * s, thighC, L.thigh);
    ball(m, kn, 0.17 * s, 0.17 * s, 0.17 * s, shinC, L.shin, {w: 8, h: 6});
    seg(m, kn, an, 0.165 * s, o.legs === "trousers" ? 0.135 * s : 0.11 * s, shinC, L.shin);
    // Shoe: upper, toe and sole.
    const F = L.foot;
    ball(m, an.clone().add(V(0, 0.02 * s, 0)), 0.11 * s, 0.1 * s, 0.11 * s, o.legs === "trousers" ? o.bottom : o.shoe, F, {w: 8, h: 5});
    ball(m, V(side * me.hipX, 0.13 * s, 0.16 * s), 0.155 * s, 0.135 * s, 0.4 * s, o.shoe, F, {w: 10, h: 6});
    box(m, V(side * me.hipX, 0.03 * s, 0.15 * s), 0.29 * s, 0.06 * s, 0.8 * s, o.sole, F);
  }

  // Bags.
  if (o.pack === "backpack") {
    const color = pick(rng(o.top), [dark, 0x3a4a5c, 0x5b4636, o.accent, 0x2f4f3f]);
    box(m, V(0, me.chestY + 0.32 * s, -0.43 * s * w), 0.6 * s * w, 0.78 * s, 0.26 * s, color, B.chest);
    ball(m, V(0, me.chestY + 0.72 * s, -0.43 * s * w), 0.3 * s * w, 0.08 * s, 0.13 * s, color, B.chest, {w: 8, h: 5});
    box(m, V(0, me.chestY + 0.05 * s, -0.58 * s * w), 0.42 * s * w, 0.3 * s, 0.08 * s, darker(color), B.chest);
    for (const x of [-1, 1]) {
      seg(m, V(x * 0.24 * s * w, shY + 0.07 * s, -0.3 * s), V(x * 0.24 * s * w, shY + 0.07 * s, 0.22 * s), 0.04 * s, 0.04 * s, dark, B.chest, 5);
      seg(m, V(x * 0.24 * s * w, shY + 0.02 * s, 0.27 * s), V(x * 0.25 * s * w, me.chestY - 0.05 * s, 0.31 * s), 0.035 * s, 0.035 * s, dark, B.chest, 5);
    }
  } else if (o.pack === "bag") {
    const color = pick(rng(o.shoe + o.top), [0x6b4a33, 0x2b2b30, 0x8c6a4a, o.accent]);
    box(m, V(0.58 * s * w, hipY + 0.02 * s, 0.03 * s), 0.14 * s, 0.52 * s, 0.62 * s, color, B.spine);
    seg(m, V(-0.32 * s * w, shY + 0.06 * s, 0), V(0.54 * s * w, hipY + 0.3 * s, 0.02 * s), 0.035 * s, 0.035 * s, darker(color), B.chest, 4);
  }
}

function hair(m, me, o, hc) {
  const s = me.s, H = B.head, c = o.hair;
  if (o.hairStyle === "bald") return;
  const cap = (scale, theta, tilt, lift = 0.02) =>
    ball(m, hc.clone().add(V(0, lift * s, -0.02 * s)), 0.282 * s * scale, 0.35 * s * scale, 0.32 * s * scale, c, H, {w: 12, h: 7, theta, tilt});
  if (o.hairStyle === "crop") cap(1.03, Math.PI * 0.48, -0.42);
  else cap(1.07, Math.PI * 0.52, -0.5);
  if (o.hairStyle === "long") {
    ball(m, hc.clone().add(V(0, -0.24 * s, -0.13 * s)), 0.3 * s, 0.44 * s, 0.18 * s, c, H, {w: 10, h: 7});
    for (const x of [-1, 1]) ball(m, hc.clone().add(V(x * 0.24 * s, -0.12 * s, -0.04 * s)), 0.07 * s, 0.3 * s, 0.17 * s, c, H, {w: 6, h: 6});
  } else if (o.hairStyle === "bun") {
    ball(m, hc.clone().add(V(0, 0.3 * s, -0.2 * s)), 0.13 * s, 0.12 * s, 0.13 * s, c, H, {w: 8, h: 6});
  } else if (o.hairStyle === "pony") {
    seg(m, hc.clone().add(V(0, 0.12 * s, -0.3 * s)), hc.clone().add(V(0, -0.38 * s, -0.42 * s)), 0.1 * s, 0.05 * s, c, H, 6);
  } else if (o.hairStyle === "curly") {
    ball(m, hc.clone().add(V(0, 0.1 * s, -0.06 * s)), 0.37 * s, 0.37 * s, 0.37 * s, c, H, {w: 12, h: 8, theta: Math.PI * 0.6, tilt: -0.7});
  }
}

function hat(m, me, o, hc) {
  const s = me.s, H = B.head;
  if (o.hat === "beanie") {
    ball(m, hc.clone().add(V(0, 0.06 * s, -0.02 * s)), 0.305 * s, 0.37 * s, 0.335 * s, o.accent, H, {w: 12, h: 6, theta: Math.PI * 0.44, tilt: -0.28});
    ball(m, hc.clone().add(V(0, 0.42 * s, -0.08 * s)), 0.08 * s, 0.08 * s, 0.08 * s, mix(o.accent, 0xffffff, 0.4), H, {w: 6, h: 5});
  } else if (o.hat === "cap") {
    const color = o.accent;
    ball(m, hc.clone().add(V(0, 0.05 * s, -0.01 * s)), 0.3 * s, 0.34 * s, 0.33 * s, color, H, {w: 12, h: 6, theta: Math.PI * 0.42, tilt: -0.12});
    box(m, hc.clone().add(V(0, 0.18 * s, 0.36 * s)), 0.33 * s, 0.025 * s, 0.24 * s, darker(color), H, new THREE.Euler(0.12, 0, 0));
  } else if (o.hat === "band") {
    ring(m, hc.clone().add(V(0, 0.13 * s, -0.01 * s)), 0.3 * s, 0.035 * s, o.accent, H, new THREE.Euler(Math.PI / 2 + 0.2, 0, 0), TAU, 4, 18);
  } else if (o.hat === "helmet") {
    const c = o.helmet;
    ball(m, hc.clone().add(V(0, 0.07 * s, -0.04 * s)), 0.34 * s, 0.39 * s, 0.39 * s, c, H, {w: 14, h: 7, theta: Math.PI * 0.5, tilt: -0.3});
    for (const x of [-0.12, 0, 0.12]) box(m, hc.clone().add(V(x * s, 0.4 * s, -0.04 * s)), 0.05 * s, 0.05 * s, 0.42 * s, dark, H);
    box(m, hc.clone().add(V(0, 0.2 * s, -0.42 * s)), 0.18 * s, 0.05 * s, 0.03 * s, 0xc8302a, H);
    for (const x of [-1, 1]) seg(m, hc.clone().add(V(x * 0.26 * s, 0.05 * s, 0)), hc.clone().add(V(x * 0.15 * s, -0.25 * s, 0.07 * s)), 0.015 * s, 0.015 * s, dark, H, 4);
  }
}

function darker(hex, k = 0.72) {
  const c = new THREE.Color(hex);
  return c.multiplyScalar(k).getHex();
}
function mix(a, b, t) {
  return new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();
}

// The bicycle, in authoring space, plus where the rider sits and reaches.
const BIKE = {R: 1.07, hub: 1.81, bb: V(0, 0.95, 0), crank: 0.56, pedalX: 0.38, headTop: V(0, 2.72, 1.22), headBot: V(0, 2.3, 1.36)};
const SEAT_DIR = V(0, Math.sin(1.27), -Math.cos(1.27));
function bikeFit(me, style) {
  const s = me.s, bb = BIKE.bb, L = me.leg;
  const hipsAt = u => bb.clone().addScaledVector(SEAT_DIR, u).add(V(0, 0.27 * s, 0.05));
  const ankleLow = V(BIKE.pedalX, bb.y - BIKE.crank + 0.24 * s, -0.13 * s);
  let lo = 1.2, hi = 3.4;
  for (let i = 0; i < 30; i++) {
    const u = (lo + hi) / 2, h = hipsAt(u).add(V(me.hipX, 0, 0));
    if (h.distanceTo(ankleLow) > 0.93 * L) hi = u;
    else lo = u;
  }
  const saddle = bb.clone().addScaledVector(SEAT_DIR, lo), hips = hipsAt(lo);
  const fork = V(0, 2.51, 1.29);
  const grip = style === "road" ? V(0.66, 3.0 + 0.1 * (s - 1), 1.5) : V(0.72, 3.28 + 0.15 * (s - 1), 1.18);
  // Lean the torso until the hands reach the grips with the elbows a little bent.
  const want = 0.9 * (me.ua + me.reach);
  let a = 0.02, b = 1.35;
  for (let i = 0; i < 30; i++) {
    const lean = (a + b) / 2, sh = shoulderAt(me, hips, lean, 1);
    if (sh.distanceTo(grip) > want) a = lean;
    else b = lean;
  }
  return {saddle, hips, lean: (a + b) / 2, grip: grip.sub(fork), fork};
}
function shoulderAt(me, hips, lean, side) {
  const s = me.s, q1 = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), 0.55 * lean), q2 = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), lean);
  const chest = hips.clone().add(V(0, 0.35 * s, 0).applyQuaternion(q1)).add(V(0, 0.55 * s, 0).applyQuaternion(q2));
  return chest.add(V(side * me.shX, me.shY - me.chestY, 0).applyQuaternion(q2));
}

function buildBike(m, me, o, random, fit, style) {
  const {R, hub, bb, crank, pedalX, headTop, headBot} = BIKE;
  const frame = pick(random, FRAMES), step = style === "city" && random() < 0.45;
  const fenders = style === "city" && random() < 0.7, basket = style === "city" && random() < 0.35, rack = style === "city" && random() < 0.5;
  const rearHub = V(0, R, -hub), frontHub = V(0, R, hub), seatTop = bb.clone().addScaledVector(SEAT_DIR, 1.72);
  // Wheels: tyre, rim, hub and spokes turn with their bones.
  for (const [bone, c] of [[B.wheelR, rearHub], [B.wheelF, frontHub]]) {
    ring(m, c, R - 0.06, 0.07, tyre, bone, new THREE.Euler(0, Math.PI / 2, 0), TAU, 6, 28);
    ring(m, c, R - 0.15, 0.03, steel, bone, new THREE.Euler(0, Math.PI / 2, 0), TAU, 4, 28);
    seg(m, c.clone().add(V(-0.17, 0, 0)), c.clone().add(V(0.17, 0, 0)), 0.07, 0.07, steel, bone, 8);
    for (let i = 0; i < 9; i++) box(m, c, 0.018, 2 * (R - 0.16), 0.018, 0xb9bec0, bone, new THREE.Euler((i * Math.PI) / 9, 0, 0));
  }
  // Frame.
  const t = 0.075, F = B.base;
  seg(m, bb, seatTop, t, t, frame, F);
  seg(m, bb, headBot.clone().add(V(0, 0.05, -0.02)), t * 1.15, t * 1.1, frame, F);
  if (step) {
    seg(m, bb.clone().add(V(0, 0.18, 0.05)), V(0, 1.55, 0.75), t, t, frame, F);
    seg(m, V(0, 1.55, 0.75), headBot.clone().add(V(0, 0.18, -0.04)), t, t, frame, F);
  } else seg(m, seatTop.clone().add(V(0, -0.05, 0)), headTop.clone().add(V(0, -0.08, 0.02)), t, t, frame, F);
  seg(m, headBot, headTop, 0.095, 0.095, frame, F);
  for (const x of [-1, 1]) {
    seg(m, bb.clone().add(V(x * 0.1, 0, 0)), rearHub.clone().add(V(x * 0.15, 0, 0)), 0.045, 0.04, frame, F, 6);
    seg(m, seatTop.clone().add(V(x * 0.06, -0.04, 0)), rearHub.clone().add(V(x * 0.15, 0, 0)), 0.04, 0.035, frame, F, 6);
  }
  seg(m, bb.clone().add(V(-0.25, 0.33, 0.02)), rearHub.clone().add(V(-0.25, 0.1, 0)), 0.018, 0.018, 0x3b3d40, F, 4);
  seg(m, bb.clone().add(V(-0.25, -0.33, 0.02)), rearHub.clone().add(V(-0.25, -0.1, 0)), 0.018, 0.018, 0x3b3d40, F, 4);
  // Seatpost and saddle at the rider's height.
  seg(m, seatTop, fit.saddle, 0.05, 0.05, steel, F, 6);
  const saddleColor = style === "road" ? dark : pick(random, [dark, 0x6b4a33]);
  ball(m, fit.saddle.clone().add(V(0, 0.05, 0.08)), 0.18, 0.06, 0.42, saddleColor, F, {w: 8, h: 5});
  ball(m, fit.saddle.clone().add(V(0, 0.05, -0.12)), 0.28, 0.07, 0.22, saddleColor, F, {w: 8, h: 5});
  // Fork, stem and bars turn on the fork bone.
  const K = B.fork, fork = fit.fork;
  for (const x of [-1, 1]) seg(m, headBot.clone().add(V(x * 0.08, 0, 0)), frontHub.clone().add(V(x * 0.15, 0, 0)), 0.05, 0.035, frame, K, 6);
  const grip = fit.grip.clone().add(fork), stemTop = V(0, grip.y - 0.06, lerp(headTop.z, grip.z, 0.5));
  seg(m, headTop, stemTop, 0.06, 0.06, steel, K, 6);
  seg(m, V(-grip.x, grip.y, grip.z), V(grip.x, grip.y, grip.z), 0.04, 0.04, steel, K, 6);
  seg(m, stemTop, V(0, grip.y, grip.z), 0.05, 0.05, steel, K, 6);
  for (const x of [-1, 1]) seg(m, V(x * (grip.x - 0.2), grip.y, grip.z), V(x * (grip.x + 0.04), grip.y, grip.z), 0.06, 0.06, dark, K, 6);
  box(m, V(0, headBot.y + 0.12, headBot.z + 0.12), 0.17, 0.14, 0.12, 0xfff1c9, K);
  if (basket) box(m, V(0, headTop.y + 0.05, headTop.z + 0.5), 0.95, 0.58, 0.72, 0xa9844e, K);
  if (fenders) {
    ring(m, rearHub, R + 0.06, 0.05, frame, F, new THREE.Euler(0, Math.PI / 2, 0.55), Math.PI * 0.72, 4, 16);
    ring(m, frontHub, R + 0.06, 0.05, frame, K, new THREE.Euler(0, Math.PI / 2, 1.85), Math.PI * 0.62, 4, 16);
  }
  if (rack) {
    box(m, V(0, 2.28, -1.72), 0.48, 0.05, 1.15, steel, F);
    for (const x of [-1, 1]) seg(m, V(x * 0.22, 2.26, -1.25), rearHub.clone().add(V(x * 0.17, 0, 0.05)), 0.025, 0.025, steel, F, 4);
    if (random() < 0.6) box(m, V(0.35, 1.95, -1.75), 0.24, 0.75, 0.95, pick(random, [0x2b2b30, 0x5b4636, 0xc8402e, 0x2e6f8e]), F);
  }
  box(m, V(0, seatTop.y - 0.12, -0.6), 0.12, 0.1, 0.06, 0xd4382c, F);
  // Chainring and cranks turn on the crank bone; pedals stay level on their own bones.
  _m.compose(bb.clone().add(V(-0.25, 0, 0)), _q.setFromEuler(new THREE.Euler(0, 0, Math.PI / 2)), _s.set(1, 1, 1));
  m.add(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 18), _m, 0x55595c, B.crank);
  seg(m, bb.clone().add(V(-0.3, 0, 0)), bb.clone().add(V(0.3, 0, 0)), 0.06, 0.06, steel, B.crank, 6);
  seg(m, bb.clone().add(V(pedalX - 0.06, 0, 0)), bb.clone().add(V(pedalX - 0.06, -crank, 0)), 0.04, 0.035, steel, B.crank, 5);
  seg(m, bb.clone().add(V(-pedalX + 0.06, 0, 0)), bb.clone().add(V(-pedalX + 0.06, crank, 0)), 0.04, 0.035, steel, B.crank, 5);
  box(m, bb.clone().add(V(pedalX + 0.06, -crank, 0)), 0.3, 0.06, 0.24, dark, B.pedalR);
  box(m, bb.clone().add(V(-pedalX - 0.06, crank, 0)), 0.3, 0.06, 0.24, dark, B.pedalL);
}

// Rest positions (authoring space, standing) of every bone; locals are differences from the parent.
function skeleton(me, bike) {
  const spec = [
    ["base", null, V()],
    ["hips", B.base, V(0, me.hipY, 0)],
    ["spine", B.hips, V(0, me.spineY, 0)],
    ["chest", B.spine, V(0, me.chestY, 0)],
    ["neck", B.chest, V(0, me.neckY, 0)],
    ["head", B.neck, V(0, me.headY, 0)],
    ["armL", B.chest, V(me.shX, me.shY, 0)],
    ["foreL", B.armL, V(me.shX, me.shY - me.ua, 0)],
    ["armR", B.chest, V(-me.shX, me.shY, 0)],
    ["foreR", B.armR, V(-me.shX, me.shY - me.ua, 0)],
    ["thighL", B.hips, V(me.hipX, me.hipY, 0)],
    ["shinL", B.thighL, V(me.hipX, me.hipY - me.l1, 0)],
    ["footL", B.shinL, V(me.hipX, me.ankle, 0)],
    ["thighR", B.hips, V(-me.hipX, me.hipY, 0)],
    ["shinR", B.thighR, V(-me.hipX, me.hipY - me.l1, 0)],
    ["footR", B.shinR, V(-me.hipX, me.ankle, 0)],
  ];
  if (bike) {
    const {R, hub, bb, crank, pedalX} = BIKE;
    spec.push(["wheelR", B.base, V(0, R, -hub)], ["fork", B.base, bike.fork.clone()], ["wheelF", B.fork, V(0, R, hub)],
      ["crank", B.base, bb.clone()], ["pedalL", B.crank, bb.clone().add(V(-pedalX - 0.06, crank, 0))],
      ["pedalR", B.crank, bb.clone().add(V(pedalX + 0.06, -crank, 0))]);
  }
  const bones = [], rest = [];
  for (const [name, parent, at] of spec) {
    const bone = new THREE.Bone();
    bone.name = name;
    bone.position.copy(parent === null ? at : at.clone().sub(rest[parent]));
    if (parent !== null) bones[parent].add(bone);
    bones.push(bone);
    rest.push(at);
  }
  return bones;
}

let material = null, users = 0;
function sharedMaterial() {
  if (!material) {
    material = new THREE.MeshLambertMaterial({vertexColors: true});
    material.name = "Street people";
    material.userData.shared = true;
  }
  users++;
  return material;
}

// Scratch objects for the pose, shared by every person (the update is synchronous).
const T = {
  qH: new THREE.Quaternion(), qS: new THREE.Quaternion(), qC: new THREE.Quaternion(), qA: new THREE.Quaternion(),
  qB: new THREE.Quaternion(), qI: new THREE.Quaternion(), e: new THREE.Euler(), a: V(), b: V(), c: V(), d: V(), k: V(),
  pole: V(), hip: V(), sh: V(), tgt: V(), look: V(),
};
const DOWNV = V(0, -1, 0), XAXIS = V(1, 0, 0);

// Two-bone IK in the space of `parentQ`: root joint at S, end target T, lengths l1 and l2, bend toward
// `pole`. Writes the two bones' local quaternions and returns the second bone's world quaternion in `out`.
function twoBone(upper, lower, parentQ, S, target, l1, l2, pole, out) {
  const d = T.d.copy(target).sub(S);
  let L = d.length();
  if (L < 1e-5) d.set(0, -1, 0), L = 1e-5;
  d.divideScalar(L);
  L = clamp(L, Math.abs(l1 - l2) + 1e-3, (l1 + l2) * 0.9995);
  const a = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const p = T.pole.copy(pole).addScaledVector(d, -pole.dot(d));
  if (p.lengthSq() < 1e-8) p.set(0, 0, 1).addScaledVector(d, -d.z);
  p.normalize();
  const knee = T.k.copy(S).addScaledVector(d, a).addScaledVector(p, h);
  const end = T.c.copy(S).addScaledVector(d, L);
  const dir1 = T.a.copy(knee).sub(S).normalize(), dir2 = T.b.copy(end).sub(knee).normalize();
  const w1 = T.qA.setFromUnitVectors(DOWNV, dir1);
  upper.quaternion.copy(T.qI.copy(parentQ).invert()).multiply(w1);
  const w2 = out.setFromUnitVectors(DOWNV, dir2);
  lower.quaternion.copy(T.qI.copy(w1).invert()).multiply(w2);
  return out;
}

class StreetPerson {
  constructor(kind, id, opts = {}) {
    if (!NPC_KINDS.includes(kind)) throw new RangeError("Unknown street person " + kind);
    const random = rng(kind + "/" + id);
    this.kind = kind;
    this.id = id;
    this.random = random;
    this.me = measure(random, kind);
    this.o = outfit(random, kind);
    this.style = opts.style || (random() < 0.7 ? "city" : "road");
    if (kind === "bike") this.fit = bikeFit(this.me, this.style);
    const m = new Mesher();
    buildPerson(m, this.me, this.o, kind);
    if (kind === "bike") buildBike(m, this.me, this.o, random, this.fit, this.style);
    const geometry = m.finish();
    const bones = skeleton(this.me, this.fit);
    this.bones = bones;
    const mesh = new THREE.SkinnedMesh(geometry, sharedMaterial());
    mesh.name = kind === "bike" ? "Cyclist" : kind === "run" ? "Runner" : "Person";
    mesh.add(bones[0]);
    bones[0].updateMatrixWorld(true);
    mesh.bind(new THREE.Skeleton(bones));
    mesh.castShadow = true;
    mesh.receiveShadow = false;
    mesh.frustumCulled = true;
    geometry.boundingSphere = new THREE.Sphere(V(0, 3, 0), kind === "bike" ? 4.2 : 4);
    mesh.boundingSphere = geometry.boundingSphere.clone();
    this.mesh = mesh;
    // The pivot turns the +Z-facing model to face three.js -Z, the forward of viewer/vehicles.js.
    const pivot = new THREE.Group();
    pivot.rotation.y = Math.PI;
    pivot.add(mesh);
    this.object = new THREE.Group();
    this.object.name = "Street " + kind;
    this.object.add(pivot);
    this.object.userData.kind = kind;
    this.object.userData.id = id;
    this.object.userData.npc = this;
    // State.
    this.phase = random();
    this.r = kind === "run" ? 1 : 0;
    this.m = 0;
    this.dist = 0;
    this.crank = random() * TAU;
    this.coast = 0;
    this.stop = 0;
    this.steer = 0;
    this.yaw = 0;
    this.pitch = 0;
    this.glance = {t: 1 + random() * 4, yaw: 0, pitch: 0};
    this.curious = random() < 0.65; // looks at the camera when it comes close
    this.lookRadius = opts.lookRadius ?? 24;
    this.update(0, {speed: 0});
  }

  /** Same arguments as poseActor: east and north ft, heading clockwise from north (radians), ground ft. */
  place(x, y, heading = 0, elevation = 0) {
    if (typeof x === "object") ({x, y, heading = 0, elevation = 0} = x);
    this.object.position.set(x, elevation + 0.014, -y);
    this.object.rotation.y = -heading;
    return this;
  }

  /** Advance the pose. speed in ft/s (sets the stride or the pedalling), look: a world Vector3 or null,
   *  steer: radians (positive turns left), lean: radians of roll on a bicycle. */
  update(dt, opts = {}) {
    const speed = Math.max(0, opts.speed ?? 0);
    dt = clamp(dt, 0, 0.1);
    if (this.kind === "bike") this.ride(dt, speed, opts);
    else this.walk(dt, speed);
    this.head(dt, opts.look ?? null);
    return this;
  }

  walk(dt, speed) {
    const me = this.me, s = me.s, bn = this.bones, o = this.o;
    const want = this.kind === "run" ? 1 : smooth(5.4, 7.8, speed);
    this.r += (want - this.r) * damp(3, dt);
    this.m += (smooth(0.05, 1.3, speed) - this.m) * damp(6, dt);
    const r = this.r, m = this.m, v = Math.max(speed, 0.8);
    const cycle = me.leg * lerp(clamp(1.25 + 0.13 * v, 1.55, 2.2), clamp(1.15 + 0.15 * v, 1.9, 3.3), r);
    this.phase = frac(this.phase + (speed * dt) / cycle);
    const beta = lerp(0.6, 0.37, r), S = beta * cycle * m, ph = this.phase;
    const lift = lerp(0.3, 1.05, r) * s;
    const fwd = side => Math.cos(TAU * (ph + LIMB[side].off)); // 1 when that leg is fully forward

    // Feet first: where each ankle is, how it is pitched, and whether it bears weight.
    const feet = {};
    for (const side of SIDES) {
      const t = frac(ph + LIMB[side].off);
      let z, y, pitch, c;
      const heelEnd = 0.13 * s * (1 - 0.5 * r) * m;
      if (t < beta) {
        const u = t / beta, hr = smooth(0.72, 1, u);
        z = S / 2 - S * u;
        y = heelEnd * hr;
        pitch = m * (-0.45 * hr * (1 - 0.3 * r) + 0.22 * (1 - r) * (1 - smooth(0, 0.16, u)));
        c = Math.min(1, u / 0.12, (1 - u) / 0.12);
      } else {
        const u = (t - beta) / (1 - beta);
        y = lift * m * Math.sin(Math.PI * Math.pow(u, 1 / (1 + 0.8 * r))) + heelEnd * (1 - smooth(0, 0.3, u));
        const e = Math.pow(u, 1 + 0.6 * r), ez = e * e * (3 - 2 * e);
        z = -S / 2 + S * ez;
        pitch = m * lerp(-0.45 * (1 - 0.3 * r), 0.22 * (1 - r), smooth(0.1, 1, u));
        c = 0;
      }
      const idle = 1 - m;
      z += (side < 0 ? 0.1 : -0.07) * s * idle;
      const x = side * lerp(me.hipX * 1.08, me.hipX * lerp(0.82, 0.5, r), m);
      feet[side] = {x, y: me.ankle + y, z, pitch, c, u: t < beta ? t / beta : 0};
    }

    // Hips: as high as the planted feet allow (the bob of a walk), lower and bouncing on a run.
    const top = me.hipY - s * (0.015 + 0.06 * r) * m + r * m * 0.1 * s;
    let hy = top;
    for (const side of SIDES) {
      const f = feet[side];
      if (f.c <= 0) continue;
      const dx = f.x - side * me.hipX, reach = 0.985 * me.leg;
      const req = f.y + Math.sqrt(Math.max(0, reach * reach - f.z * f.z - dx * dx)) - r * 0.09 * s * Math.sin(Math.PI * f.u);
      hy = Math.min(hy, lerp(top, Math.min(top, req), f.c));
    }
    const breath = Math.sin(performanceTime() * 1.6 + this.id) * 0.006 * s * (1 - m);
    const sway = -0.035 * s * m * (1 - 0.6 * r) * Math.cos(TAU * (ph - beta / 2));
    const shift = (1 - m) * 0.03 * s * Math.sin(performanceTime() * 0.35 + this.id * 1.7); // weight shift standing
    bn[B.hips].position.set(sway + shift, hy + breath, 0);
    const roll = -lerp(0.05, 0.035, r) * m * Math.cos(TAU * (ph - beta / 2)) - shift * 0.4;
    const pelvisYaw = lerp(0.07, 0.11, r) * m * fwd(-1);
    T.qH.setFromEuler(T.e.set(0.05 * r * m, pelvisYaw, roll, "YXZ"));
    bn[B.hips].quaternion.copy(T.qH);

    // Torso: lean, counter-twist of the shoulders, a level gaze.
    const lean = lerp(0.04, 0.2, r) * m + (o.phone ? 0.06 : 0) + 0.015;
    const chestYaw = -lerp(0.08, 0.17, r) * m * fwd(-1);
    bn[B.spine].quaternion.setFromEuler(T.e.set(lean * 0.55 - 0.05 * r * m, -pelvisYaw * 0.4, -roll * 0.5, "YXZ"));
    bn[B.chest].quaternion.setFromEuler(T.e.set(lean * 0.45 + 0.03 * r * m * Math.sin(2 * TAU * ph), chestYaw - pelvisYaw * 0.6, -roll * 0.3, "YXZ"));
    this.torsoPitch = lean;
    this.chestYaw = chestYaw;

    // Legs by IK, feet set level (or rolling through the step) in body space.
    const pole = T.tgt.set(0, 0.1, 1);
    for (const side of SIDES) {
      const L = LIMB[side], f = feet[side];
      const hip = T.hip.set(side * me.hipX, 0, 0).applyQuaternion(T.qH).add(bn[B.hips].position);
      const target = V(f.x, f.y, f.z);
      pole.set(side * 0.12, 0.1, 1);
      twoBone(bn[L.thigh], bn[L.shin], T.qH, hip, target, me.l1, me.l2, pole, T.qB);
      bn[L.foot].quaternion.copy(T.qI.copy(T.qB).invert()).multiply(T.qC.setFromAxisAngle(XAXIS, -f.pitch));
    }

    // Arms swing against the legs; a runner's are bent and pump.
    const chestPitch = lean;
    for (const side of SIDES) {
      const L = LIMB[side];
      if (o.phone && side === -1) {
        bn[L.arm].quaternion.setFromEuler(T.e.set(-0.42 - chestPitch, 0, side * 0.18, "XYZ"));
        bn[L.fore].quaternion.setFromEuler(T.e.set(-1.75, side * -0.35, 0, "YXZ"));
        continue;
      }
      const swing = lerp(0.3, 0.5, r) * m * fwd(-side) + lerp(0.04, -0.05, r) * m;
      const abd = side * (lerp(0.1, 0.05, r) + 0.04 * (me.w - 1) + 0.03 * (1 - m));
      bn[L.arm].quaternion.setFromEuler(T.e.set(-(swing + chestPitch * 0.85), side * 0.06 * r, abd, "XYZ"));
      const elbow = lerp(0.18, 1.35, r) * (0.5 + 0.5 * m) + lerp(0.22, 0.35, r) * m * Math.max(0, fwd(-side)) + 0.08;
      bn[L.fore].quaternion.setFromEuler(T.e.set(-elbow, -side * 0.25 * r, 0, "YXZ"));
    }
  }

  ride(dt, speed, opts) {
    const me = this.me, s = me.s, bn = this.bones, fit = this.fit, {R, bb, crank, pedalX} = BIKE;
    this.dist += speed * dt;
    bn[B.wheelR].rotation.x = this.dist / R;
    bn[B.wheelF].rotation.x = this.dist / R;
    this.stop += ((speed < 0.35 ? 1 : 0) - this.stop) * damp(2.5, dt);
    const stop = this.stop;
    // Pedal, with spells of coasting.
    this.coast -= dt;
    if (this.coast < -6) this.coast = 1 + this.random() * 2.5;
    if (speed > 0.4 && this.coast <= 0) this.crank += (speed * dt) / 15 * TAU;
    if (stop > 0.02) this.crank += wrap(-2.0 - this.crank) * damp(3, dt) * stop;
    const th = this.crank;
    bn[B.crank].rotation.x = th;
    bn[B.pedalL].rotation.x = -th;
    bn[B.pedalR].rotation.x = -th;
    this.steer += (clamp(opts.steer ?? 0, -0.5, 0.5) - this.steer) * damp(5, dt);
    bn[B.fork].rotation.y = this.steer;
    const roll = (opts.lean ?? 0) + 0.13 * stop;
    bn[B.base].rotation.z = roll;

    // Seat: on the saddle, or forward off it with a foot down when stopped.
    bn[B.hips].position.copy(fit.hips).add(T.a.set(0, -0.1 * s * stop, 0.42 * stop));
    const bob = (1 - stop) * Math.sin(th * 2);
    T.qH.setFromEuler(T.e.set(0.05, 0.03 * bob, 0.025 * Math.sin(th) * (1 - stop) - roll * 0.7, "YXZ"));
    bn[B.hips].quaternion.copy(T.qH);
    const lean = fit.lean * (1 - 0.45 * stop);
    bn[B.spine].quaternion.setFromEuler(T.e.set(lean * 0.55 - 0.05, -0.02 * bob, 0, "YXZ"));
    bn[B.chest].quaternion.setFromEuler(T.e.set(lean * 0.45, 0.015 * bob, 0, "YXZ"));
    this.torsoPitch = lean;
    this.chestYaw = 0;

    // Feet on the pedals; one foot to the ground when stopped.
    for (const side of SIDES) {
      const L = LIMB[side], k = side > 0 ? 1 : -1;
      const pedal = T.d.set(side * pedalX, bb.y - k * crank * Math.cos(th), bb.z - k * crank * Math.sin(th));
      const target = V(pedal.x, pedal.y + 0.24 * s, pedal.z - 0.13 * s);
      let pitch = -0.12 - 0.2 * Math.sin(th + (k > 0 ? 0 : Math.PI));
      if (side < 0 && stop > 0.001) {
        // The ground beside the bike, in the leaning bike's space.
        const g = T.a.set(-0.82 * s, me.ankle, 0.35).applyAxisAngle(V(0, 0, 1), -roll);
        target.lerp(g, smooth(0, 1, stop));
        pitch = lerp(pitch, 0, stop);
      }
      const hip = T.hip.set(side * me.hipX, 0, 0).applyQuaternion(T.qH).add(bn[B.hips].position);
      twoBone(bn[L.thigh], bn[L.shin], T.qH, hip, target, me.l1, me.l2, V(side * 0.18, 0.3, 1), T.qB);
      bn[L.foot].quaternion.copy(T.qI.copy(T.qB).invert()).multiply(T.qC.setFromAxisAngle(XAXIS, -pitch));
    }

    // Hands on the grips, which turn with the fork.
    T.qS.copy(T.qH).multiply(bn[B.spine].quaternion);
    T.qC.copy(T.qS).multiply(bn[B.chest].quaternion);
    const spineAt = V().copy(bn[B.spine].position).applyQuaternion(T.qH).add(bn[B.hips].position);
    const chestAt = V().copy(bn[B.chest].position).applyQuaternion(T.qS).add(spineAt);
    const qChest = T.qC.clone();
    for (const side of SIDES) {
      const L = LIMB[side];
      const sh = V().copy(bn[L.arm].position).applyQuaternion(qChest).add(chestAt);
      const grip = V(side * fit.grip.x, fit.grip.y, fit.grip.z).applyAxisAngle(V(0, 1, 0), this.steer).add(fit.fork);
      twoBone(bn[L.arm], bn[L.fore], qChest, sh, grip, me.ua, me.reach, V(side * 0.7, -0.4, -0.5), T.qB);
    }
  }

  // The head turns to a target in reach and in front, and glances about otherwise.
  head(dt, look) {
    const s = this.me.s, bn = this.bones;
    let yaw = 0, pitch = 0;
    if (this.glance) {
      this.glance.t -= dt;
      if (this.glance.t <= 0) {
        const away = this.glance.yaw === 0 && this.random() < 0.7;
        this.glance.yaw = away ? (this.random() - 0.5) * (this.kind === "stand" ? 1.6 : 1.0) : 0;
        this.glance.pitch = away ? (this.random() - 0.6) * 0.3 : 0;
        this.glance.t = away ? 0.8 + this.random() * 1.6 : 2 + this.random() * 5;
      }
      yaw = this.glance.yaw;
      pitch = this.glance.pitch;
    }
    if (this.o.phone) pitch = -0.55;
    if (look && this.curious && dt > 0) {
      this.mesh.updateWorldMatrix(true, false);
      const p = this.mesh.worldToLocal(T.look.copy(look));
      const hy = this.me.headY + 0.3 * s, d = Math.hypot(p.x, p.z);
      const ly = Math.atan2(p.x, p.z);
      if (d < this.lookRadius && d > 1.5 && Math.abs(ly) < 1.75) {
        yaw = clamp(ly, -1.25, 1.25);
        pitch = clamp(Math.atan2(p.y - hy, d), -0.5, 0.45);
      }
    }
    const k = dt > 0 ? damp(3.5, dt) : 1;
    this.yaw += (yaw - this.yaw) * k;
    this.pitch += (pitch - this.pitch) * k;
    const rel = this.yaw - (this.chestYaw || 0), lvl = -(this.torsoPitch || 0);
    bn[B.neck].quaternion.setFromEuler(T.e.set(-this.pitch * 0.35 + lvl * 0.45, rel * 0.35, 0, "YXZ"));
    bn[B.head].quaternion.setFromEuler(T.e.set(-this.pitch * 0.65 + lvl * 0.5, rel * 0.65, 0, "YXZ"));
  }

  dispose() {
    this.object.removeFromParent();
    this.mesh.skeleton.dispose();
    this.mesh.geometry.dispose();
    if (--users === 0 && material) {
      material.dispose();
      material = null;
    }
  }
}

let clock0 = 0;
function performanceTime() {
  const now = typeof performance !== "undefined" ? performance.now() / 1000 : Date.now() / 1000;
  if (!clock0) clock0 = now;
  return now - clock0;
}

/** Make one person. kind: "walk", "run", "bike" or "stand"; the same id gives the same person.
 *  opts.style for a bicycle: "city" (upright) or "road" (lower bars); opts.lookRadius in ft. */
export function createNPC(kind, id = 0, opts = {}) {
  return new StreetPerson(kind, id, opts);
}
export {StreetPerson};
