// node --test medford/walk/listings.test.mjs
// RentCast listings: what is kept, how addresses group, and that the Worker cannot spend past its cap.
import test from "node:test";
import assert from "node:assert/strict";
import {CAP_PER_MONTH, MIN_GAP_MS, PAGE, ageDays, around, dates, describe, headline, isSnapshot, lookups, mayPull, mayRequest, nearby, places, pull,
  record, requestUrl, snapshot, streetKey, trim} from "./src/listings.mjs";
import {listings, refresh} from "../../deploy/listings.js";
import {medfordLocal} from "../../seeclickfix/scf.mjs";

const NOW = Date.parse("2026-12-29T09:17:00Z");
const row = (address, more = {}) => ({
  id: address, formattedAddress: address + ", Medford, MA 02155", addressLine1: address, addressLine2: null, city: "Medford", state: "MA",
  zipCode: "02155", latitude: 42.4184, longitude: -71.1062, propertyType: "Condo", bedrooms: 2, bathrooms: 1, squareFootage: 900,
  status: "Active", price: 2800, listingType: "Standard", listedDate: "2026-12-20T00:00:00.000Z", lastSeenDate: "2026-12-29T05:00:00.000Z",
  listingAgent: {name: "A Person", phone: "6175550100", email: "a@example.com"}, listingOffice: {name: "An Office"},
  history: {"2026-12-20": {event: "Rental Listing", price: 2800}}, mlsNumber: "1", ...more,
});

test("one request is the whole city and asks for the count once", () => {
  const first = new URL(requestUrl("sale")), next = new URL(requestUrl("rental", PAGE));
  assert.equal(first.origin + first.pathname, "https://api.rentcast.io/v1/listings/sale");
  assert.deepEqual(Object.fromEntries(first.searchParams), {city: "Medford", state: "MA", status: "Active", limit: "500", offset: "0", includeTotalCount: "true"});
  assert.equal(next.pathname, "/v1/listings/rental/long-term");
  assert.equal(next.searchParams.get("offset"), "500");
  assert.equal(next.searchParams.has("includeTotalCount"), false);
});

test("trim keeps an allowlist: no contacts, no history, no ids", () => {
  const kept = trim(row("12-14 Main Street", {addressLine2: "Apt 3"}));
  assert.deepEqual(Object.keys(kept).sort(), ["address", "baths", "beds", "lat", "listed", "listing", "lng", "price", "seen", "sqft", "type", "unit", "zip"]);
  assert.equal(kept.unit, "3");
  assert.equal(kept.listed, "2026-12-20");
  assert.doesNotMatch(JSON.stringify(snapshot({sale: [row("1 A St")], rental: [row("2 B St")], retrieved: "2026-12-29T09:17:00.000Z"})), /Person|6175550100|example\.com|Office|history|mlsNumber/);
});

test("trim leaves out what is not an active Medford listing with a point and a price", () => {
  for (const more of [{zipCode: "02144"}, {city: "Somerville"}, {status: "Inactive"}, {latitude: null}, {price: 0}, {price: null}, {addressLine1: ""}, {state: "OR"}]) {
    assert.equal(trim(row("5 Elm St", more)), null, JSON.stringify(more));
  }
  assert.equal(trim(row("5 Elm St", {bedrooms: 0})).beds, 0);
  assert.equal(trim(row("5 <b>Elm</b> St")).address.includes("<"), false);
  const copy = snapshot({sale: [row("1 A St"), row("2 A St", {zipCode: "02144"})], rental: [], retrieved: "2026-12-29T09:17:00.000Z", totals: {sale: 2}});
  assert.deepEqual(copy.counts, {sale: 1, rental: 0, left_out: 1});
  assert.ok(isSnapshot(copy));
  assert.equal(isSnapshot({schema: 1, sale: []}), false);
});

test("street keys group the units of one building", () => {
  assert.equal(streetKey("3920 Mystic Valley Pkwy, Apt 602"), "3920 MYSTIC VLY PKWY");
  assert.equal(streetKey("3920 MYSTIC VLLY PY #602"), "3920 MYSTIC VLY PKWY");
  assert.equal(streetKey("12-14 Main Street"), "12 MAIN ST");
  assert.equal(streetKey("12A Main St Unit 2R"), "12 MAIN ST");
  assert.equal(streetKey("Gordon Rd"), "");
});

