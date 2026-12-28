import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import {
  CLIPS,
  CLIP_FILES,
  SFX_KEY,
  SPEED_OF_SOUND,
  createStreetSound,
  dopplerFactor,
  hitTest,
  pickClip,
  pointInPolygon,
  readSfx,
  threatens,
  trafficLevel,
} from "./street-sound.mjs";

const still = { x: 0, y: 0 };

test("an approaching siren sounds higher and a receding one lower", () => {
  const v = 70; // ft/s, about 48 mph
  const up = dopplerFactor({ x: -100, y: 0 }, { x: v, y: 0 }, still, still);
  const down = dopplerFactor({ x: 100, y: 0 }, { x: v, y: 0 }, still, still);
  assert.ok(Math.abs(up - SPEED_OF_SOUND / (SPEED_OF_SOUND - v)) < 1e-9);
  assert.ok(Math.abs(down - SPEED_OF_SOUND / (SPEED_OF_SOUND + v)) < 1e-9);
  // The spec's fire truck: about 6.5 percent up, about 6 percent down.
  assert.ok(Math.abs(up - 1.0665) < 0.001);
  assert.ok(Math.abs(1 - down - 0.0586) < 0.001);
});

test("a source passing abeam has no shift", () => {
  assert.equal(dopplerFactor({ x: 0, y: 50 }, { x: 70, y: 0 }, still, still), 1);
});

test("a car hits a player standing in its lane", () => {
  const car = { x: 0, y: 0, yaw: Math.PI / 2, length: 15, width: 6.2 };
  assert.ok(hitTest({ x: 7, y: 0, r: 1.2 }, car));
  assert.equal(hitTest({ x: 0, y: 5, r: 1.2 }, car), null);
  const side = hitTest({ x: 0, y: 3, r: 1.2 }, car);
  assert.ok(side.ny > 0.9, "knocked north, away from the centre line");
});

test("NaN positions never count as a hit", () => {
  const car = { x: 0, y: 0, yaw: 0, length: 15, width: 6.2 };
  assert.equal(hitTest({ x: NaN, y: 0, r: 1.2 }, car), null);
  assert.equal(hitTest({ x: 0, y: 0, r: 1.2 }, { ...car, x: NaN }), null);
});

test("a car honks only when the player is ahead and close in time", () => {
  const car = { x: 0, y: 0, yaw: Math.PI / 2, length: 15, width: 6.2, speed: 40 };
  assert.ok(threatens({ x: 50, y: 0 }, car));
  assert.ok(!threatens({ x: -50, y: 0 }, car), "behind the car");
  assert.ok(!threatens({ x: 200, y: 0 }, car), "five seconds away");
  assert.ok(!threatens({ x: 50, y: 12 }, car), "in the next lane");
  assert.ok(!threatens({ x: 50, y: 0 }, { ...car, speed: 1 }), "creeping");
  // Simulated traffic poses carry no size; defaults stand in.
  assert.ok(threatens({ x: 40, y: 0 }, { x: 0, y: 0, yaw: Math.PI / 2, speed: 30 }));
  assert.ok(!threatens({ x: 40, y: 0 }, { x: 0, y: 0, yaw: Math.PI / 2 }), "no speed");
});

test("the traffic din rises with nearby cars, counts buses more and ignores faded cars", () => {
  const none = trafficLevel([], 0, 0);
  assert.equal(none.level, 0);
  const one = trafficLevel([{ x: 40, y: 0 }], 0, 0);
  assert.ok(Math.abs(one.weight - 0.5) < 1e-9);
  assert.ok(one.pan > 0, "east of the listener pans right");
  const bus = trafficLevel([{ x: 40, y: 0, bus: true }], 0, 0);
  assert.ok(bus.weight > one.weight * 2);
  assert.equal(trafficLevel([{ x: 40, y: 0, fade: 0 }], 0, 0).weight, 0);
  const jam = trafficLevel(Array.from({ length: 30 }, (_, i) => ({ x: i * 5, y: 10 })), 0, 0);
  assert.ok(jam.level < 1 && jam.level > 0.9);
  assert.equal(trafficLevel([{ x: 300, y: 0 }], 0, 0).count, 0);
});

