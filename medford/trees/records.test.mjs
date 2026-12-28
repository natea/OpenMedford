import assert from "node:assert/strict";
import test from "node:test";
import {existsSync, readFileSync} from "node:fs";
import {gunzipSync} from "node:zlib";
import {
  records, filter, blank, palette, others, site, anyPark, noPark, noYear, streetSearch, speciesSearch,
  readHash, hashFor, shareURL, treeCircle, recordsAt, chooseAt, closePairs, centerlines, groupOf,
  plantingYears, streetKey,
} from "./records.mjs";

const here = path => new URL(path, import.meta.url);
const file = here("../../data/medford/city/trees.json.gz");
const present = existsSync(file);
const unpack = path => JSON.parse(gunzipSync(readFileSync(path)));
const raw = present ? unpack(file) : null;
const map = present ? records(raw) : null;
const report = present ? JSON.parse(readFileSync(here("../../data/medford/city/trees-validation.json"))) : null;
const snapshot = here("../../sources/medford/city-gis/data/tree-inventory.geojson");
const skip = present ? false : "City tree files absent (python3 medford/trees/build.py --no-city)";

test("every inventory row survives, in file order, with the snapshot's count", {skip}, () => {
  assert.equal(map.trees.length, 10151);
  assert.equal(report.rows, 10151);
  assert.equal(report.manifest_rows, 10151);
  assert.deepEqual(report.live_counts, [10151, 10151]);
  // The inventory is the Davey inventory plus the four yearly planting layers.
  assert.deepEqual(report.parts, {"davey-trees": 9586, "planted-2022": 175, "planted-2023": 173,
    "planted-2024": 101, "planted-2025": 116});
  assert.equal(new Set(map.trees.map(t => t.row)).size, 10151);
  assert.equal(map.date, "2026-12-27");
  assert.equal(map.notice, "City of Medford GIS: reuse terms unconfirmed");
  assert.equal(map.sources[0].rows, 10151);
  assert.equal(map.sources[0].retrieved, "2026-12-27T04:24:44Z");
  assert.ok(!raw.fields.some(f => /note/i.test(f)), "free-text notes must stay out");
  assert.ok(!raw.strings.some(s => /\b\d{3}[-. ]\d{3}[-. ]\d{4}\b/.test(s)), "no telephone numbers");
});

test("each row matches the saved City snapshot field for field", {skip: skip || (!existsSync(snapshot) &&
    "City snapshot absent (sources/medford/city-gis/)")}, () => {
  const features = JSON.parse(readFileSync(snapshot)).features;
  assert.equal(features.length, map.trees.length);
  for (let i = 0; i < features.length; i++) {
    const p = features[i].properties, t = map.trees[i];
    assert.equal(t.row, p.OBJECTID);
    assert.deepEqual(
      [t.common, t.scientific, t.planted, t.plantedLatin, t.cityWide, t.dbh, t.condition, t.address, t.street,
        t.park, t.inspected, t.inventoried, t.year],
      [p.Common_Name, p.Scientific_Name, p.Newly_Planted_Trees_Species, p.Newly_Planted_Trees_Latin_Name,
        p.City_Wide_Tree_Species, p.Diameter_at_Breast_Height, p.Condition, p.Location_or_Address, p.Street_Name,
        p.Park_Name, p.inspect_dt, p.inv_date, p.Newly_Planted_Trees_Year]);
    assert.ok(!("Notes" in p) && !("Additional_Notes" in p));
  }
});

