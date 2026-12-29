// Motorcycles, mopeds and stand-up scooters for the Medford Walk street life, each with its rider, drawn
// in the plain vertex-coloured style of the viewer/vehicles.js bicycle. Illustration only: no machine,
// colour or rider is a record of a real one, and none carries a maker's name or a plate number.
//
// createRider(THREE, kind, seed, material) gives {object, pose(x, y, heading, elevation, travelledFt)}.
// Geometry is in feet, facing -Z, and is shared by every rider of the same kind and seed variant
// (userData.keep marks it, so the street life does not dispose it when one rider leaves).

/** Length and half width (ft) the street life gives each kind, and its wheels: [forward ft, radius ft, width ft]. */
export const RIDES = {
  motorcycle: {len: 7.2, halfW: 1.3, wheels: [[2.35, 1.0, 0.4], [-2.35, 1.0, 0.46]]},
  moped: {len: 6, halfW: 1.2, wheels: [[2.05, 0.6, 0.36], [-2.05, 0.6, 0.36]]},
  kick: {len: 3.8, halfW: 0.9, wheels: [[1.45, 0.35, 0.16], [-1.3, 0.35, 0.16]]},
};
/** Seed variants of each kind: paint, clothes and helmet repeat after this many. */
export const VARIANTS = 6;

const DARK = 0x202a30, TYRE = 0x202127, STEEL = 0x7a8283, BRIGHT = 0xdce1da, RED = 0xb53428, LENS = 0xffefca;
const PAINT = {
  motorcycle: [0x1b1d21, 0x832e31, 0x305877, 0x2c333a, 0x274f4a, 0xa54b39],
  moped: [0xd8dbd7, 0x9fc3b8, 0xc24432, 0xe3c66b, 0x305877, 0x8a999d],
  kick: [0x2c333a, 0x7a8283, 0x2e6768, 0x2c333a, 0xc24432, 0x7a8283],
};
const SKIN = [0xb6744f, 0xe0a579, 0x8c573f, 0x704632, 0xd08c60, 0xf0c29a];
const HAIR = [0x362a25, 0x292426, 0xa77143, 0x464447, 0x593b27, 0x918979];
const JACKET = [0x2c333a, 0xbe573b, 0x315868, 0x486148, 0xd19730, 0x754831];
const TROUSERS = [0x354656, 0x25313e, 0x594e49, 0x254963, 0x514b45, 0x695d50];
const HELMET = [0x1b1d21, 0xdce1da, 0xb53428, 0x1b1d21, 0xd19730, 0x305877];

/** Collects coloured primitives into one geometry. Points are [right, up, forward] in feet. */
function builder(THREE) {
  const position = [], normal = [], color = [], tint = new THREE.Color();
  const at = p => new THREE.Vector3(p[0], p[1], -p[2]);
  function add(geometry, matrix, hex) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.applyMatrix4(matrix);
    const p = g.getAttribute("position"), n = g.getAttribute("normal");
    tint.set(hex);
    for (let i = 0; i < p.count; i++) {
      position.push(p.getX(i), p.getY(i), p.getZ(i));
      normal.push(n.getX(i), n.getY(i), n.getZ(i));
      color.push(tint.r, tint.g, tint.b);
    }
    geometry.dispose();
    if (g !== geometry) g.dispose();
  }
  const up = new THREE.Vector3(0, 1, 0);
  return {
    /** A round bar from a to b, radius r0 at a and r1 at b, `wide` times as broad across the vehicle. */
    tube(a, b, r0, hex, r1 = r0, wide = 1, segments = 8) {
      const p = at(a), q = at(b), d = q.clone().sub(p), length = d.length();
      const m = new THREE.Matrix4().compose(p.add(q).multiplyScalar(0.5),
        new THREE.Quaternion().setFromUnitVectors(up, d.normalize()), new THREE.Vector3(wide, 1, 1));
      add(new THREE.CylinderGeometry(r1, r0, length, segments), m, hex);
    },
    /** A box of size [across, high, long] centred at c, pitched nose-up by `pitch` radians. */
    box(c, size, hex, pitch = 0) {
      const m = new THREE.Matrix4().compose(at(c), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), pitch),
        new THREE.Vector3(1, 1, 1));
      add(new THREE.BoxGeometry(size[0], size[1], size[2]), m, hex);
    },
    /** An ellipsoid of radii [across, high, long] centred at c. */
    ball(c, radii, hex) {
      const r = typeof radii === "number" ? [radii, radii, radii] : radii;
      add(new THREE.SphereGeometry(1, 10, 8), new THREE.Matrix4().compose(at(c), new THREE.Quaternion(), new THREE.Vector3(r[0], r[1], r[2])), hex);
    },
    /** A disc on the axle line: radius r, width w, centred at c. */
    disc(c, r, w, hex, segments = 16) {
      const m = new THREE.Matrix4().compose(at(c), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2),
        new THREE.Vector3(1, 1, 1));
      add(new THREE.CylinderGeometry(r, r, w, segments), m, hex);
    },
    finish() {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
      g.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(color, 3));
      g.computeBoundingSphere();
      g.computeBoundingBox();
      return g;
    },
  };
}

