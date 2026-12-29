// A city atlas built from embedded data: parcels, structures and the town outline.
// Written by massgis/atlas.py. Draws with WebGL 2 and never makes a network request.
import earcut from "earcut-atlas";

const $ = (id) => document.getElementById(id);
const map = $("map"),
  ink = $("labels").getContext("2d"),
  gl = map.getContext("webgl2", { antialias: true, alpha: false, preserveDrawingBuffer: true });
const esc = (v) =>
  String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const fmt = (v, d = 0) => Number(v).toLocaleString("en-US", { maximumFractionDigits: d });
const BUILDING_ID = 1 << 20; // ids at or above this name a structure; below, a parcel

let M, P, B, line, extra;
let width = 1, height = 1, ratio = 1;
let x = 0, y = 0, k = 0.05, turn = -20, tilt = 50;
let selected = null; // ["p", index] or ["b", index]
let meshes = {}, prog, u = {}, pickBuffer = null, pending = false;

async function unpack() {
  const raw = atob($("data").textContent.trim());
  const bytes = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return JSON.parse(await new Response(stream).text());
}

// ---------- colours ----------
const hex = (h) => [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255];
const PARCEL = { FEE: "f6ecd6", TAX: "f1e6cc", ROW: "dcdcd4", RAIL_ROW: "d6d0c6", PRIV_ROW: "e2ddd2", WATER: "a9cbd8" };
const FLAT = "c3c0b8";
const RAMP = [[0, "f2c48d"], [25, "ec9b62"], [40, "d9713f"], [70, "b4502c"], [120, "7f3a2a"]];
function heightColor(h) {
  let c = RAMP[0][1];
  for (const [at, col] of RAMP) if (h >= at) c = col;
  return c;
}

// ---------- geometry ----------
class Mesh {
  constructor(data, mode) {
    this.mode = mode;
    this.n = data.length / 7;
    this.vao = gl.createVertexArray();
    gl.bindVertexArray(this.vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    // position xyz, colour rgb, id
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 28, 24);
    gl.bindVertexArray(null);
  }
  draw() {
    gl.bindVertexArray(this.vao);
    gl.drawArrays(this.mode, 0, this.n);
  }
}

function polygon(out, poly, z, rgb, id) {
  const flat = [], holes = [];
  for (const ring of poly) {
    if (flat.length) holes.push(flat.length / 2);
    for (const v of ring) flat.push(v / 10);
  }
  const tri = earcut(flat, holes);
  for (const i of tri) out.push(flat[2 * i], flat[2 * i + 1], z, ...rgb, id);
}

function walls(out, poly, h, rgb, id) {
  for (const ring of poly) {
    const n = ring.length / 2;
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const ax = ring[2 * i] / 10, ay = ring[2 * i + 1] / 10, bx = ring[2 * j] / 10, by = ring[2 * j + 1] / 10;
      const len = Math.hypot(bx - ax, by - ay) || 1;
      const light = 0.72 + 0.22 * ((by - ay) / len) * 0.8 + 0.06 * ((ax - bx) / len);
      const c = rgb.map((v) => v * light);
      out.push(ax, ay, 0, ...c, id, bx, by, 0, ...c, id, bx, by, h, ...c, id);
      out.push(ax, ay, 0, ...c, id, bx, by, h, ...c, id, ax, ay, h, ...c, id);
    }
  }
}

function build() {
  const ground = [], edges = [], solid = [];
  P.forEach((p, i) => {
    const rgb = hex(PARCEL[p[6]] || PARCEL.FEE);
    for (const poly of p[10]) {
      polygon(ground, poly, 0, rgb, i + 1);
      for (const ring of poly) {
        const n = ring.length / 2;
        for (let a = 0; a < n; a++) {
          const b = (a + 1) % n;
          edges.push(ring[2 * a] / 10, ring[2 * a + 1] / 10, 0.2, 0.62, 0.6, 0.55, 0);
          edges.push(ring[2 * b] / 10, ring[2 * b + 1] / 10, 0.2, 0.62, 0.6, 0.55, 0);
        }
      }
    }
  });
  B.forEach((b, i) => {
    const h = b[2];
    const id = BUILDING_ID + i;
    const rgb = hex(h ? heightColor(h) : FLAT);
    const top = h || 0.6; // a structure without a height is drawn flat, just above the ground
    for (const poly of b[5]) {
      polygon(solid, poly, top, rgb, id);
      if (h) walls(solid, poly, h, rgb, id);
    }
  });
  meshes = { ground: new Mesh(ground, gl.TRIANGLES), edges: new Mesh(edges, gl.LINES), solid: new Mesh(solid, gl.TRIANGLES) };
}

