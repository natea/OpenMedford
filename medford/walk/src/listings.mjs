// RentCast sale and rental listings for the Medford Walk: the pure part. No fetch, no DOM, no three.
//
// Two programs share this file. The openmedford.org Worker (deploy/worker.js) uses it to ask RentCast
// for the whole city once a week, two requests, and to keep a trimmed copy. The Walk
// (listings-panel.mjs) reads that copy from the Worker and never asks RentCast itself, so walking
// costs no requests and the API key never reaches a browser.
//
// A listing is a third-party advertisement, not a record. Only an allowlist of fields is kept: no
// agent, office or builder contacts and no price history.

export const SOURCE = {name: "RentCast", url: "https://www.rentcast.io/", terms: "https://www.rentcast.io/terms-api"};
export const API = "https://api.rentcast.io/v1";
export const KINDS = {sale: "/listings/sale", rental: "/listings/rental/long-term"};
/** The API's largest page. One request is billed as one whatever its size. */
export const PAGE = 500;
/** Pages read for one kind at most. Medford had 69 sale and 464 rental listings on 2026-12-29. */
export const MAX_PAGES = 2;
/** RentCast's Developer plan: requests a month. It charges for more instead of refusing them. */
export const PLAN_PER_MONTH = 50;
/** The Worker's own cap for a calendar month: five weekly pulls of two requests and two second pages. */
export const CAP_PER_MONTH = 12;
/** A pull is not repeated sooner than this, so a cron that fires twice spends nothing more. */
export const MIN_GAP_MS = 6 * 86400000;
/** Zip codes inside Medford. A listing that says Medford with another zip is left out. */
export const ZIPS = new Set(["02155", "02153", "02156"]);

export function requestUrl(kind, offset = 0) {
  const q = new URLSearchParams({city: "Medford", state: "MA", status: "Active", limit: String(PAGE), offset: String(offset)});
  if (!offset) q.set("includeTotalCount", "true");
  return API + KINDS[kind] + "?" + q;
}

// ---------- the request ledger ----------

/**
 * May a request go now? `ledger` is the ISO times of every request already sent. Answers {ok: true}
 * or {ok: false, reason}: "cap" when this calendar month (UTC) already holds the cap.
 */
export function mayRequest(ledger, now, cap = CAP_PER_MONTH) {
  const month = new Date(now).toISOString().slice(0, 7);
  const sent = ledger.filter(at => at.startsWith(month)).length;
  return sent >= cap ? {ok: false, reason: "cap", sent} : {ok: true, sent};
}

/** May a whole pull start now? Also refuses, as "recent", within MIN_GAP_MS of the last request. */
export function mayPull(ledger, now, {cap = CAP_PER_MONTH, gap = MIN_GAP_MS} = {}) {
  const last = ledger.length ? Date.parse(ledger[ledger.length - 1]) : -Infinity;
  if (now - last < gap) return {ok: false, reason: "recent"};
  const may = mayRequest(ledger, now, cap);
  // A pull needs both kinds, so it does not start with room for only one request.
  return may.ok && may.sent + Object.keys(KINDS).length > cap ? {ok: false, reason: "cap", sent: may.sent} : may;
}

/** The ledger with one more request, keeping only the last 200 entries. */
export const record = (ledger, now) => [...ledger, new Date(now).toISOString()].slice(-200);

/**
 * Pull both kinds. `send(url)` -> {ok, status, rows, total}; `take()` -> true after counting one
 * request, false when the cap is reached. Returns {ok, snapshot} or {ok: false, reason}. A kind with
 * more listings than the pages read is still kept, with `partial` naming it.
 */
export async function pull({send, take, now}) {
  const raw = {}, totals = {}, partial = [];
  for (const kind of Object.keys(KINDS)) {
    raw[kind] = [];
    for (let page = 0; page < MAX_PAGES; page++) {
      if (!(await take())) {
        if (!page) return {ok: false, reason: "cap"};
        break;
      }
      const res = await send(requestUrl(kind, page * PAGE));
      if (!res.ok) return {ok: false, reason: "RentCast returned " + res.status};
      if (!Array.isArray(res.rows)) return {ok: false, reason: "RentCast sent no list"};
      raw[kind].push(...res.rows);
      if (page === 0 && Number.isFinite(res.total)) totals[kind] = res.total;
      if (res.rows.length < PAGE) break;
    }
    if (totals[kind] > raw[kind].length) partial.push(kind);
  }
  return {ok: true, snapshot: snapshot({...raw, retrieved: new Date(now).toISOString(), totals, partial})};
}

// ---------- what is kept ----------

