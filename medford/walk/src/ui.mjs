// UI: the control surface, after the Cambridge walk (walk.html, viewer/walk.js). Floating cards over a
// full-bleed scene: a search box that shows the current street and finds streets, places and
// addresses; a Places menu; the Illustrated and Geometry toggle; a Display menu (City switch, pace,
// mouse capture, switches other modules add, what is illustration, the legend); the inspector; the
// round minimap; the walk bar (turn round, step back, Walk, step ahead, look along the street, Faster);
// the Turn menu for the junctions ahead; notices; the always-visible attribution; and a cover that
// holds until the first view has finished building, then fades.
// Writes only to the DOM; moves the walker through the movement module and asks the shell to change
// mode or City set through ctx.
//
// Interface: createUI(ctx) -> {wire(), mode(), credits(), legend(), pick(x, y), frame(dt, now),
//   addSwitch({id, label, title, checked, onChange}) -> input, notice(text, ms)}
import {frameStats, parcelsAt, tileKey, tileOf} from "./geo.mjs";
import {SOURCES} from "./style.mjs";
import {createMinimap} from "./minimap.mjs";
import {createSearch} from "./search.mjs";
import {turnLabel} from "../../../viewer/walking.mjs";

// The parcel map, relative to medford/walk/ where the bundle runs.
const MAP = "../map/";
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);

