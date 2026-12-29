// The departures board of the Medford Walk. It lists upcoming MBTA departures for the stops near
// where the walker stands, and follows as they move.
//
// The walk makes no third-party request on its own. This board is the one exception and it is
// opt-in: the browser asks api-v3.mbta.com only while the panel is open, and stops when it closes
// or the tab is hidden. It shares one request budget (budget.mjs) with Live vehicles, so the two
// together stay under the MBTA's limit.
import {MIN_GAP_MS, POLL_MS, badge, boardKey, clock, countdown, delayStyle, departures, describe, isRail, near,
  predictionUrl, stationBoard} from "./departures.mjs";

const $ = id => document.getElementById(id);
function el(kind, className, text) {
  const item = document.createElement(kind);
  if (className) item.className = className;
  if (text != null) item.textContent = text;
  return item;
}

// rideable(tripId) -> the drawn live vehicle of that trip or null, ride(vehicleId): ride along (ride-panel.mjs).
// A row offers Ride only when its trip has a drawn live vehicle; nothing is guessed from a prediction.
export function createBoard({catalog, position, goTo, budget = null, fetcher = (url, init) => fetch(url, init),
  rideable = () => null, ride = () => false}) {
  const panel = $("board"), button = $("departures"), select = $("board-stop"), list = $("board-list");
  const state = $("board-state"), caption = $("board-caption"), body = $("board-body"), fold = $("board-fold");
  let open = false, pinned = "", board = null, key = "", rows = [], filter = "", ready = false, checked = 0;
  let timer = 0, watch = 0, controller = null, lastRequest = 0, failure = "", riders = "";

  select.append(new Option("Where I am", ""));
  const group = document.createElement("optgroup");
  group.label = "Stations";
  for (const s of catalog.stations.slice().sort((a, b) => a.name.localeCompare(b.name))) group.append(new Option(s.name, s.id));
  select.append(group);
  for (const [value, text] of [["", "All"], ["rail", "Rail"], ["bus", "Bus"]]) {
    const b = el("button", "", text);
    b.type = "button";
    b.dataset.value = value;
    b.onclick = () => {
      filter = value;
      render();
    };
    $("board-filters").append(b);
  }

  const narrow = () => matchMedia("(max-width:790px),(max-width:1000px) and (max-height:530px)").matches;

  function render() {
    const now = Date.now();
    const kinds = new Set(rows.map(r => isRail(r.route)));
    if (kinds.size < 2) filter = "";
    $("board-filters").hidden = kinds.size < 2;
    for (const b of $("board-filters").children) b.setAttribute("aria-pressed", String(b.dataset.value === filter));
    const shown = rows.filter(r => !filter || (filter === "rail") === isRail(r.route));
    const focus = list.contains(document.activeElement) ? document.activeElement.dataset.key : null;
    const scroll = list.scrollTop;
    const items = shown.map(row => {
      const place = catalog.index.get(row.parent) || catalog.index.get(row.stopId);
      const item = el("li");
      const go = el("button", "board-row");
      go.type = "button";
      go.dataset.key = row.tripId;
      const b = badge(row.route, catalog.routeNames);
      const mark = el("span", "board-badge", b.text);
      if (b.line) mark.dataset.line = b.line;
      const style = delayStyle(row.delay);
      const info = el("span", "board-info");
      const meta = el("small", "board-meta", style.text);
      meta.style.setProperty("--dot", style.color);
      info.append(el("strong", "", row.headsign), el("small", "", row.stop + (row.platform ? " · " + (isRail(row.route) ? "Track " : "Berth ") + row.platform : "")), meta);
      const time = el("span", "board-time");
      time.append(el("strong", "", countdown(row.time, now)), el("small", "", clock(row.time)));
      go.append(mark, info, time);
      if (place) {
        go.title = "Go to " + place.name;
        go.setAttribute("aria-label", `${b.text} to ${row.headsign}, ${countdown(row.time, now)}, ${clock(row.time)}, from ${row.stop}. ${style.text}. Go to this stop.`);
        go.onclick = () => goTo(place.point[0], place.point[1], place);
      } else {
        go.disabled = true;
      }
      item.append(go);
      const v = rideable(row.tripId);
      if (v) {
        const on = el("button", "board-ride", "Ride");
        on.type = "button";
        on.dataset.vehicle = v.id;
        on.title = "Ride along with this " + (isRail(row.route) ? "train" : "bus") + ", where the MBTA reports it now";
        on.setAttribute("aria-label", `Ride along: ${b.text} to ${row.headsign}`);
        on.onclick = () => ride(v.id);
        item.classList.add("rideable");
        item.append(on);
      }
      return item;
    });
    list.replaceChildren(...items);
    list.scrollTop = scroll;
    if (focus) [...list.querySelectorAll("button")].find(b => b.dataset.key === focus)?.focus({preventScroll: true});
    state.textContent = failure || (!ready ? "Asking the MBTA…" : !items.length ? "No departures predicted here right now. Checking again every 20 seconds." : "");
    $("board-clock").textContent = checked ? "Checked " + clock(checked) + " ET." : "";
  }

  async function request() {
    clearTimeout(timer);
    if (!open || document.hidden) return;
    const wait = lastRequest + MIN_GAP_MS - Date.now();
    if (wait > 0) return void (timer = setTimeout(request, wait));
    const may = budget ? budget.take(Date.now()) : {ok: true};
    if (!may.ok) return void (timer = setTimeout(request, may.wait + 50));
    controller?.abort();
    const mine = (controller = new AbortController()), asked = key;
    const giveUp = setTimeout(() => mine.abort(), 15000);
    lastRequest = Date.now();
    let next = [], error = "";
    try {
      const res = await fetcher(predictionUrl(board.places.map(p => p.id)), {signal: mine.signal, cache: "no-store"});
      if (res.status === 429 && budget) budget.limited(Date.now(), res.headers && res.headers.get ? res.headers.get("x-ratelimit-reset") : null);
      if (!res.ok) throw Error(res.status === 429 ? "The MBTA is limiting requests. Trying again shortly." : "The MBTA returned " + res.status + ". Trying again shortly.");
      next = departures(await res.json());
    } catch (e) {
      error = /^The MBTA/.test(e.message) ? e.message : "Live times are unavailable. Trying again shortly.";
    } finally {
      clearTimeout(giveUp);
    }
    if (mine !== controller || !open) return;
    controller = null;
    if (asked === key) {
      failure = error;
      ready = !error;
      rows = next;
      if (!error) checked = Date.now();
      render();
    }
    timer = setTimeout(request, POLL_MS);
  }

  /** Recompute the board from the walker's position. Called once a second while open. */
  function locate() {
    if (!open) return;
    // The Ride buttons follow the live vehicles drawn now (every 10 s), not the board's own poll.
    const ridersNow = rows.map(r => (rideable(r.tripId) || {}).id || "").join(",");
    if (ridersNow !== riders) {
      riders = ridersNow;
      render();
    }
    const [x, y] = position();
    const next = (pinned && stationBoard(catalog, pinned)) || near(catalog, x, y);
    const nextKey = boardKey(next);
    board = next;
    caption.textContent = describe(next);
    if (nextKey === key) return;
    key = nextKey;
    rows = [];
    ready = false;
    failure = "";
    render();
    // Wait until the walker settles on a set of stops before asking.
    clearTimeout(timer);
    timer = setTimeout(request, 700);
  }

  function setOpen(value, station = "") {
    open = value;
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    clearInterval(watch);
    clearTimeout(timer);
    controller?.abort();
    controller = null;
    key = "";
    if (open) {
      pinned = catalog.stations.some(s => s.id === station) ? station : "";
      select.value = pinned;
      collapse(false);
      // On a narrow screen the board takes the room the record card uses.
      if (narrow()) $("info").hidden = true;
      $("display").open = false;
      locate();
      watch = setInterval(locate, 1000);
    } else {
      rows = [];
      $("scene").focus({preventScroll: true});
    }
  }
  function collapse(value) {
    body.hidden = value;
    fold.setAttribute("aria-expanded", String(!value));
    fold.setAttribute("aria-label", (value ? "Expand" : "Collapse") + " departures");
    fold.textContent = value ? "+" : "−";
  }

  button.onclick = () => setOpen(!open);
  button.disabled = false;
  $("board-close").onclick = () => setOpen(false);
  fold.onclick = () => collapse(!body.hidden);
  select.onchange = () => {
    pinned = select.value;
    const s = catalog.index.get(pinned);
    if (s) goTo(s.point[0], s.point[1], s);
    locate();
  };
  // Keys typed in the board never walk the camera.
  panel.addEventListener("keydown", e => {
    e.stopPropagation();
    if (e.key === "Escape") setOpen(false);
  });
  document.addEventListener("visibilitychange", () => {
    if (!open) return;
    if (document.hidden) {
      clearTimeout(timer);
      controller?.abort();
      controller = null;
    } else request();
  });

  return {
    open: station => setOpen(true, station),
    close: () => setOpen(false),
    /** For tests. */
    get state() {
      return {open, pinned, stops: board ? board.places.map(p => p.id) : [], rows: rows.length, ready, failure};
    },
  };
}