test("point in polygon", () => {
  const square = [
    [0, 0],
    [10, 0],
    [10, 10],
    [0, 10],
  ];
  assert.ok(pointInPolygon(5, 5, square));
  assert.ok(!pointInPolygon(15, 5, square));
});

test("every clip named by the engine ships in audio/sfx and every shipped clip is named", () => {
  const shipped = readdirSync(new URL("../audio/sfx/", import.meta.url))
    .filter((f) => f.endsWith(".mp3"))
    .map((f) => f.slice(0, -4))
    .sort();
  assert.deepEqual([...CLIP_FILES].sort(), shipped);
});

test("clips are picked from their own kind", () => {
  assert.equal(pickClip("bus", () => 0), "bus-loop");
  assert.equal(pickClip("crow", () => 0), "crow-1");
  assert.equal(pickClip("crow", () => 0.999), "crow-4");
  assert.equal(pickClip("goose", () => 0.5), "goose-3");
  assert.equal(pickClip("song", () => 1), "songbird-4", "a random value of 1 stays in range");
  assert.equal(pickClip("siren"), null, "the siren is synthesized");
  for (const [kind, list] of Object.entries(CLIPS))
    for (let i = 0; i < 20; i++) assert.ok(list.includes(pickClip(kind)), kind);
});

test("the saved switch defaults to on and reads older settings", () => {
  const store = (v) => ({ getItem: () => v });
  assert.deepEqual(readSfx(store(null)), { on: true });
  assert.deepEqual(readSfx(store('{"on":false}')), { on: false });
  assert.deepEqual(readSfx(store('{"muted":true,"level":0.8}')), { on: false });
  assert.deepEqual(readSfx(store("not json")), { on: true });
  assert.deepEqual(readSfx(undefined), { on: true });
});

// ---------------------------------------------------------------------------
// A fake AudioContext: every node method exists, every AudioParam records
// its last target, and nothing makes sound.

function fakeAudio() {
  const made = { contexts: 0, nodes: 0, sources: 0, started: [] };
  const param = (value = 0) => ({
    value,
    setTargetAtTime(v) {
      if (!Number.isFinite(v)) throw new TypeError("non-finite");
      this.value = v;
    },
    setValueAtTime(v) {
      this.value = v;
    },
    linearRampToValueAtTime(v) {
      this.value = v;
    },
    exponentialRampToValueAtTime(v) {
      this.value = v;
    },
  });
  const params = ["gain", "frequency", "Q", "pan", "playbackRate", "threshold", "ratio",
    "positionX", "positionY", "positionZ"];
  function node(kind) {
    made.nodes++;
    const out = {
      kind,
      connect: (next) => next,
      start(...args) {
        made.started.push(kind);
        this.startArgs = args;
      },
      stop() {},
      getChannelData: () => new Float32Array(16),
    };
    for (const p of params) out[p] = param(p === "gain" || p === "playbackRate" ? 1 : 0);
    return out;
  }
  class Ctx {
    constructor() {
      made.contexts++;
      made.ctx = this;
      this.state = "suspended";
      this.currentTime = 0;
      this.sampleRate = 8;
      this.destination = node("destination");
      this.listener = node("listener");
      for (const k of ["forwardX", "forwardY", "forwardZ", "upX", "upY", "upZ"]) this.listener[k] = param();
    }
    async resume() {
      this.state = "running";
    }
    async suspend() {
      this.state = "suspended";
    }
    createBuffer() {
      return node("buffer");
    }
    createBufferSource() {
      made.sources++;
      return node("source");
    }
    async decodeAudioData() {
      return { duration: 2, kind: "decoded" };
    }
  }
  for (const m of ["createGain", "createBiquadFilter", "createStereoPanner", "createPanner", "createOscillator",
    "createDynamicsCompressor"])
    Ctx.prototype[m] = () => node(m.slice(6));
  const fetched = [];
  const fetch = async (url) => {
    fetched.push(url);
    return { ok: true, arrayBuffer: async () => new ArrayBuffer(4) };
  };
  const items = new Map();
  const storage = { getItem: (k) => items.get(k) ?? null, setItem: (k, v) => items.set(k, v) };
  const listeners = {};
  const doc = { hidden: false, addEventListener: (type, fn) => (listeners[type] = fn) };
  return { made, Ctx, fetch, fetched, storage, items, doc, listeners };
}

