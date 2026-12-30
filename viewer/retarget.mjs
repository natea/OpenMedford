// Fit an animation made on one humanoid skeleton to another: here the clips of Quaternius' Universal
// Animation Library onto the 3ds Max Biped rig of the Microsoft Rocketbox avatars. Plain arrays, no three.js,
// so it runs the same in the page and in node tests.
//
// The method works in world space, bone by bone. For a source bone turned from its rest by D(t) (a world
// rotation), the matching target bone is turned by the same D(t) from where it would be if the target stood
// in the source's rest pose. That "as if" pose is found per bone: arms, legs and fingers are swung until
// they point the way the source's do at rest (the library rests with arms level, the avatars with arms
// lowered); hands are matched as whole frames; feet only by how far the toes turn out; the hips, spine, neck,
// head and collar bones are taken as already matching (both rigs rest standing upright), because there the
// joints only sit in different places. The hips also carry the movement, scaled by leg length, so a child
// takes a child's steps. Nothing is solved against the ground afterwards: feet can float or sink a little.
//
// A skeleton is {names, parents, positions, rotations}: per joint its name, its parent's index (-1 for a
// root, parents listed before children), and its rest position [x, y, z] and rotation [x, y, z, w] in the
// parent. A clip is {name, duration, rotations: Map(name -> {times, values}), hips: {times, values}}, with
// positions in the source's units. Both skeletons are y up and stand on y = 0.

/** Which library bone drives each avatar bone. */
export const BIPED_FROM_LIBRARY = (() => {
  const map = {
    "Bip01 Pelvis": "pelvis", "Bip01 Spine": "spine_01", "Bip01 Spine1": "spine_02", "Bip01 Spine2": "spine_03",
    "Bip01 Neck": "neck_01", "Bip01 Head": "Head",
  };
  const fingers = ["thumb", "index", "middle", "ring", "pinky"];
  for (const [S, s] of [["L", "l"], ["R", "r"]]) {
    Object.assign(map, {
      [`Bip01 ${S} Clavicle`]: `clavicle_${s}`, [`Bip01 ${S} UpperArm`]: `upperarm_${s}`, [`Bip01 ${S} Forearm`]: `lowerarm_${s}`,
      [`Bip01 ${S} Hand`]: `hand_${s}`, [`Bip01 ${S} Thigh`]: `thigh_${s}`, [`Bip01 ${S} Calf`]: `calf_${s}`,
      [`Bip01 ${S} Foot`]: `foot_${s}`, [`Bip01 ${S} Toe0`]: `ball_${s}`,
    });
    fingers.forEach((f, i) => {
      map[`Bip01 ${S} Finger${i}`] = `${f}_01_${s}`;
      map[`Bip01 ${S} Finger${i}1`] = `${f}_02_${s}`;
      map[`Bip01 ${S} Finger${i}2`] = `${f}_03_${s}`;
    });
  }
  return map;
})();

// How each avatar bone's rest is matched to the library's (see the top of the file). `to` and `from` name
// the joint a limb points at; a last finger joint has none and points on from the joint before it.
function rule(name) {
  if (/ (UpperArm|Forearm|Thigh|Calf)$/.test(name)) return "aim";
  if (/ Finger\d+$/.test(name)) return "aim";
  if (/ Hand$/.test(name)) return "frame";
  if (/ (Foot|Toe0)$/.test(name)) return "yaw";
  return "same";
}

// ---------- quaternions and vectors as arrays ----------