function program() {
  const vs = `#version 300 es
layout(location=0) in vec3 world; layout(location=1) in vec3 colour; layout(location=2) in float id;
uniform vec2 center, scale, yaw, pitch; uniform bool picking; uniform float lift;
out vec3 tint;
void main(){
  vec2 q = world.xy - center;
  float u = dot(q, yaw); float v = dot(q, vec2(-yaw.y, yaw.x));
  gl_Position = vec4(vec2(u, v * pitch.x + world.z * pitch.y) * scale, (v * pitch.y - world.z * pitch.x) / 90000. - lift, 1.);
  int a = int(id);
  tint = picking ? vec3(float(a & 255), float((a >> 8) & 255), float((a >> 16) & 255)) / 255. : colour;
}`;
  const fs = `#version 300 es
precision highp float; in vec3 tint; out vec4 frag; void main(){ frag = vec4(tint, 1.); }`;
  prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(sh));
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  for (const name of ["center", "scale", "yaw", "pitch", "picking", "lift"]) u[name] = gl.getUniformLocation(prog, name);
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
}

// ---------- camera ----------
const rad = Math.PI / 180;
function uniforms(picking) {
  const c = Math.cos(turn * rad), s = Math.sin(turn * rad);
  gl.uniform2f(u.center, x, y);
  gl.uniform2f(u.scale, (2 * k) / width, (2 * k) / height);
  gl.uniform2f(u.yaw, c, s);
  gl.uniform2f(u.pitch, Math.cos(tilt * rad), Math.sin(tilt * rad));
  gl.uniform1i(u.picking, picking ? 1 : 0);
}
function project(X, Y, Z = 0) {
  const c = Math.cos(turn * rad), s = Math.sin(turn * rad);
  const qx = X - x, qy = Y - y;
  const U = c * qx + s * qy, V = -s * qx + c * qy;
  return [width / 2 + k * U, height / 2 - k * (V * Math.cos(tilt * rad) + Z * Math.sin(tilt * rad))];
}
function ground(sx, sy) {
  const c = Math.cos(turn * rad), s = Math.sin(turn * rad);
  const U = (sx - width / 2) / k, V = -(sy - height / 2) / (k * Math.cos(tilt * rad));
  return [x + c * U - s * V, y + s * U + c * V];
}

function resize() {
  ratio = Math.min(window.devicePixelRatio || 1, 2);
  const r = map.getBoundingClientRect();
  width = Math.max(1, r.width);
  height = Math.max(1, r.height);
  for (const cv of [map, $("labels")]) {
    cv.width = Math.round(width * ratio);
    cv.height = Math.round(height * ratio);
  }
  pickBuffer = null;
  schedule();
}

function render(picking = false) {
  gl.viewport(0, 0, map.width, map.height);
  if (picking) gl.clearColor(0, 0, 0, 1);
  else gl.clearColor(0.91, 0.92, 0.89, 1);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  uniforms(picking);
  gl.uniform1f(u.lift, 0);
  meshes.ground.draw();
  if (!picking) {
    gl.uniform1f(u.lift, 0.0004);
    meshes.edges.draw();
  }
  gl.uniform1f(u.lift, 0.0008);
  meshes.solid.draw();
}