const day = text => (typeof text === "string" && /^\d{4}-\d{2}-\d{2}/.test(text) ? text.slice(0, 10) : "");
const number = v => (typeof v === "number" && Number.isFinite(v) && v > 0 ? v : null);
const text = (v, max) => (typeof v === "string" ? v.replace(/[\u0000-\u001f<>]/g, " ").trim().slice(0, max) : "");

/** One listing as the Walk keeps it, or null when it is not an active Medford listing with a point and a price. */
export function trim(row) {
  if (!row || row.status !== "Active" || row.city !== "Medford" || row.state !== "MA" || !ZIPS.has(row.zipCode)) return null;
  const lat = row.latitude, lng = row.longitude, price = number(row.price), address = text(row.addressLine1, 80);
  // Medford lies near 42.4 N, 71.1 W. A point that is missing or far from there is not placed.
  if (typeof lat !== "number" || typeof lng !== "number" || !(Math.abs(lat - 42.42) < 0.1 && Math.abs(lng + 71.11) < 0.1)) return null;
  if (!price || !address) return null;
  return {
    address, unit: unitOf(row), zip: row.zipCode,
    lat: Math.round(lat * 1e5) / 1e5, lng: Math.round(lng * 1e5) / 1e5,
    price, beds: row.bedrooms === 0 ? 0 : number(row.bedrooms), baths: number(row.bathrooms), sqft: number(row.squareFootage),
    type: text(row.propertyType, 24), listing: row.listingType && row.listingType !== "Standard" ? text(row.listingType, 24) : "",
    listed: day(row.listedDate), seen: day(row.lastSeenDate),
  };
}

/** The copy the Worker keeps and serves. */
export function snapshot({sale = [], rental = [], retrieved, totals = {}, partial = []}) {
  const keep = rows => rows.map(trim).filter(Boolean);
  const out = {schema: 1, source: SOURCE.name, retrieved, sale: keep(sale), rental: keep(rental)};
  out.counts = {sale: out.sale.length, rental: out.rental.length, left_out: sale.length + rental.length - out.sale.length - out.rental.length};
  out.reported = totals;
  if (partial.length) out.partial = partial;
  return out;
}

/** True for something shaped like snapshot(): the Walk draws nothing from a reply that is not. */
export const isSnapshot = s => !!s && s.schema === 1 && Array.isArray(s.sale) && Array.isArray(s.rental) && typeof s.retrieved === "string";

// ---------- addresses ----------

