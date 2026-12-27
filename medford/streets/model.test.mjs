import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { bboxOf, insideRings, featureDist, Grid, pick, search, expand, notices, sourceLine, COVERAGE, OSM_ATTRIBUTION, CITY_NOTICE } from "./model.mjs";

const root = new URL("../../", import.meta.url);
const gz = (p) => JSON.parse(gunzipSync(readFileSync(new URL(p, root))).toString("utf8"));
const json = (p) => JSON.parse(readFileSync(new URL(p, root), "utf8"));

test("bounding boxes and even-odd areas", () => {
  const sq = { kind: "area", g: [[0, 0, 100, 0, 100, 100, 0, 100, 0, 0], [40, 40, 60, 40, 60, 60, 40, 60, 40, 40]] };
  assert.deepEqual(bboxOf(sq), [0, 0, 100, 100]);
  assert.equal(insideRings(10, 10, sq.g), true);
  assert.equal(insideRings(50, 50, sq.g), false, "the inner ring is a hole");
  assert.equal(featureDist(10, 10, sq), 0);
  assert.equal(featureDist(50, 120, { kind: "line", g: [[0, 100, 100, 100]] }), 20);
  assert.equal(featureDist(3, 4, { kind: "point", g: [0, 0] }), 5);
});

test("picking prefers points and lines over the area around them", () => {
  const park = { box: [0, 0, 100, 100], f: { kind: "area", g: [[0, 0, 100, 0, 100, 100, 0, 100, 0, 0]] } };
  const walk = { box: [0, 50, 100, 50], f: { kind: "line", g: [[0, 50, 100, 50]] } };
  assert.equal(pick([park, walk], 50, 52, 5), walk);
  assert.equal(pick([park, walk], 50, 80, 5), park);
  assert.equal(pick([park, walk], 500, 500, 5), null);
  const g = new Grid(10);
  g.add("a", [0, 0, 5, 5]);
  assert.deepEqual([...g.near(3, 3, 1)], ["a"]);
  assert.deepEqual([...g.near(100, 100, 1)], []);
});

test("search folds case, apostrophes and abbreviations", () => {
  const entries = [{ name: "Salem Street" }, { name: "Salem Street Circle" }, { name: "Wright's Pond" }, { name: "Medford Square" }];
  assert.equal(expand("Salem St"), "salem street");
  assert.equal(search(entries, "salem st")[0].name, "Salem Street");
  assert.equal(search(entries, "wrights")[0].name, "Wright's Pond");
  assert.equal(search(entries, "sq medford")[0].name, "Medford Square");
  assert.deepEqual(search(entries, "nowhere"), []);
});

test("notices follow the sets that are drawn", () => {
  assert.deepEqual(notices(true, true), ["osm", "city"]);
  assert.deepEqual(notices(true, false), ["osm"]);
  assert.deepEqual(notices(false, false), []);
  assert.equal(OSM_ATTRIBUTION, "(c) OpenStreetMap contributors");
  assert.equal(CITY_NOTICE, "City of Medford GIS: reuse terms unconfirmed");
  assert.match(sourceLine("osm", { extract_timestamp: "2026-12-27T03:01:32Z" }), /\(c\) OpenStreetMap contributors, ODbL/);
  assert.match(sourceLine("city", { credit: "City of Medford GIS", last_edit: "2023-07-06T18:59:00Z", retrieved: "2026-12-27T04:22:53Z" }), /reuse terms unconfirmed/);
});

test("the page shows both notices and loads only local files", () => {
  const html = readFileSync(new URL("medford/streets/index.html", root), "utf8");
  const js = readFileSync(new URL("medford/streets/streets.js", root), "utf8");
  assert.match(html, /\(c\) OpenStreetMap contributors<\/a>, ODbL/);
  assert.match(html, /City of Medford GIS: reuse terms unconfirmed/);
  assert.match(html, /connect-src 'self'/);
  for (const m of (js + html).matchAll(/fetch\(([^)]*)\)/g)) assert.doesNotMatch(m[1], /https?:/);
  assert.doesNotMatch(html, /<script[^>]+src="https?:/);
  assert.doesNotMatch(html, /<link[^>]+href="https?:/);
});

test("every coverage status has words and a color, and the data files agree", () => {
  const cov = json("data/medford/osm/sidewalk-coverage.json");
  for (const s of cov.streets) assert.ok(COVERAGE[s.status], s.status);
  const streets = new Set(gz("data/medford/osm/streets.json.gz").features.map((f) => f.id));
  for (const s of cov.streets) for (const w of s.ways) assert.ok(streets.has(w), w);
  const places = json("data/medford/osm/places.json").places;
  assert.equal(places.length, 8);
  for (const p of places) assert.ok(p.source.every((s) => s.url.startsWith("https://www.openstreetmap.org/")));
});