test("places are one to an address, in Walk feet, nearest first, with honest words", () => {
  const copy = snapshot({
    sale: [row("10 High St", {price: 949000, bedrooms: 4, bathrooms: 2, squareFootage: 1996})],
    rental: [row("10 High St", {addressLine2: "Unit 2", price: 3100}), row("10 High St", {addressLine2: "Unit 1", price: 2400, bedrooms: 0}),
      row("400 Far Away Rd", {latitude: 42.44, longitude: -71.13})],
    retrieved: "2026-12-29T09:17:00.000Z",
  });
  const list = places(copy, medfordLocal);
  assert.equal(list.length, 2);
  const here = list.find(p => p.key === "10 HIGH ST");
  assert.equal(here.address, "10 High St");
  assert.ok(Math.abs(here.x) < 14000 && Math.abs(here.y) < 14000, "Walk feet near the origin");
  assert.equal(headline(here, "sale"), "For sale · $949,000");
  assert.equal(headline(here, "rental"), "2 for rent · $2,400 to $3,100 a month");
  assert.equal(describe(here.rental[0], "rental"), "$2,400 a month · Unit 1 · Studio · 1 ba · 900 sq ft");
  assert.equal(describe(here.sale[0], "sale"), "$949,000 · 4 bd · 2 ba · 1,996 sq ft");
  assert.deepEqual(dates(here), {seen: "2026-12-29", listed: "2026-12-20"});
  assert.deepEqual(nearby(list, here.x + 100, here.y, 800).map(p => p.key), ["10 HIGH ST"]);
  assert.deepEqual(nearby(list, here.x, here.y, 800, {sale: false, rental: false}), []);
  assert.equal(places(copy, medfordLocal, () => false).length, 0, "a place outside the Walk is dropped");
  assert.equal(ageDays(copy.retrieved, NOW + 3 * 86400000 + 5), 3);
  assert.deepEqual(lookups(here).map(l => l.url), ["https://www.zillow.com/homes/10-High-St-Medford-MA-02155_rb/",
    "https://www.google.com/search?q=%2210%20High%20St%22%20Medford%20MA%20for%20sale"]);
});

test("the panel always lists the nearest homes for sale, however far, since they are few", () => {
  const at = (key, x, kind) => ({key, address: key, x, y: 0, sale: kind === "sale" ? [{price: 1}] : [], rental: kind === "rental" ? [{price: 1}] : []});
  const list = [at("r1", 100, "rental"), at("r2", 200, "rental"), at("r3", 300, "rental"), at("r4", 5000, "rental"),
    at("s1", 2000, "sale"), at("s2", 3000, "sale"), at("s3", 4000, "sale"), at("s4", 9000, "sale")];
  assert.deepEqual(around(list, 0, 0, 800).map(p => p.key), ["r1", "r2", "r3", "s1", "s2", "s3"]);
  assert.deepEqual(around(list, 0, 0, 800, {sale: false, rental: true}).map(p => p.key), ["r1", "r2", "r3"]);
  assert.deepEqual(around(list, 0, 0, 800, {sale: true, rental: false}).map(p => p.key), ["s1", "s2", "s3"]);
  assert.deepEqual(around(list, 0, 0, 800, {sale: false, rental: false}), []);
});

test("the ledger caps a month and refuses a pull within six days of the last", () => {
  let ledger = [];
  assert.equal(mayPull(ledger, NOW).ok, true);
  ledger = record(record(ledger, NOW), NOW);
  assert.deepEqual(mayPull(ledger, NOW + 3600000), {ok: false, reason: "recent"});
  assert.equal(mayPull(ledger, NOW + MIN_GAP_MS).ok, true);
  const full = Array.from({length: CAP_PER_MONTH - 1}, (_, k) => new Date(Date.parse("2026-12-01T00:00:00Z") + k * 1000).toISOString());
  assert.equal(mayRequest(full, NOW).ok, true);
  assert.equal(mayPull(full, NOW).reason, "cap", "no pull starts with room for one request only");
  assert.equal(mayRequest([...full, full[0]], NOW).reason, "cap");
  assert.equal(mayPull([...full, full[0]], Date.parse("2027-01-08T09:17:00Z")).ok, true, "a new month starts a new count");
});

