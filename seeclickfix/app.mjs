// Prototype UI. Read-only against SeeClickFix: anonymous GETs only, no POST anywhere.
import {
  PLACES, SOURCE, issuesUrl, requestTypesUrl, requestTypeUrl, nearby, sceneLink, reportLink,
  dryRunPayload, RateGate, movedEnough,
} from "./scf.mjs?v=2";

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const SAMPLE = params.get("sample") === "1"; // local git-ignored samples, for offline work and screenshots
const SAMPLES = {
  cambridge: { issues: "samples/cambridge-issues-near-central.local.json", types: "samples/cambridge-request-types.local.json" },
  medford: { issues: "samples/medford-issues-near-square.local.json", types: "samples/medford-request-types.local.json" },
};
const gate = new RateGate(6, 60000);
// The Medford Walk lives on another branch for now. ?medfordWalk= may point at a local
// server of that worktree, e.g. http://127.0.0.1:8018/medford/walk/index.html
function medfordBase() {
  const v = params.get("medfordWalk");
  if (!v) return "../medford/walk/index.html";
  try {
    const u = new URL(v, location.href);
    if (u.origin === location.origin || /^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(u.origin)) return u.origin + u.pathname;
  } catch { /* fall through */ }
  return "../medford/walk/index.html";
}
const BASES = { cambridge: "../walk.html", medford: medfordBase() };
const scene = (p) => sceneLink(p, BASES);
const state = {
  place: PLACES[params.get("place")] ? params.get("place") : "central",
  point: null, // search center {lat,lng}
  pin: null, // report pin {lat,lng}
  gps: null, // {lat,lng,accuracy}
  watch: null,
  lastFetch: null,
  reports: [],
  selected: null,
  fetchedAt: null,
  mode: "search",
  photo: null,
};

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v);
  }
  for (const k of kids) if (k != null) n.append(k);
  return n;
}
const say = (msg, warn = false) => { $("status").textContent = msg; $("status").className = warn ? "warn" : ""; };
const fmtDist = (m) => (m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`);
const fmtDate = (iso) => (iso ? iso.slice(0, 10) : "unknown");
const cityOf = (p) => (p.lat > 42.405 ? "medford" : "cambridge");

// ---------- data ----------
async function getJSON(url) {
  const r = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer" });
  if (r.status === 429) throw Error(`SeeClickFix rate limit reached. Retry after ${r.headers.get("Retry-After") || "a minute"} s.`);
  if (!r.ok) throw Error(`HTTP ${r.status}`);
  return r.json();
}

async function loadReports(force = false) {
  const p = state.point;
  if (!force && !movedEnough(state.lastFetch, p, 75)) return render();
  const radius = +$("radius").value;
  const closed = $("closed").checked;
  let issues;
  try {
    if (SAMPLE) {
      issues = (await getJSON(SAMPLES[cityOf(p)].issues)).issues;
      issues = issues.filter((i) => closed || i.status !== "Closed");
    } else {
      if (!gate.take()) return say("Waiting a moment to stay under the SeeClickFix rate limit. Try again shortly.", true);
      say("Loading reports from SeeClickFix…");
      issues = (await getJSON(issuesUrl(p, { radius, closed }))).issues;
    }
  } catch (e) {
    return say(`Could not load reports: ${e.message}`, true);
  }
  state.reports = nearby(issues, p).filter((r) => r.meters <= radius * 1.45);
  state.lastFetch = { ...p };
  state.fetchedAt = new Date();
  render();
}

async function loadTypes() {
  const p = state.pin;
  const sel = $("rtype");
  sel.replaceChildren(el("option", { value: "" }, "Loading types…"));
  try {
    const data = SAMPLE ? await getJSON(SAMPLES[cityOf(p)].types) : await getJSON(requestTypesUrl(p));
    const types = (data.request_types || []).filter((t) =>
      !t.private_visibility && !t.block_submission && !/INTERNAL USE ONLY/i.test(t.organization || ""));
    sel.replaceChildren(el("option", { value: "" }, `Choose one of ${types.length} types`),
      ...types.map((t) => el("option", { value: String(t.id ?? "other"), "data-org": t.organization || "" },
        t.title.length > 70 ? t.title.slice(0, 69) + "…" : t.title)));
  } catch (e) {
    sel.replaceChildren(el("option", { value: "" }, `Types unavailable (${e.message})`));
  }
}

const DEFAULT_QUESTIONS = [
  { primary_key: "summary", question: "Issue Title", question_type: "text", response_required: true },
  { primary_key: "description", question: "Description", question_type: "textarea", response_required: false },
];
async function loadQuestions(id) {
  const box = $("questions");
  box.replaceChildren();
  if (!id) return;
  let qs = DEFAULT_QUESTIONS;
  if (!SAMPLE) {
    try { qs = (await getJSON(requestTypeUrl(id))).questions || DEFAULT_QUESTIONS; } catch { /* keep defaults */ }
  }
  for (const q of qs) {
    if (q.question_type === "file") continue; // photo input is handled separately
    const key = String(q.primary_key);
    const label = el("label", { for: `q_${key}` }, q.question + (q.response_required ? " *" : "") +
      (q.answer_kept_private ? " (kept private by SeeClickFix)" : ""));
    let input;
    if (q.question_type === "textarea") input = el("textarea", { rows: "3", maxlength: "2000" });
    else if (q.question_type === "select" || q.question_type === "multivaluelist") {
      input = el("select", q.question_type === "multivaluelist" ? { multiple: "" } : {},
        el("option", { value: "" }, "Choose"), ...(q.select_values || []).map((v) => el("option", { value: v.key }, v.name)));
    } else if (q.question_type === "boolean") {
      input = el("select", {}, el("option", { value: "" }, "Choose"), el("option", { value: "true" }, "Yes"), el("option", { value: "false" }, "No"));
    } else if (q.question_type === "note") { box.append(el("p", { class: "meta" }, q.question)); continue; }
    else input = el("input", { type: q.question_type === "number" ? "number" : "text", maxlength: "200" });
    input.id = `q_${key}`;
    input.dataset.key = key;
    input.dataset.kind = q.question_type;
    box.append(label, input);
  }
}

// Re-encode through a canvas. The output JPEG carries pixels only, so EXIF GPS,
// camera serials and timestamps in the original file are dropped.
async function stripPhoto(file) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise((ok) => c.toBlob(ok, "image/jpeg", 0.85));
  return { blob, type: "image/jpeg", bytes: blob.size, width: c.width, height: c.height, originalBytes: file.size };
}

// ---------- map (local meters around the search point) ----------
const M_PER_DEG = 111320;
function project(p) {
  const c = state.point;
  return [(p.lng - c.lng) * Math.cos((c.lat * Math.PI) / 180) * M_PER_DEG, -(p.lat - c.lat) * M_PER_DEG];
}
function unproject(x, y) {
  const c = state.point;
  return { lat: c.lat - y / M_PER_DEG, lng: c.lng + x / (Math.cos((c.lat * Math.PI) / 180) * M_PER_DEG) };
}
const SVG = "http://www.w3.org/2000/svg";
const svg = (tag, attrs) => { const n = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); return n; };

function drawMap() {
  const map = $("map");
  const R = +$("radius").value * 1.3;
  map.setAttribute("viewBox", `${-R} ${-R} ${2 * R} ${2 * R}`);
  map.setAttribute("preserveAspectRatio", "xMidYMid meet");
  const kids = [];
  for (const r of [100, +$("radius").value]) {
    kids.push(svg("circle", { r, fill: "none", stroke: "#b4d3c8", "stroke-dasharray": "6 6", "stroke-width": R / 200 }));
    const t = svg("text", { x: 4, y: -r - 4, "font-size": R / 22, fill: "#56657a" }); t.textContent = `${r} m`; kids.push(t);
  }
  kids.push(svg("path", { d: `M0 ${-R / 30}V${R / 30}M${-R / 30} 0H${R / 30}`, stroke: "#263752", "stroke-width": R / 250 }));
  if (state.gps) {
    const [gx, gy] = project(state.gps);
    kids.push(svg("circle", { cx: gx, cy: gy, r: Math.max(state.gps.accuracy, 3), fill: "rgba(23,110,123,.12)", stroke: "#176e7b", "stroke-width": R / 300 }));
    kids.push(svg("circle", { cx: gx, cy: gy, r: R / 60, fill: "#176e7b", stroke: "#fff", "stroke-width": R / 250 }));
  }
  const colors = { Open: "#c0392b", Acknowledged: "#c7956a" };
  for (const rep of state.reports) {
    const [x, y] = project(rep);
    const dot = svg("circle", { cx: x, cy: y, r: rep.id === state.selected ? R / 45 : R / 70, fill: colors[rep.status] || "#6b7f73",
      stroke: rep.id === state.selected ? "#263752" : "#fff", "stroke-width": R / 300, "data-id": rep.id });
    const title = svg("title", {}); title.textContent = `${rep.type} · ${rep.status} · ${fmtDist(rep.meters)}`; dot.append(title);
    kids.push(dot);
  }
  if (state.pin && $("report").open) {
    const [px, py] = project(state.pin);
    const s = R / 25;
    kids.push(svg("path", { d: `M${px} ${py}l${-s / 2} ${-s}h${s}z`, fill: "#f6d691", stroke: "#263752", "stroke-width": R / 300 }));
  }
  const cap = svg("text", { x: -R + R / 40, y: R - R / 40, "font-size": R / 26, fill: "#56657a" });
  cap.textContent = "SeeClickFix reports · approximate positions · not to scale with the walk";
  kids.push(cap);
  map.replaceChildren(...kids);
}

// ---------- list and credit ----------
function select(rep) {
  state.selected = rep.id;
  render();
  const link = scene(rep);
  if (link && !$("walk").hidden) $("walk").src = link.url;
}

function render() {
  const list = $("list");
  list.replaceChildren(...state.reports.map((rep) => {
    const links = el("div", { class: "links" });
    if (rep.link) links.append(el("a", { href: rep.link, target: "_blank", rel: "noopener noreferrer" }, "View on SeeClickFix"));
    const wl = scene(rep);
    if (wl) links.append(el("a", { href: wl.url, target: "_blank", rel: "noopener" }, `Stand here in the ${wl.city} walk`));
    const extra = rep.summary && rep.summary.toLowerCase() !== rep.type.toLowerCase() ? el("div", {}, rep.summary) : null;
    return el("li", { class: rep.id === state.selected ? "sel" : "", onclick: (e) => { if (e.target.tagName !== "A") select(rep); } },
      el("div", {}, el("span", { class: "dist" }, fmtDist(rep.meters)), el("strong", {}, rep.type), el("span", { class: `chip ${rep.status}` }, rep.status)),
      extra,
      el("div", { class: "meta" }, `${rep.where || "location not given"} · reported ${fmtDate(rep.created)} · updated ${fmtDate(rep.updated)}`),
      links);
  }));
  const where = state.gps ? `your position (±${Math.round(state.gps.accuracy)} m)` : PLACES[state.place]?.label || "the chosen point";
  if (state.fetchedAt) say(`${state.reports.length} report${state.reports.length === 1 ? "" : "s"} near ${where}, nearest first.`);
  drawMap();
  credit();
}

function credit() {
  const when = state.fetchedAt ? state.fetchedAt.toISOString().replace("T", " ").slice(0, 16) + " UTC" : "not yet";
  $("credit").replaceChildren(
    "Source: ", el("a", { href: SOURCE.url, target: "_blank", rel: "noopener" }, "SeeClickFix"),
    ` (${SAMPLE ? "local sample saved 2026-12-27, not live" : "live API"}), fetched ${when}. Data license `,
    el("a", { href: SOURCE.licenseUrl, target: "_blank", rel: "noopener" }, SOURCE.license),
    ", attribution to seeclickfix.com. Third-party reports, unverified. Reporter names, photos, descriptions and comments are not shown. Positions rounded to about 10 m.");
}

// ---------- report panel ----------
function setPin(p) {
  state.pin = { lat: p.lat, lng: p.lng };
  $("pinText").textContent = `Pin at ${p.lat.toFixed(5)}, ${p.lng.toFixed(5)}${state.gps ? ` · GPS ±${Math.round(state.gps.accuracy)} m` : ""}. Use "place the report pin" and tap the map to adjust.`;
  $("official").href = reportLink(state.pin);
  drawMap();
}

function answers() {
  const out = {};
  for (const n of $("questions").querySelectorAll("[data-key]")) {
    let v;
    if (n.multiple) v = [...n.selectedOptions].map((o) => o.value).filter(Boolean);
    else v = n.value;
    if (n.dataset.kind === "boolean" && v !== "") v = v === "true";
    if (n.dataset.kind === "number" && v !== "") v = Number(v);
    if (v !== "" && !(Array.isArray(v) && !v.length)) out[n.dataset.key] = v;
  }
  return out;
}

// ---------- GPS ----------
function toggleGps() {
  if (state.watch != null) {
    navigator.geolocation.clearWatch(state.watch);
    state.watch = null; state.gps = null;
    $("gps").textContent = "Use my location";
    return render();
  }
  if (!window.isSecureContext) return say("Location needs HTTPS (or localhost). Tap the map to choose a point instead.", true);
  if (!("geolocation" in navigator)) return say("This browser has no location service. Tap the map to choose a point instead.", true);
  say("Asking for your location…");
  state.watch = navigator.geolocation.watchPosition((pos) => {
    const { latitude: lat, longitude: lng, accuracy } = pos.coords;
    state.gps = { lat, lng, accuracy };
    $("gps").textContent = "Stop using location";
    if (accuracy > 100) say(`Location is rough (±${Math.round(accuracy)} m). Tap the map to correct it.`, true);
    if (movedEnough(state.point, state.gps, 75)) state.point = { lat, lng };
    if (!state.pin || state.pinFromGps) { setPin(state.gps); state.pinFromGps = true; }
    loadReports();
  }, (err) => {
    say(err.code === 1 ? "Location permission was declined. Tap the map to choose a point." : `Location unavailable (${err.message}). Tap the map to choose a point.`, true);
    if (state.watch != null) navigator.geolocation.clearWatch(state.watch);
    state.watch = null;
  }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 });
}

// ---------- wiring ----------
let wantWalk = false;
function goPlace(key) {
  state.place = key;
  const p = PLACES[key];
  state.point = { lat: p.lat, lng: p.lng };
  state.selected = null;
  setPin(state.point);
  state.pinFromGps = false;
  const wl = scene(state.point);
  $("walkHint").textContent = wl ? `The ${wl.city} walk at this point. Select a report to move the walk there.` :
    "This point is outside both 3D walks (Cambridge and Medford). The list and map still work.";
  if (wantWalk) $("walk").hidden = !wl;
  if (!$("walk").hidden) $("walk").src = wl ? wl.url : "about:blank";
  if ($("report").open) loadTypes();
  loadReports(true);
}

function init() {
  $("place").replaceChildren(...Object.entries(PLACES).map(([k, p]) => el("option", { value: k }, p.label)));
  $("place").value = state.place;
  $("place").onchange = () => goPlace($("place").value);
  $("gps").onclick = toggleGps;
  $("radius").onchange = () => loadReports(true);
  $("closed").onchange = () => loadReports(true);
  const setMode = (m) => { state.mode = m; $("modeSearch").setAttribute("aria-pressed", m === "search"); $("modePin").setAttribute("aria-pressed", m === "pin"); };
  $("modeSearch").onclick = () => setMode("search");
  $("modePin").onclick = () => { setMode("pin"); $("report").open = true; };
  $("map").addEventListener("click", (e) => {
    const id = e.target.getAttribute?.("data-id");
    if (id) { const rep = state.reports.find((r) => String(r.id) === id); if (rep) return select(rep); }
    const pt = $("map").createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const loc = pt.matrixTransform($("map").getScreenCTM().inverse());
    const p = unproject(loc.x, loc.y);
    if (state.mode === "pin") { state.pinFromGps = false; return setPin(p); }
    state.point = p; state.selected = null;
    loadReports();
  });
  $("report").addEventListener("toggle", () => { if ($("report").open) { loadTypes(); drawMap(); } else drawMap(); });
  $("rtype").onchange = () => loadQuestions($("rtype").value);
  $("photo").onchange = async () => {
    const f = $("photo").files[0];
    state.photo = null; $("photoInfo").textContent = "";
    if (!f) return;
    try {
      state.photo = await stripPhoto(f);
      $("photoInfo").textContent = `Re-encoded: ${state.photo.width}×${state.photo.height} JPEG, ${state.photo.bytes} bytes (original ${state.photo.originalBytes}). Metadata removed. Nothing uploaded.`;
    } catch { $("photoInfo").textContent = "That file could not be read as an image."; }
  };
  $("dry").onclick = () => {
    const id = $("rtype").value;
    const d = dryRunPayload({ point: state.pin, address: $("addr").value, requestTypeId: id ? (/^\d+$/.test(id) ? +id : id) : null,
      answers: answers(), photo: state.photo });
    $("payload").hidden = false;
    $("payload").textContent = "Not sent. A static page cannot sign in to SeeClickFix.\n" + JSON.stringify(d, null, 2);
  };
  wantWalk = params.get("walk") === "1" && matchMedia("(min-width: 761px)").matches;
  if (params.get("report") === "1") $("report").open = true;
  goPlace(state.place);
}

init();
