// SeeClickFix panel beside the 3D walk. The walk runs unchanged in a same-origin iframe;
// this page reads where the walker is and keeps a list of nearby reports up to date.
// Read-only: anonymous GETs to SeeClickFix, nothing is ever sent.
import { SOURCE, issuesUrl, nearby, distance, reportLink, RateGate, local, medfordLocal } from "./scf.mjs?v=3";
import { latLng } from "../viewer/streetlinks.mjs";

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const CITY = params.get("city") === "medford" ? "medford" : "cambridge";
const RADIUS = 200; // meters shown
const FETCH_RADIUS = 300; // meters fetched, so the list is ready a little ahead of you
const REFETCH_AFTER = 80; // meters moved
const gate = new RateGate(6, 60000);

const WALKS = {
  cambridge: { src: "../walk.html#point=2266,-4534", label: "Cambridge walk" },
  medford: { src: "../medford/walk/index.html#-1398.3,-325.6,90", label: "Medford Walk" },
};

const state = { pos: null, lastFetch: null, cache: new Map(), seen: new Set(), fetchedAt: null, closed: false, busy: false };

// ---------- where is the walker? ----------
// Cambridge walk: its "Street photo" link is rewritten every frame with the walker's
// latitude, longitude and compass heading. Medford Walk: its URL hash holds
// east,north,heading in feet on the Medford grid.
function readWalker() {
  const w = $("walk").contentWindow;
  let doc;
  try { doc = w.document; } catch { return { error: "cross-origin" }; }
  if (!doc || doc.readyState === "loading") return null;
  if (CITY === "cambridge") {
    const a = doc.getElementById("photos");
    if (!a || !a.href.includes("viewpoint=")) return null;
    const q = new URL(a.href).searchParams;
    const [lat, lng] = (q.get("viewpoint") || "").split(",").map(Number);
    const heading = Number(q.get("heading"));
    return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng, heading: Number.isFinite(heading) ? heading : null } : null;
  }
  const parts = w.location.hash.replace(/^#/, "").split(",").map(Number);
  if (parts.length < 2 || !parts.slice(0, 2).every(Number.isFinite)) return null;
  // Medford grid origin 763000, 2978000; latLng() takes the Cambridge origin 761000, 2963000.
  const { lat, lng } = latLng(parts[0] + 2000, parts[1] + 15000);
  return { lat, lng, heading: Number.isFinite(parts[2]) ? parts[2] : null };
}

// ---------- reports ----------
async function fetchAround(p) {
  if (state.busy) return;
  if (!gate.take()) return status("Pausing briefly to stay under the SeeClickFix rate limit.", true);
  state.busy = true;
  status("Updating reports…");
  try {
    const r = await fetch(issuesUrl(p, { radius: FETCH_RADIUS, closed: state.closed }), { credentials: "omit", referrerPolicy: "no-referrer" });
    if (r.status === 429) throw Error(`rate limited, retry after ${r.headers.get("Retry-After") || 60} s`);
    if (!r.ok) throw Error(`HTTP ${r.status}`);
    const { issues } = await r.json();
    for (const rep of nearby(issues, p)) state.cache.set(rep.id, rep);
    if (state.cache.size > 600) {
      // Forget the farthest ones.
      const keep = [...state.cache.values()].sort((a, b) => distance(p, a) - distance(p, b)).slice(0, 400);
      state.cache = new Map(keep.map((x) => [x.id, x]));
    }
    state.lastFetch = { lat: p.lat, lng: p.lng };
    state.fetchedAt = new Date();
    status("");
  } catch (e) {
    status(`Could not load reports: ${e.message}`, true);
  } finally {
    state.busy = false;
  }
}