/** A wheel about its own centre: tyre, rim and spokes that show it turning. */
function wheel(THREE, r, w) {
  const b = builder(THREE);
  b.disc([0, 0, 0], r, w, TYRE);
  b.disc([0, 0, 0], r * 0.68, w + 0.03, STEEL, 12);
  b.disc([0, 0, 0], r * 0.2, w + 0.12, DARK, 8);
  for (let k = 0; k < 3; k++) b.box([0, 0, 0], [w + 0.06, r * 1.3, r * 0.14], DARK, (k * Math.PI) / 3);
  return b.finish();
}

/**
 * A rider from joint positions: `hip` and `chest` are the ends of the spine, each arm is [elbow, hand]
 * and each leg [knee, ankle] for the right side then the left (x mirrored for the left).
 */
function figure(b, v, {hip, chest, arms, legs, helmet, pack}) {
  const skin = SKIN[v % SKIN.length], coat = JACKET[(v * 5 + 1) % JACKET.length], legsColor = TROUSERS[(v * 3) % TROUSERS.length];
  const lean = [0, chest[1] - hip[1], chest[2] - hip[2]], l = Math.hypot(lean[1], lean[2]);
  const along = k => [0, chest[1] + (lean[1] / l) * k, chest[2] + (lean[2] / l) * k];
  b.tube(hip, chest, 0.36, coat, 0.4, 1.3);
  b.ball(along(0.02), [0.56, 0.2, 0.34], coat);
  b.tube(along(0.05), along(0.34), 0.15, skin);
  const head = along(0.62);
  b.ball(head, [0.29, 0.36, 0.33], skin);
  if (helmet) {
    // A full helmet closes over the face; an open one sits above the brow.
    if (helmet === "full") b.ball([head[0], head[1] + 0.06, head[2] - 0.03], [0.4, 0.4, 0.44], HELMET[v % HELMET.length]);
    else b.ball([head[0], head[1] + 0.17, head[2] - 0.1], [0.38, 0.3, 0.41], HELMET[v % HELMET.length]);
    if (helmet === "full") b.box([0, head[1] + 0.03, head[2] + 0.3], [0.5, 0.2, 0.26], DARK);
  } else b.ball([head[0], head[1] + 0.1, head[2] - 0.07], [0.32, 0.33, 0.34], HAIR[v % HAIR.length]);
  if (pack) b.box([0, (hip[1] + chest[1]) / 2 + 0.1, (hip[2] + chest[2]) / 2 - 0.48], [0.75, 1.05, 0.4], pack);
  for (const s of [1, -1]) {
    const k = s > 0 ? 0 : 1, m = p => [p[0] * s, p[1], p[2]];
    const shoulder = [0.56 * s, chest[1] - 0.06, chest[2]], [elbow, hand] = arms[k % arms.length].map(m);
    b.tube(shoulder, elbow, 0.17, coat, 0.14);
    b.tube(elbow, hand, 0.14, coat, 0.1);
    b.ball(hand, 0.13, helmet === "full" ? DARK : skin);
    const top = [0.27 * s, hip[1], hip[2]], [knee, ankle] = legs[k % legs.length].map(m);
    b.tube(top, knee, 0.22, legsColor, 0.16);
    b.tube(knee, ankle, 0.16, legsColor, 0.11);
    b.ball(knee, 0.16, legsColor);
    b.box([ankle[0], ankle[1] - 0.14, ankle[2] + 0.16], [0.3, 0.22, 0.8], DARK);
  }
}

