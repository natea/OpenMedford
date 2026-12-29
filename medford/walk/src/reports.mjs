// SeeClickFix reports near the walker, in a panel like the departures board.
//
// Opt-in: off on every load and never kept in the address or storage. While the panel is open and the
// tab is visible, the browser asks seeclickfix.com (anonymous, public API v2) for reports around where
// the walker stands, again after they move about 80 m, and never more than six times a minute.
// Reports are third-party and unverified, not Open Cambridge records. Only an allowlist is kept
// (seeclickfix/scf.mjs sanitize): no reporter names, avatars, photos, descriptions or comments.
import {SOURCE, distance, issuesUrl, nearby, reportLink, RateGate} from "../../../seeclickfix/scf.mjs";
import {latLng} from "../../../viewer/streetlinks.mjs";

const SHOW_M = 200; // listed within this distance of the walker
const FETCH_M = 300; // asked for, so the list is ready a little ahead
const REFETCH_M = 80;
const MIN_GAP_MS = 10000;

const $ = id => document.getElementById(id);
function el(kind, className, text) {
  const item = document.createElement(kind);
  if (className) item.className = className;
  if (text != null) item.textContent = text;
  return item;
}

/** Medford Walk feet (origin 763000, 2978000 on EPSG:2249) to WGS84. streetlinks takes the Cambridge origin. */
export const toLatLng = (x, y) => latLng(x + 2000, y + 15000);

export function bearing(a, b) {
  const r = Math.PI / 180, y = Math.sin((b.lng - a.lng) * r) * Math.cos(b.lat * r);
  const x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lng - a.lng) * r);
  return (Math.atan2(y, x) / r + 360) % 360;
}
/** Where a report lies relative to the way the walker faces. */
export function side(meters, rel) {
  if (meters < 12) return "Right here";
  const a = Math.abs(rel);
  return a <= 35 ? "Ahead" : a >= 145 ? "Behind" : rel > 0 ? "On your right" : "On your left";
}
const fmt = m => (m < 1000 ? Math.round(m) + " m" : (m / 1000).toFixed(1) + " km");

/**
 * position() -> [x, y] in Walk feet; heading() -> degrees from north; goTo(lat, lng) moves the walker;
 * onOpen() is called when the panel opens (to close the departures board).
 */