export const qmul = (a, b) => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
];
export const qinv = q => [-q[0], -q[1], -q[2], q[3]];
export function qnorm(q) {
  const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
  return [q[0] / l, q[1] / l, q[2] / l, q[3] / l];
}
export function qrot(q, v) {
  const [x, y, z, w] = q;
  const tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]);
  return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx];
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function unit(a) {
  const l = Math.hypot(a[0], a[1], a[2]);
  return l > 1e-9 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 0, 0];
}
/** The shortest turn taking unit vector a to unit vector b. */
export function qbetween(a, b) {
  const d = dot(a, b);
  if (d < -0.999999) {
    const side = unit(cross(Math.abs(a[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], a));
    return [side[0], side[1], side[2], 0];
  }
  const c = cross(a, b);
  return qnorm([c[0], c[1], c[2], 1 + d]);
}
/** A turn about the y axis. */
export const qyaw = angle => [0, Math.sin(angle / 2), 0, Math.cos(angle / 2)];
/** The rotation whose columns are the unit vectors x, y, z. */
export function qbasis(x, y, z) {
  const m00 = x[0], m10 = x[1], m20 = x[2], m01 = y[0], m11 = y[1], m21 = y[2], m02 = z[0], m12 = z[1], m22 = z[2];
  const trace = m00 + m11 + m22;
  let q;
  if (trace > 0) {
    const s = 0.5 / Math.sqrt(trace + 1);
    q = [(m21 - m12) * s, (m02 - m20) * s, (m10 - m01) * s, 0.25 / s];
  } else if (m00 > m11 && m00 > m22) {
    const s = 2 * Math.sqrt(1 + m00 - m11 - m22);
    q = [0.25 * s, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s];
  } else if (m11 > m22) {
    const s = 2 * Math.sqrt(1 + m11 - m00 - m22);
    q = [(m01 + m10) / s, 0.25 * s, (m12 + m21) / s, (m02 - m20) / s];
  } else {
    const s = 2 * Math.sqrt(1 + m22 - m00 - m11);
    q = [(m02 + m20) / s, (m12 + m21) / s, 0.25 * s, (m10 - m01) / s];
  }
  return qnorm(q);
}
export function qslerp(a, b, t) {
  let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  const sign = d < 0 ? -1 : 1;
  d *= sign;
  let ka = 1 - t, kb = t;
  if (d < 0.9995) {
    const th = Math.acos(d), s = Math.sin(th);
    ka = Math.sin((1 - t) * th) / s;
    kb = Math.sin(t * th) / s;
  }
  return qnorm([ka * a[0] + sign * kb * b[0], ka * a[1] + sign * kb * b[1], ka * a[2] + sign * kb * b[2], ka * a[3] + sign * kb * b[3]]);
}
/** The angle in radians between two rotations. */
export function qangle(a, b) {
  const d = Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]);
  return 2 * Math.acos(Math.min(1, d));
}

// ---------- skeletons ----------

/** World rest rotations and positions of every joint: {q, p}. `rotations` may replace the rest rotations. */
export function pose(skeleton, rotations = skeleton.rotations, hips = -1, hipsAt = null) {
  const q = [], p = [];
  for (let i = 0; i < skeleton.names.length; i++) {
    const up = skeleton.parents[i], at = i === hips && hipsAt ? hipsAt : skeleton.positions[i];
    if (up < 0) {
      q[i] = rotations[i];
      p[i] = at;
    } else {
      q[i] = qmul(q[up], rotations[i]);
      p[i] = add(p[up], qrot(q[up], at));
    }
  }
  return {q, p};
}

function find(skeleton, name) {
  const i = skeleton.names.indexOf(name);
  if (i < 0) throw new Error("The skeleton has no joint named " + name);
  return i;
}
const flat = v => unit([v[0], 0, v[2]]);
/** The way a skeleton faces at rest: level, from the ankles to the toes. */
function facing(rest, skeleton, feet, toes) {
  const mid = names => scale(names.map(n => rest.p[find(skeleton, n)]).reduce(add), 1 / names.length);
  return flat(sub(mid(toes), mid(feet)));
}
const yawOf = v => Math.atan2(v[0], v[2]);

/**
 * What ties one avatar to the library skeleton: for each driven avatar joint its library joint and the
 * constant that carries the library's world turn onto it, plus the turn between the two rigs' facings and
 * the leg-length ratio. Avatars whose `key` values agree can share retargeted rotations.
 */