function overlay() {
  ink.setTransform(ratio, 0, 0, ratio, 0, 0);
  ink.clearRect(0, 0, width, height);
  const trace = (polys, z = 0) => {
    ink.beginPath();
    for (const poly of polys)
      for (const ring of poly) {
        for (let i = 0; i < ring.length; i += 2) {
          const [a, b] = project(ring[i] / 10, ring[i + 1] / 10, z);
          if (i) ink.lineTo(a, b);
          else ink.moveTo(a, b);
        }
        ink.closePath();
      }
  };
  trace(line);
  ink.lineWidth = 2.5;
  ink.strokeStyle = "#263752";
  ink.setLineDash([9, 5]);
  ink.stroke();
  ink.setLineDash([]);
  if (selected) {
    const [kind, i] = selected;
    if (kind === "p") trace(P[i][10]);
    else trace(B[i][5], B[i][2] || 0.6);
    ink.lineWidth = 4;
    ink.strokeStyle = "#fffae8";
    ink.stroke();
    ink.lineWidth = 2;
    ink.strokeStyle = "#c4521f";
    ink.stroke();
  }
  // Scale bar
  const target = 120 / k, steps = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000];
  const ft = steps.find((s) => s >= target) || 5000;
  $("dist").textContent = `${fmt(ft)} ft ≈ ${Math.round(ft * k)} px`;
}

function frame() {
  pending = false;
  render(false);
  overlay();
}
function schedule() {
  pickBuffer = null;
  if (!pending) {
    pending = true;
    requestAnimationFrame(frame);
  }
}

function pick(sx, sy) {
  render(true);
  const px = new Uint8Array(4);
  gl.readPixels(Math.round(sx * ratio), Math.round(map.height - sy * ratio), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  render(false);
  const id = px[0] + (px[1] << 8) + (px[2] << 16);
  if (!id) return null;
  return id >= BUILDING_ID ? ["b", id - BUILDING_ID] : ["p", id - 1];
}

// ---------- details ----------
const row = (label, value) => `<div class="row"><span>${esc(label)}</span><b>${value}</b></div>`;
const tags = (flags, warn = []) =>
  flags
    ? flags.split("|").map((f) => `<span class="tag${warn.some((w) => f.includes(w)) ? " warn" : ""}">${esc(f.replaceAll("_", " "))}</span>`).join("")
    : "none";

// Where the town has a Walk beside this page (M.walk), a link that stands on the street nearest the
// selection, facing it: #to=x,y in local feet, the mean of the outline's first ring.
const walkHash = ([kind, i]) => {
  const ring = (kind === "p" ? P[i][10] : B[i][5])[0][0];
  let sx = 0, sy = 0;
  for (let j = 0; j < ring.length; j += 2) (sx += ring[j]), (sy += ring[j + 1]);
  const n = ring.length / 2;
  return "#to=" + (sx / n / 10).toFixed(1) + "," + (sy / n / 10).toFixed(1);
};
const share = (sel) =>
  `<p class="share"><button type="button" id="copy">Copy link</button>` +
  (M.walk ? ` <a href="${esc(M.walk)}${walkHash(sel)}">Open in the Walk</a>` : "") +
  `</p><p class="note" id="copied" role="status"></p>`;
function copyLink() {
  const btn = $("copy");
  if (!btn) return;
  btn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      $("copied").textContent = "Link copied.";
    } catch {
      $("copied").textContent = location.href;
    }
  };
}