export function createReports({position, heading, goTo, onOpen = () => {}, fetcher = (url, init) => fetch(url, init)}) {
  const panel = $("reports"), button = $("reportsButton"), list = $("reports-list"), state = $("reports-state");
  const caption = $("reports-caption"), body = $("reports-body"), fold = $("reports-fold"), closed = $("reports-closed");
  const gate = new RateGate(6, 60000);
  let open = false, watch = 0, timer = 0, controller = null, last = null, lastRequest = 0, checked = 0, failure = "";
  let cache = new Map(), key = "";

  function here() {
    const [x, y] = position();
    return {...toLatLng(x, y), heading: heading()};
  }

  function render() {
    const p = here();
    const rows = [...cache.values()]
      .filter(r => closed.checked || r.status !== "Closed")
      .map(r => ({...r, m: distance(p, r)}))
      .filter(r => r.m <= SHOW_M)
      .sort((a, b) => a.m - b.m)
      .slice(0, 50);
    const nextKey = rows.map(r => r.id + ":" + Math.round(r.m / 5)).join() + "|" + Math.round(p.heading / 15) + "|" + failure + checked;
    $("reports-new").href = reportLink(p);
    if (nextKey === key) return;
    key = nextKey;
    const scroll = list.scrollTop;
    list.replaceChildren(...rows.map(r => {
      const rel = ((bearing(p, r) - p.heading + 540) % 360) - 180;
      const item = el("li");
      const go = el("button", "board-row reports-row");
      go.type = "button";
      const dir = el("span", "reports-dir");
      const arrow = el("span", "reports-arrow", "↑");
      arrow.style.transform = `rotate(${Math.round(rel)}deg)`;
      arrow.setAttribute("aria-hidden", "true");
      dir.append(arrow, el("small", "", fmt(r.m)));
      const info = el("span", "board-info");
      const title = el("strong", "", r.type);
      info.append(title, el("small", "", [side(r.m, rel), r.where].filter(Boolean).join(" · ")),
        el("small", "board-meta reports-meta", `${r.status} · reported ${r.created.slice(0, 10) || "date unknown"}`));
      info.lastChild.dataset.status = r.status;
      go.append(dir, info);
      go.title = "Go to this report";
      go.setAttribute("aria-label", `${r.type}, ${r.status}, ${fmt(r.m)} ${side(r.m, rel).toLowerCase()}. Go there.`);
      go.onclick = () => goTo(r.lat, r.lng);
      item.append(go);
      if (r.link) {
        const a = el("a", "reports-link", "SeeClickFix ↗");
        a.href = r.link;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", "Open this report on SeeClickFix");
        item.append(a);
      }
      return item;
    }));
    list.scrollTop = scroll;
    caption.textContent = `${rows.length} within ${SHOW_M} m of where you stand. Updates as you move.`;
    state.textContent = failure || (!checked ? "Asking SeeClickFix…" : !rows.length ? `Nothing reported within ${SHOW_M} m. Keep walking.` : "");
    $("reports-clock").textContent = checked ? "Checked " + new Date(checked).toLocaleTimeString([], {hour: "numeric", minute: "2-digit"}) + "." : "";
  }

  async function request() {
    clearTimeout(timer);
    if (!open || document.hidden) return;
    const p = here();
    const wait = lastRequest + MIN_GAP_MS - Date.now();
    if (wait > 0) return void (timer = setTimeout(request, wait));
    if (!gate.take()) return void (timer = setTimeout(request, 10000));
    controller?.abort();
    const mine = (controller = new AbortController());
    const giveUp = setTimeout(() => mine.abort(), 15000);
    lastRequest = Date.now();
    try {
      const res = await fetcher(issuesUrl(p, {radius: FETCH_M, closed: closed.checked}), {signal: mine.signal, credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store"});
      if (!res.ok) throw Error(res.status === 429 ? "SeeClickFix is limiting requests. Trying again shortly." : "SeeClickFix returned " + res.status + ".");
      const {issues} = await res.json();
      for (const r of nearby(issues, p)) cache.set(r.id, r);
      if (cache.size > 600) cache = new Map([...cache.values()].sort((a, b) => distance(p, a) - distance(p, b)).slice(0, 400).map(r => [r.id, r]));
      last = p;
      checked = Date.now();
      failure = "";
    } catch (e) {
      if (mine !== controller) return;
      failure = /^SeeClickFix/.test(e.message) ? e.message : "Reports are unavailable. Trying again shortly.";
      timer = setTimeout(request, 20000);
    } finally {
      clearTimeout(giveUp);
      if (mine === controller) controller = null;
    }
    render();
  }

  /** Once a second while open: redraw distances and directions, ask again after moving far enough. */
  function locate() {
    if (!open) return;
    const p = here();
    if (!controller && (!last || distance(last, p) >= REFETCH_M)) request();
    render();
  }

  function setOpen(value) {
    open = value;
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    clearInterval(watch);
    clearTimeout(timer);
    controller?.abort();
    controller = null;
    key = "";
    if (open) {
      onOpen();
      collapse(false);
      if (matchMedia("(max-width:790px),(max-width:1000px) and (max-height:530px)").matches) $("info").hidden = true;
      $("display").open = false;
      locate();
      watch = setInterval(locate, 1000);
    } else {
      $("scene").focus({preventScroll: true});
    }
  }
  function collapse(value) {
    body.hidden = value;
    fold.setAttribute("aria-expanded", String(!value));
    fold.setAttribute("aria-label", (value ? "Expand" : "Collapse") + " reports");
    fold.textContent = value ? "+" : "−";
  }

  button.onclick = () => setOpen(!open);
  button.disabled = false;
  $("reports-close").onclick = () => setOpen(false);
  fold.onclick = () => collapse(!body.hidden);
  closed.onchange = () => {
    cache = new Map();
    last = null;
    checked = 0;
    key = "";
    locate();
  };
  $("reports-source").href = SOURCE.url;
  $("reports-license").href = SOURCE.licenseUrl;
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
    } else locate();
  });

  return {
    open: () => setOpen(true),
    close: () => setOpen(false),
    /** For tests. */
    get state() {
      return {open, cached: cache.size, shown: list.children.length, checked, failure};
    },
  };
}