const BUILD = {
  motorcycle(b, v) {
    const paint = PAINT.motorcycle[v];
    b.box([0, 1.4, 0.15], [0.9, 0.95, 1.35], DARK);
    b.box([0, 1.55, 0.2], [1.05, 0.5, 0.8], STEEL);
    b.tube([0, 3.0, 1.45], [0, 2.3, -0.6], 0.09, DARK);
    b.tube([0, 2.95, 1.45], [0, 1.2, 0.95], 0.08, DARK);
    b.ball([0, 2.76, 0.55], [0.5, 0.4, 0.88], paint);
    b.box([0, 2.18, -0.65], [0.84, 0.5, 0.95], paint);
    b.box([0, 2.58, -0.8], [0.78, 0.24, 1.75], DARK);
    b.box([0, 2.25, -2.2], [0.5, 0.12, 1.2], paint, 0.12);
    b.box([0, 2.36, -2.84], [0.3, 0.15, 0.08], RED);
    b.box([0, 1.95, -2.9], [0.5, 0.3, 0.04], BRIGHT, -0.2);
    b.box([0, 2.08, 2.35], [0.46, 0.08, 1.1], paint);
    for (const s of [1, -1]) {
      b.tube([0.27 * s, 3.25, 1.45], [0.27 * s, 1.0, 2.35], 0.075, STEEL);
      b.tube([0.3 * s, 1.25, -0.5], [0.3 * s, 1.0, -2.35], 0.07, DARK);
      b.tube([0.36 * s, 2.3, -1.4], [0.33 * s, 1.1, -2.2], 0.055, STEEL);
      b.tube([0.85 * s, 3.5, 1.28], [1.05 * s, 3.52, 1.2], 0.075, DARK);
      b.tube([0.7 * s, 3.5, 1.3], [0.9 * s, 4.05, 1.2], 0.03, DARK);
      b.box([0.92 * s, 4.1, 1.2], [0.34, 0.2, 0.05], DARK);
    }
    b.tube([0, 3.2, 1.5], [0, 3.5, 1.3], 0.06, STEEL);
    b.tube([-0.9, 3.5, 1.3], [0.9, 3.5, 1.3], 0.05, STEEL);
    b.ball([0, 2.98, 1.86], [0.26, 0.26, 0.2], LENS);
    b.box([0, 2.98, 1.74], [0.5, 0.46, 0.2], DARK);
    b.tube([0.46, 1.0, 0.5], [0.52, 1.2, -2.7], 0.11, STEEL, 0.14);
    b.tube([-0.72, 1.25, 0.42], [0.72, 1.25, 0.42], 0.05, DARK);
    figure(b, v, {hip: [0, 2.9, -0.55], chest: [0, 4.26, -0.06], helmet: "full",
      arms: [[[0.7, 3.72, 0.62], [0.88, 3.56, 1.26]]], legs: [[[0.55, 2.72, 0.82], [0.55, 1.5, 0.3]]]});
  },
  moped(b, v) {
    const paint = PAINT.moped[v];
    b.box([0, 0.78, 0.3], [1.0, 0.15, 1.9], DARK);
    b.box([0, 0.72, 0.3], [0.7, 0.2, 2.6], paint);
    b.box([0, 1.95, 1.62], [1.15, 2.1, 0.12], paint, 0.2);
    b.tube([0, 0.9, 2.02], [0, 3.3, 1.48], 0.09, STEEL);
    b.tube([0.24, 0.6, 2.05], [0.2, 1.6, 1.84], 0.06, STEEL);
    b.ball([0, 0.98, 2.05], [0.3, 0.34, 0.74], paint);
    b.box([0, 3.35, 1.46], [0.75, 0.32, 0.42], paint);
    b.ball([0, 3.36, 1.68], [0.19, 0.19, 0.12], LENS);
    b.tube([-0.95, 3.42, 1.38], [0.95, 3.42, 1.38], 0.05, STEEL);
    for (const s of [1, -1]) {
      b.tube([0.72 * s, 3.42, 1.38], [1.0 * s, 3.42, 1.36], 0.075, DARK);
      b.tube([0.6 * s, 3.45, 1.4], [0.85 * s, 4.0, 1.3], 0.03, DARK);
      b.ball([0.87 * s, 4.05, 1.3], [0.16, 0.12, 0.04], DARK);
    }
    b.ball([0, 1.45, -1.5], [0.58, 0.64, 1.32], paint);
    b.box([0, 1.95, -1.1], [0.7, 0.6, 1.7], paint);
    b.box([0, 2.32, -1.05], [0.82, 0.24, 1.9], DARK);
    b.box([0, 1.8, -2.88], [0.3, 0.16, 0.1], RED);
    b.box([0, 1.4, -2.94], [0.5, 0.3, 0.04], BRIGHT, -0.15);
    // One in three carries a delivery box behind the seat.
    if (v % 3 === 0) {
      b.box([0, 2.5, -2.45], [0.8, 0.08, 0.9], STEEL);
      b.box([0, 3.0, -2.5], [0.95, 0.9, 0.95], v % 2 ? 0x2c333a : 0xd8dbd7);
    }
    figure(b, v, {hip: [0, 2.7, -0.75], chest: [0, 4.14, -0.62], helmet: "open",
      arms: [[[0.7, 3.42, 0.2], [0.86, 3.5, 1.3]]], legs: [[[0.4, 2.42, 0.6], [0.4, 1.12, 0.82]]]});
  },
  kick(b, v) {
    const paint = PAINT.kick[v];
    b.box([0, 0.44, -0.05], [0.52, 0.14, 2.1], DARK);
    b.box([0, 0.52, -0.05], [0.46, 0.03, 1.9], 0x3a4046);
    b.tube([0, 0.5, 1.32], [0, 3.32, 1.05], 0.075, paint);
    b.tube([0, 0.36, 1.45], [0, 0.75, 1.3], 0.07, paint);
    b.tube([-0.75, 3.32, 1.05], [0.75, 3.32, 1.05], 0.05, STEEL);
    for (const s of [1, -1]) b.tube([0.5 * s, 3.32, 1.05], [0.8 * s, 3.32, 1.05], 0.07, DARK);
    b.box([0, 3.05, 1.16], [0.14, 0.14, 0.1], LENS);
    b.box([0, 0.74, -1.3], [0.24, 0.05, 0.72], paint, 0.1);
    b.box([0, 0.72, -1.68], [0.16, 0.1, 0.05], RED);
    const helmet = v % 2 ? "open" : null;
    // One foot ahead of the other on the deck.
    figure(b, v, {hip: [0, 3.36, -0.12], chest: [0, 4.8, 0.03], helmet, pack: v % 3 === 1 ? 0x354656 : null,
      arms: [[[0.66, 3.9, 0.3], [0.7, 3.42, 1.0]]],
      legs: [[[0.22, 2.02, 0.0], [0.12, 0.74, -0.62]], [[0.2, 2.02, 0.32], [0.1, 0.74, 0.14]]]});
  },
};

