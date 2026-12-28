import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { MAX_BIRDS, SPECIES, flockAt, flockSetting, speciesFor, walkFlock } from "./walk-flock.mjs";

test("species follow the setting: geese by water, songbirds in parks, crows on streets", () => {
  assert.equal(flockSetting(true, 10), "river");
  assert.equal(flockSetting(true, 200), "river", "water wins over a park");
  assert.equal(flockSetting(false, 120), "park");
  assert.equal(flockSetting(false, 20), "street");
  assert.equal(speciesFor("river"), "goose");
  assert.equal(speciesFor("park"), "song");
  assert.equal(speciesFor("street"), "crow");
});

test("the flock is deterministic, overhead and near the visitor", () => {
  for (const species of Object.keys(SPECIES)) {
    const a = flockAt(400, 1000, 2000, species),
      b = flockAt(400, 1000, 2000, species);
    assert.deepEqual(a, b);
    assert.equal(a.length, SPECIES[species].count);
    assert.ok(a.length <= MAX_BIRDS);
    for (const m of a) {
      assert.ok(m.h >= 30 && m.h <= 110, `${species} at ${m.h} ft`);
      assert.ok(Math.hypot(m.x - 1000, m.y - 2000) < 320);
      assert.ok(Math.abs(m.flap) <= 1);
    }
    assert.notDeepEqual(flockAt(401, 1000, 2000, species), a, "it moves");
  }
  assert.deepEqual(flockAt(0, 0, 0, "siren"), []);
});

test("birds head along their circle", () => {
  const now = flockAt(100, 0, 0, "crow"),
    next = flockAt(100.05, 0, 0, "crow");
  now.forEach((m, i) => {
    const vx = next[i].x - m.x,
      vy = next[i].y - m.y,
      d = Math.hypot(vx, vy);
    // The centre drifts too, so allow a loose match.
    assert.ok((vx * Math.sin(m.yaw) + vy * Math.cos(m.yaw)) / d > 0.3);
  });
});

test("the flock layer draws one instance per member and names itself illustrative", () => {
  const scene = new T.Scene(),
    flock = walkFlock(scene, false),
    cam = new T.PerspectiveCamera();
  cam.position.set(100, 6, -200);
  flock.update(cam, 50, "goose");
  assert.equal(flock.group.children[0].count, SPECIES.goose.count);
  assert.equal(flock.members.length, SPECIES.goose.count);
  assert.equal(flock.species, "goose");
  assert.ok(flock.group.visible);
  assert.match(flock.group.name, /Illustrative/);
  const phone = walkFlock(new T.Scene(), true);
  phone.update(cam, 50, "song");
  assert.ok(phone.group.children[0].count <= 16);
});
