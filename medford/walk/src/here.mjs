// "Start where I am": the #here link from the home page.
//
// The browser asks the visitor for their location. The fix is turned into Medford feet in the browser
// and used once, to stand on the nearest street; nothing is sent anywhere and the link that follows
// the walker carries only Medford feet, as any walked link does. Refused, unavailable, slow, or outside
// the Walk's drawn tiles: the walk stays at its default start (Medford Square) and says why.

import {project} from "./vehicles.mjs";
import {tileKey, tileOf} from "./geo.mjs";

export const HERE_HASH = "#here";
export const HERE_TIMEOUT_MS = 12000;

/**
 * Where a fix lands: {x, y} in Medford feet when it falls in a drawn tile, else {outside: true}.
 * `area` is a Set of tile keys (the manifest's tiles).
 */
export function hereTarget(lon, lat, area) {
  if (!Number.isFinite(lon) || !Number.isFinite(lat)) return {outside: true};
  const [x, y] = project(lon, lat);
  return area.has(tileKey(...tileOf(x, y))) ? {x, y} : {outside: true};
}

/** The notice for each way a #here start can end without a fix inside Medford. */
export const HERE_NOTICES = Object.freeze({
  outside: "You are outside the Walk's Medford, so it starts in Medford Square. Pick another place from Places.",
  denied: "Location not shared, so the Walk starts in Medford Square. Pick another place from Places.",
  unavailable: "Your location was not available, so the Walk starts in Medford Square.",
});

/**
 * Ask once for the visitor's position. Resolves to {lon, lat} or {error: "denied" | "unavailable"}.
 * `geo` is navigator.geolocation (injected for tests).
 */
export function askPosition(geo, timeout = HERE_TIMEOUT_MS) {
  return new Promise(resolve => {
    if (!geo || !geo.getCurrentPosition) return resolve({error: "unavailable"});
    geo.getCurrentPosition(
      p => resolve({lon: p.coords.longitude, lat: p.coords.latitude}),
      e => resolve({error: e && e.code === 1 ? "denied" : "unavailable"}),
      {enableHighAccuracy: true, timeout, maximumAge: 60000});
  });
}