export function fit(source, target, map = BIPED_FROM_LIBRARY) {
  const S = pose(source), T = pose(target);
  const turn = qyaw(yawOf(facing(T, target, ["Bip01 L Foot", "Bip01 R Foot"], ["Bip01 L Toe0", "Bip01 R Toe0"]))
    - yawOf(facing(S, source, ["foot_l", "foot_r"], ["ball_l", "ball_r"])));
  const sAt = i => qrot(turn, S.p[i]);
  const children = (skeleton, i) => skeleton.parents.reduce((list, up, k) => (up === i ? [...list, k] : list), []);
  const driven = new Map(Object.entries(map).map(([t, s]) => [find(target, t), find(source, s)]));
  const joints = [];
  for (let t = 0; t < target.names.length; t++) {
    if (!driven.has(t)) continue;
    const s = driven.get(t), name = target.names[t], kind = rule(name);
    let align = [0, 0, 0, 1];
    if (kind === "aim") {
      // Point at the next driven joint down the limb; a last finger joint points on from the one before.
      const next = children(target, t).find(k => driven.has(k));
      const [t0, t1, s0, s1] = next === undefined ? [target.parents[t], t, driven.get(target.parents[t]), s] : [t, next, s, driven.get(next)];
      align = qbetween(unit(sub(T.p[t1], T.p[t0])), unit(sub(sAt(s1), sAt(s0))));
    } else if (kind === "frame") {
      // The hand as a whole: along the middle finger, across the knuckles.
      const frame = (at, wrist, fingers) => {
        const along = unit(sub(at(fingers[2]), at(wrist))), across = sub(at(fingers[4]), at(fingers[1]));
        const normal = unit(cross(along, across));
        return qbasis(along, cross(normal, along), normal);
      };
      const kids = children(target, t).filter(k => driven.has(k)).sort((a, b) => target.names[a].localeCompare(target.names[b]));
      if (kids.length === 5) align = qmul(frame(sAt, s, kids.map(k => driven.get(k))), qinv(frame(i => T.p[i], t, kids)));
    } else if (kind === "yaw") {
      const foot = name.replace("Toe0", "Foot"), toe = name.replace("Foot", "Toe0");
      const tv = flat(sub(T.p[find(target, toe)], T.p[find(target, foot)]));
      const sv = flat(sub(sAt(driven.get(find(target, toe))), sAt(driven.get(find(target, foot)))));
      align = qyaw(yawOf(sv) - yawOf(tv));
    }
    // world(t) = turn * sourceWorld(t) * inverse(sourceRest) * inverse(turn) * align * targetRest
    joints.push({target: t, source: s, name, carry: qnorm(qmul(qmul(qmul(qinv(S.q[s]), qinv(turn)), align), T.q[t]))});
  }
  const hips = joints.find(j => target.names[j.target] === "Bip01 Pelvis");
  if (!hips) throw new Error("The map drives no hips");
  const legs = (rest, skeleton, names) => names.reduce((sum, n) => sum + rest.p[find(skeleton, n)][1], 0) / names.length;
  // Which way the avatar faces and which way its left side is, for turning its arms in (retarget armsIn).
  const forward = facing(T, target, ["Bip01 L Foot", "Bip01 R Foot"], ["Bip01 L Toe0", "Bip01 R Toe0"]);
  const left = flat(sub(T.p[find(target, "Bip01 L UpperArm")], T.p[find(target, "Bip01 R UpperArm")]));
  return {
    joints, turn, hips, forward, left,
    ratio: legs(T, target, ["Bip01 L Thigh", "Bip01 R Thigh"]) / legs(S, source, ["thigh_l", "thigh_r"]),
    sourceHips: S.p[hips.source], targetHips: T.p[hips.target], targetRest: T, sourceRest: S,
    key: joints.map(j => j.carry),
  };
}

/** Whether two fits turn every driven joint the same way to within `tolerance` radians. */
export function sameFit(a, b, tolerance = 0.035) {
  return a.key.length === b.key.length && a.key.every((q, i) => qangle(q, b.key[i]) <= tolerance);
}

// ---------- clips ----------

function sample(track, width, t) {
  const {times, values} = track, n = times.length;
  if (n === 1 || t <= times[0]) return Array.from(values.slice(0, width));
  if (t >= times[n - 1]) return Array.from(values.slice((n - 1) * width, n * width));
  let lo = 0, hi = n - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (times[mid] <= t) lo = mid;
    else hi = mid;
  }
  const k = (t - times[lo]) / (times[hi] - times[lo]);
  const a = Array.from(values.slice(lo * width, lo * width + width)), b = Array.from(values.slice(hi * width, hi * width + width));
  return width === 4 ? qslerp(a, b, k) : a.map((v, i) => v + (b[i] - v) * k);
}

/** The frame times of a clip sampled `rate` times a second, first and last included. */
export function frames(duration, rate = 30) {
  const n = Math.max(2, Math.round(duration * rate) + 1);
  return Float32Array.from({length: n}, (_, i) => (duration * i) / (n - 1));
}

/** The library skeleton's world pose at time t of a clip: {q, p}. */
export function sourcePose(source, clip, t) {
  const rotations = source.names.map((name, i) => (clip.rotations.has(name) ? sample(clip.rotations.get(name), 4, t) : source.rotations[i]));
  const hips = find(source, "pelvis");
  return pose(source, rotations, hips, clip.hips ? sample(clip.hips, 3, t) : null);
}

/**
 * One clip fitted to an avatar: {name, duration, times, rotations: [{name, values}], travel} with a rotation
 * [x, y, z, w] per frame for each driven joint, in its parent, and `travel`, how far the library's hips are
 * from their rest each frame (its units, turned to face the avatar's way). hipsTrack() makes that the
 * avatar's own hips positions, so avatars with the same fit share everything else.
 *
 * opts.armsIn (radians) lowers each whole arm toward the body by that much, turning it at the shoulder
 * about the way the avatar faces. The library's figure is broad and walks with its arms held well out
 * from its sides; on a slimmer avatar that reads as a swagger. opts.openHands (0 to 1) eases each finger
 * joint that far from the clip toward the avatar's own rest, an open hand: the library walks with fists.
 */
