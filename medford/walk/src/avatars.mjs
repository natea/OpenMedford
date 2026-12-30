// Rocketbox avatars for the Medford Walk street life: the fuller choice of the Display menu's People
// setting. Each is a Microsoft Rocketbox avatar (MIT) on its whole rig, body, fingers and face, moved by
// clips from Quaternius' Universal Animation Library (CC0) fitted to that rig as it loads
// (viewer/retarget.mjs). medford/walk/avatars/README.md has the sources, the cast and the build.
// Illustration only: stock figures, not people seen in Medford, and no count of anyone.
//
// They cost more than the built-in figures of viewer/street-people.mjs: about a quarter of a megabyte to
// fetch, three textures and about 8,700 triangles a person, and an animation mixer each. So nothing here is
// fetched until the walker chooses them, and then only the avatars someone on the street is cast as: the
// cast is far larger than a street, and an avatar nobody is drawn as any more is given up once more than
// KEEP are held. The built-in figures stay the default.
//
// loadAvatars(THREE, opts) -> cast, at once; the list and the moves follow, then each avatar as it is wanted.
//   cast.want(kind, id, apart, at)  the cast id for a new person, fetched if it is not held (null: nobody
//                           suits); at: the kind of place they stand ("beach"), null for a street
//   cast.create(kind, id, who)  a person with the interface of createNPC (object, place, update, dispose), or
//                           null while that avatar has not arrived. kind: "walk" | "run" | "stand"
//   cast.state()            {loaded, total, failed, pending, ready}
//   cast.dispose()          free the shared meshes and textures (the people must be disposed first)
// A person also has cruise(random) for a pace in ft/s that suits its clips, and moments: begin(name, seconds)
// starts one of MOMENTS (a look around, a call, a shoelace, a dance) and returns how long it lasts.
import {GLTFLoader} from "../../../viewer/node_modules/three/examples/jsm/loaders/GLTFLoader.js";
import {MeshoptDecoder} from "../../../viewer/node_modules/three/examples/jsm/libs/meshopt_decoder.module.js";
import {clone as cloneRigged} from "../../../viewer/node_modules/three/examples/jsm/utils/SkeletonUtils.js";
import {fit, hipsTrack, retarget, sameFit, strideSpeed} from "../../../viewer/retarget.mjs";

export const FT_PER_M = 3937 / 1200;
/** Where the cast and its files are, from the page. */
export const AVATARS = "avatars/";
/** Nobody is drawn as an avatar that someone within this many feet already is. */
export const APART = 150;
/** Avatars held at once before those nobody is drawn as are given up, and how many are fetched at a time. */
export const KEEP = 48, AT_ONCE = 3;
/**
 * Things a walker stops to do. `clip` is the library clip, `seconds` how long a looping one lasts
 * [least, most]; one without `seconds` plays through once. `share` weighs the choice (0: only on request).
 * `most` is how much of the pose the clip takes, the rest staying the quiet stand: the library's talker
 * plants its feet wide and raises both hands, which at full strength, on two people face to face, looks
 * like the start of a fight.
 */
