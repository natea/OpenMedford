// Ride along in the Medford Walk: the pure rules. Where the camera stands to follow a live MBTA
// vehicle, how its heading eases round a corner, which mapped stops lie ahead of the latest report,
// whether a board row's trip can be ridden, and when a ride ends and what it says. No DOM, no fetch,
// no three.js, so Node tests can load it.
//
// A ride follows the live vehicle that life.mjs draws (design decision 1), which vehicles.mjs
// retarget and stepVehicle already keep at or behind the latest MBTA report. Nothing here moves a
// vehicle, and nothing here is saved.
//
// Coordinates are local feet on the Medford grid, [east, north], with `z` up. Heading is radians
// clockwise from north, as movement.mjs uses for the walker.

import {inRings} from "./geo.mjs";
import {isRail} from "./departures.mjs";
import {nearestOn} from "./vehicles.mjs";

/** The two views (design decision 2). Chase is the default. */
export const VIEWS = ["chase", "seat"];
/** Chase: the eye this far behind a bus's centre or a train's head, in feet, at zoom 1. */
export const CHASE_FT = Object.freeze({bus: 72, rail: 125});
/** Chase pitch above the horizontal, radians, and the limits a drag may move it to. */
export const CHASE_PITCH = 0.36, PITCH_MIN = 0.08, PITCH_MAX = 1.3;
/** Chase looks at this height over the vehicle's base, feet; the eye never goes lower than CLEAR_FT over the ground. */
export const LOOK_FT = 6, CLEAR_FT = 12;
/** Seat: the eye 1 ft ahead of the front, at these heights over the ground, feet. A bus front is 20 ft ahead of its centre. */
export const SEAT_FT = Object.freeze({bus: 8.5, rail: 10}), BUS_HALF_FT = 20, SEAT_AHEAD_FT = 1;
/** Seat tilt limits, radians. */
export const TILT_MIN = -0.7, TILT_MAX = 0.6;
/** Zoom limits for the Chase range (wheel and pinch). */
export const ZOOM_MIN = 0.5, ZOOM_MAX = 2.2;
/** The view heading eases toward the vehicle's at this rate a second (viewer/ride-camera.js rideHeading uses 5). */
export const HEADING_RATE = 4;
/**
 * Stops ahead (design decision 4): a stop farther than this from the followed shape is not on it, in
 * feet; one less than PASSED_FT past the report's distance along is behind.
 */
export const STOP_TOLERANCE_FT = Object.freeze({bus: 120, rail: 400});
export const PASSED_FT = 30;
export const STOPS_SHOWN = 3;

const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const kindOf = route => (isRail(route) ? "rail" : "bus");

// ---------- the ride state ----------

/**
 * A new ride on a drawn live vehicle `v` ({id, route, headsign, trip, kind}). Nothing about the walker
 * is held here: the walker's position stays in ctx.state, untouched (design decision 6).
 */
export function startRide(v, {view = "chase", now = 0} = {}) {
  return {id: v.id, route: v.route, headsign: v.headsign || "", trip: v.trip || "", kind: v.kind || kindOf(v.route),
    view: VIEWS.includes(view) ? view : "chase", orbit: 0, pitch: CHASE_PITCH, tilt: 0, zoom: 1, yaw: null, started: now};
}

/** Switch Chase and Seat; the vehicle and its position are not touched. */
export const toggleView = ride => ({...ride, view: ride.view === "chase" ? "seat" : "chase"});

/**
 * A drag of (dx, dy) pixels: turn the view round the vehicle and, in Chase, raise or lower it; in
 * Seat, tilt the head. Limits as above.
 */
export function look(ride, dx, dy) {
  const orbit = wrap(ride.orbit - dx * 0.005);
  if (ride.view === "seat") return {...ride, orbit, tilt: clamp(ride.tilt - dy * 0.004, TILT_MIN, TILT_MAX)};
  return {...ride, orbit, pitch: clamp(ride.pitch + dy * 0.004, PITCH_MIN, PITCH_MAX)};
}

