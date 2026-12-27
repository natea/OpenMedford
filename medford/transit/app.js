// Medford transit page. Reads window.TRANSIT from data.js (python3 -m layers.transit_page --city medford).
// No requests. Coordinates are whole local feet on the city grid: east, north.
(() => {
  "use strict";
  const D = window.TRANSIT;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const fmt = (n) => Number(n).toLocaleString("en-US");
  const BUS_INK = "#8a6500";       // bus paths: the feed's yellow is too pale on paper, so a darker gold
  const GRADE_UNDER = 7;           // MassGIS GRADE 7: underground subway

  // Rings: [x0, y0, dx, dy, ...] to [[x, y], ...]
  const undelta = (a) => { const out = []; let x = 0, y = 0; for (let i = 0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; out.push([x, y]); } return out; };
  const boundary = D.boundary.map(undelta);
  const parcels = D.parcels.map(undelta);
  const rail = D.rail.map((r) => ({ ...r, shapes: r.shapes.map((s) => ({ ...s, pts: undelta(s.line) })) }));
  const bus = D.bus.map((r) => ({ ...r, patterns: r.patterns.map((p) => ({ ...p, pts: undelta(p.line) })) }));
  const stopById = Object.fromEntries(D.stops.map((s) => [s.id, s]));

  // Town extent
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const ring of boundary) for (const [x, y] of ring) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }

  const canvas = $("map"), ctx = canvas.getContext("2d");
  const view = { cx: (minX + maxX) / 2, cy: (minY + maxY) / 2, scale: 0.03 };  // pixels per foot
  const state = { parcels: true, rail: true, stations: true, bus: true, stops: false, route: "", picked: null };
  let W = 0, H = 0, dpr = 1;

  // Fit the town into the part of the map the legend, buttons and source bar leave free.
  function fit() {
    const narrow = W < 560;
    const legend = $("legend").getBoundingClientRect().height || 0;
    const pad = narrow ? { top: 44, bottom: legend + 44, left: 12, right: 54 } : { top: 24, bottom: 44, left: 24, right: 70 };
    const w = W - pad.left - pad.right, h = H - pad.top - pad.bottom;
    view.scale = Math.min(w / (maxX - minX), h / (maxY - minY));
    // Centre of the free area, in world feet.
    view.cx = (minX + maxX) / 2 - (pad.left - pad.right) / 2 / view.scale;
    view.cy = (minY + maxY) / 2 + (pad.top - pad.bottom) / 2 / view.scale;
    draw();
  }
  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = window.devicePixelRatio || 1; W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  }
  const sx = (x) => W / 2 + (x - view.cx) * view.scale;
  const sy = (y) => H / 2 - (y - view.cy) * view.scale;
  const wx = (px) => view.cx + (px - W / 2) / view.scale;
  const wy = (py) => view.cy - (py - H / 2) / view.scale;

  function path(pts, close) {
    ctx.moveTo(sx(pts[0][0]), sy(pts[0][1]));
    for (let i = 1; i < pts.length; i++) ctx.lineTo(sx(pts[i][0]), sy(pts[i][1]));
    if (close) ctx.closePath();
  }
  function strokeLine(pts, color, width, dash, halo) {
    if (halo) { ctx.beginPath(); path(pts); ctx.setLineDash([]); ctx.strokeStyle = halo; ctx.lineWidth = width + 3; ctx.stroke(); }
    ctx.beginPath(); path(pts); ctx.setLineDash(dash || []); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
    ctx.setLineDash([]);
  }
  // Split a rail shape into runs of underground (dashed) and other grades.
  function runs(shape) {
    const g = shape.grade, pts = shape.pts;
    if (!g) return [{ under: false, pts }];
    const out = []; let cur = null;
    for (let i = 0; i < pts.length; i++) {
      const under = g[i] === GRADE_UNDER;
      if (!cur || cur.under !== under) { if (cur) cur.pts.push(pts[i]); cur = { under, pts: cur ? [cur.pts[cur.pts.length - 1], pts[i]] : [pts[i]] }; out.push(cur); }
      else cur.pts.push(pts[i]);
    }
    return out.filter((r) => r.pts.length > 1);
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineJoin = "round"; ctx.lineCap = "round";
    // Outside the town, lightly shaded
    ctx.fillStyle = "#e3e5da"; ctx.fillRect(0, 0, W, H);
    ctx.beginPath(); for (const ring of boundary) path(ring, true);
    ctx.fillStyle = "#fbf8ee"; ctx.fill("evenodd");
    if (state.parcels && view.scale > 0.02) {
      ctx.beginPath(); for (const ring of parcels) path(ring, true);
      ctx.strokeStyle = view.scale > 0.15 ? "#cdbf9f" : "#ddd2b8"; ctx.lineWidth = view.scale > 0.15 ? 0.8 : 0.4; ctx.stroke();
    }
    ctx.beginPath(); for (const ring of boundary) path(ring, true);
    ctx.strokeStyle = "#1f3b3a"; ctx.lineWidth = 2; ctx.setLineDash([7, 4]); ctx.stroke(); ctx.setLineDash([]);

    const picked = state.picked;
    if (state.bus) {
      for (const r of bus) {
        const on = state.route === r.id || (picked && picked.type === "bus" && picked.id === r.id);
        if (state.route && !on) continue;
        for (const p of r.patterns) {
          if (p.typicality !== "typical" && !on) continue;
          strokeLine(p.pts, on ? "#5c3f00" : BUS_INK, on ? 3.5 : 1.6, p.typicality === "typical" ? null : [5, 4], on ? "#fffdf7" : null);
        }
      }
    }
    if (state.stops && state.bus) {
      for (const s of D.stops) {
        if (state.route && !s.routes.includes(state.route)) continue;
        const on = picked && picked.type === "stop" && picked.id === s.id;
        ctx.beginPath(); ctx.arc(sx(s.point[0]), sy(s.point[1]), on ? 6 : 3.2, 0, 7);
        ctx.fillStyle = on ? "#c4521f" : "#fffdf7"; ctx.fill(); ctx.strokeStyle = "#5c3f00"; ctx.lineWidth = 1.3; ctx.stroke();
      }
    }
    if (state.rail) {
      // Commuter rail first, so a subway line in the same corridor (the Green Line beside the Lowell Line) stays on top.
      for (const r of [...rail].sort((a, b) => b.type - a.type)) {
        const on = picked && picked.type === "rail" && picked.id === r.id;
        for (const s of r.shapes) for (const run of runs(s)) {
          strokeLine(run.pts, r.color, on ? 7 : 4.5, run.under ? [8, 6] : null, on ? "#fffdf7" : "#fffdf7");
        }
      }
    }
    if (state.stations) {
      ctx.font = "600 12px system-ui, sans-serif";
      for (const s of D.stations) {
        const on = picked && picked.type === "station" && picked.id === s.id;
        const x = sx(s.point[0]), y = sy(s.point[1]);
        ctx.beginPath(); ctx.arc(x, y, on ? 9 : 6.5, 0, 7);
        ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = on ? 3.5 : 2.5; ctx.strokeStyle = "#1f3b3a"; ctx.stroke();
        const label = s.name;
        ctx.lineWidth = 4; ctx.strokeStyle = "#fffdf7"; ctx.strokeText(label, x + 11, y + 4);
        ctx.fillStyle = "#1f3b3a"; ctx.fillText(label, x + 11, y + 4);
      }
    }
    scaleBar();
  }

  function scaleBar() {
    const target = 110 / view.scale;  // feet across ~110 px
    const steps = [50, 100, 200, 500, 1000, 2000, 2640, 5280, 10560];
    let ft = steps[0]; for (const s of steps) if (s <= target) ft = s;
    const label = ft >= 5280 ? `${ft / 5280} mi` : ft === 2640 ? "½ mi" : `${fmt(ft)} ft`;
    const el = $("scale"); el.querySelector("span").textContent = label; el.querySelector("b").style.width = `${Math.round(ft * view.scale)}px`;
  }

  // Picking
  function segDist(p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1;
    const k = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l));
    return Math.hypot(a[0] + k * dx - p[0], a[1] + k * dy - p[1]);
  }
  function lineDist(p, pts) { let best = Infinity; for (let i = 1; i < pts.length; i++) best = Math.min(best, segDist(p, pts[i - 1], pts[i])); return best; }
  function pick(px, py) {
    const p = [wx(px), wy(py)], tol = 9 / view.scale;
    if (state.stations) for (const s of D.stations) if (Math.hypot(s.point[0] - p[0], s.point[1] - p[1]) < tol * 1.3) return { type: "station", id: s.id };
    if (state.stops && state.bus) {
      let best = null, bd = tol;
      for (const s of D.stops) { if (state.route && !s.routes.includes(state.route)) continue; const d = Math.hypot(s.point[0] - p[0], s.point[1] - p[1]); if (d < bd) { bd = d; best = s; } }
      if (best) return { type: "stop", id: best.id };
    }
    if (state.rail) for (const r of rail) for (const s of r.shapes) if (lineDist(p, s.pts) < tol) return { type: "rail", id: r.id };
    if (state.bus) {
      let best = null, bd = tol * 0.8;
      for (const r of bus) {
        if (state.route && state.route !== r.id) continue;
        for (const pt of r.patterns) { if (pt.typicality !== "typical" && state.route !== r.id) continue; const d = lineDist(p, pt.pts); if (d < bd) { bd = d; best = r; } }
      }
      if (best) return { type: "bus", id: best.id };
    }
    return null;
  }

  const row = (k, v) => `<div class="row"><span>${esc(k)}</span><b>${v}</b></div>`;
  const feed = D.meta.feed;
  const feedRows = () => row("Publisher", esc(feed.publisher)) + row("Edition", esc(feed.feed_version)) +
    row("Feed covers", `${esc(feed.start)} to ${esc(feed.end)}`);
  const approxRow = () => row("Alignment", `<span class="tag approx">approximate</span>`) +
    `<p class="note">${esc(feed.alignment.replace(/^approximate: /, ""))}.</p>`;
  function boundaryText(s) {
    const where = s.inside ? "inside" : `outside, in ${esc(s.town)}`;
    return `${where}, ${s.line_m} m from the town line`;
  }

  // A station with any point outside the town polygon sits on the town line. Say so from the data.
  function straddles(s) {
    const node = D.massgis_nodes.find((n) => n.name.toLowerCase() === s.name.toLowerCase());
    const out = s.parts.filter((c) => !c.inside);
    return (out.length || !s.inside || (node && !node.inside)) ? { node, out } : null;
  }
  function edgeNote(s) {
    const e = straddles(s);
    if (!e) return "";
    const ins = [s, ...s.parts].filter((c) => c.inside).map((c) => c.line_m);
    const outs = e.out.map((c) => `the ${esc(c.platform || c.name)} ${c.kind === "2" ? "entrance" : "platform"} falls in ${esc(c.town)}, ${c.line_m} m out`);
    if (e.node && !e.node.inside) outs.push(`the MassGIS station node falls in ${esc(e.node.town_polygon)}, ${e.node.distance_to_line_m} m out`);
    const town = (e.out[0] && e.out[0].town) || (e.node && e.node.town_polygon) || "the next town";
    return `<p class="note"><b>On the ${esc(D.meta.title)} and ${esc(town)} line.</b> ` +
      (ins.length ? `${ins.length} of its feed points fall inside the MassGIS ${esc(D.meta.title)} polygon, ${Math.min(...ins)} to ${Math.max(...ins)} m from the line. ` : "") +
      `${outs.join("; ").replace(/^t/, "T")}. The line is a cartographic product, so a few metres do not settle which city the station is in.</p>`;
  }

  function show(sel) {
    state.picked = sel;
    const box = $("details");
    if (!sel) { box.innerHTML = `<p class="note">Select a rail line, station, bus route or stop on the map.</p>`; draw(); return; }
    let html = "";
    if (sel.type === "rail") {
      const r = rail.find((x) => x.id === sel.id);
      const under = r.shapes.some((s) => s.grade && s.grade.includes(GRADE_UNDER));
      const graded = r.shapes.some((s) => s.grade);
      html = `<h2><span class="swatch" style="background:${esc(r.color)}"></span>${esc(r.name)}</h2>` + feedRows() + approxRow() +
        row("Shapes in use", `${r.shapes.length} on ${esc(feed.service_date)}`) +
        row("Grade", graded ? `MassGIS rapid transit, edition ${esc(D.meta.massgis.edition)}` : "not in the MassGIS rapid transit layer") +
        (under ? `<p class="note">Dashed where the MassGIS layer marks the line underground (grade 7). That part lies outside Medford, inside the 800 ft drawing margin.</p>` : "") +
        (graded ? "" : `<p class="note">Commuter rail is not in the MassGIS rapid transit layer, so its grade is not mapped here. It is drawn at the surface.</p>`);
    } else if (sel.type === "station") {
      const s = D.stations.find((x) => x.id === sel.id);
      const routes = s.routes.map((id) => rail.find((r) => r.id === id)).map((r) => `<span class="tag" style="background:${esc(r.color)};color:#fff">${esc(r.name)}</span>`).join(" ");
      html = `<h2>${esc(s.name)}</h2><p>${routes}</p>` + row("Stop id", esc(s.id)) + row("Station point", boundaryText(s));
      const edge = edgeNote(s);
      if (edge) html += edge;
      html += `<p class="note">Platforms and entrances in the feed:</p>` + s.parts.map((c) =>
        row(c.platform || c.name, `${c.kind === "2" ? "entrance" : "platform"}, ${c.inside ? "inside" : "outside, in " + esc(c.town)}, ${c.line_m} m`)).join("") +
        `<p class="note">Station point: the mean of its stops on the drawn shapes, up to ${s.max_snap_ft} ft from the shape. Approximate.</p>` + feedRows();
    } else if (sel.type === "bus") {
      const r = bus.find((x) => x.id === sel.id);
      html = `<h2>Route ${esc(r.name)}</h2><p>${esc(r.long_name)}</p>` + feedRows() + approxRow() +
        r.patterns.map((p) => `<div class="row"><span>${esc(p.name)}</span><b>${esc(p.typicality)}${p.when ? ", " + esc(p.when) : ""}<br><small>${esc(p.days.join(" "))} · ${p.stops.length} stops in Medford</small></b></div>`).join("");
    } else if (sel.type === "stop") {
      const s = stopById[sel.id];
      html = `<h2>${esc(s.name)}</h2>` + row("Stop id", esc(s.id)) + row("Routes", s.routes.map(esc).join(", ")) + feedRows() +
        `<p class="note">Stop position as published in the feed. A stop listed here is in the schedule; that does not say a bus serves it on a given day.</p>`;
    }
    box.innerHTML = html;
    draw();
  }

  function centreOn(x, y, scale) { view.cx = x; view.cy = y; if (scale) view.scale = scale; draw(); }

  // Panel
  function fillPanel() {
    const sel = $("route");
    for (const r of bus) { const o = document.createElement("option"); o.value = r.id; o.textContent = `${r.name}: ${r.long_name}`; sel.append(o); }
    sel.addEventListener("change", () => { state.route = sel.value; if (sel.value) { state.bus = true; $("showBus").checked = true; show({ type: "bus", id: sel.value }); } else show(null); });
    const list = $("stations");
    for (const s of D.stations) {
      const li = document.createElement("li"), b = document.createElement("button");
      const lines = s.routes.map((id) => rail.find((r) => r.id === id).name).join(", ");
      const e = straddles(s);
      b.innerHTML = `${esc(s.name)}<small>${esc(lines)}${e ? " · on the town line" : ""}</small>`;
      b.addEventListener("click", () => { centreOn(s.point[0], s.point[1], Math.max(view.scale, 0.25)); show({ type: "station", id: s.id }); });
      li.append(b); list.append(li);
    }
    const c = D.meta.check;
    $("counts").innerHTML =
      row("Stations tagged Medford in the feed", c.stations.published) + row("Stations drawn", c.stations.drawn) +
      row("Bus routes stopping in Medford", bus.length) +
      row("Bus stops tagged Medford", c.bus.published) + row("Bus stops drawn (inside the town line)", c.bus.drawn) +
      row("In both lists", c.bus.in_both) +
      (c.v3 ? row("Live API check of the rail stations", c.v3.matches_drawn_stations ? "same four" : "differs") : "") +
      `<p class="note">The published stop list is the schedule feed's stop records tagged municipality = Medford. Drawn stops are those inside the MassGIS town line. The two lists agree record for record.</p>`;
    const m = D.meta, b = m.boundary, p = m.parcels;
    $("sources").innerHTML =
      `<p><b>Rail and bus:</b> ${esc(feed.publisher)}, schedule feed (GTFS) <a href="${esc(feed.url)}">MBTA_GTFS.zip</a>, edition ${esc(feed.feed_version)}, SHA-256 ${esc(feed.sha256.slice(0, 12))}…. Shapes in use on ${esc(feed.service_date)}. ${esc(m.shapes_meaning)}</p>` +
      `<p><b>Bus routes:</b> ${esc(m.bus_meaning)}</p>` +
      `<p><b>Rail grade:</b> MassGIS MBTA rapid transit (MBTA_ARC), edition ${esc(m.massgis.edition)}. Commuter rail is not in that layer.</p>` +
      `<p><b>Town line:</b> ${esc(b.publisher)}, ${esc(b.layer)}, members dated ${esc(b.edition)}, retrieved ${esc(b.retrieved)}. ${esc(b.license)}. Lines are clipped to it plus ${fmt(b.margin_ft)} ft.</p>` +
      `<p><b>Parcel lines:</b> ${esc(p.title)}, ${fmt(p.count)} parcels, simplified to ${p.simplify_ft} ft for drawing. ${esc(p.credit)}</p>` +
      `<p><b>Not shown:</b> trips, times and live positions; Green Line B and C trains, which reach Medford/Tufts only on atypical early morning patterns; bus detours and rail replacement shuttles.</p>` +
      `<p>Layer files: ${Object.values(m.files).map((f) => esc(f.path)).join(", ")}.</p>`;
    $("credit").textContent = `${feed.publisher} schedule feed, ${feed.feed_version.split(",")[0]} · MassGIS town line and parcels · approximate paths`;
    $("legend").innerHTML = rail.map((r) => `<span><i style="background:${esc(r.color)}"></i>${esc(r.name)}</span>`).join("") +
      `<span><i style="background:${BUS_INK}"></i>Bus route, usual pattern</span>` +
      `<span><i class="dash"></i>Underground (MassGIS)</span>` +
      `<span><i class="dot"></i>Station</span>` +
      `<span><i style="background:transparent;border-top:2px dashed #1f3b3a;height:0"></i>Town line</span>`;
    for (const [id, key] of [["showParcels", "parcels"], ["showRail", "rail"], ["showStations", "stations"], ["showBus", "bus"], ["showStops", "stops"]]) {
      $(id).checked = state[key];
      $(id).addEventListener("change", (e) => { state[key] = e.target.checked; draw(); });
    }
  }

  // Interaction: drag, wheel, pinch, keys
  const pointers = new Map(); let dragged = false, last = null, pinch = null;
  canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, [e.offsetX, e.offsetY]); dragged = false; last = [e.offsetX, e.offsetY]; canvas.classList.add("drag"); if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), s: view.scale }; } });
  canvas.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (pointers.size === 2 && pinch) { const [a, b] = [...pointers.values()]; view.scale = Math.max(0.005, Math.min(3, pinch.s * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch.d)); dragged = true; draw(); return; }
    const dx = e.offsetX - last[0], dy = e.offsetY - last[1];
    if (Math.abs(dx) + Math.abs(dy) > 2) dragged = true;
    view.cx -= dx / view.scale; view.cy += dy / view.scale; last = [e.offsetX, e.offsetY]; draw();
  });
  const up = (e) => { pointers.delete(e.pointerId); if (pointers.size < 2) pinch = null; if (!pointers.size) { canvas.classList.remove("drag"); if (!dragged) show(pick(e.offsetX, e.offsetY)); } else last = [...pointers.values()][0]; };
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  function zoomAt(f, px = W / 2, py = H / 2) {
    const x = wx(px), y = wy(py);
    view.scale = Math.max(0.005, Math.min(3, view.scale * f));
    view.cx = x - (px - W / 2) / view.scale; view.cy = y + (py - H / 2) / view.scale; draw();
  }
  canvas.addEventListener("wheel", (e) => { e.preventDefault(); zoomAt(Math.exp(-e.deltaY * 0.0015), e.offsetX, e.offsetY); }, { passive: false });
  canvas.addEventListener("keydown", (e) => {
    const step = 80 / view.scale, k = e.key;
    if (k === "+" || k === "=") zoomAt(1.4); else if (k === "-") zoomAt(1 / 1.4);
    else if (k === "ArrowLeft") { view.cx -= step; draw(); } else if (k === "ArrowRight") { view.cx += step; draw(); }
    else if (k === "ArrowUp") { view.cy += step; draw(); } else if (k === "ArrowDown") { view.cy -= step; draw(); }
    else if (k === "Escape") show(null); else return;
    e.preventDefault();
  });
  $("plus").addEventListener("click", () => zoomAt(1.5));
  $("minus").addEventListener("click", () => zoomAt(1 / 1.5));
  $("fit").addEventListener("click", fit);
  window.addEventListener("resize", () => { resize(); draw(); });

  fillPanel();
  resize();
  fit();
  // Links such as #station=place-balsq, #rail=Green-E or #route=94 open that feature.
  const m = /^#(station|rail|route)=([\w-]+)$/.exec(location.hash);
  if (m && m[1] === "station") {
    const s = D.stations.find((x) => x.id === m[2]);
    if (s) { centreOn(s.point[0], s.point[1], 0.25); show({ type: "station", id: s.id }); }
  } else if (m && m[1] === "rail" && rail.some((r) => r.id === m[2])) show({ type: "rail", id: m[2] });
  else if (m && m[1] === "route" && bus.some((r) => r.id === m[2])) { $("route").value = m[2]; state.route = m[2]; show({ type: "bus", id: m[2] }); }
})();
