import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { FIRE_SPEED, fireTruckAt, fireTruckSlot, launchFireTruck, parkwayTraffic, trafficAt } from "./parkway-traffic.mjs";
import { dopplerFactor } from "./street-sound.mjs";

test("each simulated vehicle reports its lane speed and moves along its yaw", () => {
  for (const area of ["avenue", "memorial"]) {
    const areas = { [area]: true };
    const now = new Map(trafficAt(100, areas).map((p) => [p.id, p]));
    const next = new Map(trafficAt(100.1, areas).map((p) => [p.id, p]));
    assert.ok(now.size > 10, area);
    let checked = 0;
    for (const [id, p] of now) {
      assert.ok(Number.isInteger(id));
      // Fleet velocity: avenue 26 + 1.37 per route, Memorial Drive 42 to 47 ft/s.
      if (area === "avenue") assert.ok(Math.abs(p.speed - (26 + p.route * 1.37)) < 1e-9);
      else assert.ok(p.speed >= 42 && p.speed <= 47);
      const q = next.get(id);
      if (!q || q.d < p.d) continue; // wrapped to the lane start
      const vx = (q.x - p.x) / 0.1,
        vy = (q.y - p.y) / 0.1;
      const moved = Math.hypot(vx, vy);
      if (moved < 1) continue;
      // Same direction as the yaw, at about the reported speed.
      assert.ok((vx * Math.sin(p.yaw) + vy * Math.cos(p.yaw)) / moved > 0.9, `${area} ${id} heads along its yaw`);
      assert.ok(Math.abs(moved - p.speed) / p.speed < 0.25, `${area} ${id} speed`);
      checked++;
    }
    assert.ok(checked > 10, area);
  }
});

test("the illustrative fire truck is scheduled every 3 to 6 minutes of street time", () => {
  assert.equal(fireTruckSlot(0), null);
  assert.equal(fireTruckSlot(179), null, "never in the first three minutes");
  const starts = [];
  for (let t = 0; t < 4 * 3600; t += 5) {
    const slot = fireTruckSlot(t);
    if (slot && slot.index === starts.length) starts.push(slot.start);
  }
  assert.ok(starts.length > 30);
  assert.ok(starts[0] >= 180 && starts[0] <= 360);
  for (let i = 1; i < starts.length; i++) {
    const gap = starts[i] - starts[i - 1];
    assert.ok(gap >= 180 && gap <= 360, `gap ${gap}`);
  }
  // Deterministic.
  assert.deepEqual(fireTruckSlot(5000), fireTruckSlot(5000));
});

test("the fire truck runs past a visitor near a lane, siren on, and Doppler falls as it passes", () => {
  const areas = { avenue: true };
  const near = trafficAt(100, areas)[0];
  assert.equal(launchFireTruck(near.x + 5000, near.y + 5000, 300, areas), null, "nobody near a lane");
  const run = launchFireTruck(near.x, near.y, 300, areas);
  assert.ok(run && run.to > run.from);
  assert.equal(fireTruckAt(run, 299), null, "not before its start");
  const listener = { x: near.x, y: near.y };
  let closest = null, factors = [];
  for (let t = 300; ; t += 0.25) {
    const p = fireTruckAt(run, t);
    if (!p) break;
    assert.equal(p.siren, true);
    assert.equal(p.speed, FIRE_SPEED);
    const d = Math.hypot(p.x - listener.x, p.y - listener.y);
    const f = dopplerFactor(p, { x: Math.sin(p.yaw) * p.speed, y: Math.cos(p.yaw) * p.speed }, listener, { x: 0, y: 0 });
    factors.push(f);
    if (!closest || d < closest.d) closest = { d, i: factors.length - 1 };
  }
  assert.ok(closest.d < 30, `passes within ${closest.d.toFixed(1)} ft`);
  assert.ok(factors[0] > 1.05, "higher approaching");
  assert.ok(factors.at(-1) < 0.95, "lower receding");
  assert.equal(fireTruckAt(run, 300 + (run.to - run.from) / FIRE_SPEED + 1), null, "the run ends");
});

test("simulated traffic offers nothing to pick", () => {
  const scene = new T.Scene();
  const traffic = parkwayTraffic(scene, false);
  assert.equal(traffic.pick, undefined);
  assert.match(traffic.group.name, /Illustrative/);
});