// The parcel's assessor records (fields in M.assessor_fields order): one record in full, several as a table.
const recorded = (v) => (v === "" || v == null ? "Blank" : v === "0" ? "0 as recorded" : esc(v));
const sqft = (v) => (v === "" || v == null || v === "0" ? recorded(v) : fmt(Number(v)) + " ft²");
function assessorBlock(p) {
  const rs = p[12] || [];
  if (!rs.length) return `<h3>Assessor record, FY${esc(M.fiscal_year)}</h3><p class="note">No assessor record is joined to this parcel.</p>`;
  if (rs.length === 1) {
    const [prop, addr, code, desc, style, stories, year, units, bld, res, rooms, lot, lotu, zoning, fy] = rs[0];
    return (
      `<h3>Assessor record, FY${esc(fy || M.fiscal_year)}</h3>` +
      row("PROP_ID", esc(prop)) +
      row("Address", esc(addr || "Blank")) +
      row("Use", esc(code) + (desc ? " · " + esc(desc) : "")) +
      row("Style", recorded(style)) +
      row("Stories", recorded(stories)) +
      row("Year built", recorded(year)) +
      row("Units", recorded(units)) +
      row("Building area", sqft(bld)) +
      row("Living area", sqft(res)) +
      row("Rooms", recorded(rooms)) +
      row("Lot size", lot ? esc(lot) + (lotu ? " " + esc(lotu) : "") : "Blank") +
      row("Zoning code", recorded(zoning))
    );
  }
  const head = "<tr><th>PROP_ID</th><th>Address</th><th>Use</th><th>Units</th><th>Year built</th></tr>";
  const body = rs
    .map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[3] || r[2])}</td><td>${esc(r[7])}</td><td>${esc(r[6])}</td></tr>`)
    .join("");
  return (
    `<h3>${fmt(rs.length)} assessor records, FY${esc(rs[0][14] || M.fiscal_year)}</h3>` +
    `<p class="note">This parcel carries several assessor records, often condominium units.</p>` +
    `<details${rs.length <= 8 ? " open" : ""}><summary>Show the records</summary><table>${head}${body}</table></details>`
  );
}

function showParcel(i) {
  const p = P[i];
  const onLot = B.map((b, j) => [b, j]).filter(([b]) => b[6].some(([pi]) => pi === i));
  $("details").innerHTML =
    `<section><small>Tax parcel · MassGIS Level 3 · FY${esc(M.fiscal_year)}</small><h2>${esc(p[1] || "No site address")}</h2>` +
    row("LOC_ID", esc(p[0])) +
    (p[11] ? row("Map-parcel id", esc(p[11])) : "") +
    row("Polygon type", esc(p[6])) +
    row("Measured area", fmt(p[2]) + " ft²") +
    row("Recorded lot size", p[3] == null ? "Not recorded" : fmt(p[3]) + " ft²*") +
    row("Use", esc(p[5] || "Unknown")) +
    row("Assessor records", fmt(p[7])) +
    row("Structures touching", fmt(onLot.length)) +
    `<p>Flags: ${tags(p[4], ["area_diff", "repaired", "duplicate", "no_"])}</p>` +
    assessorBlock(p) +
    share(["p", i]) +
    `<p class="note">*The recorded lot size is the assessor's LOT_SIZE read as acres and shown in square feet. The package does not define its unit code. The measured area comes from the mapped polygon.</p></section>`;
}

function showBuilding(i) {
  const b = B[i];
  const h = b[2];
  const lots = b[6].map(([pi, share]) => `<button data-lot="${pi}">${esc(P[pi][1] || P[pi][0])} · ${fmt(share, 1)}%</button>`).join(" ");
  $("details").innerHTML =
    `<section><small>Structure · MassGIS Building Structures · snapshot ${esc(M.snapshot)}, row ${b[0]}</small><h2>STRUCT_ID ${esc(b[1])}</h2>` +
    row("Outline type", esc(b[4])) +
    row("Imagery date", esc(b[3] || "Unknown")) +
    row("Imagery", esc(b[8])) +
    row("Height", h ? fmt(h, 1) + " ft" : "No height: drawn flat") +
    (h && M.heights ? row("Height basis", esc(M.heights.basis)) : "") +
    `<p class="note">The imagery date is when the outline was drawn from aerial imagery. It is not a construction date.${
      h && M.heights ? ` The height comes from ${esc(M.heights.credit)}, matched by outline overlap. Its unit, method and date are not stated and its reuse terms are unconfirmed.` : ""
    }</p>` +
    `<p>Flags: ${tags(b[7])}</p>` +
    `<p class="note">Parcels it overlaps, with the share of the structure on each:</p><div id="hits">${lots || "none"}</div>` +
    share(["b", i]) + "</section>";
  for (const el of $("details").querySelectorAll("[data-lot]")) el.onclick = () => select(["p", Number(el.dataset.lot)], true);
}