const shared = new WeakMap();
function parts(THREE, kind, variant) {
  if (!shared.has(THREE)) shared.set(THREE, new Map());
  const cache = shared.get(THREE), key = kind + ":" + variant;
  if (!cache.has(key)) {
    const b = builder(THREE);
    BUILD[kind](b, variant);
    cache.set(key, b.finish());
  }
  const wheels = RIDES[kind].wheels.map(([, r, w]) => {
    const k = "wheel:" + r + ":" + w;
    if (!cache.has(k)) cache.set(k, wheel(THREE, r, w));
    return cache.get(k);
  });
  return {body: cache.get(key), wheels};
}

/** One rider on a motorcycle, moped or stand-up scooter (`kind`), drawn with `material` (vertex colours). */
export function createRider(THREE, kind, seed, material) {
  if (!Object.hasOwn(RIDES, kind)) throw new RangeError("Unknown rider " + kind);
  const variant = Math.abs(Math.floor(seed)) % VARIANTS, {body, wheels} = parts(THREE, kind, variant);
  const object = new THREE.Group();
  object.name = "Street " + kind;
  object.userData.kind = kind;
  const mesh = new THREE.Mesh(body, material);
  mesh.name = kind;
  mesh.userData.keep = true;
  object.add(mesh);
  const turning = RIDES[kind].wheels.map(([forward, r], i) => {
    const w = new THREE.Mesh(wheels[i], material);
    w.name = kind + " wheel";
    w.userData.keep = true;
    w.position.set(0, r, -forward);
    object.add(w);
    return [w, r];
  });
  return {
    object,
    pose(x, y, heading, elevation, travelled) {
      object.position.set(x, elevation + 0.014, -y);
      object.rotation.y = -heading;
      for (const [w, r] of turning) w.rotation.x = -travelled / r;
    },
  };
}
