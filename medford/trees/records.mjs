// Records for the Medford tree finder. The projection stores east and north in tenths of a
// US survey foot from the Medford origin in EPSG:2249. Everything below uses US survey feet.
export const radius = 250;
export const others = "*";
export const site = "site";
export const anyPark = "*";
export const noPark = "-";
export const noYear = "none";
// Quick groups by the first word of the scientific name (the genus). They are shortcuts only.
// Rows named "Vacant site ..." or "Stump" are inventory sites, not trees, and get their own group.
export const genera = new Map([
  ["Acer", "Maple"], ["Pyrus", "Pear"], ["Quercus", "Oak"], ["Tilia", "Linden"], ["Prunus", "Cherry and plum"],
]);
export const palette = new Map([
  ["Maple", "#c65a32"],
  ["Pear", "#788528"],
  ["Oak", "#20654f"],
  ["Linden", "#de9116"],
  ["Cherry and plum", "#c33e70"],
  [others, "#1c7887"],
  [site, "#9a8466"],
  ["", "#7d8294"],
]);
export const display = group => group === others ? "Other species" : group === site ? "Vacant site or stump" :
  group || "No species recorded";
export const nameOf = tree => tree.name || "No species recorded";

export function groupOf(common, scientific) {
  if (common && (common.startsWith("Vacant site") || common === "Stump")) return site;
  const latin = (scientific || "").trim();
  if (!latin && !common) return "";
  return genera.get(latin.split(/\s+/)[0]) || others;
}

export function bounds(points) {
  const box = {left: Infinity, right: -Infinity, top: -Infinity, bottom: Infinity};
  for (const {x, y} of points) {
    box.left = Math.min(box.left, x);
    box.right = Math.max(box.right, x);
    box.bottom = Math.min(box.bottom, y);
    box.top = Math.max(box.top, y);
  }
  return box;
}

function line(coordinates) {
  const points = [];
  for (let i = 0; i < coordinates.length; i += 2)
    points.push({x: coordinates[i] / 10, y: coordinates[i + 1] / 10});
  return {points, ...bounds(points)};
}

// Street keys follow the Cambridge finder: case, punctuation and common suffixes are ignored.
export function streetKey(name) {
  return name.toLowerCase().trim().replace(/\bmount\b/g, "mt").replace(/\bstreet\b/g, "st")
    .replace(/\bavenue\b/g, "ave").replace(/\broad\b/g, "rd").replace(/\bdrive\b/g, "dr")
    .replace(/\bparkway\b/g, "pkwy").replace(/\bplace\b/g, "pl").replace(/\bterrace\b/g, "ter")
    .replace(/\bcourt\b/g, "ct").replace(/\bcircle\b/g, "cir").replace(/\blane\b/g, "ln")
    .replace(/[^a-z0-9]/g, "");
}

export function records(data) {
  const s = i => i === null ? null : data.strings[i];
  const tally = (map, key) => map.set(key, (map.get(key) || 0) + 1);
  const names = new Map(), streets = new Map(), parks = new Map(), years = new Map();
  const trees = data.trees.map(([row, east, north, common, scientific, planted, plantedLatin, cityWide,
    dbh, condition, address, street, park, inspected, inventoried, year]) => {
    const tree = {
      row, x: east / 10, y: north / 10,
      common: s(common), scientific: s(scientific), planted: s(planted), plantedLatin: s(plantedLatin),
      cityWide: s(cityWide), dbh, condition: s(condition), address: s(address), street: s(street),
      park: s(park), inspected: s(inspected), inventoried: s(inventoried), year,
    };
    // The shown name is the inventory common name, or the planting-layer species when that is blank.
    tree.name = tree.common ?? tree.planted ?? "";
    tree.group = groupOf(tree.common ?? tree.planted, tree.scientific ?? tree.plantedLatin);
    tree.inPark = tree.park !== null && tree.park !== "N/A";
    tally(names, tree.name);
    if (tree.street) tally(streets, tree.street);
    if (tree.inPark) tally(parks, tree.park);
    if (year) tally(years, String(year));
    return tree;
  });
  const roads = new Map();
  for (const [name, paths] of data.streets) {
    const key = streetKey(name);
    if (!roads.has(key)) roads.set(key, {name, lines: []});
    roads.get(key).lines.push(...paths.map(line));
  }
  const scientific = new Map();
  for (const t of trees) if (t.name && !scientific.has(t.name)) scientific.set(t.name, t.scientific ?? t.plantedLatin ?? "");
  const byCount = map => [...map.keys()].sort((a, b) => map.get(b) - map.get(a) || a.localeCompare(b, "en"));
  return {
    trees, names, streets, parks, years, roads, scientific,
    date: data.date, snapshot: data.snapshot, notice: data.notice, credit: data.credit, sources: data.sources,
    outline: data.outline.map(line), water: data.water.map(shape => shape.map(line)),
    lines: data.streets.map(([name, paths]) => ({name, lines: paths.map(line)})),
    streetNames: byCount(streets), speciesNames: byCount(names).filter(Boolean),
    parkNames: [...parks.keys()].sort((a, b) => a.localeCompare(b, "en")),
    yearList: [...years.keys()].sort(),
    plantings: data.plantings,
  };
}