function select(sel, fly = false) {
  selected = sel;
  if (!sel) {
    $("details").innerHTML = '<p class="note">Select a structure or a parcel on the map.</p>';
    history.replaceState(null, "", location.pathname + location.search);
  } else {
    const [kind, i] = sel;
    if (kind === "p") showParcel(i);
    else showBuilding(i);
    history.replaceState(null, "", "#" + (kind === "p" ? "lot=" + encodeURIComponent(P[i][0]) : "row=" + B[i][0]));
    copyLink();
    if (fly) {
      const ring = (kind === "p" ? P[i][10] : B[i][5])[0][0];
      let sx = 0, sy = 0;
      for (let j = 0; j < ring.length; j += 2) (sx += ring[j]), (sy += ring[j + 1]);
      x = sx / (ring.length / 2) / 10;
      y = sy / (ring.length / 2) / 10;
      k = Math.max(k, 1.2);
    }
  }
  schedule();
}

// ---------- search ----------
// Street suffixes as the assessor writes them (ST, AV, TR, PY, WY). Keys and queries pass through the
// same map, so a visitor may type either form.
const SUFFIX = {
  STREET: "ST", AVENUE: "AV", AVE: "AV", ROAD: "RD", DRIVE: "DR", PLACE: "PL", COURT: "CT", TERRACE: "TR",
  TER: "TR", PARKWAY: "PY", PKWY: "PY", LANE: "LN", CIRCLE: "CR", CIR: "CR", WAY: "WY", PARK: "PK",
  EXTENSION: "EXT", SQUARE: "SQ", BOULEVARD: "BLVD",
};
const normAddress = (t) =>
  String(t || "").toUpperCase().replace(/[.,#]/g, " ").replace(/\s+/g, " ").trim()
    .split(" ").map((w) => SUFFIX[w] || w).join(" ");
// "M-09-13", "m 9 13" and "M-09_13" all become "M-9-13".
const normId = (t) =>
  String(t || "").toUpperCase().trim().split(/[\s_\-./]+/).filter(Boolean)
    .map((x) => (/^\d+$/.test(x) ? String(Number(x)) : x.replace(/^0+(\d)/, "$1"))).join("-");

// [kind, key, label, detail, selection]; kind "a" is an address, "i" an identifier.
let entries = [];
function searchList(P, B, extra) {
  const out = [];
  P.forEach((p, i) => {
    const sel = ["p", i];
    if (p[1]) out.push(["a", normAddress(p[1]), p[1], "Parcel " + p[0], sel]);
    out.push(["i", normId(p[0]), "LOC_ID " + p[0], p[1] || "Parcel", sel]);
    if (p[11]) out.push(["i", normId(p[11]), "Map-parcel " + p[11], p[1] || "LOC_ID " + p[0], sel]);
    for (const r of p[12] || [])
      if (r[0] && normId(r[0]) !== normId(p[11])) out.push(["i", normId(r[0]), "Assessor PROP_ID " + r[0], r[1] || p[1] || "Parcel", sel]);
  });
  for (const [addr, i] of extra) out.push(["a", normAddress(addr), addr, "Parcel " + P[i][0], ["p", i]]);
  B.forEach((b, i) => out.push(["i", normId(b[1]), "STRUCT_ID " + b[1], "Structure, row " + b[0], ["b", i]]));
  return out;
}
function index() {
  entries = searchList(P, B, extra);
}
/** Ranked matches: exact first, then starts-with, then contains, shorter keys first. */
function findMatches(list, query, limit = 12) {
  const qa = normAddress(query), qi = normId(query);
  if (qa.length < 2 && qi.length < 2) return [];
  const hits = [];
  for (const e of list) {
    const q = e[0] === "a" ? qa : qi;
    if (!q) continue;
    const rank = e[1] === q ? 0 : e[1].startsWith(q) ? 1 : e[1].includes(q) ? 2 : -1;
    if (rank >= 0) hits.push([rank, e]);
  }
  hits.sort((a, b) => a[0] - b[0] || a[1][1].length - b[1][1].length || (a[1][1] < b[1][1] ? -1 : 1));
  const seen = new Set(), out = [];
  for (const [, e] of hits) {
    const id = e[4].join(":") + "|" + e[2];
    if (seen.has(id)) continue;
    seen.add(id);
    out.push(e);
    if (out.length >= limit) break;
  }
  return out;
}
function search() {
  const list = $("list");
  list.innerHTML = "";
  for (const e of findMatches(entries, $("q").value)) {
    const btn = document.createElement("button");
    btn.innerHTML = esc(e[2]) + "<small>" + esc(e[3]) + "</small>";
    btn.onclick = () => {
      list.innerHTML = "";
      $("q").value = e[2];
      select(e[4], true);
    };
    list.append(btn);
  }
}

// ---------- input ----------
function fit() {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const poly of line)
    for (const ring of poly)
      for (let i = 0; i < ring.length; i += 2) {
        x0 = Math.min(x0, ring[i] / 10); x1 = Math.max(x1, ring[i] / 10);
        y0 = Math.min(y0, ring[i + 1] / 10); y1 = Math.max(y1, ring[i + 1] / 10);
      }
  x = (x0 + x1) / 2;
  y = (y0 + y1) / 2;
  k = Math.min(width / (x1 - x0), height / (y1 - y0)) * 0.9;
  schedule();
}
function zoom(f, sx = width / 2, sy = height / 2) {
  const [gx, gy] = ground(sx, sy);
  k = Math.min(40, Math.max(0.01, k * f));
  const [hx, hy] = ground(sx, sy);
  x += gx - hx;
  y += gy - hy;
  schedule();
}
function controls() {
  const pointers = new Map();
  let moved = 0, last = null, pinch = 0;
  map.addEventListener("pointerdown", (e) => {
    map.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, [e.offsetX, e.offsetY]);
    moved = 0;
    last = [e.offsetX, e.offsetY];
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = Math.hypot(a[0] - b[0], a[1] - b[1]);
    }
  });
  map.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (pinch) zoom(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      pinch = d;
      moved += 10;
      return;
    }
    const dx = e.offsetX - last[0], dy = e.offsetY - last[1];
    moved += Math.abs(dx) + Math.abs(dy);
    if (e.shiftKey || e.buttons === 2) {
      turn += dx * 0.3;
      tilt = Math.max(0, Math.min(70, tilt - dy * 0.3));
    } else {
      const [ax, ay] = ground(last[0], last[1]), [bx, by] = ground(e.offsetX, e.offsetY);
      x -= bx - ax;
      y -= by - ay;
    }
    last = [e.offsetX, e.offsetY];
    schedule();
  });
  const up = (e) => {
    pointers.delete(e.pointerId);
    pinch = 0;
    if (moved < 5 && e.type === "pointerup") select(pick(e.offsetX, e.offsetY));
  };
  map.addEventListener("pointerup", up);
  map.addEventListener("pointercancel", up);
  map.addEventListener("contextmenu", (e) => e.preventDefault());
  map.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoom(Math.exp(-e.deltaY * 0.0015), e.offsetX, e.offsetY);
  }, { passive: false });
  map.addEventListener("keydown", (e) => {
    const step = 80 / k;
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    if (moves[e.key]) {
      const c = Math.cos(turn * rad), s = Math.sin(turn * rad), [U, V] = moves[e.key];
      x += c * U - s * V;
      y += s * U + c * V;
      schedule();
    } else if (e.key === "+" || e.key === "=") zoom(1.4);
    else if (e.key === "-") zoom(1 / 1.4);
    else if (e.key === "Escape") select(null);
  });
  $("plus").onclick = () => zoom(1.5);
  $("minus").onclick = () => zoom(1 / 1.5);
  $("cw").onclick = () => ((turn += 30), schedule());
  $("ccw").onclick = () => ((turn -= 30), schedule());
  $("north").onclick = () => ((turn = 0), schedule());
  $("fit").onclick = fit;
  $("tilt").onclick = () => ((tilt = 50), $("tilt").classList.add("on"), $("flat").classList.remove("on"), schedule());
  $("flat").onclick = () => ((tilt = 0), $("flat").classList.add("on"), $("tilt").classList.remove("on"), schedule());
  $("q").addEventListener("input", search);
  window.addEventListener("resize", resize);
  window.addEventListener("hashchange", fromHash);
}