export const MOMENTS = {
  look: {clip: "Idle_Loop", seconds: [3, 7], share: 9},
  call: {clip: "Idle_Talking_Loop", seconds: [5, 11], share: 4, most: 0.55},
  lace: {clip: "Fixing_Kneeling", share: 3},
  dance: {clip: "Dance_Loop", seconds: [4, 8], share: 2},
  chat: {clip: "Idle_Talking_Loop", seconds: [5, 11], share: 0, most: 0.55},
};
// How far each gait clip is stretched before the next is mixed in: the walk is played up to WALK_FAST
// times its own pace, then mixed toward the jog played no slower than JOG_SLOW of its own.
const WALK_FAST = 1.25, WALK_SLOW = 0.6, JOG_SLOW = 0.8;
// How each clip is eased for these avatars (viewer/retarget.mjs): armsIn lowers the arms toward the body,
// in radians, and openHands eases the fingers open. The library's broad figure walks with its upper arms
// 16 to 20 degrees out from its sides and its fists closed, and jogs with its elbows 40 degrees out, which
// on these avatars looks like someone squaring up. Clips where the hands do something (a call, a shoelace)
// are left as made.
export const EASE = {
  Walk_Loop: {armsIn: 0.17, openHands: 0.6}, Walk_Formal_Loop: {armsIn: 0.2, openHands: 0.6}, Idle_Loop: {armsIn: 0.14, openHands: 0.6},
  Jog_Fwd_Loop: {armsIn: 0.3, openHands: 0.35}, Sprint_Loop: {armsIn: 0.3, openHands: 0.35}, Dance_Loop: {armsIn: 0.1},
  // Talking: elbows in and a pointing finger opened to a loose hand.
  Idle_Talking_Loop: {armsIn: 0.12, openHands: 0.5},
};
const HIPS = "Bip01 Pelvis", NECK = "Bip01 Neck", HEAD = "Bip01 Head";
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (rate, dt) => 1 - Math.exp(-rate * dt);

function rng(seed) {
  let n = 2027;
  for (const c of String(seed)) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return () => {
    n = (Math.imul(n ^ (n >>> 16), 0x45d9f3b) + 0x17b77) | 0;
    return (n >>> 0) / 4294967296;
  };
}

/** The joints under a loaded glTF scene as the plain skeleton viewer/retarget.mjs reads, by their file names. */
export function skeletonOf(root) {
  const names = [], parents = [], positions = [], rotations = [];
  const visit = (o, up) => {
    const i = names.length;
    names.push(o.userData.name ?? o.name);
    parents.push(up);
    positions.push(o.position.toArray());
    rotations.push(o.quaternion.toArray());
    for (const c of o.children) visit(c, i);
  };
  visit(root, -1);
  return {names, parents, positions, rotations};
}

/** A library clip from three.js as viewer/retarget.mjs reads it; `names` maps a track's node name to its file name. */
export function plainClip(clip, names) {
  const out = {name: clip.name, duration: clip.duration, rotations: new Map(), hips: null};
  for (const track of clip.tracks) {
    const dot = track.name.lastIndexOf("."), node = names.get(track.name.slice(0, dot)), path = track.name.slice(dot + 1);
    if (path === "quaternion") out.rotations.set(node, {times: track.times, values: track.values});
    else if (path === "position" && node === "pelvis") out.hips = {times: track.times, values: track.values};
  }
  return out;
}

/** The gait for a pace `u` (library units a second): {r: share of jog, cycle: seconds a stride pair takes}. */
export function gait(u, walk, jog, runner = false) {
  const slow = walk.speed * WALK_FAST, fast = jog.speed * JOG_SLOW;
  if (u >= fast) return {r: 1, cycle: (jog.duration * jog.speed) / u};
  if (u > slow || runner) {
    // A runner keeps at least a third of the jog in the mix, so an easy pace still reads as running.
    const r = clamp((u - slow) / (fast - slow), runner ? 0.34 : 0, 1);
    // Mixed poses in step cover about the mixed stride, so the cycle that keeps the feet on the ground is
    // that stride over the ground speed (never stretched past half as slow or twice as quick again).
    const stride = lerp(walk.speed * walk.duration, jog.speed * jog.duration, r);
    const least = jog.duration / JOG_SLOW * 0.7, most = walk.duration / WALK_SLOW;
    return {r, cycle: clamp(stride / Math.max(u, 1e-3), least, most)};
  }
  return {r: 0, cycle: walk.duration / clamp(u / walk.speed, WALK_SLOW, WALK_FAST)};
}