test("groups partition the rows and keep blank names, sites and stumps apart", {skip}, () => {
  const rows = [...palette.keys()].flatMap(k => filter(map.trees, {...blank, group: k})).map(t => t.row);
  assert.equal(rows.length, map.trees.length);
  assert.equal(new Set(rows).size, rows.length);
  const count = group => filter(map.trees, {...blank, group}).length;
  assert.deepEqual([count("Maple"), count("Pear"), count("Oak"), count("Linden"), count("Cherry and plum"),
    count(others), count(site), count("")], [3050, 1714, 679, 368, 564, 2466, 1310, 0]);
  assert.equal(count(site), report.vacant_site + report.stump);
  assert.equal(map.trees.filter(t => t.common === null).length, report.blank_common_name);
  assert.equal(map.trees.filter(t => t.common === null).length, 192);
  // A blank inventory name falls back to the planting-layer species, which is never blank here.
  assert.ok(map.trees.filter(t => t.common === null).every(t => t.planted && t.year));
  assert.equal(map.names.get("Tree, Unknown"), 12);
  assert.equal(groupOf("Vacant site small", "Vacant site small"), site);
  assert.equal(groupOf("Red Maple", "Acer rubrum"), "Maple");
  assert.equal(groupOf(null, " "), "");
});

test("park and planting year filters match the City fields", {skip}, () => {
  assert.equal(filter(map.trees, {...blank, park: anyPark}).length, 2581);
  assert.equal(filter(map.trees, {...blank, park: noPark}).length, 7418 + 152);
  assert.equal(map.parks.size, 28);
  assert.equal(filter(map.trees, {...blank, park: "Thomas Brooks Park"}).length, 875);
  assert.deepEqual(map.yearList, ["2022", "2023", "2024", "2025"]);
  assert.deepEqual(map.yearList.map(year => filter(map.trees, {...blank, year}).length), [175, 173, 101, 116]);
  assert.equal(filter(map.trees, {...blank, year: noYear}).length, 9586);
  assert.equal(filter(map.trees, {...blank, park: anyPark, year: "2022"}).length,
    map.trees.filter(t => t.inPark && t.year === 2022).length);
});

test("street search uses the record's own street field and prefers exact matches", {skip}, () => {
  assert.equal(map.streetNames.length, 520);
  assert.equal(map.trees.filter(t => !t.street).length, 26);
  for (const [query, name] of [["high", "High St"], ["High Street", "High St"], ["main", "Main St"],
    ["Mystic Avenue", "Mystic Ave"], ["fellsway", "Fellsway"], ["Brookside Pkwy", "Brookside Parkway"]])
    assert.equal(streetSearch(map.streetNames, query)[0], name);
  assert.deepEqual(streetSearch(map.streetNames, ""), []);
  assert.deepEqual(streetSearch(map.streetNames, "zzzzzz"), []);
  // Spellings stay as the City wrote them.
  assert.ok(map.streets.has("Winthrop St") && map.streets.has("Winthrop Street"));
  assert.equal(filter(map.trees, {...blank, street: "High St"}).length, 115);
  assert.equal(filter(map.trees, {...blank, street: "Grove St"}).length, 928);
  assert.equal(streetKey("BROOKSIDE PARKWAY"), streetKey("Brookside Pkwy"));
  assert.ok(centerlines(map, "High St").length > 0);
  assert.deepEqual(centerlines(map, ""), []);
});

test("species search reads common and scientific names", {skip}, () => {
  assert.equal(speciesSearch(map, "ginkgo")[0], "Ginkgo");
  assert.equal(speciesSearch(map, "acer rubrum")[0], "Maple, Red");
  assert.equal(speciesSearch(map, "Oak, Pin")[0], "Oak, Pin");
  assert.ok(speciesSearch(map, "tilia").includes("Basswood, American"));
  assert.deepEqual(speciesSearch(map, "  "), []);
  assert.equal(filter(map.trees, {...blank, species: "Maple, Norway"}).length, 1790);
  assert.equal(filter(map.trees, {...blank, species: "Maple, Norway", street: "Grove St"}).length,
    map.trees.filter(t => t.name === "Maple, Norway" && t.street === "Grove St").length);
});

