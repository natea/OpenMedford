import {
  records, palette, display, nameOf, others, site, anyPark, noPark, noYear, filter, filtered, blank,
  streetSearch, speciesSearch, readHash, hashFor, treeCircle, radius, recordsAt, shareURL, plantingYears,
} from "./records.mjs";
import {createMap} from "./map.mjs";

const $ = id => document.getElementById(id);
const DATA = "../../data/medford/city/trees.json.gz";
const number = n => n.toLocaleString("en-US");
const count = n => number(n) + (n === 1 ? " record" : " records");
const date = stamp => new Date(stamp.slice(0, 10) + "T00:00Z").toLocaleDateString("en-US", {
  timeZone: "UTC", month: "short", day: "numeric", year: "numeric",
});

class Missing extends Error {}

async function load() {
  const response = await fetch(DATA);
  if (response.status === 404) throw new Missing();
  if (!response.ok) throw Error("Map request returned " + response.status);
  const content = new Uint8Array(await response.arrayBuffer());
  // Some hosts apply Content-Encoding to the already compressed file.
  const stream = new Response(content).body;
  const payload = content[0] === 31 ? stream.pipeThrough(new DecompressionStream("gzip")) : stream;
  return records(await new Response(payload).json());
}

// Decorative icons are fixed local paths. Source data only appears as text.
const drawings = new Map([
  ["Maple", ["M19 31 9 32 10 28 2 19 7 18 6 12 13 15 12 6 16 9 20 1 24 9 28 6 27 15 34 12 33 18 38 19 30 28 31 32 21 31Z", "M20 38V10M20 26 10 19M20 26 30 19"]],
  ["Pear", ["M20 3C31 10 33 24 20 34C7 24 9 10 20 3Z", "M20 38V8M20 17 14 12M20 17 26 12M20 25 13 20M20 25 27 20"]],
  ["Oak", ["M20 34C16 29 7 32 10 26Q12 24 8 22C1 17 6 14 10 15Q14 17 11 12C7 4 14 5 16 9C15 1 25-1 25 8Q33 3 29 14C40 11 36 21 31 22C27 25 36 28 27 31Z", "M20 38 21 7M21 22 13 17M21 26 29 19M21 16 26 11"]],
  ["Linden", ["M20 34C10 28 3 20 5 12C7 6 14 5 20 11C26 5 33 6 35 12C37 20 30 28 20 34Z", "M20 38V12M20 22 12 15M20 22 28 15M20 28 15 24M20 28 25 24"]],
  ["Cherry and plum", ["M17 20C7 19 1 8 7 8L11 10 11 6C12 0 22 5 21 17C22 4 35 2 34 10L31 13 36 13C42 15 34 25 24 21C34 25 32 36 27 35L24 31 22 36C16 39 15 28 19 23C13 31 2 28 4 23L8 22 5 19Q6 15 17 20Z", "M20 23V16M17 19 23 22M17 22 23 19"]],
  [others, ["M9 30Q1 10 33 4Q36 35 9 30Z", "M5 37 28 10M15 25 14 15M20 20H28"]],
  [site, ["M8 20C8 15 32 15 32 20V31C32 36 8 36 8 31Z", "M8 20C8 25 32 25 32 20M14 20C14 18 26 18 26 20"]],
  ["", ["M21 34Q0 26 11 11L20 3Q39 18 28 30Z", "M21 38 20 11M20 26 14 20M20 22 26 15"]],
]);
function leaf(group) {
  const [shape, veins] = drawings.get(group);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 40 40");
  svg.setAttribute("aria-hidden", "true");
  for (const [d, fill] of [[shape, palette.get(group)], [veins, "none"]]) {
    const piece = document.createElementNS(svg.namespaceURI, "path");
    piece.setAttribute("d", d);
    piece.setAttribute("stroke", "#203e48");
    piece.setAttribute("stroke-width", "1.5");
    piece.setAttribute("fill", fill);
    piece.setAttribute("stroke-linejoin", "round");
    piece.setAttribute("stroke-linecap", "round");
    svg.append(piece);
  }
  return svg;
}

function sources(data) {
  for (const [key, color] of palette) {
    if (!data.trees.some(t => t.group === key)) continue;
    const item = document.createElement("span");
    item.style.setProperty("--dot", color);
    item.textContent = display(key);
    $("key").append(item);
  }
  for (const source of data.sources) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = source.url;
    a.textContent = source.label;
    li.append(a, " · " + source.publisher + " · " + number(source.rows) + " rows · last edited " + date(source.edited) +
      " · retrieved " + date(source.retrieved) + ". " + source.terms);
    $("references").append(li);
  }
  $("snapshotDate").dateTime = data.date;
  $("snapshotDate").textContent = date(data.date);
  $("notice").textContent = data.notice;
}