class AvatarPerson {
  constructor(THREE, cast, model, kind, id) {
    const random = rng(kind + "/" + id);
    this.THREE = THREE;
    this.cast = cast;
    this.model = model;
    model.users++;
    this.kind = kind;
    this.id = id;
    this.random = random;
    // The fields viewer/street-people.mjs npcSpeed() reads, so either kind of person can be paced by it.
    this.me = {age: model.entry.age, body: model.entry.body};
    this.o = {};
    this.moments = MOMENTS;
    const tall = 0.95 + random() * 0.1;
    this.perUnit = model.fitting.ratio * tall * FT_PER_M; // ft the avatar covers per library unit
    const body = cloneRigged(model.scene);
    const pivot = new THREE.Group();
    pivot.rotation.y = Math.PI; // the model faces +Z; viewer/vehicles.js forward is -Z
    pivot.scale.setScalar(FT_PER_M * tall);
    pivot.add(body);
    this.object = new THREE.Group();
    this.object.name = "Street " + kind;
    this.object.add(pivot);
    Object.assign(this.object.userData, {kind, id, npc: this, avatar: model.entry.id});
    this.body = body;
    this.neck = body.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(NECK));
    this.head = body.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(HEAD));
    this.mixer = new THREE.AnimationMixer(body);
    this.actions = new Map();
    this.gaits = {walk: cast.move(random() < 0.3 ? "Walk_Formal_Loop" : "Walk_Loop"), jog: cast.move("Jog_Fwd_Loop")};
    this.walkAction = this.action(this.gaits.walk.name, 0);
    this.jogAction = this.action("Jog_Fwd_Loop", 0);
    this.idleAction = this.action("Idle_Loop");
    this.idleAction.time = random() * this.idleAction.getClip().duration;
    this.phase = random();
    this.u = 0;
    this.moving = 0;
    this.doing = null;
    this.doingWeight = 0;
    this.yaw = 0;
    this.pitch = 0;
    this.glance = {t: 1 + random() * 4, yaw: 0, pitch: 0};
    this.curious = random() < 0.65;
    this.lookRadius = 24;
    this.update(0, {speed: 0});
  }

  action(name, timeScale = 1) {
    let a = this.actions.get(name);
    if (!a) {
      a = this.mixer.clipAction(this.cast.clip(this.model, name));
      a.timeScale = timeScale;
      a.setEffectiveWeight(0);
      a.play();
      this.actions.set(name, a);
    }
    return a;
  }

  /** A pace in ft/s that suits this person's clips: a walk by age, or an easy run. */
  cruise(random = Math.random) {
    if (this.kind === "stand") return 0;
    if (this.kind === "run") return 9.5 + random() * 3;
    // A walker keeps near the pace the walk clip was made at, for this person's leg length: a longer or
    // quicker stride than the clip has would be played fast and read as hurrying.
    const own = this.perUnit * this.gaits.walk.speed, range = this.me.age === "older" ? [0.85, 1.05] : [0.95, 1.22];
    return own * (range[0] + random() * (range[1] - range[0]));
  }

  /**
   * Stop for one of MOMENTS; returns the seconds it lasts (0 if it is not one). Walking resumes after.
   * `turn` [from, to] in seconds is the part of it the clip plays in, the person standing quietly for the
   * rest: of two people talking, one gestures while the other listens.
   */
  begin(name, seconds, turn = null) {
    const m = MOMENTS[name];
    if (!m) return 0;
    const clip = this.cast.clip(this.model, m.clip);
    const lasts = seconds ?? (m.seconds ? lerp(m.seconds[0], m.seconds[1], this.random()) : clip.duration);
    const a = this.action(m.clip);
    a.reset();
    a.setLoop(m.seconds ? this.THREE.LoopRepeat : this.THREE.LoopOnce, Infinity);
    a.clampWhenFinished = true;
    a.setEffectiveWeight(0);
    a.play();
    a.time = this.random() * clip.duration * (m.seconds ? 1 : 0); // two people are not in step
    this.doing = {name, action: a, left: lasts, age: 0, turn, most: m.most ?? 1};
    return lasts;
  }

  /** Same arguments as poseActor: east and north ft, heading clockwise from north (radians), ground ft. */
  place(x, y, heading = 0, elevation = 0) {
    if (typeof x === "object") ({x, y, heading = 0, elevation = 0} = x);
    this.object.position.set(x, elevation + 0.014, -y);
    this.object.rotation.y = -heading;
    return this;
  }

  /** Advance the pose. speed in ft/s over the ground (0 stands), look: a world Vector3 or null. */
  update(dt, opts = {}) {
    dt = clamp(dt, 0, 0.15);
    const {walk, jog} = this.gaits;
    const u = Math.max(0, opts.speed ?? 0) / this.perUnit;
    this.u += (u - this.u) * (dt > 0 ? damp(5, dt) : 1);
    this.moving += ((u > 0.05 ? 1 : 0) - this.moving) * (dt > 0 ? damp(6, dt) : 1);
    const g = gait(Math.max(this.u, 0.2), walk, jog, this.kind === "run");
    this.phase = (this.phase + dt / g.cycle) % 1;
    this.walkAction.time = this.phase * walk.duration;
    this.jogAction.time = this.phase * jog.duration;
    // A moment fades in over the walk and out again as its time runs down.
    if (this.doing) {
      this.doing.left -= dt;
      this.doing.age += dt;
      const ending = this.doing.left <= 0, {age, turn, most} = this.doing, quiet = turn && (age < turn[0] || age > turn[1]);
      this.doingWeight += ((ending || quiet ? 0 : most) - this.doingWeight) * (dt > 0 ? damp(ending ? 7 : quiet ? 2.5 : 5, dt) : 1);
      this.doing.action.setEffectiveWeight(this.doingWeight);
      if (ending && this.doingWeight < 0.02) {
        this.doing.action.setEffectiveWeight(0);
        this.doing = null;
        this.doingWeight = 0;
      }
    }
    const rest = 1 - this.doingWeight, m = this.moving;
    this.idleAction.setEffectiveWeight(rest * (1 - m) + 1e-4);
    this.walkAction.setEffectiveWeight(rest * m * (1 - g.r));
    this.jogAction.setEffectiveWeight(rest * m * g.r);
    this.mixer.update(dt);
    this.look(dt, opts.look ?? null);
    return this;
  }

  // After the clips: the head turns to a target in reach and in front, and glances about otherwise.
  look(dt, look) {
    if (!this.neck || !this.head) return;
    const T = this.THREE, s = scratch(T);
    let yaw = 0, pitch = 0;
    this.glance.t -= dt;
    if (this.glance.t <= 0) {
      const away = this.glance.yaw === 0 && this.random() < 0.7;
      this.glance.yaw = away ? (this.random() - 0.5) * 1.0 : 0;
      this.glance.pitch = away ? (this.random() - 0.6) * 0.3 : 0;
      this.glance.t = away ? 0.8 + this.random() * 1.6 : 2 + this.random() * 5;
    }
    if (!this.doing) ({yaw, pitch} = this.glance);
    if (look && this.curious && dt > 0 && !this.doing) {
      this.object.updateWorldMatrix(true, false);
      const p = this.object.worldToLocal(s.v.copy(look)), d = Math.hypot(p.x, p.z);
      const ly = Math.atan2(-p.x, -p.z); // the person faces the object's -Z
      if (d < this.lookRadius && d > 1.5 && Math.abs(ly) < 1.75) {
        yaw = clamp(ly, -1.25, 1.25);
        pitch = clamp(Math.atan2(p.y - 5.4, d), -0.5, 0.45);
      }
    }
    const k = dt > 0 ? damp(3.5, dt) : 1;
    this.yaw += (yaw - this.yaw) * k;
    this.pitch += (pitch - this.pitch) * k;
    if (Math.abs(this.yaw) < 0.004 && Math.abs(this.pitch) < 0.004) return;
    // Turn the neck and head about the person's own upright and side axes, whatever the clip left them at.
    this.body.updateWorldMatrix(true, false);
    const frame = s.q0.setFromRotationMatrix(s.m.extractRotation(this.body.matrixWorld));
    for (const [bone, share] of [[this.neck, 0.4], [this.head, 0.6]]) {
      bone.parent.updateWorldMatrix(true, false);
      const up = s.q1.setFromRotationMatrix(s.m.extractRotation(bone.parent.matrixWorld));
      // In the model's frame +Z is ahead and +X is the person's left: yaw left is about +Y, looking up about -X.
      const turn = s.q2.setFromEuler(s.e.set(-this.pitch * share, this.yaw * share, 0, "YXZ"));
      const world = s.q3.copy(frame).multiply(turn).multiply(s.q4.copy(frame).invert());
      bone.quaternion.premultiply(s.q4.copy(up).invert().multiply(world).multiply(up));
    }
  }

  dispose() {
    if (!this.gone) this.cast.release(this.model);
    this.gone = true;
    this.object.removeFromParent();
    this.mixer.stopAllAction();
    this.mixer.uncacheRoot(this.body);
    this.body.traverse(o => o.isSkinnedMesh && o.skeleton.dispose());
  }
}