// A stand-in for the KV namespace and for RentCast.
function world({rental = 3, status = 200, total} = {}) {
  const kv = new Map(), sent = [];
  const env = {RENTCAST_API_KEY: "secret-key", LISTINGS: {
    get: async (key, type) => (kv.has(key) ? (type === "json" ? JSON.parse(kv.get(key)) : kv.get(key)) : null),
    put: async (key, value) => void kv.set(key, value),
  }};
  const fetcher = async (url, init) => {
    sent.push({url, key: init.headers["X-Api-Key"], ledgerThen: JSON.parse(kv.get("ledger") || "[]").length});
    const sale = url.includes("/listings/sale"), offset = Number(new URL(url).searchParams.get("offset"));
    const n = sale ? 2 : Math.max(0, Math.min(PAGE, rental - offset));
    const rows = Array.from({length: n}, (_, k) => row(`${offset + k + 1} ${sale ? "Sale" : "Rent"} St`));
    return new Response(JSON.stringify(rows), {status, headers: {"x-total-count": String(total ?? (sale ? 2 : rental))}});
  };
  return {env, kv, sent, fetcher};
}

test("the Worker's pull is two requests, each counted before it is sent, and is not repeated", async () => {
  const w = world();
  const first = await refresh(w.env, NOW, w.fetcher);
  assert.deepEqual(first, {ok: true, counts: {sale: 2, rental: 3, left_out: 0}, requests: 2});
  assert.deepEqual(w.sent.map(s => s.ledgerThen), [1, 2], "the ledger holds a request before it leaves");
  assert.ok(w.sent.every(s => s.key === "secret-key"));
  assert.doesNotMatch(w.kv.get("snapshot"), /secret-key|Person/);
  assert.deepEqual(await refresh(w.env, NOW + 60000, w.fetcher), {ok: false, reason: "recent"});
  assert.equal(w.sent.length, 2, "a cron that fires twice sends nothing more");
  await refresh(w.env, NOW + 7 * 86400000, w.fetcher);
  assert.equal(w.sent.length, 4);
});

test("a second page is read only when the first is full, and never a third", async () => {
  const w = world({rental: 1200});
  const result = await refresh(w.env, NOW, w.fetcher);
  assert.equal(w.sent.length, 3);
  assert.equal(result.counts.rental, 1000);
  assert.deepEqual(JSON.parse(w.kv.get("snapshot")).partial, ["rental"]);
});

test("a failed or empty pull keeps the last good copy, and the cap stops the cron", async () => {
  const w = world();
  await refresh(w.env, NOW, w.fetcher);
  const good = w.kv.get("snapshot");
  const bad = world({status: 500});
  bad.kv.set("snapshot", good);
  assert.deepEqual(await refresh(bad.env, NOW, bad.fetcher), {ok: false, reason: "RentCast returned 500"});
  assert.equal(bad.kv.get("snapshot"), good);
  assert.equal(bad.sent.length, 1, "it stops at the first failure");
  const capped = world();
  capped.kv.set("ledger", JSON.stringify(Array.from({length: CAP_PER_MONTH}, () => "2026-12-02T00:00:00.000Z")));
  assert.equal((await refresh(capped.env, NOW, capped.fetcher)).reason, "cap");
  assert.equal(capped.sent.length, 0);
  assert.deepEqual(await refresh({}, NOW, w.fetcher), {ok: false, reason: "not configured"});
  let weeks = 0;
  const year = world();
  for (let t = NOW; t < NOW + 31 * 86400000; t += 3600000) await refresh(year.env, t, year.fetcher), weeks++;
  assert.ok(year.sent.length <= CAP_PER_MONTH && year.sent.length <= 12, `an hourly cron for a month sent ${year.sent.length}`);
});

test("pull stops at the cap between kinds", async () => {
  let left = 1;
  const result = await pull({now: NOW, take: async () => left-- > 0, send: async () => ({ok: true, status: 200, rows: [row("1 A St")], total: 1})});
  assert.deepEqual(result, {ok: false, reason: "cap"});
});

test("the route serves the copy to this site's pages only", async () => {
  const w = world();
  const ask = (site, method = "GET") => listings(new Request("https://openmedford.org/api/listings", {method, headers: site ? {"sec-fetch-site": site} : {}}), w.env);
  assert.equal((await ask("same-origin")).status, 503);
  await refresh(w.env, NOW, w.fetcher);
  const ok = await ask("same-origin");
  assert.equal(ok.status, 200);
  assert.ok(isSnapshot(await ok.json()));
  assert.equal(ok.headers.get("cache-control"), "public, max-age=3600");
  assert.equal((await ask("cross-site")).status, 403);
  assert.equal((await ask("none")).status, 403);
  assert.equal((await ask(null)).status, 200, "a client that sends no fetch metadata is served");
  assert.equal(await (await ask("same-origin", "HEAD")).text(), "");
  assert.equal(w.sent.length, 2, "serving the copy asks RentCast nothing");
});