export function retarget(source, target, fitting, clip, rate = 30, opts = {}) {
  // The turn for each side's arm: the one that carries "down and out" toward "down".
  const armsIn = opts.armsIn || 0, inward = {};
  if (armsIn) for (const [S, side] of [["L", 1], ["R", -1]]) {
    const out = scale(fitting.left, side), probe = unit(add([0, -1, 0], scale(out, 0.4)));
    const about = k => [fitting.forward[0] * Math.sin((k * armsIn) / 2), 0, fitting.forward[2] * Math.sin((k * armsIn) / 2), Math.cos(armsIn / 2)];
    inward[S] = dot(qrot(about(1), probe), out) < dot(probe, out) ? about(1) : about(-1);
  }
  const arm = fitting.joints.map(j => (armsIn && / (UpperArm|Forearm|Hand|Finger\d+)$/.test(j.name) ? inward[j.name.split(" ")[1]] : null));
  const times = frames(clip.duration, rate), n = times.length;
  const tracks = fitting.joints.map(j => ({name: j.name, values: new Float32Array(n * 4)}));
  const travel = new Float32Array(n * 3);
  const {turn} = fitting, world = [], made = [], open = opts.openHands || 0;
  const slot = new Map(fitting.joints.map((j, k) => [j.target, k]));
  for (let f = 0; f < n; f++) {
    const at = sourcePose(source, clip, times[f]);
    // Every avatar joint's world rotation this frame: driven ones from the library, the rest ride along.
    for (let t = 0; t < target.names.length; t++) {
      const up = target.parents[t], k = slot.get(t);
      if (k === undefined) {
        world[t] = up < 0 ? target.rotations[t] : qmul(world[up], target.rotations[t]);
        continue;
      }
      const j = fitting.joints[k];
      world[t] = qnorm(qmul(qmul(turn, at.q[j.source]), j.carry));
      if (arm[k]) world[t] = qnorm(qmul(arm[k], world[t]));
      // `made` keeps the turn the clip gave, so a finger eased open still reads its own bend from the clip.
      made[t] = world[t];
      let local = up < 0 ? world[t] : qmul(qinv(made[up] || world[up]), world[t]);
      if (open && / Finger\d+$/.test(j.name)) {
        local = qslerp(local, target.rotations[t], open);
        world[t] = qnorm(qmul(world[up], local));
      }
      // Keep each track on one side of the sphere so the keys blend the short way.
      const o = f * 4, v = tracks[k].values;
      const flip = f > 0 && local[0] * v[o - 4] + local[1] * v[o - 3] + local[2] * v[o - 2] + local[3] * v[o - 1] < 0 ? -1 : 1;
      for (let c = 0; c < 4; c++) v[o + c] = local[c] * flip;
    }
    travel.set(qrot(turn, sub(at.p[fitting.hips.source], fitting.sourceHips)), f * 3);
  }
  return {name: clip.name, duration: clip.duration, times, rotations: tracks, travel};
}

/** An avatar's hips positions for a retargeted clip, in the hips' parent: its rest plus the travel scaled by leg length. */
export function hipsTrack(target, fitting, travel) {
  const up = target.parents[fitting.hips.target], rest = fitting.targetRest, out = new Float32Array(travel.length);
  for (let f = 0; f < travel.length; f += 3) {
    const p = add(fitting.targetHips, scale([travel[f], travel[f + 1], travel[f + 2]], fitting.ratio));
    out.set(up < 0 ? p : qrot(qinv(rest.q[up]), sub(p, rest.p[up])), f);
  }
  return out;
}

/**
 * How fast a walking or running clip made in place would carry the library figure, in its units a second:
 * the usual speed the balls of its feet slide back while they are on the ground. 0 for a clip whose feet
 * stay put.
 */
export function strideSpeed(source, fitting, clip, rate = 60) {
  const times = frames(clip.duration, rate), feet = ["ball_l", "ball_r"].map(n => find(source, n));
  const forward = facing(fitting.sourceRest, source, ["foot_l", "foot_r"], ["ball_l", "ball_r"]);
  const path = feet.map(() => []);
  for (const t of times) {
    const at = sourcePose(source, clip, t);
    feet.forEach((i, k) => path[k].push([dot(at.p[i], forward), at.p[i][1]]));
  }
  const speeds = [];
  for (const p of path) {
    // "On the ground" is within 2 cm of where the foot usually rests, not of one stray low frame.
    const heights = p.map(v => v[1]).sort((x, y) => x - y), low = heights[Math.floor(heights.length * 0.15)];
    if (Math.max(...p.map(v => v[0])) - Math.min(...p.map(v => v[0])) < 0.08) continue;
    for (let i = 1; i < p.length; i++) {
      if (Math.max(p[i][1], p[i - 1][1]) > low + 0.02) continue;
      speeds.push((p[i - 1][0] - p[i][0]) / (times[i] - times[i - 1]));
    }
  }
  if (!speeds.length) return 0;
  speeds.sort((x, y) => x - y);
  return Math.max(0, speeds[speeds.length >> 1]);
}