const SUFFIX = {
  AVENUE: "AVE", AV: "AVE", STREET: "ST", ROAD: "RD", DRIVE: "DR", LANE: "LN", COURT: "CT", PLACE: "PL", TERRACE: "TER",
  TERR: "TER", CIRCLE: "CIR", PARKWAY: "PKWY", PKY: "PKWY", PY: "PKWY", HIGHWAY: "HWY", BOULEVARD: "BLVD", SQUARE: "SQ",
  LANDING: "LNDG", VALLEY: "VLY", VLLY: "VLY", NORTH: "N", SOUTH: "S", EAST: "E", WEST: "W",
};
const UNIT = /\s*(?:#|\b(?:APT|UNIT|STE|SUITE|FL|FLOOR)\b\.?)\s*(\S*).*$/i;

/** "12 MAIN ST" for "12-14 Main Street, Apt 3": what groups the listings of one building. "" when there is no number. */
export function streetKey(line) {
  const s = String(line || "").toUpperCase().replace(/[.,]/g, " ").replace(UNIT, "").trim();
  const m = /^(\d+)\w*(?:\s*-\s*\d+\w*)?\s+(.+)$/.exec(s);
  return m ? m[1] + " " + m[2].split(/\s+/).map(w => SUFFIX[w] || w).join(" ") : "";
}

/** The unit a listing names, without its label. */
export function unitOf(row) {
  for (const line of [row.addressLine2, row.addressLine1]) {
    const m = UNIT.exec(String(line || ""));
    if (m && m[1]) return text(m[1], 16);
  }
  return "";
}

/** The street line without its unit: "12 Main St". */
export const streetLine = address => String(address || "").replace(/,.*$/, "").replace(UNIT, "").trim();

// ---------- places ----------

/**
 * One place per street address, each {key, address, x, y, sale: [...], rental: [...]} with x, y in Walk
 * feet from `toLocal(lng, lat)`. The point is the mean of its listings' points. `inArea(x, y)` drops
 * a place outside the Walk.
 */
export function places(snap, toLocal, inArea = () => true) {
  const by = new Map();
  for (const kind of ["sale", "rental"]) {
    for (const row of snap[kind]) {
      const key = streetKey(row.address) || row.address.toUpperCase();
      if (!by.has(key)) by.set(key, {key, address: streetLine(row.address), sale: [], rental: [], pts: []});
      const place = by.get(key);
      place[kind].push(row);
      place.pts.push(toLocal(row.lng, row.lat));
    }
  }
  const out = [];
  for (const place of by.values()) {
    const {pts, ...rest} = place;
    const x = pts.reduce((a, p) => a + p[0], 0) / pts.length, y = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    for (const kind of ["sale", "rental"]) rest[kind].sort((a, b) => a.price - b.price);
    if (inArea(x, y)) out.push({...rest, x, y});
  }
  return out.sort((a, b) => (a.key < b.key ? -1 : 1));
}

/** Places with a listing of a wanted kind within `ft` of the point, nearest first, each with `ft`. */
export function nearby(list, x, y, ft, {sale = true, rental = true} = {}) {
  return list
    .filter(p => (sale && p.sale.length) || (rental && p.rental.length))
    .map(p => ({...p, ft: Math.hypot(p.x - x, p.y - y)}))
    .filter(p => p.ft <= ft)
    .sort((a, b) => a.ft - b.ft);
}

/**
 * What the panel lists: every wanted place within `ft`, and, for a kind with fewer than `least`
 * places that close, the nearest of that kind at any distance. Homes for sale are few (61 addresses
 * in all of Medford on 2026-12-29 against 219 with rentals), so without this a walker would often
 * see rentals only. Nearest first.
 */
export function around(list, x, y, ft, want = {sale: true, rental: true}, least = 3) {
  const every = nearby(list, x, y, Infinity, want), out = new Map(every.filter(p => p.ft <= ft).map(p => [p.key, p]));
  for (const kind of ["sale", "rental"]) {
    if (!want[kind]) continue;
    for (const p of every.filter(p => p[kind].length).slice(0, least)) out.set(p.key, p);
  }
  return [...out.values()].sort((a, b) => a.ft - b.ft);
}

// ---------- words ----------

export const money = n => "$" + Math.round(n).toLocaleString("en-US");
const count = (n, word) => (n == null ? "" : n === 0 && word === "bd" ? "Studio" : `${n} ${word}`);

/** "$949,000 · 4 bd · 2 ba · 1,996 sq ft" or "$2,800 a month · Unit 3 · 2 bd · 1 ba". */
export function describe(row, kind) {
  return [money(row.price) + (kind === "rental" ? " a month" : ""), row.unit && "Unit " + row.unit, count(row.beds, "bd"),
    count(row.baths, "ba"), row.sqft && row.sqft.toLocaleString("en-US") + " sq ft", row.listing].filter(Boolean).join(" · ");
}

/** One line for a kind at a place: "For sale · $949,000" or "5 for rent · $2,400 to $3,900 a month". "" for none. */
export function headline(place, kind) {
  const rows = place[kind];
  if (!rows.length) return "";
  const a = rows[0].price, b = rows[rows.length - 1].price, month = kind === "rental" ? " a month" : "";
  const what = kind === "rental" ? "for rent" : "for sale";
  const head = rows.length === 1 ? what[0].toUpperCase() + what.slice(1) : `${rows.length} ${what}`;
  return `${head} · ${a === b ? money(a) : money(a) + " to " + money(b)}${month}`;
}

/** The newest day RentCast saw any listing of the place, and the oldest day one was listed. */
export function dates(place) {
  const rows = [...place.sale, ...place.rental];
  const seen = rows.map(r => r.seen).filter(Boolean).sort().pop() || "";
  const listed = rows.map(r => r.listed).filter(Boolean).sort()[0] || "";
  return {seen, listed};
}

/**
 * Links that look the address up elsewhere. RentCast gives no page for a listing, so these are
 * searches by address: nothing is asked until a person follows one, and a search may find nothing
 * or a different home. The unit is left out, since sites write units differently.
 */
export function lookups(place) {
  const zip = ([...place.sale, ...place.rental][0] || {}).zip || "";
  const full = `${place.address}, Medford, MA${zip ? " " + zip : ""}`;
  const slug = full.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return [
    {name: "Zillow", url: `https://www.zillow.com/homes/${slug}_rb/`},
    {name: "Web search", url: "https://www.google.com/search?q=" + encodeURIComponent(`"${place.address}" Medford MA ${place.sale.length ? "for sale" : "for rent"}`)},
  ];
}

/** How old the copy is, in whole days. */
export const ageDays = (retrieved, now) => Math.max(0, Math.floor((now - Date.parse(retrieved)) / 86400000));
