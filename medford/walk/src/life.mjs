// Street life and transit. MBTA station markers (records, approximate) once for the town. In
// illustrated mode, everything else is labelled illustration and vanishes in Geometry mode:
//   per tile    signal mast arms and heads at mapped OpenStreetMap signals (viewer/furniture.js), street
//               lamps and utility poles with wires, street-name blades, bus stop poles at MBTA stop points
//   near camera parked cars along the kerbs (clear of City driveways, crossings, signals and stops)
//   moving      cars that follow the street graph and stop for the illustrated signal phases, people on
//               the sidewalks, buses on MBTA route shapes that pause at their stops, and trains on the
//               MBTA lines that pause at stations. None of it is a live position.
// The plan (where things go) is pure, in life-streets.mjs; the furniture meshes are in life-props.mjs;
// the actors are viewer/vehicles.js and viewer/fleet-detail.mjs.
//
// Interface: createLife(ctx) -> {tile(t), frame(dt, now), mode()}; public: stats()
import {createActor, poseActor} from "../../../viewer/vehicles.js";
import {busGeometry, railGeometry} from "../../../viewer/fleet-detail.mjs";
import {tileKey, tileOf} from "./geo.mjs";
import {stationMarkers} from "./meshes.mjs";
import {LIFE_ILLUSTRATIONS, along, byTile, driveGraph, drivewayIndex, furniturePlan, hash, measure, nearestEdge,
  onRoad, polygonIndex, signalPhase, signalPlan} from "./life-streets.mjs";
import {fittingMeshes, label, lampMeshes, nameMeshes, signalMeshes, stopMeshes, vertexLambert} from "./life-props.mjs";

const FT = 3.28084;
// Fleet dimensions follow viewer/walk-trains.js (Railwayback fleet records); the Orange Line cars are
// approximate. Illustration: no live position.
const CONSISTS = {
  Orange: {cars: 6, length: 19.8 * FT, width: 3.05 * FT, body: "#C4C8CC", stripe: "#ED8B00", tall: 1},
  "Green-E": {cars: 2, length: 21.95 * FT, width: 2.64 * FT, body: "#F2F2F0", stripe: "#00843D", tall: 1.12, pantograph: true},
  "CR-Lowell": {cars: 5, length: 25.91 * FT, width: 3.05 * FT, body: "#C4C8CC", stripe: "#80276C", tall: 1.33,
    lead: {length: 21.64 * FT, body: "#80276C", stripe: "#FFD100", tall: 1.36}},
};

const ROAD_Z = 0.05, WALK_Z = 0.42;

/** The kerb nearest a point: {x, y} set back from the street edge, {u, v} toward the street, rank. */
function kerbAt(g, x, y) {
  const hit = nearestEdge(g, x, y, 80, e => e.rank >= 0);
  if (!hit) return {x, y, u: 1, v: 0, rank: -1};
  let u = hit.x - x, v = hit.y - y;
  const d = Math.hypot(u, v);
  if (d < 0.5) {
    // On the centreline: take the right-hand side of the street.
    const p = along(hit.e, hit.s);
    u = -p.dy;
    v = p.dx;
  } else {
    u /= d;
    v /= d;
  }
  const back = hit.e.width / 2 + 2.2;
  return {x: hit.x - u * back, y: hit.y - v * back, u, v, rank: hit.e.rank};
}