/** Nearer (k > 1) or further (k < 1), in Chase only. */
export const zoom = (ride, k) => ({...ride, zoom: clamp(ride.zoom / (k > 0 ? k : 1), ZOOM_MIN, ZOOM_MAX)});

/**
 * Ease an angle toward a target at `rate` a second over `dt` seconds, the short way round. A null
 * current angle takes the target at once.
 */
export function easeAngle(current, target, dt, rate = HEADING_RATE) {
  if (current == null || !Number.isFinite(current)) return target;
  const turn = wrap(target - current);
  if (Math.abs(turn) < 1e-4) return target;
  return wrap(current + turn * (1 - Math.exp(-rate * Math.max(0, dt))));
}

// ---------- the follow camera ----------

/**
 * Where the eye stands and what it looks at, for a vehicle pose {x, y, z, heading, kind} (x, y the
 * drawn point: a bus's centre, a train's head; z the ground there) and the ride's view settings.
 * `ground(x, y)` gives the ground under the eye. Returns {eye: [x, y, z], at: [x, y, z]}.
 */
export function follow(pose, ride, ground = () => pose.z) {
  const yaw = ride.yaw == null ? pose.heading : ride.yaw, kind = pose.kind || "bus";
  const fx = Math.sin(yaw), fy = Math.cos(yaw);
  if (ride.view === "seat") {
    const ahead = (kind === "bus" ? BUS_HALF_FT : 0) + SEAT_AHEAD_FT;
    const ex = pose.x + fx * ahead, ey = pose.y + fy * ahead, ez = pose.z + SEAT_FT[kind];
    const look = yaw + ride.orbit, d = 100;
    return {eye: [ex, ey, ez], at: [ex + Math.sin(look) * d, ey + Math.cos(look) * d, ez + Math.tan(ride.tilt) * d]};
  }
  const range = CHASE_FT[kind] * ride.zoom, back = Math.cos(ride.pitch) * range, a = yaw + ride.orbit;
  const ex = pose.x - Math.sin(a) * back, ey = pose.y - Math.cos(a) * back;
  const ez = Math.max(pose.z + LOOK_FT + Math.sin(ride.pitch) * range, ground(ex, ey) + CLEAR_FT);
  return {eye: [ex, ey, ez], at: [pose.x, pose.y, pose.z + LOOK_FT]};
}

/** Yaw (radians from north, clockwise) and pitch (radians, up positive) from an eye to a point. */
export function aim(eye, at) {
  const dx = at[0] - eye[0], dy = at[1] - eye[1], dz = at[2] - eye[2];
  return {yaw: Math.atan2(dx, dy), pitch: Math.atan2(dz, Math.hypot(dx, dy))};
}

// ---------- stops ahead ----------

/**
 * The stops a followed vehicle has not reached, from the layers: for a bus the stop ids its shape
 * carries (routeShapes `stops`), looked up in `stopIndex` (Map id -> {id, name, point}); for a train
 * the `stations` serving its route. Each stop is projected onto `shape`; farther than the tolerance it
 * is not on it. Ahead means more than PASSED_FT past `s`, the latest report's distance along the
 * shape (not the eased drawn point). Returns up to `n` {id, name, ahead}, ahead in feet along the
 * shape rounded to 10 ft, nearest first.
 */