test("no two rows share a point, and close pairs are counted, not merged", {skip}, () => {
  assert.equal(new Set(map.trees.map(t => t.x + "," + t.y)).size, 10151);
  assert.equal(report.shared_points, 0);
  assert.equal(closePairs(map.trees, 3).length, 50);
  assert.equal(report.pairs_within_3_ft, 50);
  const [a] = closePairs(map.trees, 3)[0];
  assert.deepEqual(recordsAt(map.trees, a), [a]);
  assert.equal(chooseAt(map.trees, a, a), a);
  assert.equal(chooseAt(map.trees, a, null), a);
});

test("250 ft circle includes the selected row and the exact edge", {skip}, () => {
  const center = {name: "", x: 0, y: 0};
  const trees = [center, {...center}, {x: 150, y: 200, name: "Oak"}, {x: 0, y: -250.1, name: ""}];
  assert.deepEqual(treeCircle(trees, center), {total: 3, same: 2});
  const elm = map.trees.find(t => t.row === 8868);
  assert.deepEqual([elm.name, elm.dbh, elm.street], ["Elm, American", 60, "Main St"]);
  const circle = treeCircle(map.trees, elm);
  assert.ok(circle.total >= circle.same && circle.same >= 1);
});

test("links carry the snapshot date and row and round-trip every filter", {skip}, () => {
  for (const view of [blank, {...blank, street: "Grove St"}, {...blank, species: "Maple, Red"},
    {...blank, group: others}, {...blank, group: site}, {...blank, park: anyPark, year: "2023"},
    {...blank, park: noPark}, {...blank, year: noYear}, {...blank, park: "Thomas Brooks Park"}]) {
    const selected = filter(map.trees, view)[0];
    const state = {...view, selected};
    const hash = hashFor({...state, date: map.date});
    assert.match(hash, /date=2026-12-27&row=\d+$/);
    assert.deepEqual(readHash(map, hash), state);
  }
  assert.deepEqual(readHash(map, ""), {...blank, selected: null});
  for (const bad of ["#date=2025-01-01&row=2", "#row=2", "#date=2026-12-27&row=2&species=Oak%2C+Pin",
    "#street=constructor", "#species=Unlisted", "#group=Fir", "#park=Nowhere", "#year=2019",
    "#date=2026-12-27&row=0002", "#date=2026-12-27&row=99999", "#date=2026-12-27&row=2&park=-&year=2022"])
    assert.equal(readHash(map, bad), null, bad);
  const page = new URL("https://example.org/medford/trees/?ref=x#extra=1&date=2026-12-27&row=2&year=2023");
  const state = readHash(map, page.hash);
  assert.equal(state.selected.row, 2);
  assert.equal(shareURL(page, {...state, date: map.date}), "https://example.org/medford/trees/#year=2023&date=2026-12-27&row=2");
});

test("planting lists stay a separate, unlocated list with their stated totals", {skip}, () => {
  const years = plantingYears(map.plantings);
  assert.deepEqual(years.map(y => [y.year, y.rows.length, y.trees, y.stated]),
    [["2020", 101, 121, 120], ["2021", 103, 209, 209], ["2022", 139, 180, 181]]);
  assert.equal(map.plantings.rows.length, 343);
  // Rows hold text only: no coordinates.
  assert.ok(map.plantings.rows.every(r => r.length === 7 && typeof r[3] === "string"));
});

test("base map holds the MassGIS outline, City water and City road centerlines", {skip}, () => {
  assert.equal(map.lines.length, 852);
  assert.equal(map.water.length, report.water_polygons);
  assert.ok(map.outline.length >= 1);
  assert.deepEqual(map.sources.map(s => s.key), ["tree-inventory", "road-centerlines", "ponds", "mystic-river",
    "boundary"]);
  assert.equal(map.sources.at(-1).publisher, "MassGIS");
  assert.ok(map.sources.slice(0, 4).every(s => s.terms.includes("Reuse terms unconfirmed")));
  assert.equal(report.outside_massgis_boundary, 14);
});
