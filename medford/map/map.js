// The Medford parcel map: a flat 2D map of tax parcels and structures with search and links.
// Reads window.MEDFORD_MAP from data.js (written by medford/map/build.py). Makes no network request.
(function () {
  "use strict";
  const L = window.MedfordMapLogic;
  const $ = (id) => document.getElementById(id);
  const cv = $("map"), ctx = cv.getContext("2d");
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const fmt = (v, d = 0) => Number(v).toLocaleString("en-US", { maximumFractionDigits: d });

  const PARCEL = { FEE: "#f6ecd6", TAX: "#efe2c4", ROW: "#dcdcd4", RAIL_ROW: "#d4cec4", PRIV_ROW: "#e2ddd2", WATER: "#a9cbd8" };
  const FLAT = "#a9a59c";
  const RAMP = [[0, "#f2c48d"], [25, "#ec9b62"], [40, "#d9713f"], [70, "#b4502c"], [120, "#7f3a2a"]];
  const heightColor = (h) => RAMP.reduce((c, [at, col]) => (h >= at ? col : c), RAMP[0][1]);

  let M, P, B, line, list;
  let W = 1, H = 1, ratio = 1, cx = 0, cy = 0, k = 0.05;
  let selected = null, showHeights = true, pending = false;
  let paths = null, grid = null;
  const GRID = 400; // feet per cell of the pick index

  async function unpack(text) {
    const raw = atob(text);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    return JSON.parse(await new Response(stream).text());
  }

  // ---------- drawing ----------
  function addPath(path, polys) {
    for (const poly of polys)
      for (const ring of poly) {
        path.moveTo(ring[0], ring[1]);
        for (let j = 2; j < ring.length; j += 2) path.lineTo(ring[j], ring[j + 1]);
        path.closePath();
      }
  }
  function buildPaths() {
    const fill = {}, edge = new Path2D(), flat = new Path2D(), bins = RAMP.map(() => new Path2D()), boundary = new Path2D();
    P.forEach((p) => {
      const t = PARCEL[p[3]] ? p[3] : "FEE";
      fill[t] = fill[t] || new Path2D();
      addPath(fill[t], p[9]);
      addPath(edge, p[9]);
    });
    B.forEach((b) => {
      const h = b[5];
      if (h == null) addPath(flat, b[7]);
      else addPath(bins[RAMP.reduce((n, [at], j) => (h >= at ? j : n), 0)], b[7]);
    });
    const all = new Path2D();
    B.forEach((b) => addPath(all, b[7]));
    addPath(boundary, line);
    paths = { fill, edge, flat, bins, all, boundary };
  }
  function buildGrid() {
    grid = new Map();
    const put = (kind, i, polys) => {
      const [x0, y0, x1, y1] = L.bounds(polys);
      for (let gx = Math.floor(x0 / GRID); gx <= Math.floor(x1 / GRID); gx++)
        for (let gy = Math.floor(y0 / GRID); gy <= Math.floor(y1 / GRID); gy++) {
          const key = gx + "," + gy;
          if (!grid.has(key)) grid.set(key, []);
          grid.get(key).push([kind, i]);
        }
    };
    P.forEach((p, i) => put("p", i, p[9]));
    B.forEach((b, i) => put("b", i, b[7]));
  }

  function view() {
    ctx.setTransform(k * ratio, 0, 0, -k * ratio, (W / 2 - k * cx) * ratio, (H / 2 + k * cy) * ratio);
  }
  function frame() {
    pending = false;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#e8e9e3";
    ctx.fillRect(0, 0, cv.width, cv.height);
    view();
    for (const [t, path] of Object.entries(paths.fill)) {
      ctx.fillStyle = PARCEL[t];
      ctx.fill(path, "evenodd");
    }
    ctx.lineWidth = Math.min(1.2, 0.35 + k * 0.6) / k;
    ctx.strokeStyle = "#9a948a";
    ctx.stroke(paths.edge);
    if (showHeights && M.heights) {
      ctx.fillStyle = FLAT;
      ctx.fill(paths.flat, "evenodd");
      paths.bins.forEach((path, j) => {
        ctx.fillStyle = RAMP[j][1];
        ctx.fill(path, "evenodd");
      });
    } else {
      ctx.fillStyle = FLAT;
      ctx.fill(paths.all, "evenodd");
    }
    if (k > 0.6) {
      ctx.lineWidth = 0.6 / k;
      ctx.strokeStyle = "#5d4a3a";
      ctx.stroke(paths.all);
    }
    ctx.setLineDash([9 / k, 5 / k]);
    ctx.lineWidth = 2.5 / k;
    ctx.strokeStyle = "#263752";
    ctx.stroke(paths.boundary);
    ctx.setLineDash([]);
    if (selected) {
      const sel = new Path2D();
      addPath(sel, selected[0] === "p" ? P[selected[1]][9] : B[selected[1]][7]);
      ctx.lineWidth = 6 / k;
      ctx.strokeStyle = "#fffae8";
      ctx.stroke(sel);
      ctx.lineWidth = 3 / k;
      ctx.strokeStyle = "#c4521f";
      ctx.stroke(sel);
    }
    const target = 110 / k, steps = [10, 25, 50, 100, 250, 500, 1000, 2500, 5000];
    const ft = steps.find((s) => s >= target) || 5000;
    $("dist").textContent = `Scale: ${fmt(ft)} ft ≈ ${Math.round(ft * k)} px`;
  }
  function schedule() {
    if (!pending) {
      pending = true;
      requestAnimationFrame(frame);
    }
  }
  function resize() {
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    const r = cv.getBoundingClientRect();
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    cv.width = Math.round(W * ratio);
    cv.height = Math.round(H * ratio);
    schedule();
  }
  const toWorld = (sx, sy) => [cx + (sx - W / 2) / k, cy - (sy - H / 2) / k];

  function pick(sx, sy) {
    const [wx, wy] = toWorld(sx, sy);
    const cell = grid.get(Math.floor(wx / GRID) + "," + Math.floor(wy / GRID)) || [];
    for (const [kind, i] of cell) if (kind === "b" && L.inside(B[i][7], wx, wy)) return ["b", i];
    for (const [kind, i] of cell) if (kind === "p" && L.inside(P[i][9], wx, wy)) return ["p", i];
    return null;
  }

  // ---------- details ----------
  const row = (label, value) => `<div class="row"><span>${esc(label)}</span><b>${value}</b></div>`;
  const flags = (text, warn = []) =>
    text
      ? text.split("|").map((f) => `<span class="tag${warn.some((w) => f.includes(w)) ? " warn" : ""}">${esc(f.replaceAll("_", " "))}</span>`).join("")
      : "none";
  const recorded = (v) => (v === "" || v == null ? "Blank" : v === "0" ? "0 as recorded" : esc(v));
  const area = (v) => (v === "" || v == null || v === "0" ? recorded(v) : fmt(v) + " ft²");

  function assessorBlock(p) {
    const rs = p[10];
    const fy = M.fiscal_year;
    if (!rs.length) return `<h3>Assessor record, FY${esc(fy)}</h3><p class="note">No assessor record is joined to this parcel.</p>`;
    if (rs.length === 1) {
      const [prop, addr, code, desc, style, stories, year, units, bld, res, rooms, lot, lotu, zoning, rfy] = rs[0];
      return (
        `<h3>Assessor record, FY${esc(rfy || fy)}</h3>` +
        row("PROP_ID", esc(prop)) +
        row("Address", esc(addr || "Blank")) +
        row("Use", esc(code) + (desc ? " · " + esc(desc) : "")) +
        row("Style", recorded(style)) +
        row("Stories", recorded(stories)) +
        row("Year built", recorded(year)) +
        row("Units", recorded(units)) +
        row("Building area", area(bld)) +
        row("Living area", area(res)) +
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
      `<h3>${fmt(rs.length)} assessor records, FY${esc(rs[0][14] || fy)}</h3>` +
      `<p class="note">This parcel carries several assessor records, often condominium units. The parcel's own fields are left blank because the records differ.</p>` +
      `<details${rs.length <= 8 ? " open" : ""}><summary>Show the records</summary><table>${head}${body}</table></details>`
    );
  }

  function share(sel) {
    return (
      `<div class="share"><button type="button" id="copy">Copy link</button>` +
      `<a href="../atlas.html${L.atlasHash(sel, P, B)}">Open in the 3D atlas</a>` +
      `<a href="../walk/${L.walkHash(sel, P, B)}">Open in the Walk</a></div><p class="note" id="copied" role="status"></p>`
    );
  }

  function showParcel(i) {
    const p = P[i];
    const onLot = [];
    B.forEach((b, j) => {
      for (const [pi, s] of b[8]) if (pi === i) onLot.push([j, s]);
    });
    const lots = onLot
      .slice(0, 40)
      .map(([j, s]) => `<button type="button" data-b="${j}">${esc(B[j][1])} · ${fmt(s, 1)}%</button>`)
      .join("");
    $("details").innerHTML =
      `<section><small>Tax parcel · MassGIS Level 3 parcels · snapshot ${esc(M.snapshot)}, row ${p[8]}</small>` +
      `<h2>${esc(p[2] || "No site address")}</h2>` +
      row("LOC_ID", esc(p[0])) +
      row("Map-parcel id", esc(p[1] || "Blank")) +
      row("Polygon type", esc(p[3])) +
      row("Measured area", fmt(p[4]) + " ft²") +
      row("Recorded lot size", p[5] == null ? "Not recorded" : fmt(p[5]) + " ft²*") +
      `<p>Flags: ${flags(p[6], ["area_diff", "repaired", "duplicate", "no_"])}</p>` +
      `<p class="note">The measured area comes from the mapped polygon. *The recorded size is the assessor's LOT_SIZE read as acres and shown in square feet. The package does not define its unit code.</p>` +
      assessorBlock(p) +
      `<p class="note">Owner names, values, sale prices and sale dates are left out on purpose.</p>` +
      `<h3>Structures on this parcel</h3><p class="note">With the share of each structure that lies on it.</p>` +
      `<div id="hits">${lots || "None mapped"}${onLot.length > 40 ? ` <span class="note">and ${onLot.length - 40} more</span>` : ""}</div>` +
      share(["p", i]) +
      `</section>`;
    for (const el of $("details").querySelectorAll("[data-b]")) el.onclick = () => select(["b", Number(el.dataset.b)], true);
  }

  function showStructure(i) {
    const b = B[i];
    const h = b[5];
    const hs = M.heights;
    const lots = b[8].map(([pi, s]) => `<button type="button" data-p="${pi}">${esc(P[pi][2] || P[pi][0])} · ${fmt(s, 1)}%</button>`).join("");
    $("details").innerHTML =
      `<section><small>Structure · MassGIS Building Structures · snapshot ${esc(M.snapshot)}, row ${b[0]}</small>` +
      `<h2>STRUCT_ID ${esc(b[1])}</h2>` +
      row("Outline type", esc(b[2])) +
      row("Imagery date", esc(b[3] || "Not stated")) +
      row("Imagery", esc(b[4] || "Not stated")) +
      (h != null
        ? row("Height", fmt(h, 1) + " ft") + row("Height basis", esc(hs.basis)) + row("Height unit", esc(hs.units)) + `<span class="city">${esc(hs.notice)}</span>`
        : row("Height", "Not mapped") +
          `<p class="note">${hs ? "No City outline matched this structure, or it had no positive height." : "This build leaves out the City of Medford GIS heights."} MassGIS publishes no height. No height is not the same as a flat roof.</p>`) +
      `<p class="note">The imagery date is when the outline was traced from aerial imagery. It is not a construction date.</p>` +
      `<p>Flags: ${flags(b[6])}</p>` +
      `<h3>Parcels it overlaps</h3><div id="hits">${lots || "None"}</div>` +
      share(["b", i]) +
      `</section>`;
    for (const el of $("details").querySelectorAll("[data-p]")) el.onclick = () => select(["p", Number(el.dataset.p)], true);
  }

  function select(sel, fly = false) {
    selected = sel;
    if (!sel) {
      $("details").innerHTML = "";
      $("hint").hidden = false;
      history.replaceState(null, "", location.pathname + location.search);
      $("atlas").href = "../atlas.html";
    } else {
      $("hint").hidden = true;
      if (sel[0] === "p") showParcel(sel[1]);
      else showStructure(sel[1]);
      history.replaceState(null, "", L.toHash(sel, P, B));
      $("atlas").href = "../atlas.html" + L.atlasHash(sel, P, B);
      const copy = $("copy");
      if (copy)
        copy.onclick = async () => {
          const url = location.href;
          try {
            await navigator.clipboard.writeText(url);
            $("copied").textContent = "Link copied.";
          } catch {
            $("copied").textContent = url;
          }
        };
      if (fly) {
        const [x0, y0, x1, y1] = L.bounds(sel[0] === "p" ? P[sel[1]][9] : B[sel[1]][7]);
        cx = (x0 + x1) / 2;
        cy = (y0 + y1) / 2;
        const fitK = Math.min(W / Math.max(x1 - x0, 1), H / Math.max(y1 - y0, 1)) * 0.45;
        k = Math.max(0.05, Math.min(6, fitK, Math.max(k, 1.2)));
      }
    }
    document.documentElement.dataset.selected = sel ? sel.join(":") : "";
    schedule();
  }

  // ---------- search ----------
  function runSearch() {
    const box = $("list");
    box.innerHTML = "";
    for (const e of L.search(list, $("q").value)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "option");
      btn.innerHTML = esc(e[2]) + "<small>" + esc(e[3]) + "</small>";
      btn.onclick = () => {
        box.innerHTML = "";
        $("q").value = e[2];
        select(e[4], true);
      };
      box.append(btn);
    }
  }

  // ---------- input ----------
  function fit() {
    const [x0, y0, x1, y1] = L.bounds(line);
    cx = (x0 + x1) / 2;
    cy = (y0 + y1) / 2;
    k = Math.min(W / (x1 - x0), H / (y1 - y0)) * 0.92;
    schedule();
  }
  function zoom(f, sx = W / 2, sy = H / 2) {
    const [gx, gy] = toWorld(sx, sy);
    k = Math.min(20, Math.max(0.01, k * f));
    const [hx, hy] = toWorld(sx, sy);
    cx += gx - hx;
    cy += gy - hy;
    schedule();
  }
  function controls() {
    const pointers = new Map();
    let moved = 0, last = null, pinch = 0;
    cv.addEventListener("pointerdown", (e) => {
      cv.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, [e.offsetX, e.offsetY]);
      moved = 0;
      last = [e.offsetX, e.offsetY];
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinch = Math.hypot(a[0] - b[0], a[1] - b[1]);
      }
    });
    cv.addEventListener("pointermove", (e) => {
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
      cx -= dx / k;
      cy += dy / k;
      last = [e.offsetX, e.offsetY];
      schedule();
    });
    const up = (e) => {
      pointers.delete(e.pointerId);
      pinch = 0;
      if (moved < 5 && e.type === "pointerup") select(pick(e.offsetX, e.offsetY));
    };
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    cv.addEventListener("wheel", (e) => {
      e.preventDefault();
      zoom(Math.exp(-e.deltaY * 0.0015), e.offsetX, e.offsetY);
    }, { passive: false });
    cv.addEventListener("keydown", (e) => {
      const step = 80 / k;
      const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
      if (moves[e.key]) {
        e.preventDefault();
        cx += moves[e.key][0];
        cy += moves[e.key][1];
        schedule();
      } else if (e.key === "+" || e.key === "=") zoom(1.4);
      else if (e.key === "-") zoom(1 / 1.4);
      else if (e.key === "Escape") select(null);
    });
    $("plus").onclick = () => zoom(1.5);
    $("minus").onclick = () => zoom(1 / 1.5);
    $("fit").onclick = fit;
    $("q").addEventListener("input", runSearch);
    $("place").addEventListener("submit", (e) => {
      e.preventDefault();
      const first = $("list").querySelector("button");
      if (first) first.click();
    });
    window.addEventListener("resize", resize);
    window.addEventListener("hashchange", () => {
      const sel = L.fromHash(location.hash, P, B);
      if (sel) select(sel, true);
    });
  }

  function text() {
    const c = M.counts;
    $("lede").textContent =
      `${fmt(c.parcels)} tax parcels and ${fmt(c.structures)} structures from MassGIS, snapshot ${M.snapshot}, with ${fmt(c.assessor)} assessor records for fiscal year ${M.fiscal_year}.`;
    $("notice").textContent = M.notice;
    const src = M.sources
      .map((s) => `<p><b>${esc(s.name)}</b>. ${esc(s.credit)} Published ${esc(s.modified)}, downloaded ${esc(s.retrieved)}. <a href="${esc(s.url)}" rel="noopener">Source file ↗</a></p>`)
      .join("");
    const hs = M.heights
      ? `<p><b>Structure heights</b>. ${esc(M.heights.credit)}, retrieved ${esc(M.heights.retrieved)}. <span class="city">${esc(M.heights.notice)}</span> ${esc(M.heights.terms)} ${esc(M.heights.rule)} ${fmt(M.heights.matched)} structures matched (${M.heights.rate}%), ${fmt(M.heights.with_height)} with a positive height. The City does not state the unit; values are read as feet. <a href="${esc(M.heights.url)}" rel="noopener">City layer ↗</a></p>`
      : "<p><b>Structure heights</b>. Not used in this build. Every structure is shown without a height.</p>";
    $("sources").innerHTML =
      src + hs +
      `<p>Assessor fields shown: ${esc(M.assessor_fields.join(", "))}. The table holds no owner names, values or sales.</p>` +
      `<p>Coordinates are ${esc(M.crs)} ${esc(M.unit)} from a local origin, rounded to the nearest foot for drawing. Areas come from the tables, not from the drawing. Structure outlines date mostly from 2011 imagery, so newer buildings may be missing and removed ones may remain.</p>`;
    $("credit").textContent = "Parcels and structures: MassGIS" + (M.heights ? ` · Heights: ${M.heights.notice}` : "");
    const lg = $("legend");
    lg.textContent = "";
    const item = (color, label) => {
      const s = document.createElement("span"), i = document.createElement("i");
      i.style.background = color;
      s.append(i, label);
      lg.append(s);
    };
    if (M.heights) {
      const l = document.createElement("label"), box = document.createElement("input");
      box.type = "checkbox";
      box.checked = true;
      box.id = "heights";
      box.onchange = () => {
        showHeights = box.checked;
        schedule();
      };
      l.append(box, "City heights");
      lg.append(l);
      item(FLAT, "No height");
      RAMP.forEach(([at, col], j) => item(col, j + 1 < RAMP.length ? `${at}–${RAMP[j + 1][0]} ft` : `${at}+ ft`));
    } else item(FLAT, "Structure");
    item(PARCEL.FEE, "Parcel");
    item(PARCEL.ROW, "Right of way");
    item(PARCEL.WATER, "Water");
  }

  async function main() {
    if (!window.MEDFORD_MAP || !L) throw Error("The map data did not load.");
    const data = await unpack(window.MEDFORD_MAP);
    M = data.meta;
    P = data.p.map((p) => ((p[9] = L.decode(p[9])), p));
    B = data.b.map((b) => ((b[7] = L.decode(b[7])), b));
    line = L.decode(data.line);
    list = L.entries(P, B);
    buildPaths();
    buildGrid();
    text();
    controls();
    resize();
    fit();
    const sel = L.fromHash(location.hash, P, B);
    if (sel) select(sel, true);
    frame();
    $("loading").remove();
    document.documentElement.dataset.parcels = String(P.length);
    document.documentElement.dataset.structures = String(B.length);
  }
  main().catch((err) => {
    $("loading").textContent = "The map could not start: " + err.message;
    document.documentElement.dataset.error = err.message;
  });
})();