let shared = null;
function scratch(T) {
  return shared || (shared = {v: new T.Vector3(), m: new T.Matrix4(), e: new T.Euler(), q0: new T.Quaternion(), q1: new T.Quaternion(),
    q2: new T.Quaternion(), q3: new T.Quaternion(), q4: new T.Quaternion()});
}

/**
 * Start the cast. opts.base: where the files are; opts.onChange(state): called as an avatar arrives or
 * fails; opts.all: fetch the whole cast now, in the list's order (the demo page), not only who is wanted;
 * opts.keep: how many avatars to hold (KEEP).
 */
export function loadAvatars(THREE, opts = {}) {
  const base = opts.base ?? AVATARS, keep = opts.all ? Infinity : opts.keep ?? KEEP;
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const sanitize = THREE.PropertyBinding.sanitizeNodeName;
  const models = [], groups = [], status = {loaded: 0, total: 0, failed: 0, pending: 0, ready: false, error: null};
  let library = null, disposed = false, entries = [], first = null, clock = 0;
  const lost = new Set(); // ids that failed to load: no one is cast as them
  const asked = new Map(), queue = []; // id -> promise of its model; entries waiting for a turn
  let busy = 0;
  const changed = () => opts.onChange && opts.onChange(cast.state());

  // Lit like the built-in figures (Lambert); the hair and lash cards are cut out, not blended.
  function finish(scene) {
    const made = new Map();
    scene.traverse(o => {
      if (!o.isMesh) return;
      const from = o.material;
      if (!made.has(from)) {
        const cut = from.alphaTest > 0 || from.transparent;
        made.set(from, new THREE.MeshLambertMaterial({map: from.map, side: cut ? THREE.DoubleSide : THREE.FrontSide, alphaTest: cut ? 0.5 : 0}));
        if (from.map && opts.anisotropy) from.map.anisotropy = opts.anisotropy;
      }
      o.material = made.get(from);
      o.receiveShadow = false;
      if (o.isSkinnedMesh) {
        // Once, on the template: every person cloned from it starts with these bounds, widened for a stride.
        o.computeBoundingSphere();
        o.boundingSphere.radius *= 1.35;
        o.computeBoundingBox();
        o.boundingBox.expandByScalar(o.boundingSphere.radius * 0.35);
      }
    });
    for (const m of made.keys()) m.dispose();
    return scene;
  }

  async function loadLibrary(file) {
    const gltf = await loader.loadAsync(base + file);
    const names = new Map();
    gltf.scene.traverse(o => names.set(o.name, o.userData.name ?? o.name));
    const skeleton = skeletonOf(gltf.scene);
    return {skeleton, clips: new Map(gltf.animations.map(c => [c.name, plainClip(c, names)])), speeds: new Map()};
  }

  async function loadModel(entry) {
    const gltf = await loader.loadAsync(base + entry.id + ".glb");
    if (disposed) return null;
    const scene = finish(gltf.scene), skeleton = skeletonOf(scene), fitting = fit(library.skeleton, skeleton);
    // Avatars that stand alike at rest share one set of fitted rotations; only the hips' travel is their own.
    let group = groups.find(g => sameFit(g.fitting, fitting));
    if (!group) groups.push(group = {fitting, skeleton, moves: new Map()});
    const model = {entry, scene, skeleton, fitting, group, clips: new Map(), users: 0, used: ++clock};
    models.push(model);
    first = first || fitting;
    return model;
  }

  function free(model) {
    model.scene.traverse(o => {
      if (!o.isMesh) return;
      o.geometry.dispose();
      if (o.material.map) o.material.map.dispose();
      o.material.dispose();
    });
  }
  // More than `keep` held: the ones nobody is drawn as go, longest unused first.
  function trim() {
    while (models.length > keep) {
      const idle = models.filter(m => !m.users).sort((a, b) => a.used - b.used)[0];
      if (!idle) return;
      models.splice(models.indexOf(idle), 1);
      asked.delete(idle.entry.id);
      free(idle);
    }
    status.loaded = models.length;
  }

  // Fetch one avatar, AT_ONCE at a time. The promise gives its model, or null if it failed.
  function ask(entry) {
    let p = asked.get(entry.id);
    if (p) return p;
    p = new Promise(done => queue.push({entry, done}));
    asked.set(entry.id, p);
    status.pending++;
    pump();
    return p;
  }
  function pump() {
    while (busy < AT_ONCE && queue.length && !disposed) {
      const {entry, done} = queue.shift();
      busy++;
      loadModel(entry).catch(e => {
        status.failed++;
        lost.add(entry.id);
        console.warn("Medford Walk: the avatar " + entry.id + " did not load; it is left out.", e);
        return null;
      }).then(model => {
        busy--;
        status.pending--;
        status.loaded = models.length;
        done(model);
        if (disposed) return;
        trim();
        changed();
        pump();
      });
    }
  }
  const held = id => models.find(m => m.entry.id === id);
  // One of `list` ([weight, entry]) by weight.
  function draw(list, random) {
    let t = random() * list.reduce((n, l) => n + l[0], 0);
    for (const l of list) if ((t -= l[0]) <= 0) return l[1];
    return list[list.length - 1][1];
  }

  const cast = {
    state: () => ({...status, groups: groups.length}),
    /** A library clip's length and the pace it walks or runs at, in library units: {name, duration, speed}. */
    move(name) {
      let m = library.speeds.get(name);
      if (!m) {
        const clip = library.clips.get(name);
        if (!clip) throw new Error("The moves have no clip named " + name);
        library.speeds.set(name, m = {name, duration: clip.duration, speed: strideSpeed(library.skeleton, first, clip)});
      }
      return m;
    },
    /** The clip fitted to one avatar, made the first time it is asked for. */
    clip(model, name) {
      let clip = model.clips.get(name);
      if (clip) return clip;
      const g = model.group;
      let fitted = g.moves.get(name);
      if (!fitted) {
        const from = library.clips.get(name);
        if (!from) throw new Error("The moves have no clip named " + name);
        fitted = retarget(library.skeleton, g.skeleton, g.fitting, from, 30, EASE[name] || {});
        fitted.tracks = fitted.rotations.map(t => new THREE.QuaternionKeyframeTrack(sanitize(t.name) + ".quaternion", fitted.times, t.values));
        g.moves.set(name, fitted);
      }
      const hips = new THREE.VectorKeyframeTrack(sanitize(HIPS) + ".position", fitted.times, hipsTrack(model.skeleton, model.fitting, fitted.travel));
      clip = new THREE.AnimationClip(name, fitted.duration, [...fitted.tracks, hips]);
      model.clips.set(name, clip);
      return clip;
    },
    /**
     * Who a new person is: a cast id, which is fetched if it is not held. apart(id) says how far the
     * nearest person already drawn as that avatar is (Infinity: nobody is). Someone nobody is drawn as is
     * chosen, by the cast's shares (people in a uniform are fewer): about half the time one that is held,
     * so the street fills quickly, otherwise a new face, so the whole cast comes round. Only when everyone
     * who suits is on the street already is one repeated, and then never within APART feet of its double.
     */
    want(kind, id = 0, apart = null, at = null) {
      if (!status.ready || disposed || !["walk", "run", "stand"].includes(kind)) return null;
      // Someone dressed for one kind of place (cast.json `at`: swimwear at a beach) is dealt only there,
      // and nobody else is. Children are drawn walking or standing; a jogger is someone dressed for it.
      const fit = entries.filter(e => !lost.has(e.id) && (e.at ?? null) === at);
      const grown = fit.filter(e => e.age !== "child");
      const pool = kind === "run" ? (grown.some(e => e.runs) ? grown.filter(e => e.runs) : grown.filter(e => e.age === "adult")) : fit;
      if (!pool.length) return null;
      const random = rng("avatar/" + kind + "/" + id + "/" + clock);
      const far = pool.map(e => [apart ? apart(e.id) : Infinity, e]);
      const unused = far.filter(f => f[0] === Infinity).map(f => [f[1].share ?? 1, f[1]]);
      let entry;
      if (unused.length) {
        const here = unused.filter(u => held(u[1].id)), fresh = unused.filter(u => !held(u[1].id) && !asked.has(u[1].id));
        entry = draw(here.length && (!fresh.length || random() < 0.5) ? here : fresh.length ? fresh : unused, random);
      } else {
        const best = far.reduce((a, b) => (b[0] > a[0] ? b : a));
        if (best[0] < APART) return null;
        entry = best[1];
      }
      ask(entry);
      return entry.id;
    },
    /** The person `who` (a cast id) once that avatar is held; null until then (it is fetched meanwhile). */
    create(kind, id = 0, who = null) {
      if (!status.ready || disposed || !["walk", "run", "stand"].includes(kind)) return null;
      const entry = entries.find(e => e.id === who);
      if (!entry || lost.has(entry.id)) return null;
      const model = held(entry.id);
      if (!model) {
        ask(entry);
        return null;
      }
      return new AvatarPerson(THREE, cast, model, kind, id);
    },
    /** Whether `who` can still arrive (false: it failed, so someone else must be chosen). */
    coming: who => !disposed && !lost.has(who) && entries.some(e => e.id === who),
    release(model) {
      model.users--;
      model.used = ++clock;
      if (!disposed) trim();
    },
    models,
    dispose() {
      disposed = true;
      status.ready = false;
      for (const m of models) free(m);
      models.length = 0;
    },
  };

  cast.done = (async () => {
    // Who may be cast where is read from this file, so a copy the browser kept from before is checked first.
    const res = await fetch(base + "cast.json", {cache: "no-cache"});
    if (!res.ok) throw new Error("avatars/cast.json: " + res.status);
    const list = await res.json();
    library = await loadLibrary(list.moves.file);
    if (disposed) return;
    status.total = list.people.length;
    entries = list.people;
    status.ready = true;
    changed();
    if (opts.all) await Promise.all(entries.map(ask));
  })().catch(e => {
    status.error = e.message || String(e);
    status.ready = false;
    changed();
    throw e;
  });
  // The caller reads state(); an unhandled rejection would only repeat what the warning says.
  cast.done.catch(() => {});
  return cast;
}
