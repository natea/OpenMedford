// UI: the control bar (place menu, Walk, Geometry toggle, City switch), the illustration banner, the
// legend, credits and status, the overview minimap and the inspector that reads a record on click.
// Writes only to the DOM; asks the shell to change mode or City set through ctx.
//
// Interface: createUI(ctx) -> {mode(), credits(), legend(), frame(), inspect(record)}
import {frameStats, parcelsAt} from "./geo.mjs";
import {SOURCES} from "./style.mjs";

// The parcel map, relative to medford/walk/ where the bundle runs.
const MAP = "../map/";
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);

export function createUI(ctx) {
  const {THREE, camera, state, data} = ctx;
  const ray = new THREE.Raycaster();

  function wire() {
    const m = data.manifest;
    const sel = $("#place");
    sel.innerHTML = `<option value="">Go to a place…</option>` +
      m.places.map(p => `<option value="${p.key}">${esc(p.name)}</option>`).join("");
    sel.addEventListener("change", () => {
      const p = m.places.find(q => q.key === sel.value);
      if (p) ctx.get("movement").goTo(p.point[0] / 10, p.point[1] / 10, 0);
      sel.value = "";
      sel.blur();
    });
    $("#mode").addEventListener("click", () => ctx.setMode(state.mode === "geometry" ? "illustrated" : "geometry"));
    $("#city").addEventListener("change", e => ctx.setCity(e.target.checked));
    const walk = $("#walk");
    if (walk) walk.addEventListener("click", () => {
      const mv = ctx.get("movement");
      mv.setWalking(!mv.walking());
      walk.blur();
    });
    ctx.on("walking", on => walk && walk.setAttribute("aria-pressed", String(on)));
    $("#info").addEventListener("click", e => {
      if (e.target.matches(".close")) $("#info").hidden = true;
    });
    ctx.on("pick", ({x, y}) => pick(x, y));
  }

  function mode() {
    const st = ctx.style();
    document.body.dataset.mode = st.name;
    $("#mode").setAttribute("aria-pressed", String(st.name === "geometry"));
    $("#mode").textContent = st.name === "geometry" ? "Geometry only: on" : "Geometry only: off";
    const banner = $("#illustration");
    banner.hidden = st.name !== "illustrated";
    banner.textContent = "Illustrated: the sky, light, surfaces, street widths, kerbs, wall colours, windows, posts and trees " +
      "are illustration, not records. The legend lists each one. Turn on Geometry only to see the records alone.";
    legend();
  }

  function credits() {
    const m = data.manifest;
    const city = state.city && m.city;
    $("#credits").innerHTML =
      `<span>Map data <a href="${m.osm.copyright_url}">${m.osm.attribution}</a>, ODbL, extract ${m.osm.extract_timestamp.slice(0, 10)}</span>` +
      `<span>Structures and parcels: MassGIS</span><span>Terrain: USGS 3DEP</span><span>Transit: MBTA feed, approximate</span>` +
      (city ? `<span class="notice">${m.city.notice}. Credit: ${m.city.credit}</span>` : `<span>City of Medford layers ${m.city ? "off" : "not in this build"}</span>`);
    $("#city").checked = !!city;
    $("#city").disabled = !m.city;
    $("#city-label").title = m.city ? m.city.notice : "This build has no City of Medford layer (--no-city).";
  }

  function legend() {
    const st = ctx.style();
    const seen = new Map();
    for (const p of st.passes) {
      if (p.source === "City" && !(state.city && data.manifest.city)) continue;
      if (!seen.has(p.source)) seen.set(p.source, []);
      seen.get(p.source).push(`<i style="background:${p.color}"></i>${p.layer.split(":")[1]}${p.illustration ? " *" : ""}`);
    }
    const rows = [`<li><b>${SOURCES.MassGIS}</b><span><i style="background:${st.building.wall || st.building.walls[0]}"></i>structure: a box to its City height` +
      `<i style="background:${st.building.slab};border:2px solid ${st.building.slabEdge}"></i>structure with no height mapped: ` +
      `a pale 1.5 ft marker with a dark outline. It is not a low building; its height is unknown.</span></li>`];
    if (state.city && data.manifest.city)
      rows.push(`<li><b>Bridges</b><span><i style="background:${st.name === "geometry" ? "#0d4f6b88" : "#8d8a84"};border:2px solid #0d4f6b"></i>` +
        `City bridge outline, drawn on the ground with a dark blue edge. The deck height is not mapped.</span></li>`);
    if (st.name === "illustrated")
      rows.push(`<li><b>Street section *</b><span>Near you: asphalt on OpenStreetMap street centerlines widened to their mapped width or a class ` +
        `default, City sidewalk and driveway outlines raised as paving, City paint lines, and stone kerbs where a City sidewalk edge ` +
        `faces a street. Medford maps no road edges or kerb lines, so both are drawn as illustration.</span></li>`);
    for (const [k, v] of seen) rows.push(`<li><b>${SOURCES[k]}</b><span>${v.join("")}</span></li>`);
    $("#legend-list").innerHTML = rows.join("") +
      (st.name === "illustrated" ? `<li class="note">* illustration: ${st.illustrations.join(", ")}.</li>` : "");
  }

  let statusAt = 0;
  function status(now) {
    if (now - statusAt < 500) return;
    statusAt = now;
    const n = ctx.get("buildings").count();
    const fs = frameStats(ctx.W.frameTimes.slice(-240));
    const loading = ctx.W.loading;
    $("#status").textContent = `${n.toLocaleString()} of ${data.manifest.counts.buildings.toLocaleString()} structures in view range` +
      (loading > 0 ? ` · loading ${loading} tiles` : "") + (fs.median ? ` · ${fs.median} ms a frame` : "");
  }

  // ---------- inspector ----------

  function showBuilding(rec) {
    const m = data.manifest;
    const h = rec.height !== null
      ? `${rec.height.toFixed(1)} ft<br><small>Basis: ${esc(m.city.heights.basis)}. Unit not stated by the City; read as feet.</small>`
      : `Height not recorded. Drawn as a ${(1.5).toFixed(1)} ft marker. No height is invented.`;
    // [gauntlet buildings] Illustrated fronts: what is drawn from the assessor record, and what is illustration.
    const drawn = rec.height === null && rec.drawnFrom
      ? `Height not recorded; drawn from ${rec.drawnFrom} storeys as illustration (MassGIS assessor, parcel ${esc(rec.front.loc)}).` : null;
    const assessor = rec.front ? `<dt>Assessor (rank 1 parcel ${esc(rec.front.loc)})</dt><dd>${esc(rec.front.style || "no style")}` +
      `${rec.front.stories ? ", " + rec.front.stories + " storeys" : ""}${rec.front.year ? ", built " + rec.front.year : ""}` +
      `${rec.front.use ? "; " + esc(rec.front.use) : ""}${rec.front.main ? "" : ". Not the largest structure on the parcel."}</dd>` : "";
    const illustrated = rec.illustration ? `<dt>Illustration</dt><dd>${esc(rec.illustration)}</dd>` : "";
    $("#info").innerHTML = `<h2>Structure ${esc(rec.struct)}</h2><dl>
      <dt>Snapshot and row</dt><dd>${esc(m.snapshot)}, row ${rec.row}</dd>
      <dt>Outline</dt><dd>${esc(rec.type)}, traced from ${esc(rec.imagery || "imagery not stated")} (${esc(rec.imageryDate || "no year")})</dd>
      <dt>Height</dt><dd>${drawn || h}</dd>${assessor}${illustrated}</dl>
      <p class="links"><a href="${MAP}#struct=${encodeURIComponent(rec.struct)}">Open in the parcel map</a></p>
      <p class="small">Outline: MassGIS Building Structures. The imagery year is when the picture was taken, not when the building was built.</p>`;
    $("#info").hidden = false;
  }

  function showGround(x, y, ground) {
    const parts = parcelsAt({p: ground.userData.parcels || []}, x * 10, y * 10);
    const lots = parts.map(p => `<li><b>${esc(p[0])}</b>${p[1] ? " · " + esc(p[1]) : ""}${p[2] ? " · " + esc(p[2]) : ""}` +
      ` <a href="${MAP}#lot=${encodeURIComponent(p[0])}">Open in the parcel map</a></li>`);
    $("#info").innerHTML = `<h2>Ground</h2><dl><dt>Point</dt><dd>${x.toFixed(1)} ft east, ${y.toFixed(1)} ft north of the Medford origin;
      ground ${data.terrain.surface(x, y).toFixed(1)} ft NAVD88 (USGS 3DEP)</dd>
      <dt>Parcel LOC_ID</dt><dd>${lots.length ? `<ul>${lots.join("")}</ul>` : "No MassGIS parcel here (street, water or outside the town)."}</dd></dl>
      <p class="small">Parcel lines are for planning, not legal or surveyed boundaries.</p>`;
    $("#info").hidden = false;
  }

  function pick(cx, cy) {
    const el = ctx.renderer.domElement, r = el.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), camera);
    const hit = ray.intersectObjects(ctx.world.children, true)[0];
    if (!hit) return ($("#info").hidden = true);
    const u = hit.object.userData;
    if (u.kind === "structures") {
      let lo = 0, hi = u.starts.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        u.starts[mid] <= hit.faceIndex ? (lo = mid) : (hi = mid - 1);
      }
      ctx.W.selected = u.records[lo];
      showBuilding(u.records[lo]);
    } else if (u.kind === "ground") {
      ctx.W.selected = {ground: [hit.point.x, -hit.point.z]};
      showGround(hit.point.x, -hit.point.z, hit.object);
    } else if (u.kind === "station") {
      $("#info").innerHTML = `<h2>${esc(u.station.name)} station</h2><p>MBTA schedule feed station point, approximate. Routes: ${esc(u.station.routes.join(", "))}.</p>`;
      $("#info").hidden = false;
    }
  }

  // ---------- overview minimap ----------

  let overviewAt = "", box = null;
  function overview() {
    const c = $("#overview");
    if (!c || !data.boundary || c.offsetWidth === 0) return;
    const x = camera.position.x, y = -camera.position.z;
    const key = Math.round(x / 4) + "," + Math.round(y / 4) + "," + Math.round(state.heading / 3) + "," + c.offsetWidth;
    if (key === overviewAt) return;
    overviewAt = key;
    const px = c.offsetWidth * Math.min(devicePixelRatio, 2);
    if (c.width !== px) c.width = c.height = px;
    const g = c.getContext("2d");
    if (!box) {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const r of data.boundary)
        for (let k = 0; k < r.length; k += 2) {
          x0 = Math.min(x0, r[k]); x1 = Math.max(x1, r[k]); y0 = Math.min(y0, r[k + 1]); y1 = Math.max(y1, r[k + 1]);
        }
      box = [x0 / 10, y0 / 10, x1 / 10, y1 / 10];
    }
    const [bx0, by0, bx1, by1] = box;
    const pad = px * 0.06, sc = (px - 2 * pad) / Math.max(bx1 - bx0, by1 - by0);
    const ox = pad + ((px - 2 * pad) - (bx1 - bx0) * sc) / 2, oy = pad + ((px - 2 * pad) - (by1 - by0) * sc) / 2;
    const P = (ex, ny) => [ox + (ex - bx0) * sc, px - oy - (ny - by0) * sc];
    g.clearRect(0, 0, px, px);
    g.beginPath();
    for (const r of data.boundary) {
      for (let k = 0; k < r.length; k += 2) g[k ? "lineTo" : "moveTo"](...P(r[k] / 10, r[k + 1] / 10));
      g.closePath();
    }
    g.fillStyle = "#f3efe3";
    g.fill("evenodd");
    g.lineWidth = px / 120;
    g.strokeStyle = "#c8571a";
    g.stroke();
    g.fillStyle = "#263752";
    for (const p of data.manifest.places) {
      const [qx, qy] = P(p.point[0] / 10, p.point[1] / 10);
      g.fillRect(qx - px / 140, qy - px / 140, px / 70, px / 70);
    }
    const [cx, cy] = P(x, y), h = (state.heading * Math.PI) / 180, r = px / 9;
    g.beginPath();
    g.moveTo(cx, cy);
    g.arc(cx, cy, r, h - Math.PI / 2 - 0.5, h - Math.PI / 2 + 0.5);
    g.closePath();
    g.fillStyle = "#176e7b66";
    g.fill();
    g.beginPath();
    g.arc(cx, cy, px / 40, 0, Math.PI * 2);
    g.fillStyle = "#176e7b";
    g.fill();
    g.lineWidth = px / 100;
    g.strokeStyle = "#fff";
    g.stroke();
  }

  return {
    wire,
    mode,
    credits,
    legend,
    pick,
    frame(dt, now) {
      overview();
      status(now);
    },
  };
}