export function createLife(ctx) {
  const {THREE, data} = ctx;
  const ground = (x, y) => data.terrain.surface(x, y);
  let stations = null, plan = null;
  const signalSets = new Map(); // tile key -> [signal {set, s}]
  const near = new THREE.Group();
  near.name = "street life";
  ctx.world.add(near);
  let parkedAt = null, parkedMeshes = null;
  const cars = [], people = [], buses = [], trains = [];
  let clock = 0, blobs = null;

  // ---------- the plan ----------

  function features(layer) {
    const set = new Set();
    for (const list of data.items.values()) for (const it of list) if (it.layer === layer) set.add(it.f);
    return [...set];
  }

  function makePlan() {
    const layers = data.layers;
    const g = driveGraph(layers["osm:streets"] || []);
    const signals = signalPlan(g, (layers["osm:signals"] || []).filter(f => f.kind === "point").map(f => [f.g[0] / 10, f.g[1] / 10]));
    const drives = layers["city:driveways"] ? drivewayIndex(layers["city:driveways"]) : null;
    const stops = features("mbta:stops").map(f => f.stop);
    const avoid = [
      ...(layers["osm:crossings"] || []).filter(f => f.kind === "point").map(f => [f.g[0] / 10, f.g[1] / 10, 14]),
      ...stops.map(s => [s.point[0], s.point[1], 40]),
    ];
    const walks = layers["city:sidewalks"] ? polygonIndex(layers["city:sidewalks"]) : null;
    const f = furniturePlan(g, {avoid, drives, signals, walks});
    const key = (x, y) => tileKey(...tileOf(x, y));
    // Signal centres near each node, so a car can find the intersection it is approaching.
    const signalOf = new Map();
    for (const s of signals)
      g.nodes.forEach((n, i) => {
        if (Math.hypot(n.x - s.x, n.y - s.y) < 75) signalOf.set(i, s);
      });
    const parked = [];
    const cells = new Map();
    for (const p of f.parked) {
      const k = Math.floor(p.x / 200) + "," + Math.floor(p.y / 200);
      if (!cells.has(k)) cells.set(k, []);
      cells.get(k).push(p);
      parked.push(p);
    }
    const busLines = features("mbta:bus").map(b => ({route: b.route, ...measure(Float64Array.from(b.g, v => v / 10))})).filter(m => m.len > 200);
    const railLines = features("mbta:rail").map(r => ({route: r.route, ...measure(Float64Array.from(r.g, v => v / 10))})).filter(m => m.len > 400);
    for (const l of busLines) l.stops = stops.filter(s => s.routes.includes(l.route)).map(s => projectOn(l, s.point)).filter(p => p && p.d < 60).map(p => p.s).sort((a, b) => a - b);
    for (const l of railLines) l.stops = data.stations.filter(s => s.routes.includes(l.route)).map(s => projectOn(l, s.point)).filter(p => p && p.d < 300).map(p => p.s).sort((a, b) => a - b);
    // Bus stop poles at the kerb nearest each MBTA stop point, and a bench beside those on main streets.
    const placed = stops.map(st => ({...st, ...kerbAt(g, st.point[0], st.point[1])}));
    const fittings = [...f.fittings];
    for (const st of placed) {
      if (!(st.rank >= 2)) continue;
      const bx = st.x - st.u * 3.2 + st.v * 7, by = st.y - st.v * 3.2 - st.u * 7;
      if (drives && drives.hit(bx, by, 1)) continue;
      fittings.push({kind: "bench", x: bx, y: by, detail: [st.v * 6, -st.u * 6]});
    }
    return {
      g, signals, signalOf, stops, walks, sidewalk: new Map(),
      signalsByTile: byTile(signals, key), lampsByTile: byTile(f.lamps, key), namesByTile: byTile(f.names, key),
      stopsByTile: byTile(placed, key), fittingsByTile: byTile(fittings, key),
      parked, parkedCells: cells, busLines, railLines,
      counts: {signals: signals.length, lamps: f.lamps.length, parked: parked.length, names: f.names.length},
    };
  }

  function projectOn(m, [x, y]) {
    let best = null;
    for (let k = 1; k < m.cum.length; k++) {
      const ax = m.pts[2 * k - 2], ay = m.pts[2 * k - 1], dx = m.pts[2 * k] - ax, dy = m.pts[2 * k + 1] - ay;
      const L2 = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / L2));
      const d = Math.hypot(ax + t * dx - x, ay + t * dy - y);
      if (!best || d < best.d) best = {d, s: m.cum[k - 1] + t * Math.sqrt(L2)};
    }
    return best;
  }

  const ensure = () => plan || (ctx.ready() || data.layers["osm:streets"] ? (plan = makePlan()) : null);
  const illustrated = () => ctx.state && ctx.state.mode === "illustrated";

  // ---------- per tile furniture ----------

  function tile(t) {
    if (!illustrated() || !ensure()) return null;
    const group = new THREE.Group();
    group.name = "street furniture " + t.key;
    const phone = ctx.phone();
    const sets = [];
    for (const s of plan.signalsByTile.get(t.key) || []) {
      const m = signalMeshes(THREE, s, ground, phone);
      group.add(m.group);
      sets.push(m);
    }
    if (sets.length) signalSets.set(t.key, sets);
    const lamps = lampMeshes(THREE, plan.lampsByTile.get(t.key) || [], ground, phone);
    if (lamps) group.add(lamps);
    const names = nameMeshes(THREE, plan.namesByTile.get(t.key) || [], ground);
    if (names) group.add(names);
    const stops = stopMeshes(THREE, plan.stopsByTile.get(t.key) || [], ground);
    if (stops) group.add(stops);
    const fittings = fittingMeshes(THREE, plan.fittingsByTile.get(t.key) || [], ground, phone);
    if (fittings) group.add(fittings);
    return group.children.length ? group : null;
  }
  ctx.on("untile", key => signalSets.delete(key));

  // ---------- parked cars near the camera ----------

  const carShapes = [];
  function carShape(k) {
    if (!carShapes[k]) {
      const kind = k % 7 === 6 ? "truck" : "car";
      const a = createActor(kind, 4000 + k);
      carShapes[k] = {geometry: a.children[0].geometry, kind};
    }
    return carShapes[k];
  }

  function buildParked(x, y) {
    const r = ctx.phone() ? 330 : 560, variants = ctx.phone() ? 6 : 12;
    if (!parkedMeshes) {
      parkedMeshes = [];
      for (let k = 0; k < variants; k++) {
        const mesh = new THREE.InstancedMesh(carShape(k).geometry, vertexLambert(THREE), 160);
        mesh.name = "parked cars";
        mesh.castShadow = mesh.receiveShadow = true;
        mesh.frustumCulled = false;
        mesh.userData.illustration = LIFE_ILLUSTRATIONS.vehicles;
        mesh.raycast = () => {};
        near.add(mesh);
        parkedMeshes.push(mesh);
      }
    }
    const counts = parkedMeshes.map(() => 0);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    for (let i = Math.floor((x - r) / 200); i <= Math.floor((x + r) / 200); i++)
      for (let j = Math.floor((y - r) / 200); j <= Math.floor((y + r) / 200); j++)
        for (const c of plan.parkedCells.get(i + "," + j) || []) {
          const d = Math.hypot(c.x - x, c.y - y);
          // Never park on the walker.
          if (d > r || d < 24) continue;
          const k = c.seed % parkedMeshes.length, mesh = parkedMeshes[k];
          if (counts[k] >= mesh.instanceMatrix.count) continue;
          q.setFromAxisAngle(up, -c.h);
          mesh.setMatrixAt(counts[k]++, m.compose(p.set(c.x, ground(c.x, c.y) + ROAD_Z, -c.y), q, one));
        }
    parkedMeshes.forEach((mesh, k) => {
      mesh.count = counts[k];
      mesh.instanceMatrix.needsUpdate = true;
    });
    parkedAt = [x, y];
  }

  // ---------- moving actors ----------

  function blobShadows() {
    if (blobs) return blobs;
    const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
    let map = null;
    if (canvas) {
      canvas.width = canvas.height = 64;
      const c = canvas.getContext("2d"), grad = c.createRadialGradient(32, 32, 4, 32, 32, 32);
      grad.addColorStop(0, "rgba(0,0,0,0.55)");
      grad.addColorStop(0.6, "rgba(0,0,0,0.32)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = grad;
      c.fillRect(0, 0, 64, 64);
      map = new THREE.CanvasTexture(canvas);
    }
    const g = new THREE.PlaneGeometry(1, 1);
    g.rotateX(-Math.PI / 2);
    blobs = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({map, transparent: true, depthWrite: false, color: 0xffffff}), 96);
    blobs.name = "contact shadows";
    blobs.frustumCulled = false;
    blobs.renderOrder = 1;
    blobs.userData.illustration = LIFE_ILLUSTRATIONS.vehicles;
    blobs.raycast = () => {};
    blobs.count = 0;
    near.add(blobs);
    return blobs;
  }

  function spawnEdge(x, y, r, min, accept) {
    const list = [];
    plan.g.index.near(x, y, r, e => accept(e) && list.push(e));
    // Most arrivals go where the camera looks, so the street in view is busy.
    const f = ctx.camera.getWorldDirection(new THREE.Vector3()), fl = Math.hypot(f.x, f.z) || 1;
    for (let tries = 0; tries < 24 && list.length; tries++) {
      const e = list[Math.floor(Math.random() * list.length)];
      const s = Math.random() * e.len, p = along(e, s);
      const d = Math.hypot(p.x - x, p.y - y);
      if (d > r || d < min) continue;
      if (tries < 16 && ((p.x - x) * f.x - (p.y - y) * f.z) / fl / (d || 1) < 0.6) continue;
      return {e, s};
    }
    return null;
  }

  function nextEdge(e, n, accept, from) {
    const node = plan.g.nodes[n];
    const options = node.edges.map(id => plan.g.edges[id]).filter(o => o !== e && accept(o, n));
    if (!options.length) return null;
    // Prefer going straight on and staying on a street of the same name.
    let best = null, bestScore = -Infinity;
    for (const o of options) {
      const p = along(o, o.a === n ? Math.min(30, o.len) : Math.max(0, o.len - 30));
      const dx = p.x - node.x, dy = p.y - node.y, dl = Math.hypot(dx, dy) || 1;
      const straight = (dx * from[0] + dy * from[1]) / dl;
      const score = straight * 1.2 + (o.name && o.name === e.name ? 0.8 : 0) + o.rank * 0.15 + Math.random() * 1.6;
      if (score > bestScore) {
        bestScore = score;
        best = o;
      }
    }
    return best;
  }

  const drivable = (o, n) => o.rank >= 1 && (o.oneway === 0 || (o.oneway === 1 ? o.a === n : o.b === n));
  const walkable = o => o.rank >= 0 && o.rank <= 4;
  // Whether the sidewalk line on one side of an edge is a sidewalk: clear of every carriageway and, with
  // the City layers, on a City sidewalk outline.
  function sidewalkOn(e, side) {
    const key = e.id * 2 + (side > 0 ? 1 : 0);
    if (plan.sidewalk.has(key)) return plan.sidewalk.get(key);
    let good = 0;
    const p = {};
    for (let k = 1; k <= 5; k++) {
      along(e, (e.len * k) / 6, p);
      const off = side * (e.width / 2 + 3.6), x = p.x + p.dy * off, y = p.y - p.dx * off;
      if (!onRoad(plan.g, x, y, -0.8) && (!plan.walks || plan.walks.hit(x, y, 2.5))) good++;
    }
    const ok = good >= 3;
    plan.sidewalk.set(key, ok);
    return ok;
  }

  // An agent travels edge e in direction dir (1: a to b), at distance s from its entry end.
  function place(a, out) {
    const e = a.e, param = a.dir > 0 ? a.s : e.len - a.s;
    const p = along(e, param, a.tmp || (a.tmp = {}));
    const tx = p.dx * a.dir, ty = p.dy * a.dir;
    out.x = p.x + ty * a.off;
    out.y = p.y - tx * a.off;
    out.heading = Math.atan2(tx, ty);
    return out;
  }

  function advance(a, step, accept) {
    a.s += step;
    while (a.s > a.e.len) {
      const n = a.dir > 0 ? a.e.b : a.e.a;
      const before = place(a, {});
      const from = [Math.sin(before.heading), Math.cos(before.heading)];
      const next = nextEdge(a.e, n, accept, from);
      a.s -= a.e.len;
      if (next) {
        a.e = next;
        a.dir = next.a === n ? 1 : -1;
      } else {
        a.dir = -a.dir; // a dead end: turn back, a person on the same sidewalk
        if (a.side) a.side = -a.side;
      }
      if (a.lane) a.off = a.lane(a.e);
      const after = place(a, {});
      a.blend = [before.x - after.x, before.y - after.y];
    }
  }

  function laneFor(e) {
    if (e.oneway) return Math.min(4, e.width / 6);
    return Math.max(2.8, Math.min(6.5, e.width / 4 - (e.width >= 22 && e.width < 30 ? 0.8 : 0)));
  }

  // A rider keeps to the right edge of the street.
  const bikeLane = e => Math.max(2, e.width / 2 - 2.8) * (e.oneway ? 0.9 : 1);

  function addCar(x, y, min, bike = false) {
    const at = spawnEdge(x, y, ctx.phone() ? 520 : 760, min, e => e.rank >= 1 && e.len > 30 && (!bike || e.rank <= 4));
    if (!at) return;
    const e = at.e;
    let dir = Math.random() < 0.5 ? 1 : -1;
    if (e.oneway) dir = e.oneway;
    const id = Math.floor(Math.random() * 1e6);
    const kind = bike ? "bike" : Math.random() < 0.08 ? "truck" : "car";
    const actor = createActor(kind, id);
    actor.traverse(o => {
      o.castShadow = false;
      o.userData.illustration = LIFE_ILLUSTRATIONS.vehicles;
      o.raycast = () => {};
    });
    near.add(actor);
    const vmax = bike ? 14 + Math.random() * 5 : (e.rank >= 3 ? 34 : e.rank >= 2 ? 30 : 24) * (0.85 + Math.random() * 0.3);
    const lane = bike ? bikeLane : laneFor;
    cars.push({actor, e, dir, s: dir > 0 ? at.s : e.len - at.s, off: lane(e), lane, v: vmax * 0.7, vmax, kind, blend: null,
      len: kind === "truck" ? 25 : bike ? 6 : 15.5, bike});
  }

  function addPerson(x, y, min) {
    const dir = Math.random() < 0.5 ? 1 : -1, side = Math.random() < 0.5 ? 1 : -1;
    const at = spawnEdge(x, y, ctx.phone() ? 300 : 460, min, e => walkable(e) && e.len > 20 && sidewalkOn(e, side * dir));
    if (!at) return;
    const e = at.e;
    const a = {e, dir, side, s: dir > 0 ? at.s : e.len - at.s, v: 3.9 + Math.random() * 1.3, phase: Math.random(), blend: null};
    a.lane = o => a.side * (o.width / 2 + 3.6 + (hash(o.id, a.side) - 0.5) * 1.6);
    a.accept = (o, n) => walkable(o) && sidewalkOn(o, a.side * (o.a === n ? 1 : -1));
    a.off = a.lane(e);
    const p = place(a, {});
    const movement = ctx.get("movement");
    if (movement && movement.inside && movement.inside(p.x, p.y)) return;
    a.actor = createActor("ped", Math.floor(Math.random() * 1e6));
    a.actor.traverse(o => {
      o.castShadow = !ctx.phone();
      o.userData.illustration = LIFE_ILLUSTRATIONS.people;
      o.raycast = () => {};
    });
    near.add(a.actor);
    people.push(a);
  }

  function drop(list, i) {
    const a = list[i];
    if (a.actor) {
      near.remove(a.actor);
      a.actor.traverse(o => o.geometry && !o.userData.keep && o.geometry.dispose());
    }
    if (a.meshes) for (const m of a.meshes) near.remove(m);
    list.splice(i, 1);
  }

  function signalStop(car, ahead) {
    // Distance to the stop line of a red or yellow signal at the end of this edge, or Infinity.
    const n = car.dir > 0 ? car.e.b : car.e.a, s = plan.signalOf.get(n);
    if (!s) return Infinity;
    const node = plan.g.nodes[n];
    const p = place(car, {});
    const dx = p.x - s.x, dy = p.y - s.y, dl = Math.hypot(dx, dy) || 1;
    let best = null, dot = -2;
    for (const ap of s.approaches) {
      const d = (dx * ap.d[0] + dy * ap.d[1]) / dl;
      if (d > dot) {
        dot = d;
        best = ap;
      }
    }
    if (!best) return Infinity;
    const phase = signalPhase(best.group, clock, (s.x * 7.3 + s.y * 3.1) % 56);
    const toNode = car.e.len - car.s;
    const line = toNode - Math.max(2, best.stop - Math.hypot(node.x - s.x, node.y - s.y)) - car.len / 2;
    if (phase === "green" || line < -1) return Infinity;
    if (phase === "yellow" && line < car.v * 1.1) return Infinity; // too close to stop: go through
    return line < ahead ? line : Infinity;
  }

  function driveCars(dt) {
    const cam = ctx.camera.position, x = cam.x, y = -cam.z;
    const pos = cars.map(c => place(c, {}));
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i];
      // Follow the car ahead on the same street and side.
      let gap = Infinity;
      for (let j = 0; j < cars.length; j++) {
        if (i === j) continue;
        const o = cars[j];
        const dx = pos[j].x - pos[i].x, dy = pos[j].y - pos[i].y;
        const fwd = dx * Math.sin(pos[i].heading) + dy * Math.cos(pos[i].heading);
        const side = Math.abs(dx * Math.cos(pos[i].heading) - dy * Math.sin(pos[i].heading));
        // Cars pass riders who keep to the edge.
        const width = o.bike !== c.bike ? 2.6 : 4.5;
        if (fwd > 0 && side < width && Math.cos(pos[j].heading - pos[i].heading) > 0.5) gap = Math.min(gap, fwd - (c.len + o.len) / 2);
      }
      // The walker is an obstacle too.
      {
        const dx = x - pos[i].x, dy = y - pos[i].y;
        const fwd = dx * Math.sin(pos[i].heading) + dy * Math.cos(pos[i].heading);
        const side = Math.abs(dx * Math.cos(pos[i].heading) - dy * Math.sin(pos[i].heading));
        if (fwd > 0 && side < 5.5) gap = Math.min(gap, fwd - c.len / 2 - 16);
      }
      const stop = signalStop(c, 160);
      const room = Math.min(gap - 6, stop);
      const target = room < Infinity ? Math.max(0, Math.min(c.vmax, Math.sqrt(Math.max(0, 2 * 9 * room)))) : c.vmax;
      c.v += Math.max(-20 * dt, Math.min(7 * dt, target - c.v));
      if (c.v < 0.05 && target < 0.05) c.v = 0;
      advance(c, c.v * dt, drivable);
      const p = place(c, {});
      if (c.blend) {
        const k = Math.exp(-dt * 2.2);
        c.blend[0] *= k;
        c.blend[1] *= k;
        p.x += c.blend[0];
        p.y += c.blend[1];
        if (Math.hypot(...c.blend) < 0.05) c.blend = null;
      }
      c.shown = c.shown === undefined ? p.heading : c.shown + wrap(p.heading - c.shown) * Math.min(1, dt * 5);
      c.wheel = (c.wheel || 0) + (c.v * dt) / (c.bike ? 16 : 7);
      poseActor(c.actor, {x: p.x, y: p.y, heading: c.shown, elevation: ground(p.x, p.y) + ROAD_Z}, c.wheel);
      c.at = p;
    }
    for (let i = cars.length - 1; i >= 0; i--) if (Math.hypot(cars[i].at.x - x, cars[i].at.y - y) > (ctx.phone() ? 640 : 900)) drop(cars, i);
  }

  function walkPeople(dt) {
    const cam = ctx.camera.position, x = cam.x, y = -cam.z;
    const movement = ctx.get("movement");
    for (let i = people.length - 1; i >= 0; i--) {
      const a = people[i];
      advance(a, a.v * dt, a.accept);
      const p = place(a, {});
      if (a.blend) {
        const k = Math.exp(-dt * 1.2);
        a.blend[0] *= k;
        a.blend[1] *= k;
        p.x += a.blend[0];
        p.y += a.blend[1];
        if (Math.hypot(...a.blend) < 0.05) a.blend = null;
      }
      a.check = (a.check || 0) - dt;
      if (a.check <= 0 && movement && movement.inside) {
        a.check = 0.6;
        // Walking into a building: turn back.
        if (movement.inside(p.x + Math.sin(p.heading) * 2, p.y + Math.cos(p.heading) * 2)) {
          a.dir = -a.dir;
          a.side = -a.side;
          a.s = a.e.len - a.s;
        }
      }
      a.shown = a.shown === undefined ? p.heading : a.shown + wrap(p.heading - a.shown) * Math.min(1, dt * 4);
      a.phase += (a.v * dt) / 5.3;
      const d = Math.hypot(p.x - x, p.y - y);
      // Far people step less often: the stride rewrites the mesh.
      const phase = d < 160 || !ctx.phone() ? a.phase : Math.floor(a.phase * 4) / 4;
      poseActor(a.actor, {x: p.x, y: p.y, heading: a.shown, elevation: ground(p.x, p.y) + WALK_Z}, phase);
      if (d > (ctx.phone() ? 380 : 560)) drop(people, i);
    }
  }

  // Buses and trains run along MBTA shapes: lines in feet with stop distances.
  let busShape = null;
  const railShapes = new Map();
  function railShape(route, variant) {
    const key = route + variant;
    if (!railShapes.has(key)) {
      const g = railGeometry(CONSISTS[route], variant, route);
      railShapes.set(key, g);
    }
    return railShapes.get(key);
  }

  function addLiner(list, lines, x, y, r, make, speed) {
    const candidates = lines.filter(l => !list.some(o => o.line === l)).map(l => ({l, p: projectOn(l, [x, y])})).filter(c => c.p.d < r);
    if (!candidates.length) return false;
    const {l, p} = candidates[Math.floor(Math.random() * candidates.length)];
    // Start upstream, out of sight, so it arrives; the first one of a visit starts in view.
    const s = Math.max(0, p.s - (list.started ? r * 0.9 + Math.random() * 300 : 60 + Math.random() * 260));
    list.started = true;
    if (l.len - s < 600) return false;
    const o = {line: l, s, v: speed, vmax: speed, dwell: 0, served: new Set(), meshes: make(l)};
    for (const m of o.meshes) near.add(m);
    list.push(o);
    return true;
  }

  function runLiner(o, dt, length, offset, accel) {
    const next = o.line.stops.find(s => s > o.s - length / 2 + 1 && !o.served.has(s));
    let target = o.vmax;
    if (o.dwell > 0) {
      o.dwell -= dt;
      target = 0;
      if (o.dwell <= 0) o.served.add(o.dwell_at);
    } else if (next !== undefined) {
      const room = next + length / 2 - o.s - length / 2;
      if (room < 60 * o.vmax / 25) target = Math.min(target, Math.sqrt(Math.max(0, 2 * accel * Math.max(0, room))));
      if (room < 1.5 && o.v < 2) {
        o.dwell = o.kind === "train" ? 22 : 7;
        o.dwell_at = next;
      }
    }
    o.v += Math.max(-accel * 2 * dt, Math.min(accel * dt, target - o.v));
    o.s += Math.max(0, o.v) * dt;
  }

  function poseOn(mesh, line, s, half, offset, lift) {
    const a = along(line, Math.max(0, s - half * 0.8)), b = along(line, Math.min(line.len, s + half * 0.8));
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    const tx = dx / d, ty = dy / d;
    const x = (a.x + b.x) / 2 + ty * offset, y = (a.y + b.y) / 2 - tx * offset;
    mesh.position.set(x, ground(x, y) + lift, -y);
    mesh.rotation.y = -Math.atan2(tx, ty) + Math.PI;
    return [x, y, Math.atan2(tx, ty)];
  }

  function moveBuses(dt) {
    for (let i = buses.length - 1; i >= 0; i--) {
      const b = buses[i];
      runLiner(b, dt, 40, 0, 4);
      const [x, y, h] = poseOn(b.meshes[0], b.line, b.s, 20, 5.5, ROAD_Z);
      b.at = [x, y, h];
      const cam = ctx.camera.position;
      if (b.s >= b.line.len - 1 || Math.hypot(x - cam.x, y + cam.z) > 1500) drop(buses, i);
    }
  }

  function moveTrains(dt) {
    for (let i = trains.length - 1; i >= 0; i--) {
      const t = trains[i];
      const spec = CONSISTS[t.line.route], gap = 3;
      const lengths = t.meshes.map((m, k) => (k === 0 && spec.lead ? spec.lead.length : spec.length));
      const total = lengths.reduce((a, b) => a + b + gap, 0);
      runLiner(t, dt, total, 0, 2.6);
      let s = t.s;
      t.meshes.forEach((m, k) => {
        const L = lengths[k];
        poseOn(m, t.line, s - L / 2, L / 2, 0, 0.6);
        s -= L + gap;
      });
      const cam = ctx.camera.position, head = along(t.line, t.s), tail = along(t.line, Math.max(0, t.s - total));
      const far = Math.min(Math.hypot(head.x - cam.x, head.y + cam.z), Math.hypot(tail.x - cam.x, tail.y + cam.z));
      if (t.s - total >= t.line.len - 1 || far > 2200) drop(trains, i);
    }
  }

  function makeBus() {
    if (!busShape) busShape = busGeometry();
    const mesh = new THREE.Mesh(busShape, vertexLambert(THREE));
    mesh.userData = {illustration: LIFE_ILLUSTRATIONS.transit, keep: true};
    mesh.name = "MBTA bus (illustration)";
    mesh.raycast = () => {};
    return [mesh];
  }

  function makeTrain(line) {
    const spec = CONSISTS[line.route];
    const n = ctx.phone() ? Math.min(spec.cars, 3) : spec.cars;
    const meshes = [];
    for (let k = 0; k < n + (spec.lead ? 1 : 0); k++) {
      const variant = spec.lead ? (k === 0 ? "loco" : "car") : k === 0 ? "head" : k === n - 1 ? "tail" : "car";
      const mesh = new THREE.Mesh(railShape(line.route, variant), vertexLambert(THREE));
      mesh.userData = {illustration: LIFE_ILLUSTRATIONS.transit, keep: true};
      mesh.name = line.route + " train (illustration)";
      mesh.castShadow = !ctx.phone();
      mesh.raycast = () => {};
      meshes.push(mesh);
    }
    return meshes;
  }

  function updateBlobs() {
    const b = blobShadows(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), sc = new THREE.Vector3();
    let n = 0;
    for (const c of cars) {
      if (!c.at || n >= 96) continue;
      q.setFromAxisAngle(up, -c.shown);
      b.setMatrixAt(n++, m.compose(p.set(c.at.x, ground(c.at.x, c.at.y) + ROAD_Z + 0.03, -c.at.y), q, sc.set(c.bike ? 2.2 : 7.6, 1, c.len + 2.5)));
    }
    for (const o of buses) {
      if (!o.at || n >= 96) continue;
      q.setFromAxisAngle(up, -o.at[2]);
      b.setMatrixAt(n++, m.compose(p.set(o.at[0], ground(o.at[0], o.at[1]) + ROAD_Z + 0.03, -o.at[1]), q, sc.set(10.5, 1, 43)));
    }
    b.count = n;
    b.instanceMatrix.needsUpdate = true;
  }

  let spawnTimer = 0, liners = 0;
  const riders = () => cars.reduce((n, c) => n + (c.bike ? 1 : 0), 0);
  function frame(dt) {
    if (!stations && ctx.ready() && data.stations.length) {
      stations = stationMarkers(THREE, data.stations, data.terrain.surface);
      ctx.world.add(stations);
    }
    if (!illustrated() || !ctx.ready() || !ensure()) return;
    clock += dt;
    for (const sets of signalSets.values()) for (const s of sets) s.set(clock);
    const cam = ctx.camera.position, x = cam.x, y = -cam.z;
    if (!parkedAt || Math.hypot(x - parkedAt[0], y - parkedAt[1]) > 70) buildParked(x, y);
    const phone = ctx.phone();
    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnTimer = 0.25;
      const first = cars.length === 0 && people.length === 0;
      // At the start fill the street at once; later, new arrivals appear out of the near view.
      const want = phone ? [10, 14] : [22, 30];
      for (let k = 0; k < (first ? want[0] : 1) && cars.length < want[0]; k++) addCar(x, y, first ? 40 : 380, riders() < (phone ? 1 : 3));
      for (let k = 0; k < (first ? want[1] : 1) && people.length < want[1]; k++) addPerson(x, y, first ? 15 : 240);
      liners -= 0.25;
      if (liners <= 0) {
        liners = 4 + Math.random() * 6;
        if (buses.length < (phone ? 1 : 3)) addLiner(buses, plan.busLines, x, y, 700, makeBus, 26);
        if (trains.length < (phone ? 1 : 2)) {
          const made = addLiner(trains, plan.railLines, x, y, 1300, makeTrain, 44);
          if (made) trains.at(-1).kind = "train";
        }
      }
    }
    const t0 = performance.now();
    driveCars(dt);
    const t1 = performance.now();
    walkPeople(dt);
    const t2 = performance.now();
    moveBuses(dt);
    moveTrains(dt);
    updateBlobs();
    const t3 = performance.now();
    timing.push([t1 - t0, t2 - t1, t3 - t2]);
    if (timing.length > 300) timing.splice(0, 100);
  }
  const timing = [];

  function clearDynamic() {
    while (cars.length) drop(cars, 0);
    while (people.length) drop(people, 0);
    while (buses.length) drop(buses, 0);
    while (trains.length) drop(trains, 0);
    if (parkedMeshes) for (const m of parkedMeshes) m.count = 0;
    parkedAt = null;
    if (blobs) blobs.count = 0;
  }

  ctx.on("layers", () => {
    if (stations) ctx.world.remove(stations);
    stations = null;
    plan = null;
    signalSets.clear();
    clearDynamic();
  });

  return {
    tile,
    frame,
    mode() {
      signalSets.clear();
      clearDynamic();
      near.visible = illustrated();
    },
    stats: () => ({ms: timing.length ? [0, 1, 2].map(k => +(timing.reduce((a, t) => a + t[k], 0) / timing.length).toFixed(2)) : null,
      plan: plan && plan.counts, cars: cars.length, people: people.length, buses: buses.length, trains: trains.length,
      parked: parkedMeshes ? parkedMeshes.reduce((a, m) => a + m.count, 0) : 0}),
  };
}

const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
export {label};