// A list box under a text field, shared by the street and species searches.
function combobox({input, list, clear, form, search, choose, current, empty, prefix}) {
  let items = [], index = -1;
  function reset() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    index = -1;
    items = [];
  }
  function highlight(i) {
    index = (i + items.length) % items.length;
    [...list.children].forEach((node, k) => node.setAttribute("aria-selected", String(index === k)));
    input.setAttribute("aria-activedescendant", list.children[index].id);
    const active = list.children[index];
    if (active.offsetTop < list.scrollTop) list.scrollTop = active.offsetTop;
    if (active.offsetTop + active.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = active.offsetTop + active.offsetHeight - list.clientHeight;
  }
  function accept(value) {
    reset();
    choose(value);
    input.blur();
  }
  function show() {
    reset();
    clear.hidden = !input.value && !current();
    if (!input.value.trim()) return;
    items = search(input.value).slice(0, 25);
    list.replaceChildren();
    for (const [i, item] of items.entries()) {
      const li = document.createElement("li");
      li.id = prefix + i;
      li.setAttribute("role", "option");
      li.textContent = item.label;
      if (item.note) {
        const note = document.createElement("small");
        note.textContent = item.note;
        li.append(note);
      }
      li.onmousedown = e => e.preventDefault();
      li.onclick = () => accept(item.value);
      list.append(li);
    }
    if (!items.length) {
      const li = document.createElement("li");
      li.textContent = empty;
      li.setAttribute("aria-disabled", "true");
      li.setAttribute("role", "option");
      list.append(li);
    }
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    $("status").textContent = items.length ? items.length + " suggestions" : empty;
  }
  function sync() {
    reset();
    input.value = current() ?? "";
    clear.hidden = !input.value;
    input.parentNode.classList.toggle("filtered", !!current());
  }
  input.disabled = false;
  input.oninput = show;
  input.onkeydown = e => {
    if (e.key === "Escape") {sync(); e.stopPropagation();}
    if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    if (list.hidden) show();
    if (items.length) highlight(e.key === "ArrowDown" ? index + 1 : index < 0 ? -1 : index - 1);
  };
  input.onfocus = () => input.select();
  input.onblur = sync;
  clear.onmousedown = e => e.preventDefault();
  clear.onclick = () => {accept(null); input.focus();};
  form.onsubmit = e => {
    e.preventDefault();
    if (!input.value.trim()) return accept(null);
    const result = items[index] || search(input.value)[0];
    if (result) accept(result.value);
    else show();
  };
  return sync;
}

function field(list, term, value, note) {
  const dt = document.createElement("dt"), dd = document.createElement("dd");
  dt.textContent = term;
  dd.textContent = value;
  if (note) {
    const small = document.createElement("small");
    small.textContent = note;
    dd.append(" ", small);
  }
  list.append(dt, dd);
}

function plantingList(data) {
  const years = plantingYears(data.plantings), picker = $("plantingYear");
  for (const y of years) picker.add(new Option(y.year, y.year));
  function show() {
    const y = years.find(y => y.year === picker.value), q = $("plantingFilter").value.trim().toLowerCase();
    const rows = y.rows.filter(r => !q || r.location.toLowerCase().includes(q) || r.species.toLowerCase().includes(q));
    $("plantingRows").replaceChildren(...rows.map(r => {
      const tr = document.createElement("tr");
      for (const [value, note] of [[r.entry], [r.location], [r.count, r.basis === "stated" ? "" : r.basis], [r.species]]) {
        const td = document.createElement("td");
        td.textContent = value;
        if (note) {
          const small = document.createElement("small");
          small.textContent = note;
          td.append(document.createElement("br"), small);
        }
        tr.append(td);
      }
      return tr;
    }));
    $("plantingSummary").textContent = y.year + ": " + number(y.rows.length) + " entries listing " + number(y.trees) +
      " trees. The document states " + (y.stated === null ? "no total" : number(y.stated)) + ". Source file " + y.file +
      "." + (q ? " Showing " + number(rows.length) + " matching entries." : "");
  }
  picker.onchange = show;
  $("plantingFilter").oninput = show;
  show();
}