// ---------- rendering ----------
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k === "class" ? (n.className = v) : n.setAttribute(k, v);
  n.append(...kids.filter((k) => k != null));
  return n;
};
const status = (msg, warn = false) => { $("status").textContent = msg; $("status").className = warn ? "warn" : ""; };
const fmt = (m) => (m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`);
const bearing = (a, b) => {
  const r = Math.PI / 180, y = Math.sin((b.lng - a.lng) * r) * Math.cos(b.lat * r);
  const x = Math.cos(a.lat * r) * Math.sin(b.lat * r) - Math.sin(a.lat * r) * Math.cos(b.lat * r) * Math.cos((b.lng - a.lng) * r);
  return (Math.atan2(y, x) / r + 360) % 360;
};
function side(rel) {
  const a = Math.abs(rel);
  if (a <= 35) return "ahead";
  if (a >= 145) return "behind";
  return rel > 0 ? "on your right" : "on your left";
}

let lastKey = "";
function render() {
  const p = state.pos;
  if (!p) return;
  const rows = [...state.cache.values()]
    .filter((r) => state.closed || r.status !== "Closed")
    .map((r) => ({ ...r, m: distance(p, r) }))
    .filter((r) => r.m <= RADIUS)
    .sort((a, b) => a.m - b.m)
    .slice(0, 60);
  const key = rows.map((r) => `${r.id}:${Math.round(r.m / 5)}`).join() + "|" + Math.round((p.heading ?? 0) / 10);
  if (key === lastKey) return;
  lastKey = key;
  $("list").replaceChildren(...rows.map((r) => {
    const rel = p.heading == null ? null : ((bearing(p, r) - p.heading + 540) % 360) - 180;
    const fresh = !state.seen.has(r.id);
    state.seen.add(r.id);
    const li = el("li", { class: (r.m < 12 ? "near " : "") + (fresh ? "fresh" : ""), title: "Show this spot in the walk" },
      el("div", { class: "dir" },
        rel == null ? null : el("span", { class: "arrow", style: `transform:rotate(${Math.round(rel)}deg)`, "aria-hidden": "true" }, "↑"),
        fmt(r.m)),
      el("div", { class: "type" }, r.type, el("span", { class: `chip ${r.status}` }, r.status)),
      el("div", { class: "meta" }, [r.m < 12 ? "Right here" : rel == null ? "" : side(rel), r.where].filter(Boolean).join(" · ")),
      el("div", { class: "meta" }, `Reported ${r.created.slice(0, 10) || "?"} · `,
        r.link ? el("a", { href: r.link, target: "_blank", rel: "noopener noreferrer" }, "on SeeClickFix ↗") : "no link"));
    li.addEventListener("click", (e) => { if (e.target.tagName !== "A") goTo(r); });
    if (fresh) setTimeout(() => li.classList.remove("fresh"), 2500);
    return li;
  }));
  if (!rows.length) $("list").replaceChildren(el("li", { class: "meta" }, state.fetchedAt ? `Nothing reported within ${RADIUS} m. Keep walking.` : "Loading…"));
  $("where").textContent = `${rows.length} within ${RADIUS} m of you in the ${WALKS[CITY].label}. Updates as you move.`;
  $("report").href = reportLink(p);
  credit();
}

function credit() {
  const when = state.fetchedAt ? state.fetchedAt.toISOString().slice(11, 16) + " UTC" : "not yet";
  $("credit").replaceChildren("Source: ", el("a", { href: SOURCE.url, target: "_blank", rel: "noopener" }, "SeeClickFix"),
    `, live, last fetched ${when}. `, el("a", { href: SOURCE.licenseUrl, target: "_blank", rel: "noopener" }, SOURCE.license),
    ". Third-party reports, not verified, not part of Open Cambridge records. Names, photos and descriptions are not shown.");
}

// Move the walker to a report: the walks already accept a position in the hash.
function goTo(r) {
  const w = $("walk").contentWindow;
  if (CITY === "cambridge") {
    const [e, n] = local(r.lng, r.lat).map(Math.round);
    w.location.hash = `point=${e},${n}`;
  } else {
    const [e, n] = medfordLocal(r.lng, r.lat);
    w.location.hash = `${e.toFixed(1)},${n.toFixed(1)},${Math.round(state.pos?.heading ?? 0)}`;
  }
}

// ---------- loop ----------
function tick() {
  const pos = readWalker();
  if (pos?.error) {
    status("The walk must be served from the same address as this page to read your position.", true);
    return;
  }
  if (pos) {
    state.pos = pos;
    if (!state.lastFetch || distance(state.lastFetch, pos) >= REFETCH_AFTER) fetchAround(pos).then(render);
    render();
  }
}

function init() {
  const at = params.get("at");
  $("walk").src = at ? WALKS[CITY].src.split("#")[0] + "#" + at : WALKS[CITY].src;
  $("closed").onchange = () => { state.closed = $("closed").checked; state.cache.clear(); state.lastFetch = null; lastKey = ""; };
  $("toggle").onclick = () => {
    const open = $("panel").hidden;
    $("panel").hidden = !open;
    document.body.classList.toggle("panel-open", open);
    $("toggle").textContent = `SeeClickFix: ${open ? "on" : "off"}`;
    $("toggle").setAttribute("aria-expanded", String(open));
  };
  $("where").textContent = `Waiting for the ${WALKS[CITY].label} to load…`;
  credit();
  setInterval(() => { if (!$("panel").hidden) tick(); }, 600);
}

init();
