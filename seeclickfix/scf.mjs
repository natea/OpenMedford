// SeeClickFix overlay helpers. Pure functions, no DOM, so they run in Node tests.
// Reports are third-party, unverified civic data. Nothing here writes to SeeClickFix.

export const API = "https://seeclickfix.com/api/v2";
export const SOURCE = {
  name: "SeeClickFix",
  url: "https://seeclickfix.com",
  license: "CC BY-NC-SA 3.0 US",
  licenseUrl: "https://creativecommons.org/licenses/by-nc-sa/3.0/us/",
  terms: "https://dev.seeclickfix.com/",
};

// Places checked on 2026-12-27 with GET /api/v2/places?lat=..&lng=..
export const PLACES = {
  central: { label: "Cambridge, Central Square", lat: 42.3655, lng: -71.1037, city: "cambridge", placeId: 9833 },
  harvard: { label: "Cambridge, Harvard Square", lat: 42.3734, lng: -71.1188, city: "cambridge", placeId: 9833 },
  medford: { label: "Medford Square", lat: 42.4184, lng: -71.1062, city: "medford", placeId: 9838 },
};

// Massachusetts State Plane, Mainland zone (EPSG:2249), Lambert Conformal Conic on
// GRS 1980 in US survey feet. Port of layers/shapes.py local(), same constants and origin.
const A = 6378137.0;
const F = 1 / 298.257222101;
const E2 = F * (2 - F);
const E = Math.sqrt(E2);
const rad = (d) => (d * Math.PI) / 180;
const [LAT1, LAT2, LAT0, LON0] = [42 + 41 / 60, 41 + 43 / 60, 41.0, -71.5].map(rad);
const FE = 200000.0, FN = 750000.0, US_FOOT = 1200 / 3937;
export const ORIGIN = [761000, 2963000];
const m = (p) => Math.cos(p) / Math.sqrt(1 - E2 * Math.sin(p) ** 2);
const t = (p) => {
  const s = Math.sin(p);
  return Math.tan(Math.PI / 4 - p / 2) / ((1 - E * s) / (1 + E * s)) ** (E / 2);
};
const N = (Math.log(m(LAT1)) - Math.log(m(LAT2))) / (Math.log(t(LAT1)) - Math.log(t(LAT2)));
const FC = m(LAT1) / (N * t(LAT1) ** N);
const R0 = A * FC * t(LAT0) ** N;

/** WGS84 lon/lat to the walk's local east/north in US survey feet. */
export function local(lon, lat) {
  const r = A * FC * t(rad(lat)) ** N;
  const theta = N * (rad(lon) - LON0);
  const east = (FE + r * Math.sin(theta)) / US_FOOT;
  const north = (FN + R0 - r * Math.cos(theta)) / US_FOOT;
  return [east - ORIGIN[0], north - ORIGIN[1]];
}

/** Great-circle distance in meters. */
export function distance(a, b) {
  const R = 6371008.8;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** Bounding box of radius meters around a point (small-area approximation). */
export function bounds(p, meters) {
  const dLat = meters / 111320;
  const dLng = meters / (111320 * Math.cos(rad(p.lat)));
  const r = (v) => Math.round(v * 1e5) / 1e5;
  return { min_lat: r(p.lat - dLat), min_lng: r(p.lng - dLng), max_lat: r(p.lat + dLat), max_lng: r(p.lng + dLng) };
}

/** Anonymous public GET. per_page max 100 per the API docs; no details=true (it adds comments and users). */
export function issuesUrl(p, { radius = 250, closed = false, perPage = 100 } = {}) {
  const q = new URLSearchParams({
    ...bounds(p, radius),
    status: closed ? "open,acknowledged,closed" : "open,acknowledged",
    sort: "updated_at",
    per_page: String(perPage),
  });
  return `${API}/issues?${q}`;
}

export const requestTypesUrl = (p) => `${API}/issues/new?lat=${p.lat}&lng=${p.lng}`;
export const requestTypeUrl = (id) => `${API}/request_types/${encodeURIComponent(id)}`;

const STATUSES = new Set(["Open", "Acknowledged", "Closed", "Archived"]);
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}([+-]\d{2}:\d{2}|Z)$/;
const clean = (s, max) => {
  if (typeof s !== "string") return "";
  const v = s.replace(/[\u0000-\u001f\u007f<>]/gu, " ").replace(/\s+/gu, " ").trim();
  return v.length > max ? v.slice(0, max - 1) + "…" : v;
};

/** Drop the house number so a report on a home reads as a block, not an address. */
export function approxAddress(address) {
  const a = clean(address, 120);
  if (!a) return "";
  const first = a.split(",")[0];
  return first.replace(/^\s*\d+[A-Za-z]?(\s*-\s*\d+[A-Za-z]?)?\s+/u, "").trim();
}

/** SeeClickFix issue page only. Anything else is dropped. */
function issueLink(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" || u.hostname !== "seeclickfix.com" || !u.pathname.startsWith("/issues/")) return "";
    return u.origin + u.pathname;
  } catch {
    return "";
  }
}

/**
 * Allowlist. Reporter name, avatar, role, photos, description, comments and
 * question answers are never copied, so the page cannot render them by mistake.
 * Coordinates are rounded to 4 decimals (about 10 m).
 */