function finder(data) {
  const map = createMap(data, select);
  sources(data);
  plantingList(data);
  const counts = {
    rows: data.trees.length, davey: data.trees.filter(t => t.year === null).length,
    sites: data.trees.filter(t => t.group === site).length,
    vacant: data.trees.filter(t => t.common?.startsWith("Vacant site")).length,
    stump: data.names.get("Stump") || 0, unknown: data.names.get("Tree, Unknown") || 0,
    blank: data.trees.filter(t => t.common === null).length,
    nostreet: data.trees.filter(t => !t.street).length,
  };
  for (const node of document.querySelectorAll("[data-count]"))
    if (node.dataset.count in counts) node.textContent = number(counts[node.dataset.count]);

  const park = $("park"), year = $("year");
  const parkValues = ["", anyPark, noPark, ...data.parkNames];
  park.replaceChildren(...parkValues.map(v => new Option(
    v === "" ? "All locations" : v === anyPark ? "Park trees only" : v === noPark ? "Not in a named park" : v, v)));
  const yearValues = ["", ...data.yearList, noYear];
  year.replaceChildren(...yearValues.map(v => new Option(
    v === "" ? "Any planting year" : v === noYear ? "No planting year" : "Planted " + v, v)));
  park.disabled = year.disabled = false;
  park.onchange = () => filter_({...view(), park: park.value});
  year.onchange = () => filter_({...view(), year: year.value});

  let state = {...blank, selected: null}, nearby, results;
  const view = () => ({street: state.street, species: state.species, group: state.group, park: state.park, year: state.year});
  const buttons = new Map();
  for (const name of palette.keys()) {
    if (!data.trees.some(t => t.group === name)) continue;
    const button = document.createElement("button");
    button.classList.toggle("wideOnly", !["Maple", "Pear", "Oak", others].includes(name));
    button.append(leaf(name), display(name), document.createElement("span"));
    button.onclick = () => filter_({...view(), group: state.group === name ? null : name});
    $("legend").append(button);
    buttons.set(name, button);
  }
  const syncStreet = combobox({
    input: $("query"), list: $("matches"), clear: $("clear"), form: $("search"), prefix: "street-",
    search: q => streetSearch(data.streetNames, q).map(name => ({value: name, label: name,
      note: count(data.streets.get(name))})),
    choose: name => filter_({...view(), street: name || ""}), current: () => state.street,
    empty: "No match. Try a street name.",
  });
  const syncSpecies = combobox({
    input: $("species"), list: $("speciesMatches"), clear: $("clearSpecies"), form: $("speciesSearch"),
    prefix: "species-",
    search: q => speciesSearch(data, q).map(name => ({value: name, label: name,
      note: [data.scientific.get(name), count(data.names.get(name))].filter(Boolean).join(" · ")})),
    choose: name => filter_({...view(), species: name}), current: () => state.species,
    empty: "No match. Try a common or scientific name.",
  });

  function detail(tree) {
    $("treeName").textContent = nameOf(tree);
    $("drawing").replaceChildren(leaf(tree.group));
    $("near").textContent = tree.address ? tree.address + (tree.street && !tree.address.includes(tree.street) ?
      " · " + tree.street : "") : tree.street || "No address or street recorded";
    const n = data.names.get(tree.name);
    let fact = tree.group === site ? "This row records a " + (tree.common === "Stump" ? "stump" : "planting site") +
      ", not a standing tree." : n === 1 ? "The only row with this name." :
      "One of " + number(n) + " rows named “" + tree.name + "”.";
    if (!filtered(view()) && tree.group !== site) {
      const {total, same} = treeCircle(data.trees, tree);
      fact = total === 1 ? "No other rows within " + radius + " ft." :
        "Of " + count(total) + " within " + radius + " ft, " + number(same) + " " + (same === 1 ? "has" : "have") +
        " this name.";
    }
    $("fact").textContent = fact;
    const list = $("fields");
    list.replaceChildren();
    if (tree.common === null) field(list, "Common name", "blank in the inventory",
      "the title is the planting layer species");
    if (tree.scientific || tree.plantedLatin?.trim()) field(list, "Scientific name", tree.scientific ?? tree.plantedLatin.trim(),
      tree.scientific ? "" : "from the planting layer");
    if (tree.planted && tree.planted !== tree.name) field(list, "Planted as", tree.planted);
    field(list, "Trunk diameter", tree.dbh === null ? "not recorded" : String(tree.dbh),
      tree.dbh === null ? "" : "at breast height, unit not stated");
    field(list, "Condition", tree.condition ?? "not recorded");
    field(list, "Park", tree.inPark ? tree.park : "none named");
    field(list, "Planted", tree.year ? String(tree.year) : "no planting year", tree.year ? "City planting layer" : "");
    field(list, "Inspected", tree.inspected ? date(tree.inspected) : "not recorded");
    field(list, "Inventoried", tree.inventoried ? date(tree.inventoried) : "not recorded");
    const group = recordsAt(results, tree);
    $("identifier").textContent = "City tree inventory · row " + tree.row + " · snapshot " + date(data.date) +
      (group.length > 1 ? " · " + group.length + " rows at this point" : "");
    $("share").textContent = "Copy link";
    $("status").textContent = nameOf(tree) + ". " + $("near").textContent + ". Row " + tree.row + ".";
  }
  function show(next, save = true) {
    const resetView = JSON.stringify({...next, selected: null}) !== JSON.stringify({...state, selected: null}) || !save;
    if (resetView || !results) results = filter(data.trees, next);
    nearby = filter(data.trees, {...next, group: null});
    state = next;
    syncStreet();
    syncSpecies();
    park.value = state.park;
    year.value = state.year;
    park.parentNode.classList.toggle("filtered", !!state.park);
    year.parentNode.classList.toggle("filtered", !!state.year);
    $("total").textContent = count(results.length);
    if (!filtered(view())) {
      const span = document.createElement("span");
      span.textContent = " in the City inventory";
      $("total").append(span);
    }
    $("reset").hidden = !filtered(view());
    const leaveBrowse = results.length === 1 && state.selected &&
      [$("random"), $("next")].includes(document.activeElement);
    $("random").disabled = !results.length;
    $("random").hidden = results.length === 1 && !!state.selected;
    $("next").disabled = !results.length || (results.length === 1 && !!state.selected);
    $("next").textContent = state.selected ? "Next record →" : "Browse →";
    $("legend").hidden = !!state.selected;
    $("detail").hidden = !state.selected;
    if (state.selected) detail(state.selected);
    else {
      for (const [key, button] of buttons) {
        button.setAttribute("aria-pressed", String(key === state.group));
        const length = filter(nearby, {...blank, group: key}).length;
        button.querySelector("span").textContent = number(length);
        button.setAttribute("aria-label", display(key) + ", " + count(length));
      }
    }
    if (leaveBrowse) $("close").focus({preventScroll: true});
    map.update(results, state.street, state.selected, resetView);
    if (save) {
      const hash = hashFor({...state, date: data.date});
      if (hash !== location.hash) history.pushState(null, "", location.pathname + location.search + hash);
    }
  }
  function filter_(next) {show({...next, selected: null});}
  function select(tree) {show({...state, selected: tree});}
  function restore() {
    const valid = readHash(data, location.hash);
    show(valid || {...blank, selected: null}, false);
    if (!valid) $("total").textContent = "Link unavailable · Showing all records";
  }
  $("random").onclick = () => {
    let index = Math.floor(Math.random() * results.length);
    if (results[index] === state.selected) index = (index + 1) % results.length;
    select(results[index]);
  };
  $("next").onclick = () => select(results[(results.indexOf(state.selected) + 1) % results.length]);
  $("reset").onclick = () => filter_(blank);
  $("close").onclick = () => {filter_(view()); $("random").focus({preventScroll: true});};
  $("share").onclick = async () => {
    const url = shareURL(location, {...state, date: data.date});
    try {
      await navigator.clipboard.writeText(url);
      if (url === shareURL(location, {...state, date: data.date})) $("share").textContent = "Copied!";
    } catch {
      prompt("Copy this record link", url);
    }
  };
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && !$("sources").open && !$("plantings").open && state.selected &&
        ![park, year].includes(e.target)) $("close").click();
  });
  window.addEventListener("hashchange", restore);
  restore();
}

$("about").onclick = () => $("sources").showModal();
$("openPlantings").onclick = () => $("plantings").showModal();
load().then(finder).catch(error => {
  console.error(error);
  $("problem").hidden = false;
  if (error instanceof Missing) $("openPlantings").hidden = true;
  if (error instanceof Missing) $("problemText").textContent =
    "The City tree inventory is not in this build. It is a City of Medford layer with unconfirmed reuse terms and can be switched off.";
  $("total").textContent = "Map unavailable";
});