export function stopsAhead(shape, s, {route, stopIndex = new Map(), stations = [], n = STOPS_SHOWN} = {}) {
  if (!shape || !Number.isFinite(s)) return [];
  const rail = isRail(route ?? shape.route), tol = STOP_TOLERANCE_FT[rail ? "rail" : "bus"];
  const list = rail ? stations.filter(st => (st.routes || []).includes(route ?? shape.route))
    : (shape.stops || []).map(id => stopIndex.get(id)).filter(Boolean);
  const out = [], seen = new Set();
  for (const stop of list) {
    if (seen.has(stop.id)) continue;
    seen.add(stop.id);
    const hit = nearestOn(shape, stop.point[0], stop.point[1]);
    if (!hit || hit.d > tol || hit.s <= s + PASSED_FT) continue;
    out.push({id: stop.id, name: stop.name, ahead: Math.round((hit.s - s) / 10) * 10});
  }
  return out.sort((a, b) => a.ahead - b.ahead || a.id.localeCompare(b.id)).slice(0, n);
}

/** "640 ft" or "1.2 mi" for a distance ahead. */
export function distanceText(ft) {
  if (ft >= 5280 * 0.5) return (ft / 5280).toFixed(1) + " mi";
  return Math.max(10, Math.round(ft / 10) * 10).toLocaleString("en-US") + " ft";
}

// ---------- which trips can be ridden ----------

/**
 * The drawn live vehicle of a trip, or null. `drawn` is the list life.mjs draws ({id, trip, ...}).
 * A trip id that is empty never matches: nothing is guessed from a route or headsign.
 */
export function vehicleForTrip(drawn, trip) {
  if (!trip) return null;
  return drawn.find(v => v.trip && v.trip === trip) || null;
}

// ---------- the end of a ride ----------

/** Medford's boundary as life.mjs and the minimap have it: rings in tenths of a foot. */
export const inMedford = (x, y, boundary) => !boundary || !boundary.length || inRings(x * 10, y * 10, boundary);

/**
 * Why a ride must end now, or "" to go on (design decision 5), checked in this order:
 *   geometry  the Walk is in Geometry mode (which also turns Live vehicles off)
 *   live      Live vehicles is off
 *   absent / outside / off / stale  the vehicle is not drawn: `where` (live.mjs, what became of its
 *             report in the last answer: "placed", "outside", "off", or undefined when absent); a
 *             report that was placed but is no longer drawn was dropped for age
 *   left      the latest report lies outside Medford's boundary
 *   trip      the vehicle now runs another trip than the one the ride started on
 * `pose` is life.mjs livePose(id) or null; `boundary` the rings of data.boundary.
 */
export function rideEnd(ride, {liveOn, mode, pose, where, boundary}) {
  if (mode === "geometry") return "geometry";
  if (!liveOn) return "live";
  if (!pose) {
    if (where === "outside") return "outside";
    if (where === "off") return "off";
    if (where === "placed") return "stale";
    return "absent";
  }
  if (!inMedford(pose.row.x, pose.row.y, boundary)) return "left";
  if (ride.trip && pose.row.trip && pose.row.trip !== ride.trip) return "trip";
  return "";
}

/** The message for a ride's end. `kind` "bus" or "rail"; `reason` from rideEnd, or "exit" for Escape and Get off. */
export function endMessage(reason, kind = "bus") {
  const it = kind === "rail" ? "train" : "bus", It = kind === "rail" ? "This train" : "This bus";
  const why = {
    exit: "You got off. Back where you were walking.",
    live: "Ride ended: Live vehicles is off.",
    geometry: "Ride ended: Geometry draws no vehicles.",
    absent: `Ride ended: the MBTA no longer reports this ${it}.`,
    outside: `Ride ended: ${It.toLowerCase()} left Medford.`,
    left: `Ride ended: ${It.toLowerCase()} left Medford.`,
    off: `Ride ended: ${It.toLowerCase()} left the mapped route.`,
    stale: `Ride ended: this ${it}'s last report is more than 90 seconds old.`,
    trip: `Ride ended: ${It.toLowerCase()} finished its trip.`,
  }[reason];
  return why || "Ride ended.";
}

/** The ride panel's title: route and headsign, as the feed gives them. */
export function rideTitle(ride, name = ride.route) {
  return (ride.kind === "rail" ? name : "Bus " + name) + (ride.headsign ? " to " + ride.headsign : "");
}