export function createUI(ctx) {
  const {THREE, camera, state, data} = ctx;
  const ray = new THREE.Raycaster();
  const mv = () => ctx.get("movement");
  let minimap = null, search = null;

  // ---------- notices ----------

  let noticeTimer = 0;
  function notice(text, ms = 3200) {
    const n = $("#notice");
    n.textContent = text;
    n.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => (n.hidden = true), ms);
  }

  // ---------- menus ----------

  function closeMenus(except) {
    for (const d of [$("#views"), $("#display")]) if (d !== except) d.open = false;
    if (except !== "search") $("#results").replaceChildren();
  }

  function wirePlaces() {
    const m = data.manifest;
    const sel = $("#place");
    sel.innerHTML = `<option value="">Go to a place…</option>` +
      m.places.map(p => `<option value="${p.key}">${esc(p.name)}</option>`).join("");
    const go = key => {
      const p = m.places.find(q => q.key === key);
      if (!p) return;
      mv().goPlace(p.point[0] / 10, p.point[1] / 10, key === m.start.place ? m.start.heading_deg || 0 : 0);
      closeMenus();
      hideInfo();
    };
    sel.addEventListener("change", () => {
      go(sel.value);
      sel.value = "";
      sel.blur();
    });
    $("#placeList").replaceChildren(...m.places.map(p => {
      const b = document.createElement("button");
      b.type = "button";
      b.innerHTML = `${esc(p.name)} <span aria-hidden="true">→</span>`;
      b.addEventListener("click", () => go(p.key));
      return b;
    }));
  }

  function wireSearch() {
    search = createSearch(ctx);
    const q = $("#search"), list = $("#results");
    let items = [], active = -1, ask = 0;
    const show = () => {
      if (document.activeElement !== q) q.value = mv().street() || "";
    };
    ctx.on("street", show);
    function render() {
      list.replaceChildren(...items.map((it, k) => {
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("role", "option");
        b.setAttribute("aria-selected", String(k === active));
        b.innerHTML = `<span>${esc(it.name)}</span><small>${it.kind}</small>`;
        b.addEventListener("pointerdown", e => e.preventDefault());
        b.addEventListener("click", () => choose(it));
        return b;
      }));
      if (!items.length && q.value.trim().length > 1) {
        const p = document.createElement("p");
        p.textContent = "No Medford street, place or address matches.";
        list.replaceChildren(p);
      }
    }
    function choose(it) {
      q.blur();
      list.replaceChildren();
      if (it.kind === "Address") {
        mv().goAddress(it.x, it.y);
        showAddress(it);
      } else if (it.kind === "Place") {
        mv().goPlace(it.x, it.y, 0);
        hideInfo();
      } else {
        mv().goStreet(it.x, it.y);
        hideInfo();
      }
      show();
    }
    q.addEventListener("focus", () => {
      closeMenus("search");
      mv().setWalking(false);
      search.warm();
      q.select();
    });
    q.addEventListener("blur", () => {
      setTimeout(() => {
        if (document.activeElement !== q) {
          list.replaceChildren();
          show();
        }
      }, 120);
    });
    q.addEventListener("input", async () => {
      const mine = ++ask;
      const found = await search.find(q.value);
      if (mine !== ask) return;
      items = found;
      active = items.length ? 0 : -1;
      render();
    });
    q.addEventListener("keydown", e => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!items.length) return;
        active = (active + (e.key === "ArrowDown" ? 1 : items.length - 1)) % items.length;
        render();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (items[active]) choose(items[active]);
      } else if (e.key === "Escape") {
        q.value = "";
        list.replaceChildren();
        q.blur();
        ctx.renderer.domElement.focus({preventScroll: true});
      }
    });
    show();
  }

  function wireDisplay() {
    $("#city").addEventListener("change", e => ctx.setCity(e.target.checked));
    const stroll = $("#stroll");
    stroll.checked = mv().pace() === "stroll";
    stroll.addEventListener("change", () => mv().setPace(stroll.checked ? "stroll" : 1));
    $("#capture").addEventListener("change", e => mv().setCapture(e.target.checked));
    for (const d of [$("#views"), $("#display")]) {
      d.addEventListener("toggle", () => {
        if (!d.open) return;
        closeMenus(d);
        mv().setWalking(false);
        closeTurns();
      });
    }
    addEventListener("pointerdown", e => {
      for (const d of [$("#views"), $("#display")]) if (d.open && !d.contains(e.target)) d.open = false;
    });
  }

  // Other modules add their own Display switches here (README.md, "Modules").
  function addSwitch({id, label, title, checked = true, onChange}) {
    const l = document.createElement("label");
    if (title) l.title = title;
    const i = document.createElement("input");
    i.type = "checkbox";
    if (id) i.id = id;
    i.checked = checked;
    if (onChange) i.addEventListener("change", () => onChange(i.checked));
    l.append(i, " " + label);
    $("#displaySwitches").append(l);
    return i;
  }

  // ---------- walk bar and turns ----------

  function wireNav() {
    const walk = $("#walk");
    walk.addEventListener("click", () => {
      closeTurns();
      mv().toggleWalk();
    });
    ctx.on("walking", on => {
      walk.classList.toggle("on", on);
      walk.setAttribute("aria-pressed", String(on));
      walk.innerHTML = on ? "Ⅱ&nbsp; Pause" : "▶&nbsp; Walk";
      if (on) closeMenus();
    });
    // A tap on − or + steps 28 ft, as in Cambridge; holding it walks on until released, as a phone has no keys.
    for (const [id, dir] of [["prev", -1], ["next", 1]]) {
      const b = $("#" + id);
      let timer = 0;
      const stop = () => {
        clearTimeout(timer);
        mv().hold(0);
      };
      b.addEventListener("pointerdown", e => {
        if (e.button) return;
        closeTurns();
        mv().stepBy(28 * dir);
        clearTimeout(timer);
        timer = setTimeout(() => mv().hold(dir), 350);
      });
      for (const ev of ["pointerup", "pointerleave", "pointercancel", "blur"]) b.addEventListener(ev, stop);
      b.addEventListener("contextmenu", e => e.preventDefault());
      b.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          mv().stepBy(28 * dir);
        }
      });
    }
    $("#reverse").addEventListener("click", () => {
      closeTurns();
      mv().reverse();
    });
    $("#center").addEventListener("click", () => mv().lookAhead());
    const showPace = p => {
      const speed = p === "stroll" ? "Stroll" : p + "×";
      $("#faster").textContent = (p === 4 ? "Reset" : "Faster") + " · " + speed;
      $("#faster").title = p === 4 ? "Reset speed · 1×" : "Walk faster · " + (p === "stroll" ? 2 : p * 2) + "×";
      $("#stroll").checked = p === "stroll";
    };
    $("#faster").addEventListener("click", () => mv().nextPace());
    ctx.on("pace", showPace);
    showPace(mv().pace());

    $("#nextTurn").addEventListener("click", () => {
      if (!$("#turns").hidden) return closeTurns();
      mv().setWalking(false);
      closeMenus();
      hideInfo();
      openTurns(mv().junctions(), 0);
    });
    $("#cancelTurn").addEventListener("click", () => mv().clearTurn());
    $("#goNow").addEventListener("click", () => mv().jumpTurn());
    ctx.on("turn", item => {
      $("#turnPlan").hidden = !item;
      if (item) {
        closeTurns();
        $("#direction").textContent = turnLabel(item) + " · " + Math.max(0, Math.ceil(item.distance)) + " ft";
      }
    });
    ctx.on("escape", () => {
      closeTurns();
      closeMenus();
      hideInfo();
    });
    ctx.on("notice", t => notice(t));
  }
  function closeTurns() {
    $("#turns").hidden = true;
    $("#nextTurn").setAttribute("aria-expanded", "false");
  }
  function openTurns(junctions, index) {
    const el = $("#turns");
    const options = junctions[index];
    $("#turnPlan").hidden = true;
    $("#nextTurn").setAttribute("aria-expanded", "true");
    el.hidden = false;
    const head = document.createElement("div");
    head.className = "turnHeading";
    head.textContent = options ? "Junction · " + Math.ceil(options[0].distance) + " ft ahead" : "No junction ahead within a mile";
    el.replaceChildren(head);
    const button = (label, click, holder = el) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.addEventListener("click", click);
      holder.append(b);
      return b;
    };
    for (const item of options || []) button(turnLabel(item), () => mv().chooseTurn(item));
    if (junctions.length > 1) {
      const browse = document.createElement("div");
      browse.className = "browse";
      if (index) button("‹ Earlier", () => openTurns(junctions, index - 1), browse);
      if (index < junctions.length - 1) button("Next junction ›", () => openTurns(junctions, index + 1), browse);
      el.append(browse);
    }
    if (!options) button("↶ Turn round", () => {
      closeTurns();
      mv().reverse();
    });
    el.scrollTop = 0;
    const first = el.querySelector("button");
    if (first) first.focus({preventScroll: true});
  }

  function wireMap() {
    const canvas = $("#overview");
    minimap = createMinimap(ctx, canvas);
    canvas.addEventListener("click", e => {
      const [x, y] = minimap.at(e.clientX, e.clientY);
      for (const p of data.manifest.places)
        if (Math.hypot(p.point[0] / 10 - x, p.point[1] / 10 - y) < 37) {
          mv().goPlace(p.point[0] / 10, p.point[1] / 10, 0);
          return hideInfo();
        }
      closeTurns();
      hideInfo();
      mv().goStreet(x, y);
    });
  }

  // The nearest named place, and the next one on a tour of the manifest's places.
  let near = null;
  function vicinity() {
    const m = data.manifest, s = mv().position();
    let best = null, d = Infinity;
    for (const p of m.places) {
      const e = Math.hypot(p.point[0] / 10 - s.x, p.point[1] / 10 - s.y);
      if (e < d) [best, d] = [p, e];
    }
    if (!best) return;
    const next = m.places[(m.places.indexOf(best) + (d < 1500 ? 1 : 0)) % m.places.length];
    const key = (d < 1500 ? best.key : "") + ">" + next.key;
    if (key === near) return;
    near = key;
    $("#vicinity").textContent = d < 1500 ? best.name : "";
    $("#nextPlace").innerHTML = esc(next.name) + " <span aria-hidden=\"true\">→</span>";
    $("#nextPlace").title = "Go to " + next.name;
    $("#nextPlace").onclick = () => {
      hideInfo();
      closeTurns();
      mv().goPlace(next.point[0] / 10, next.point[1] / 10, 0);
    };
    $("#placeBar").hidden = false;
  }

  function wire() {
    wirePlaces();
    wireSearch();
    wireDisplay();
    wireNav();
    wireMap();
    $("#art").addEventListener("click", () => ctx.setMode("illustrated"));
    $("#mode").addEventListener("click", () => ctx.setMode("geometry"));
    $("#info").addEventListener("click", e => {
      if (e.target.closest(".close")) hideInfo();
    });
    ctx.on("pick", ({x, y}) => pick(x, y));
    ctx.on("moved", () => {
      if (!$("#info").hidden && ctx.W.selected && !ctx.W.selected.keep) hideInfo();
    });
    const place = data.manifest.places.find(p => Math.hypot(p.point[0] / 10 - state.x, p.point[1] / 10 - state.y) < 400);
    $("#coverPlace").textContent = place ? "Opening " + place.name + "…" : "";
  }

  function mode() {
    const st = ctx.style();
    const geometry = st.name === "geometry";
    document.body.dataset.mode = st.name;
    $("#art").classList.toggle("on", !geometry);
    $("#art").setAttribute("aria-pressed", String(!geometry));
    $("#mode").classList.toggle("on", geometry);
    $("#mode").setAttribute("aria-pressed", String(geometry));
    $("#illustration").hidden = geometry;
    legend();
    hideInfo();
  }

  function credits() {
    const m = data.manifest;
    const city = state.city && m.city;
    $("#credits").innerHTML =
      `<span>Map data <a href="${m.osm.copyright_url}">${m.osm.attribution}</a>, ODbL</span>` +
      `<span class="more">Structures, parcels and addresses: MassGIS</span><span class="more">Terrain: USGS 3DEP</span><span class="more">Transit: MBTA, approximate</span>` +
      (city ? `<span class="notice">${m.city.notice}. Credit: ${m.city.credit}</span>` : `<span>City of Medford layers ${m.city ? "off" : "not in this build"}</span>`);
    $("#sources").textContent = "Sources: " + [...$("#credits").children].map(c => c.textContent).join(" · ");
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
    const rows = [`<li><b>${SOURCES.MassGIS}</b><span><i style="background:${st.building.wall || st.building.walls[0]}"></i>structure: drawn to its City height` +
      `<i style="background:${st.building.slab};border:2px solid ${st.building.slabEdge}"></i>structure with no height mapped: ` +
      `a pale low marker with a dark outline in Geometry. Its height is unknown.</span></li>`];
    if (state.city && data.manifest.city)
      rows.push(`<li><b>Bridges</b><span><i style="background:${st.name === "geometry" ? "#0d4f6b88" : "#8d8a84"};border:2px solid #0d4f6b"></i>` +
        `City bridge outline, drawn on the ground with a dark blue edge. The deck height is not mapped.</span></li>`);
    if (st.name === "illustrated")
      rows.push(`<li><b>Street section *</b><span>Near you: asphalt on OpenStreetMap street centerlines widened to their mapped width or a class ` +
        `default, City sidewalk and driveway outlines raised as paving, City paint lines, and stone kerbs where a City sidewalk edge ` +
        `faces a street. Medford maps no road edges or kerb lines, so both are drawn as illustration.</span></li>`);
    for (const [k, v] of seen) rows.push(`<li><b>${SOURCES[k]}</b><span>${v.join("")}</span></li>`);
    rows.push(`<li><b>Map</b><span>The round map shows MassGIS parcels and structures, OpenStreetMap street centrelines and the town line. ` +
      `It is drawn from records only.</span></li>`);
    $("#legend-list").innerHTML = rows.join("") +
      (st.name === "illustrated" ? `<li class="note">* illustration: ${st.illustrations.join(", ")}.</li>` : "");
  }

  let statusAt = 0;
  function status(now) {
    if (now - statusAt < 500 || !$("#display").open) return;
    statusAt = now;
    const n = ctx.get("buildings").count();
    const fs = frameStats(ctx.W.frameTimes.slice(-240));
    const loading = ctx.W.loading;
    $("#status").textContent = `${n.toLocaleString()} of ${data.manifest.counts.buildings.toLocaleString()} structures in view range` +
      (loading > 0 ? ` · loading ${loading} tiles` : "") + (fs.median ? ` · ${fs.median} ms a frame` : "");
  }

  // ---------- the cover: hold until the first view is built ----------

  let coverAt = 0, coverDone = false, turnAt = 0, vicinityAt = 0;
  function cover(now) {
    if (coverDone) return;
    const W = ctx.W;
    if (!coverAt) coverAt = now;
    const settled = W.ready && W.stats && W.stats().settled;
    if (!settled && now - coverAt < 15000) return;
    coverDone = true;
    const c = $("#cover");
    // Two frames on the finished view, then fade.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      c.classList.add("gone");
      setTimeout(() => (c.hidden = true), 500);
    }));
  }

  // ---------- inspector ----------

  const close = `<button type="button" class="close" aria-label="Close">×</button>`;
  function hideInfo() {
    $("#info").hidden = true;
    ctx.W.selected = null;
  }
  function showInfo(html) {
    $("#info").innerHTML = close + html;
    $("#info").hidden = false;
  }

  function showBuilding(rec) {
    const m = data.manifest;
    // Recorded height, or (Illustrated, buildings piece) the assessor storeys it is drawn from as illustration.
    const storeys = rec.drawnFrom || rec.storeys;
    let h;
    if (rec.height !== null && rec.height !== undefined)
      h = `${rec.height.toFixed(1)} ft<br><small>Basis: ${esc(m.city.heights.basis)}. Unit not stated by the City; read as feet.</small>`;
    else if (storeys && ctx.style().name === "illustrated")
      h = `<span class="illus">Height not recorded; drawn from ${storeys} storeys as illustration.</span>` +
        `<small>Storeys: MassGIS assessor record${rec.front ? ", parcel " + esc(rec.front.loc) : rec.storeysSource ? " " + esc(rec.storeysSource) : ""}. In Geometry it stays a low marker.</small>`;
    else h = "Height not recorded. Drawn as a low marker. No height is invented.";
    // [gauntlet buildings] Illustrated fronts: what is drawn from the assessor record, and what is illustration.
    const assessor = rec.front ? `<dt>Assessor (rank 1 parcel ${esc(rec.front.loc)})</dt><dd>${esc(rec.front.style || "no style")}` +
      `${rec.front.stories ? ", " + rec.front.stories + " storeys" : ""}${rec.front.year ? ", built " + rec.front.year : ""}` +
      `${rec.front.use ? "; " + esc(rec.front.use) : ""}${rec.front.main ? "" : ". Not the largest structure on the parcel."}</dd>` : "";
    const illustrated = rec.illustration ? `<dt>Illustration</dt><dd>${esc(rec.illustration)}</dd>` : "";
    // [gauntlet buildings] Title the card with the rank 1 parcel's assessor site address when there is one.
    showInfo(`<h2>${rec.address ? esc(rec.address) + `<small> · structure ${esc(rec.struct)}</small>` : "Structure " + esc(rec.struct)}</h2><dl>
      <dt>Snapshot and row</dt><dd>${esc(m.snapshot)}, row ${rec.row}</dd>
      <dt>Outline</dt><dd>${esc(rec.type)}, traced from ${esc(rec.imagery || "imagery not stated")} (${esc(rec.imageryDate || "no year")})</dd>
      <dt>Height</dt><dd>${h}</dd>${assessor}${illustrated}</dl>
      <p class="links"><a href="${MAP}#struct=${encodeURIComponent(rec.struct)}">Open in the parcel map</a></p>
      <p class="small">Outline: MassGIS Building Structures. The imagery year is when the picture was taken, not when the building was built.</p>`);
  }

  function showGround(x, y, parcels, illustration = null) {
    const parts = parcelsAt({p: parcels || []}, x * 10, y * 10);
    const lots = parts.map(p => `<li><b>${esc(p[0])}</b>${p[1] ? " · " + esc(p[1]) : ""}${p[2] ? " · " + esc(p[2]) : ""}` +
      ` <a href="${MAP}#lot=${encodeURIComponent(p[0])}">Open in the parcel map</a></li>`);
    showInfo(`<h2>Ground</h2><dl><dt>Point</dt><dd>${x.toFixed(1)} ft east, ${y.toFixed(1)} ft north of the Medford origin;
      ground ${data.terrain.surface(x, y).toFixed(1)} ft NAVD88 (USGS 3DEP)</dd>
      <dt>Parcel LOC_ID</dt><dd>${lots.length ? `<ul>${lots.join("")}</ul>` : "No MassGIS parcel here (street, water or outside the town)."}</dd></dl>
      <p class="small">Parcel lines are for planning, not legal or surveyed boundaries.</p>` +
      // [integration r1] A tap on an illustrated object (a lamp, a car, a person, paving) names it before the ground under it.
      (illustration ? `<p class="small illus">You tapped ${esc(illustration)}: illustration, not a record. The record below is the ground under it.</p>` : ""));
  }

  function showAddress(it) {
    ctx.W.selected = {address: it.name, loc: it.loc, keep: true};
    showInfo(`<h2>${esc(it.name)}</h2><dl>
      <dt>Parcel LOC_ID</dt><dd>${esc(it.loc)} <a href="${MAP}#lot=${encodeURIComponent(it.loc)}">Open in the parcel map</a></dd>
      <dt>Where</dt><dd>You face the MassGIS parcel label point, ${it.x.toFixed(0)} ft east and ${it.y.toFixed(0)} ft north of the Medford origin,
      from the nearest mapped street.</dd></dl>
      <p class="small">Site address from the MassGIS parcel and assessor tables. The label point is not a surveyed door; parcel lines are for planning only.</p>`);
    // The next move closes it, as with any other record.
    setTimeout(() => ctx.W.selected && (ctx.W.selected.keep = false), 600);
  }

  function pick(cx, cy) {
    const el = ctx.renderer.domElement, r = el.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), camera);
    const hit = ray.intersectObjects(ctx.world.children, true).find(h => h.object.visible !== false);
    closeMenus();
    if (!hit) return hideInfo();
    let o = hit.object, u = o.userData;
    // A record may sit on a parent group.
    while (!u.kind && o.parent && o.parent !== ctx.world) {
      o = o.parent;
      u = o.userData;
    }
    // [integration r1] Modules that own a kind of object describe it: inspect(hit) -> {selected, html}.
    for (const name of ["green", "life", "distance", "buildings"]) {
      const m = ctx.get(name), card = m && m.inspect && m.inspect(hit, o);
      if (card) {
        ctx.W.selected = card.selected;
        return showInfo(card.html);
      }
    }
    // Relief near the walker (bays, doors, stoops, porches, shopfronts) reads the structure it belongs to.
    const label = hit.object.userData.illustration || u.illustration;
    const relief = !u.kind && label && /window|door|stoop|porch|shopfront|bays/.test(label) && ctx.get("buildings").structureAt
      ? ctx.get("buildings").structureAt(hit.point.x, -hit.point.z) : null;
    if (relief) {
      ctx.W.selected = relief;
      return showBuilding(relief);
    }
    if (u.kind === "structures" && u.starts) {
      let lo = 0, hi = u.starts.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        u.starts[mid] <= hit.faceIndex ? (lo = mid) : (hi = mid - 1);
      }
      ctx.W.selected = u.records[lo];
      showBuilding(u.records[lo]);
    } else if (u.kind === "ground") {
      ctx.W.selected = {ground: [hit.point.x, -hit.point.z]};
      showGround(hit.point.x, -hit.point.z, u.parcels);
    } else if (u.kind === "station") {
      ctx.W.selected = {station: u.station.name};
      showInfo(`<h2>${esc(u.station.name)} station</h2><p>MBTA schedule feed station point, approximate. Routes: ${esc(u.station.routes.join(", "))}.</p>`);
    } else if (u.record && u.describe) {
      // Any module may describe its own objects: userData.describe() returns the card's HTML.
      ctx.W.selected = u.record;
      showInfo(u.describe());
    } else {
      // Anything else stands on a parcel or a street: read the ground under it.
      const x = hit.point.x, y = -hit.point.z;
      const tile = ctx.W.tiles.get(tileKey(...tileOf(x, y)));
      ctx.W.selected = {ground: [x, y]};
      showGround(x, y, tile && tile.data ? tile.data.p : [], label);
    }
  }

  return {
    wire,
    mode,
    credits,
    legend,
    pick,
    addSwitch,
    notice,
    frame(dt, now) {
      cover(now);
      const turn = mv().turn();
      if (turn && now - turnAt > 250) {
        turnAt = now;
        $("#direction").textContent = turnLabel(turn) + " · " + Math.max(0, Math.ceil(turn.distance)) + " ft";
      }
      if (minimap) minimap.draw();
      if (now - vicinityAt > 400) {
        vicinityAt = now;
        vicinity();
      }
      status(now);
    },
  };
}
