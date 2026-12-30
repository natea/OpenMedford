// node --test viewer/retarget.test.mjs
// The retargeting maths (retarget.mjs), on made-up skeletons and on the files it is used for: the Medford
// Walk's Rocketbox avatars and the animation library's clips (medford/walk/avatars).
import test from "node:test";
import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {dirname, resolve} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";
import {BIPED_FROM_LIBRARY, fit, hipsTrack, pose, qangle, qbetween, qinv, qmul, qnorm, qrot, qslerp, qyaw, retarget, sameFit,
  strideSpeed} from "./retarget.mjs";
import {accessor, readGlb} from "../medford/walk/avatars/glb.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const avatars = resolve(here, "../medford/walk/avatars");
const near = (a, b, tol = 1e-6) => a.every((v, i) => Math.abs(v - b[i]) <= tol);

test("quaternion helpers: products, inverses, turns and the shortest arc", () => {
  const q = qyaw(Math.PI / 2);
  assert.ok(near(qrot(q, [0, 0, 1]), [1, 0, 0]), "a quarter turn about y carries +z to +x");
  assert.ok(near(qmul(q, qinv(q)), [0, 0, 0, 1]), "a turn times its inverse is no turn");
  assert.ok(near(qrot(qbetween([1, 0, 0], [0, 1, 0]), [1, 0, 0]), [0, 1, 0]), "qbetween carries a onto b");
  assert.ok(near(qrot(qbetween([0, 1, 0], [0, -1, 0]), [0, 1, 0]), [0, -1, 0]), "even when they are opposite");
  assert.ok(Math.abs(qangle(qyaw(0.3), qyaw(1.1)) - 0.8) < 1e-9);
  assert.ok(qangle(qslerp(qyaw(0), qyaw(2), 0.25), qyaw(0.5)) < 1e-6, "slerp is even along the arc");
  const n = qnorm([0, 0, 0, 2]);
  assert.deepEqual(n, [0, 0, 0, 1]);
});

test("pose: world places and turns come down the chain", () => {
  const s = {names: ["a", "b", "c"], parents: [-1, 0, 1], positions: [[0, 1, 0], [0, 1, 0], [0, 0, 1]],
    rotations: [qyaw(Math.PI / 2), [0, 0, 0, 1], [0, 0, 0, 1]]};
  const w = pose(s);
  assert.ok(near(w.p[1], [0, 2, 0]));
  assert.ok(near(w.p[2], [1, 2, 0]), "the grandchild's +z offset is turned to +x by the root");
  assert.ok(near(w.q[2], qyaw(Math.PI / 2)));
});

function skeleton(json) {
  const order = [], parents = new Map();
  json.nodes.forEach((n, i) => (n.children || []).forEach(c => parents.set(c, i)));
  const visit = i => { order.push(i); (json.nodes[i].children || []).forEach(visit); };
  json.scenes[json.scene || 0].nodes.forEach(visit);
  const at = new Map(order.map((i, k) => [i, k]));
  return {names: order.map(i => json.nodes[i].name), parents: order.map(i => (parents.has(i) ? at.get(parents.get(i)) : -1)),
    positions: order.map(i => json.nodes[i].translation || [0, 0, 0]), rotations: order.map(i => json.nodes[i].rotation || [0, 0, 0, 1])};
}
function clips(g) {
  return g.json.animations.map(a => {
    const c = {name: a.name, duration: 0, rotations: new Map(), hips: null};
    for (const ch of a.channels) {
      const s = a.samplers[ch.sampler], times = accessor(g, s.input).values, values = accessor(g, s.output).values;
      c.duration = Math.max(c.duration, times[times.length - 1]);
      if (ch.target.path === "rotation") c.rotations.set(g.json.nodes[ch.target.node].name, {times, values});
      else c.hips = {times, values};
    }
    return c;
  });
}