function fromHash() {
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get("lot")) {
    const i = P.findIndex((p) => p[0] === h.get("lot"));
    if (i >= 0) return select(["p", i], true);
  }
  // #par= is the old parcel map's map-parcel link (medford/map/ now forwards here).
  if (h.get("par")) {
    const want = normId(h.get("par"));
    const i = P.findIndex((p) => p[11] && normId(p[11]) === want);
    if (i >= 0) return select(["p", i], true);
  }
  if (h.get("struct")) {
    const i = B.findIndex((b) => b[1] === h.get("struct"));
    if (i >= 0) return select(["b", i], true);
  }
  if (h.get("row")) {
    const i = B.findIndex((b) => b[0] === Number(h.get("row")));
    if (i >= 0) return select(["b", i], true);
  }
}

function text() {
  const c = M.counts;
  $("lede").textContent =
    `${fmt(c.parcels)} tax parcels and ${fmt(c.structures)} structures from MassGIS, snapshot ${M.snapshot}. ` +
    (M.heights ? `${fmt(c.heights)} structures are raised to a height from ${M.heights.credit}; the rest are drawn flat.` : "No structure has a height, so all are drawn flat.");
  if (M.heights) {
    const tag = document.createElement("span");
    tag.className = "tag warn";
    tag.textContent = `City of ${M.title} GIS: reuse terms unconfirmed`;
    $("lede").append(" ", tag);
  }
  $("notice").textContent = M.notice;
  const src = M.sources
    .map((s) => `<p><b>${esc(s.name)}</b>. ${esc(s.credit)} Published ${esc(s.modified)}, downloaded ${esc(s.retrieved)}. <a href="${esc(s.url)}" rel="noopener">${esc(s.url)}</a></p>`)
    .join("");
  const hs = M.heights
    ? `<p><b>Structure heights</b>. ${esc(M.heights.credit)}, retrieved ${esc(M.heights.retrieved)}. ${esc(M.heights.basis)}. ${esc(M.heights.terms)} ${esc(M.heights.rule)} ${fmt(M.heights.matched)} structures matched (${M.heights.rate}%), ${fmt(M.heights.with_height)} with a positive height. <a href="${esc(M.heights.url)}" rel="noopener">${esc(M.heights.url)}</a></p>`
    : "<p>No height source is used. Every structure is drawn flat.</p>";
  $("sources").innerHTML =
    src + hs +
    `<p>Coordinates are ${esc(M.crs)} ${esc(M.unit)}, measured from a local origin at ${fmt(M.origin[0])} E, ${fmt(M.origin[1])} N. Structure outlines date mostly from 2011 imagery, so newer buildings may be missing and removed ones may remain.</p>`;
  const legend = [[FLAT, "No height (flat)"], ...RAMP.map(([at, col], j) => [col, j + 1 < RAMP.length ? `${at}–${RAMP[j + 1][0]} ft` : `${at}+ ft`]), [PARCEL.ROW, "Right of way"], [PARCEL.WATER, "Water"]];
  $("legend").innerHTML = legend.map(([c, t]) => `<span><i style="background:#${c}"></i>${esc(t)}</span>`).join("");
}

async function main() {
  if (!gl) {
    $("loading").textContent = "This atlas needs WebGL 2.";
    return;
  }
  const data = await unpack();
  ({ meta: M, p: P, b: B, line, a: extra } = data);
  program();
  build();
  index();
  text();
  controls();
  resize();
  fit();
  fromHash();
  frame();
  $("loading").remove();
  const shown = `Drawn ${B.length} structures and ${P.length} parcels`;
  $("status").textContent = `${shown} · ${M.snapshot}`;
  document.documentElement.dataset.drawn = String(B.length);
  document.documentElement.dataset.parcels = String(P.length);
}
main().catch((err) => {
  $("loading").textContent = "The atlas could not start: " + err.message;
  document.documentElement.dataset.error = err.message;
});