// The City road centerlines whose name has the same key as a tree record's street name.
export function centerlines(data, street) {
  return street ? data.roads.get(streetKey(street))?.lines || [] : [];
}

export function streetSearch(names, query) {
  const q = streetKey(query);
  if (!q) return [];
  const rank = n => n === q ? 0 : n.startsWith(q) ? 1 : 2;
  return names.filter(n => streetKey(n).includes(q)).sort((a, b) => rank(streetKey(a)) - rank(streetKey(b)));
}

// Species match the shown name or the scientific name, ignoring case and punctuation.
export function speciesSearch(data, query) {
  const key = text => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const q = key(query);
  if (!q) return [];
  const rank = name => {
    const a = key(name), b = key(data.scientific.get(name) || "");
    if (a === q || b === q) return 0;
    if (a.startsWith(q) || b.startsWith(q) || a.split(" ").some(w => w.startsWith(q))) return 1;
    return 2;
  };
  return data.speciesNames.filter(name => key(name).includes(q) || key(data.scientific.get(name) || "").includes(q))
    .sort((a, b) => rank(a) - rank(b));
}

export const blank = {street: "", species: null, group: null, park: "", year: ""};

export function matches(tree, {street, species, group, park, year}) {
  if (street && tree.street !== street) return false;
  if (species !== null && tree.name !== species) return false;
  if (group !== null && tree.group !== group) return false;
  if (park === anyPark ? !tree.inPark : park === noPark ? tree.inPark : park && tree.park !== park) return false;
  if (year === noYear ? tree.year !== null : year && String(tree.year) !== year) return false;
  return true;
}

export function filter(trees, view) {
  return trees.filter(tree => matches(tree, view));
}

export const filtered = view => view.street || view.species !== null || view.group !== null || view.park || view.year;

export function recordsAt(trees, point) {
  return trees.filter(t => t.x === point.x && t.y === point.y);
}

export function chooseAt(trees, picked, selected) {
  if (!selected || selected.x !== picked.x || selected.y !== picked.y) return picked;
  const here = recordsAt(trees, picked);
  return here[(here.indexOf(selected) + 1) % here.length];
}

// A straight-line circle over every row in the projection, including the center row.
export function treeCircle(trees, center) {
  let total = 0, same = 0;
  for (const t of trees) {
    if ((t.x - center.x) ** 2 + (t.y - center.y) ** 2 > radius ** 2) continue;
    total++;
    if (t.name === center.name) same++;
  }
  return {total, same};
}

// Pairs of rows closer than a distance, in feet. Used to report possible double records.
export function closePairs(trees, feet) {
  const cells = new Map(), size = feet * 2, pairs = [];
  const cell = (x, y) => Math.floor(x / size) + "," + Math.floor(y / size);
  trees.forEach((t, i) => {
    const key = cell(t.x, t.y);
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(i);
  });
  trees.forEach((t, i) => {
    const cx = Math.floor(t.x / size), cy = Math.floor(t.y / size);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++)
      for (const j of cells.get((cx + dx) + "," + (cy + dy)) || [])
        if (j > i && Math.hypot(trees[j].x - t.x, trees[j].y - t.y) <= feet) pairs.push([t, trees[j]]);
  });
  return pairs;
}

export function hashFor({street, species, group, park, year, selected, date}) {
  const params = new URLSearchParams();
  if (street) params.set("street", street);
  if (species !== null) params.set("species", species);
  if (group !== null) params.set("group", group);
  if (park) params.set("park", park);
  if (year) params.set("year", year);
  if (selected) {
    params.set("date", date);
    params.set("row", selected.row);
  }
  return params.size ? "#" + params : "";
}

export function shareURL({origin, pathname}, state) {
  return origin + pathname + hashFor(state);
}

export function readHash(data, hash) {
  const params = new URLSearchParams(hash.slice(1));
  const view = {
    street: params.get("street") || "", species: params.get("species"), group: params.get("group"),
    park: params.get("park") || "", year: params.get("year") || "",
  };
  if (view.street && !data.streets.has(view.street)) return null;
  if (view.species !== null && !data.names.has(view.species)) return null;
  if (view.group !== null && !palette.has(view.group)) return null;
  if (view.park && view.park !== anyPark && view.park !== noPark && !data.parks.has(view.park)) return null;
  if (view.year && view.year !== noYear && !data.years.has(view.year)) return null;
  let selected = null;
  if (params.has("row")) {
    if (params.get("date") !== data.date) return null;
    selected = filter(data.trees, view).find(t => String(t.row) === params.get("row"));
    if (!selected) return null;
  }
  return {...view, selected};
}

// The planting lists, grouped by year, with listed and stated totals. Never located.
export function plantingYears(plantings) {
  const years = new Map();
  for (const [year, file, entry, location, count, basis, species] of plantings.rows) {
    if (!years.has(year)) years.set(year, {year, file, rows: [], trees: 0, stated: plantings.stated[year] ?? null});
    const y = years.get(year);
    y.rows.push({entry, location, count, basis, species});
    y.trees += count;
  }
  return [...years.values()];
}