const world = (extra = {}) => ({
  player: { x: 0, y: 0, vx: 0, vy: 0 },
  vehicles: [{ id: 1, x: 0, y: 60, yaw: Math.PI, speed: 30 }],
  ...extra,
});

function engine(audio, options = {}) {
  return createStreetSound({
    AudioContext: audio.Ctx,
    fetch: audio.fetch,
    storage: audio.storage,
    doc: audio.doc,
    ...options,
  });
}

test("nothing is created or fetched before start", async () => {
  const audio = fakeAudio();
  const sound = engine(audio);
  assert.equal(sound.update(world()), false);
  sound.horn(0, 0);
  sound.splash(0, 0);
  assert.equal(audio.made.contexts, 0);
  assert.equal(audio.fetched.length, 0);
});

test("starting with sound on resumes the context and fetches each clip once", async () => {
  const audio = fakeAudio();
  const sound = engine(audio, { base: "audio/sfx/" });
  assert.equal(await sound.start(), "running");
  await sound.start();
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(audio.fetched.length, CLIP_FILES.length);
  assert.deepEqual(audio.fetched.sort(), CLIP_FILES.map((n) => `audio/sfx/${n}.mp3`).sort());
  assert.equal(sound.stats().clipsLoaded, CLIP_FILES.length);
});

test("with sound off, start creates nothing and fetches nothing", async () => {
  const audio = fakeAudio();
  audio.items.set(SFX_KEY, JSON.stringify({ on: false }));
  const sound = engine(audio);
  assert.equal(sound.on, false);
  assert.equal(await sound.start(), "off");
  assert.equal(audio.made.contexts, 0);
  assert.equal(audio.fetched.length, 0);
  assert.equal(sound.update(world()), false);
});

test("switching off persists, silences and suspends; update is then a no-op", async () => {
  const audio = fakeAudio();
  const sound = engine(audio);
  await sound.start();
  assert.equal(sound.update(world()), true);
  const before = audio.made.nodes;
  sound.setOn(false);
  assert.deepEqual(JSON.parse(audio.items.get(SFX_KEY)), { on: false });
  assert.equal(sound.update(world()), false);
  sound.horn(0, 0);
  sound.bird(0, 0, 40, "crow");
  assert.equal(audio.made.nodes, before, "no nodes while off");
  await new Promise((r) => setTimeout(r, 350));
  assert.equal(audio.made.ctx.state, "suspended");
  await sound.setOn(true);
  assert.equal(audio.made.ctx.state, "running");
  assert.equal(sound.update(world()), true);
});

test("a hidden tab suspends the context and a visible one resumes it", async () => {
  const audio = fakeAudio();
  const sound = engine(audio);
  await sound.start();
  audio.doc.hidden = true;
  audio.listeners.visibilitychange();
  await Promise.resolve();
  assert.equal(audio.made.ctx.state, "suspended");
  assert.equal(sound.update(world()), false);
  audio.doc.hidden = false;
  audio.listeners.visibilitychange();
  await Promise.resolve();
  assert.equal(audio.made.ctx.state, "running");
});

test("vehicles get voices, cars and buses use clips, trains report underground, sirens shift", async () => {
  const audio = fakeAudio();
  const sound = engine(audio, { voices: 3, trainVoices: 2 });
  await sound.start();
  await new Promise((r) => setTimeout(r, 0));
  sound.update(
    world({
      vehicles: [
        { id: 1, x: 0, y: 60, yaw: Math.PI, speed: 30 },
        { id: 2, x: 30, y: 0, yaw: 0, speed: 0, bus: true },
        { id: 3, x: 900, y: 0, yaw: 0, speed: 30 },
        { id: 4, x: -200, y: 0, yaw: Math.PI / 2, speed: 70, siren: true },
        { id: 5, x: NaN, y: 0, yaw: 0, speed: 30 },
      ],
      trains: [
        { id: "a", x: 100, y: 0, heading: 0, speed: 40, underground: false },
        { id: "b", x: 0, y: 20, heading: 0, speed: 40, underground: true },
        { id: "c", x: 2000, y: 0, heading: 0, speed: 40 },
      ],
    }),
  );
  const s = sound.stats();
  assert.equal(s.vehicleVoices, 2, "the far car and the NaN car get none");
  assert.equal(s.busVoices, 1);
  assert.equal(s.recordedCars, 1, "the car plays the recorded car loop");
  assert.equal(s.trafficBed, "clip", "the street bed is the recorded traffic loop");
  assert.deepEqual(s.voiceDoppler.map((f) => f > 1), [false, true], "the parked bus is unshifted, the car approaches");
  assert.deepEqual(s.trainVoices.map((t) => t.id).sort(), ["a", "b"]);
  assert.equal(s.trainVoices.find((t) => t.id === "b").underground, true);
  assert.ok(s.sirenActive && s.sirenDoppler > 1.06);
  assert.ok(s.trafficGain > 0);
  assert.deepEqual(s.log.map((e) => e.name), ["siren", "horn"], "the car 1.75 s away honks");
});