export function sanitize(issue) {
  if (!issue || !Number.isSafeInteger(issue.id)) return null;
  const lat = Number(issue.lat), lng = Number(issue.lng);
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  if (issue.private_visibility === true) return null;
  const status = STATUSES.has(issue.status) ? issue.status : "Unknown";
  const r4 = (v) => Math.round(v * 1e4) / 1e4;
  return {
    id: issue.id,
    status,
    summary: clean(issue.summary, 80),
    type: clean(issue.request_type?.title, 80) || "Unspecified",
    organization: clean(issue.request_type?.organization, 60),
    created: ISO.test(issue.created_at) ? issue.created_at : "",
    updated: ISO.test(issue.updated_at) ? issue.updated_at : "",
    lat: r4(lat),
    lng: r4(lng),
    where: approxAddress(issue.address),
    link: issueLink(issue.html_url),
  };
}

/** Sanitize, add distance from p, sort nearest first. */
export function nearby(issues, p) {
  return (Array.isArray(issues) ? issues : [])
    .map(sanitize)
    .filter(Boolean)
    .map((r) => ({ ...r, meters: distance(p, r) }))
    .sort((a, b) => a.meters - b.meters || a.id - b.id);
}

// Rough walk extent. The 3D walk models Cambridge only; Medford has no scene.
const CAMBRIDGE = { min_lat: 42.352, max_lat: 42.404, min_lng: -71.161, max_lng: -71.064 };
export const inWalk = (p) =>
  p.lat >= CAMBRIDGE.min_lat && p.lat <= CAMBRIDGE.max_lat && p.lng >= CAMBRIDGE.min_lng && p.lng <= CAMBRIDGE.max_lng;

/** Deep link into the existing walk viewer (walk.html#point=east,north). */
export function walkLink(p, base = "../walk.html") {
  if (!inWalk(p)) return "";
  const [e, n] = local(p.lng, p.lat).map(Math.round);
  if (Math.abs(e) > 99999 || Math.abs(n) > 99999) return "";
  return `${base}#point=${e},${n}`;
}

// Medford Walk (medford/walk/ on the medford-walk branch): same EPSG:2249 grid, its own
// origin 763000, 2978000 ft, hash #east,north,heading. Extent from its tile manifest:
// 1000 ft tiles x -13..9, y -9..12, checked 2026-12-27. A box, so it is approximate.
export const MEDFORD_ORIGIN = [763000, 2978000];
export function medfordLocal(lon, lat) {
  const [e, n] = local(lon, lat);
  return [e + ORIGIN[0] - MEDFORD_ORIGIN[0], n + ORIGIN[1] - MEDFORD_ORIGIN[1]];
}
export function inMedfordWalk(p) {
  if (inWalk(p)) return false;
  const [e, n] = medfordLocal(p.lng, p.lat);
  return e >= -13000 && e <= 10000 && n >= -9000 && n <= 13000;
}
export function medfordWalkLink(p, base = "../medford/walk/index.html") {
  if (!inMedfordWalk(p)) return "";
  const [e, n] = medfordLocal(p.lng, p.lat);
  return `${base}#${e.toFixed(1)},${n.toFixed(1)},0`;
}

/** Whichever 3D walk covers p: { city, url } or null. */
export function sceneLink(p, { cambridge = "../walk.html", medford = "../medford/walk/index.html" } = {}) {
  const c = walkLink(p, cambridge);
  if (c) return { city: "Cambridge", url: c };
  const m = medfordWalkLink(p, medford);
  return m ? { city: "Medford", url: m } : null;
}

/** Official SeeClickFix web report page with the location prefilled. Submission happens there. */
export function reportLink(p) {
  const q = new URLSearchParams({ device_os: "Portal3-DesktopWeb", lat: p.lat.toFixed(6), lng: p.lng.toFixed(6) });
  return `https://seeclickfix.com/web_portal/community/report/location?${q}`;
}

/**
 * What POST /api/v2/issues would receive (docs: dev.seeclickfix.com/v2/issues/reporting).
 * Dry run only. That endpoint needs an authenticated SeeClickFix user, which a static
 * page must not hold, so this payload is displayed and never sent.
 */
export function dryRunPayload({ point, address, requestTypeId, answers = {}, photo = null, anonymize = true }) {
  const payload = {
    lat: Math.round(point.lat * 1e6) / 1e6,
    lng: Math.round(point.lng * 1e6) / 1e6,
    address: clean(address, 200),
    request_type_id: requestTypeId,
    answers: Object.fromEntries(Object.entries(answers).map(([k, v]) => [k, typeof v === "string" ? clean(v, 2000) : v])),
    anonymize_reporter: anonymize,
  };
  if (photo) payload.answers.issue_image = `<${photo.type}, ${photo.bytes} bytes, re-encoded, metadata stripped>`;
  return {
    method: "POST",
    url: `${API}/issues`,
    contentType: photo ? "multipart/form-data" : "application/json",
    auth: "Authorization: Bearer <signed-in SeeClickFix user token> (not available in this prototype)",
    body: payload,
    sent: false,
  };
}

/** Self-imposed limit, well under the documented 20 requests per minute. */
export class RateGate {
  constructor(max = 6, windowMs = 60000, now = () => Date.now()) {
    Object.assign(this, { max, windowMs, now, times: [] });
  }
  take() {
    const t0 = this.now();
    this.times = this.times.filter((t) => t0 - t < this.windowMs);
    if (this.times.length >= this.max) return false;
    this.times.push(t0);
    return true;
  }
}

/** Should a new GPS fix trigger a refetch? Only after moving far enough. */
export const movedEnough = (last, next, meters = 75) => !last || distance(last, next) >= meters;