// The built files are meshopt-compressed (gltfpack); three's decoder, from viewer/node_modules, opens them.
const decoder = resolve(here, "node_modules/three/examples/jsm/libs/meshopt_decoder.module.js");
const built = existsSync(resolve(avatars, "street-moves.glb")) && existsSync(decoder);
async function inflate(g) {
  const {MeshoptDecoder} = await import(pathToFileURL(decoder).href);
  await MeshoptDecoder.ready;
  const packed = g.json.bufferViews.map(v => v.extensions && v.extensions.EXT_meshopt_compression);
  if (!packed.some(Boolean)) return g;
  const out = new Uint8Array(g.json.buffers.reduce((n, b) => Math.max(n, b.byteLength), 0));
  g.json.bufferViews.forEach((v, i) => {
    const m = packed[i];
    if (!m) return out.set(g.bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength), v.byteOffset || 0);
    MeshoptDecoder.decodeGltfBuffer(out.subarray(v.byteOffset || 0, (v.byteOffset || 0) + m.count * m.byteStride), m.count, m.byteStride,
      g.bin.subarray(m.byteOffset || 0, (m.byteOffset || 0) + m.byteLength), m.mode, m.filter || "NONE");
    v.byteStride = v.byteStride || undefined;
  });
  return {json: g.json, bin: Buffer.from(out.buffer)};
}
test("the library's clips fit the Rocketbox rig: every mapped joint, upright, feet at walking pace", {skip: !built}, async () => {
  const lib = await inflate(readGlb(resolve(avatars, "street-moves.glb"))), source = skeleton(lib.json), all = clips(lib);
  const clip = name => all.find(c => c.name === name);
  const adult = skeleton(readGlb(resolve(avatars, "female_adult_01.glb")).json);
  const child = skeleton(readGlb(resolve(avatars, "male_child_01.glb")).json);
  const fa = fit(source, adult), fc = fit(source, child);
  for (const [f, who] of [[fa, adult], [fc, child]]) {
    assert.equal(f.joints.length, Object.keys(BIPED_FROM_LIBRARY).length, "every mapped joint is on both rigs");
    for (const j of f.joints) assert.ok(who.names[j.target].startsWith("Bip01 "), who.names[j.target]);
  }
  assert.ok(fa.ratio > 0.8 && fa.ratio < 1.25, "an adult's legs are about the library's, " + fa.ratio);
  assert.ok(fc.ratio < fa.ratio * 0.85, "a child's are shorter, " + fc.ratio);
  assert.equal(sameFit(fa, fa), true);
  assert.equal(sameFit(fa, fc), false, "a child does not share an adult's tracks");

  // Ground speed of the planted foot: the walk is a walk, and each faster gait is faster.
  const speeds = ["Walk_Loop", "Jog_Fwd_Loop", "Sprint_Loop"].map(n => strideSpeed(source, fa, clip(n)));
  assert.ok(speeds[0] > 0.7 && speeds[0] < 1.6, "walk m/s " + speeds[0]);
  assert.ok(speeds[1] > speeds[0] * 2 && speeds[2] > speeds[1], speeds.join(" "));

  const walk = retarget(source, adult, fa, clip("Walk_Loop"));
  assert.ok(walk.times.length > 10 && walk.rotations.length >= fa.joints.length - 1);
  for (const t of walk.rotations) {
    assert.equal(t.values.length, walk.times.length * 4, t.name);
    for (let i = 0; i < t.values.length; i += 4)
      assert.ok(Math.abs(Math.hypot(t.values[i], t.values[i + 1], t.values[i + 2], t.values[i + 3]) - 1) < 1e-3, t.name + " is a unit turn");
  }
  // The hips stay near their rest height (no one sinks or floats) and do not travel: the Walk moves the person.
  const hips = hipsTrack(adult, fa, walk.travel), rest = adult.positions[fa.hips.target];
  for (let i = 0; i < hips.length; i += 3) {
    assert.ok(Math.abs(hips[i + 1] - rest[1]) < 0.12 || Math.abs(hips[i + 2] - rest[2]) < 0.12, "hips near rest height at frame " + i / 3);
    assert.ok(Math.hypot(hips[i] - rest[0], hips[i + 1] - rest[1], hips[i + 2] - rest[2]) < 0.25, "hips stay in place at frame " + i / 3);
  }
});

test("armsIn lowers the arms to the sides and openHands uncurls the fingers, leaving the legs alone", {skip: !built}, async () => {
  const lib = await inflate(readGlb(resolve(avatars, "street-moves.glb"))), source = skeleton(lib.json);
  const walk = clips(lib).find(c => c.name === "Walk_Loop");
  const target = skeleton((await inflate(readGlb(resolve(avatars, "male_adult_01.glb")))).json), fitting = fit(source, target);
  const at = n => target.names.indexOf(n);
  // Per frame: how far the left wrist is outside the left shoulder, and how far the index finger is from its rest.
  const measure = fitted => {
    let out = 0, curl = 0;
    const n = fitted.times.length, track = name => fitted.rotations.find(t => t.name === name).values;
    for (let f = 0; f < n; f++) {
      const rot = target.rotations.slice();
      for (const t of fitted.rotations) rot[at(t.name)] = Array.from(t.values.slice(f * 4, f * 4 + 4));
      const w = pose(target, rot), d = w.p[at("Bip01 L Hand")].map((v, i) => v - w.p[at("Bip01 L UpperArm")][i]);
      out += (d[0] * fitting.left[0] + d[2] * fitting.left[2]) / n;
      curl += qangle(Array.from(track("Bip01 L Finger11").slice(f * 4, f * 4 + 4)), target.rotations[at("Bip01 L Finger11")]) / n;
    }
    return {out, curl, thigh: Array.from(track("Bip01 L Thigh"))};
  };
  const made = measure(retarget(source, target, fitting, walk)), eased = measure(retarget(source, target, fitting, walk, 30, {armsIn: 0.17, openHands: 0.6}));
  assert.ok(made.out > 0.08, "as made, the wrist swings well outside the shoulder: " + made.out.toFixed(3));
  assert.ok(eased.out < made.out - 0.06 && eased.out > -0.03, "eased, it hangs under it: " + eased.out.toFixed(3));
  assert.ok(eased.curl < made.curl * 0.6, "the fingers are nearer an open hand");
  assert.deepEqual(eased.thigh, made.thigh, "the legs are untouched");
});