test("a car honks once per approach from its own position", async () => {
  const audio = fakeAudio();
  const sound = engine(audio);
  await sound.start();
  const car = { id: 7, x: 0, y: 50, yaw: Math.PI, speed: 30 };
  sound.update(world({ vehicles: [car] }));
  sound.update(world({ vehicles: [{ ...car, y: 45 }] }));
  const horns = sound.stats().log.filter((e) => e.name === "horn");
  assert.equal(horns.length, 1);
  assert.deepEqual([horns[0].x, horns[0].y], [0, 50]);
  sound.update(world({ vehicles: [{ ...car, id: 8, fade: 0.2 }] }));
  assert.equal(sound.stats().log.filter((e) => e.name === "horn").length, 1, "a faded car does not honk");
});

test("one-shots use the clips once loaded and synthesis before", async () => {
  const audio = fakeAudio();
  let release;
  const gate = new Promise((r) => (release = r));
  const slow = async (url) => {
    await gate;
    return audio.fetch(url);
  };
  const sound = engine(audio, { fetch: slow });
  await sound.start();
  let sources = audio.made.sources;
  sound.splash(0, 0);
  const synth = audio.made.sources - sources;
  assert.ok(synth >= 2, "noise bursts stand in for the clip");
  release();
  await new Promise((r) => setTimeout(r, 0));
  sources = audio.made.sources;
  sound.splash(0, 0);
  assert.equal(audio.made.sources - sources, 1, "one clip source");
  sources = audio.made.sources;
  sound.bird(10, 10, 50, "goose");
  assert.equal(audio.made.sources - sources, 1);
  assert.deepEqual(
    sound.stats().log.map((e) => e.name),
    ["splash", "splash", "goose"],
  );
});

test("a failed clip leaves synthesis in place", async () => {
  const audio = fakeAudio();
  const sound = engine(audio, { fetch: async () => ({ ok: false }) });
  await sound.start();
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(sound.stats().clipsLoaded, 0);
  const before = audio.made.sources;
  sound.splash(0, 0);
  assert.ok(audio.made.sources - before >= 2);
});

test("a non-finite listener or player is skipped without throwing", async () => {
  const audio = fakeAudio();
  const sound = engine(audio);
  await sound.start();
  sound.setListener(NaN, 0, 0);
  assert.equal(sound.update({ player: { x: NaN, y: 0, vx: 0, vy: 0 }, vehicles: [] }), false);
  sound.quiet();
  assert.equal(sound.stats().vehicleVoices, 0);
});

test("a footfall is a synthesized one-shot, counted, and silent while off", async () => {
  const audio = fakeAudio();
  const sound = engine(audio);
  sound.step(3, 0);
  assert.equal(audio.made.contexts, 0, "nothing before start");
  await sound.start();
  const before = audio.made.nodes;
  sound.step(3, 0, 0.8);
  assert.ok(audio.made.nodes > before);
  assert.equal(sound.stats().steps, 1);
  assert.equal(sound.stats().events, 0, "footfalls are not logged as events");
  sound.setOn(false);
  const off = audio.made.nodes;
  sound.step(3, 0);
  assert.equal(audio.made.nodes, off);
  assert.equal(sound.stats().steps, 1);
});
