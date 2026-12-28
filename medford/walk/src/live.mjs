// Live MBTA vehicles in the Medford Walk: the poller and its state. While the person has turned
// Live vehicles on, the tab is visible and the Walk is in Illustrated mode, the browser asks
// api-v3.mbta.com for the positions of the vehicles on the Medford routes every 10 seconds and hands
// the ones it can place to the street life module, which draws them. Off, hidden or in Geometry,
// nothing is asked.
//
// A position is the MBTA's report at the time of the request. It is not a record and is never saved:
// nothing here writes to data/, to the address or to browser storage. Feed text is set as text only.
import {POLL_MS, liveStatus, nearestCap, readVehicles, snap, vehicleUrl} from "./vehicles.mjs";
import {tileKey, tileOf} from "./geo.mjs";

const $ = id => document.getElementById(id);

/**
 * routes  the MBTA route ids in the Medford transit layers
 * shapes  vehicles.mjs routeShapes() of the same layers
 * area    Set of the Walk's tile keys: a vehicle outside them is not drawn and not counted
 * budget  the shared budget.mjs request budget
 * life    the street life module (setLive, liveUpdate, liveHold)
 * position() -> [x, y] of the walker; phone() -> true on a phone
 */
export function createLive({routes, shapes, area, budget, life, position, phone, fetcher = (url, init) => fetch(url, init)}) {
  const box = $("live"), line = $("live-status"), chip = $("liveChip");
  let on = false, timer = 0, controller = null, checked = 0, failure = "", counts = {inArea: 0, off: 0, shown: 0, capped: false};
  // What became of each report of the last successful answer, for ride along (ride.mjs rideEnd):
  // id -> "placed" (snapped; drawn unless the phone cap left it out), "off" (off the mapped route) or
  // "outside" (outside the Walk's tiles). Kept only in memory, replaced by each answer.
  let where = new Map();
  const url = vehicleUrl(routes);

  function publish() {
    const text = liveStatus({on, failure, checked, ...counts});
    line.textContent = text.line;
    line.hidden = !on;
    chip.textContent = text.chip;
    chip.hidden = !on;
    chip.title = on ? "Positions are the MBTA's reports, not records. " + text.line : "";
  }

  function place(rows) {
    const [x, y] = position();
    const inside = rows.filter(r => area.has(tileKey(...tileOf(r.x, r.y))));
    const placed = [];
    where = new Map(rows.map(r => [r.id, "outside"]));
    for (const row of inside) {
      const hit = snap(row, shapes);
      where.set(row.id, hit.on ? "placed" : "off");
      if (hit.on) placed.push({row, shape: hit.shape, s: hit.s});
    }
    const {kept, capped} = phone() ? nearestCap(placed, x, y) : {kept: placed, capped: false};
    counts = {inArea: inside.length, off: inside.length - placed.length, shown: kept.length, capped};
    life.liveUpdate(kept);
  }

  async function request() {
    clearTimeout(timer);
    if (!on || document.hidden) return;
    const may = budget.take(Date.now());
    if (!may.ok) {
      if (may.reason === "limited" && failure !== "delayed") {
        failure = "delayed";
        publish();
      }
      return void (timer = setTimeout(request, may.wait + 50));
    }
    controller?.abort();
    const mine = (controller = new AbortController());
    const giveUp = setTimeout(() => mine.abort(), 15000);
    let rows = null, error = "";
    try {
      const res = await fetcher(url, {signal: mine.signal, cache: "no-store"});
      if (res.status === 429) {
        budget.limited(Date.now(), res.headers && res.headers.get ? res.headers.get("x-ratelimit-reset") : null);
        error = "delayed";
      } else if (!res.ok) error = "unavailable";
      else rows = readVehicles(await res.json(), {routes, now: Date.now()});
    } catch (e) {
      error = "unavailable";
    } finally {
      clearTimeout(giveUp);
    }
    if (mine !== controller || !on) return;
    controller = null;
    failure = error;
    if (rows) {
      checked = Date.now();
      place(rows);
    } else life.liveHold();
    publish();
    timer = setTimeout(request, POLL_MS);
  }

  function set(value) {
    value = !!value;
    if (value === on) return;
    on = value;
    box.checked = on;
    clearTimeout(timer);
    controller?.abort();
    controller = null;
    checked = 0;
    failure = "";
    counts = {inArea: 0, off: 0, shown: 0, capped: false};
    where = new Map();
    life.setLive(on);
    publish();
    if (on) request();
  }

  document.addEventListener("visibilitychange", () => {
    if (!on) return;
    if (document.hidden) {
      clearTimeout(timer);
      controller?.abort();
      controller = null;
    } else request();
  });
  publish();

  return {
    set,
    get on() {
      return on;
    },
    /** What became of a vehicle's report in the last successful answer ("placed", "off", "outside"), or undefined. */
    where: id => where.get(id),
    /** When the last successful answer came, epoch ms (0 before the first). */
    get checked() {
      return checked;
    },
    /** For tests: ask now (still within the budget and only while on and visible). */
    poll: () => request(),
    get state() {
      return {on, failure, checked, ...counts, text: liveStatus({on, failure, checked, ...counts}).line};
    },
  };
}
