// For sale and for rent near the walker: a panel like the SeeClickFix one, and sign markers.
//
// Opt-in: closed on every load and never kept in the address or storage. Opening it asks this site
// once for its saved copy of RentCast's Medford listings (/api/listings, refreshed weekly by the
// Worker). The browser never asks RentCast, so walking costs no RentCast requests however far you go.
// While the panel is open and the Walk is in Illustrated mode, a sign marker stands at each listed
// address near the walker. Geometry mode draws none: a listing is a third-party advertisement, not a
// record, and the sign, its place on the lot and its wording are illustration.
import {SOURCE, ageDays, around, dates, describe, headline, isSnapshot, lookups, nearby, places} from "./listings.mjs";

export const LISTINGS_URL = "/api/listings";
/** A copy written by deploy/listings-seed.mjs, read only on this machine when the Worker is not there. */
const LOCAL_URL = "../../sources/medford/rentcast/snapshot.json";
export const SHOW_FT = 800; // listed within this distance of the walker
const SIGN_FT = 900; // signs stand within this distance
const MOVE_FT = 150; // signs are set out again after the walker moves this far
const MAX_SIGNS = 60;
const MAX_LINES = 4;
export const SIGN_NOTE = "sign marker at an address a RentCast listing names: the sign, its place on the lot and its wording are illustrated";

export const FLAG_NOTE = "flag over the point RentCast gives for a listed address, in the Rooftops view: the flag and its height are illustrated, and the point may not be on the building offered";

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"})[c]);
function el(kind, className, text) {
  const item = document.createElement(kind);
  if (className) item.className = className;
  if (text != null) item.textContent = text;
  return item;
}

/** Where a place lies relative to the way the walker faces, in degrees: 0 ahead, 90 on the right. */
export const relative = (dx, dy, heading) => (((Math.atan2(dx, dy) * 180) / Math.PI - heading + 540) % 360) - 180;
export function side(ft, rel) {
  if (ft < 40) return "Right here";
  const a = Math.abs(rel);
  return a <= 35 ? "Ahead" : a >= 145 ? "Behind" : rel > 0 ? "On your right" : "On your left";
}
const feet = ft => (ft < 1000 ? Math.round(ft / 10) * 10 + " ft" : (ft / 5280).toFixed(1) + " mi");

/** The lines of one place, cheapest first, at most MAX_LINES of each kind. */
export function lines(place, want) {
  const out = [];
  for (const kind of ["sale", "rental"]) {
    if (!want[kind] || place[kind].length < 2) continue;
    for (const row of place[kind].slice(0, MAX_LINES)) out.push(describe(row, kind));
    if (place[kind].length > MAX_LINES) out.push(`and ${place[kind].length - MAX_LINES} more ${kind === "rental" ? "for rent" : "for sale"}`);
  }
  return out;
}

/** The card for one place, as HTML. Every listing value is escaped. */
export function card(place, retrieved) {
  const {seen, listed} = dates(place);
  const part = kind => {
    const rows = place[kind];
    if (!rows.length) return "";
    return `<h3>${esc(headline(place, kind))}</h3><ul>${rows.slice(0, 12).map(r => `<li>${esc(describe(r, kind))}${r.listed ? ` <small>listed ${esc(r.listed)}</small>` : ""}</li>`).join("")}</ul>`
      + (rows.length > 12 ? `<p class="small">and ${rows.length - 12} more.</p>` : "");
  };
  const more = lookups(place).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.name)} ↗</a>`).join(" · ");
  return `<h2>${esc(place.address)}</h2>${part("sale")}${part("rental")}
    <p>Look this address up: ${more}</p>
    <p class="small">RentCast gives no page for a listing, so these are searches by address on other sites. They may show nothing, or a different home.</p>
    <p class="small">Third-party listing from <a href="${SOURCE.url}" target="_blank" rel="noopener noreferrer">RentCast ↗</a>${seen ? `, last seen ${esc(seen)}` : ""}${listed ? `, first listed ${esc(listed)}` : ""}.
    This site's copy is from ${esc(String(retrieved).slice(0, 10))}. An advertisement, not a record, and unverified: it may be gone, changed or wrong.
    It names this address, not which building or unit. The sign is illustration and stands near the address, not at a surveyed spot.</p>`;
}

/** A canvas with the sign's words, for the board's faces. */
function board(THREE, words, colour) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 160;
  const g = c.getContext("2d");
  g.fillStyle = colour;
  g.fillRect(0, 0, 256, 160);
  g.strokeStyle = "#fff";
  g.lineWidth = 8;
  g.strokeRect(8, 8, 240, 144);
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = "700 50px system-ui, sans-serif";
  words.forEach((w, k) => g.fillText(w, 128, 80 + (k - (words.length - 1) / 2) * 58));
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

/**
 * ctx          the Walk's shared context (THREE, world, data, state, get)
 * toLocal      (lng, lat) -> [x, y] in Walk feet
 * inArea       (x, y) -> true inside the Walk's tiles
 * goTo(x, y)   moves the walker to the street nearest the point
 * onOpen()     called when the panel opens, to close the other boards
 */
export function createListings({ctx, toLocal, inArea, goTo, onOpen = () => {}, fetcher = (url, init) => fetch(url, init), clock = () => Date.now()}) {
  const {THREE} = ctx;
  const panel = $("listings"), button = $("listingsButton"), list = $("listings-list"), state = $("listings-state");
  const caption = $("listings-caption"), body = $("listings-body"), fold = $("listings-fold");
  const want = {sale: $("listings-sale"), rental: $("listings-rental")};
  let open = false, watch = 0, snap = null, all = [], failure = "", loading = false, key = "";
  const wanted = () => ({sale: want.sale.checked, rental: want.rental.checked});

  // ---------- signs ----------

  const signs = new THREE.Group();
  signs.name = "listing signs";
  signs.userData = {source: SOURCE.name, illustration: SIGN_NOTE};
  ctx.world.add(signs);
  let kit = null, setAt = null, setKey = "";
  function parts() {
    if (kit) return kit;
    const maps = {sale: board(THREE, ["FOR", "SALE"], "#a8261c"), rental: board(THREE, ["FOR", "RENT"], "#1b5a9e")};
    kit = {
      post: new THREE.BoxGeometry(0.3, 5.2, 0.3), plate: new THREE.BoxGeometry(3.2, 2, 0.16),
      mast: new THREE.CylinderGeometry(0.35, 0.35, 1, 6),
      white: new THREE.MeshLambertMaterial({color: 0xf4f1e8}),
      sale: new THREE.MeshLambertMaterial({map: maps.sale}), rental: new THREE.MeshLambertMaterial({map: maps.rental}),
      // The same boards as flags that always face the camera, for the Rooftops view.
      flag: {sale: new THREE.SpriteMaterial({map: maps.sale}), rental: new THREE.SpriteMaterial({map: maps.rental})},
    };
    for (const m of [kit.white, kit.sale, kit.rental, kit.flag.sale, kit.flag.rental]) m.userData.shared = true;
    return kit;
  }
  /** Where a place's sign stands and which way it faces: on the lot side of the nearest street, clear of walls. */
  function stand(place) {
    const nav = ctx.data.nav, move = ctx.get("movement");
    const road = nav && nav.nearest(place.x, place.y, {maxDist: 260});
    const s = road && nav.sample(road);
    if (!s || !Number.isFinite(s.x) || road.dist < 4) return {x: place.x, y: place.y, turn: 0};
    const ux = (place.x - s.x) / road.dist, uy = (place.y - s.y) / road.dist;
    // The whole board must stand clear of mapped walls: its middle, both ends and a little behind it.
    const clear = d => {
      const px = s.x + ux * d, py = s.y + uy * d;
      return !move || ![[0, 0], [-uy * 2.2, ux * 2.2], [uy * 2.2, -ux * 2.2], [ux * 2, uy * 2]].some(([ax, ay]) => move.inside(px + ax, py + ay));
    };
    // First choice is the lot side of the sidewalk; failing that, nearer the kerb.
    const d = [18, 22, 26, 32, 40, 14, 11].find(step => step <= Math.max(road.dist, 14) && clear(step)) ?? Math.min(road.dist, 14);
    // The board's face looks back at the street it stands beside.
    return {x: s.x + ux * d, y: s.y + uy * d, turn: Math.atan2(-ux, uy)};
  }
  function clearSigns() {
    signs.clear();
    setAt = null;
    setKey = "";
  }
  function setSigns() {
    const on = open && snap && ctx.state.mode === "illustrated";
    if (!on) return void (signs.children.length && clearSigns());
    const {x, y} = ctx.state, w = wanted(), roof = ctx.state.view === "roof";
    const next = `${w.sale}${w.rental}${snap.retrieved}${roof}`;
    if (setAt && next === setKey && Math.hypot(x - setAt[0], y - setAt[1]) < MOVE_FT) return;
    signs.clear();
    setAt = [x, y];
    setKey = next;
    const k = parts(), ground = ctx.data.terrain.height;
    for (const place of nearby(all, x, y, SIGN_FT, w).slice(0, MAX_SIGNS)) {
      const at = stand(place), z = ground(at.x, at.y);
      const sign = new THREE.Group();
      sign.position.set(at.x, z, -at.y);
      sign.rotation.y = at.turn;
      sign.userData = {kind: "listing", listing: place.key, source: SOURCE.name, illustration: SIGN_NOTE, record: {listing: place.key},
        describe: () => card(place, snap.retrieved)};
      const post = new THREE.Mesh(k.post, k.white);
      post.position.y = 2.6;
      sign.add(post);
      const kinds = ["sale", "rental"].filter(kind => w[kind] && place[kind].length);
      kinds.forEach((kind, n) => {
        const plate = new THREE.Mesh(k.plate, [k.white, k.white, k.white, k.white, k[kind], k[kind]]);
        // In front of the post, so the post does not cut through the words.
        plate.position.set(0, 4.3 - n * 2.1, 0.24);
        sign.add(plate);
      });
      sign.traverse(o => o.isMesh && (o.userData.illustration = SIGN_NOTE));
      signs.add(sign);
      // From the rooftops a yard sign is hidden behind its building, so a flag stands over the point
      // RentCast gives for the address, clear of the mapped roof under it.
      if (roof) {
        const rec = ctx.get("buildings").structureAt(place.x, place.y);
        const base = ground(place.x, place.y), rise = Math.max(((rec && rec.height) || 0) + 18, 46);
        const flag = new THREE.Group();
        flag.position.set(place.x, base, -place.y);
        flag.userData = {...sign.userData, illustration: FLAG_NOTE};
        const mast = new THREE.Mesh(k.mast, k.white);
        mast.scale.y = rise;
        mast.position.y = rise / 2;
        flag.add(mast);
        kinds.forEach((kind, n) => {
          const banner = new THREE.Sprite(k.flag[kind]);
          banner.scale.set(21, 13, 1);
          banner.position.y = rise + 7 + (kinds.length - 1 - n) * 13.5;
          flag.add(banner);
        });
        flag.traverse(o => (o.isMesh || o.isSprite) && (o.userData.illustration = FLAG_NOTE));
        signs.add(flag);
      }
    }
  }

  // ---------- the panel ----------

  function render() {
    const {x, y, heading} = ctx.state, w = wanted();
    // Everything within SHOW_FT, and always the three nearest of each kind, however far: sales are sparse.
    const rows = snap ? around(all, x, y, SHOW_FT, w).slice(0, 40) : [];
    const close = rows.filter(r => r.ft <= SHOW_FT).length;
    const next = rows.map(r => r.key + ":" + Math.round(r.ft / (r.ft > 1000 ? 200 : 20))).join() + "|" + Math.round(heading / 15) + "|" + failure + loading + w.sale + w.rental;
    if (next === key) return;
    key = next;
    const scroll = list.scrollTop;
    list.replaceChildren(...rows.map(place => {
      const rel = relative(place.x - x, place.y - y, heading), where = side(place.ft, rel);
      const item = el("li"), go = el("button", "board-row listings-row");
      go.type = "button";
      const dir = el("span", "reports-dir"), arrow = el("span", "reports-arrow", "↑");
      arrow.style.transform = `rotate(${Math.round(rel)}deg)`;
      arrow.setAttribute("aria-hidden", "true");
      dir.append(arrow, el("small", "", feet(place.ft)));
      const info = el("span", "board-info");
      info.append(el("strong", "", place.address));
      const kinds = ["sale", "rental"].filter(kind => w[kind] && place[kind].length), heads = [];
      for (const kind of kinds) {
        const head = el("small", "board-meta listings-kind", place[kind].length === 1 ? headline(place, kind).replace(/ · .*/, "") + " · " + describe(place[kind][0], kind) : headline(place, kind));
        head.dataset.kind = kind;
        heads.push(head);
        info.append(head, ...lines(place, {[kind]: true}).map(text => el("small", "listings-line", text)));
      }
      const {seen} = dates(place);
      info.append(el("small", "", [place.ft > SHOW_FT ? where + ", farther off" : where, seen && "seen by RentCast " + seen].filter(Boolean).join(" · ")));
      go.append(dir, info);
      go.title = "Go to this address";
      go.setAttribute("aria-label", `${place.address}. ${heads.map(h => h.textContent).join(". ")}. ${feet(place.ft)} ${where.toLowerCase()}. Go there.`);
      go.onclick = () => goTo(place.x, place.y);
      item.append(go);
      return item;
    }));
    list.scrollTop = scroll;
        caption.textContent = snap ? `${close} addresses within ${SHOW_FT} ft of where you stand${rows.length > close ? `, and the nearest beyond` : ""}. `
      + `In Medford: ${snap.sale.length} for sale, ${snap.rental.length} for rent.` : "";
    state.textContent = failure || (loading ? "Asking this site for its saved listings…" : snap && !rows.length ? "Nothing listed." : "");
    if (snap) {
      const days = ageDays(snap.retrieved, clock());
      $("listings-clock").textContent = `Copy from ${snap.retrieved.slice(0, 10)}, ${days === 0 ? "today" : days === 1 ? "1 day ago" : days + " days ago"}.`
        + (snap.partial ? " Incomplete: RentCast had more than this copy holds." : "");
    }
  }

  async function read(url) {
    const res = await fetcher(url, {credentials: "omit", referrerPolicy: "no-referrer"});
    if (!res.ok) throw Error(String(res.status));
    const body = await res.json();
    if (!isSnapshot(body)) throw Error("shape");
    return body;
  }
  /** Asked once for each page load, and again only after a failure. */
  async function load() {
    if (snap || loading) return;
    loading = true;
    failure = "";
    render();
    try {
      let body;
      try {
        body = await read(LISTINGS_URL);
      } catch (e) {
        if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) throw e;
        body = await read(LOCAL_URL);
      }
      snap = body;
      all = places(snap, toLocal, inArea);
    } catch (e) {
      failure = e.message === "503" ? "This site has no saved listings yet." : "Listings are unavailable just now.";
    }
    loading = false;
    key = "";
    render();
    setSigns();
  }

  function setOpen(value) {
    open = value;
    panel.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    clearInterval(watch);
    key = "";
    if (open) {
      onOpen();
      collapse(false);
      if (matchMedia("(max-width:790px),(max-width:1000px) and (max-height:530px)").matches) $("info").hidden = true;
      $("display").open = false;
      load();
      render();
      watch = setInterval(render, 1000);
    } else {
      $("scene").focus({preventScroll: true});
    }
    setSigns();
  }
  function collapse(value) {
    body.hidden = value;
    fold.setAttribute("aria-expanded", String(!value));
    fold.setAttribute("aria-label", (value ? "Expand" : "Collapse") + " listings");
    fold.textContent = value ? "+" : "−";
  }

  button.onclick = () => setOpen(!open);
  button.disabled = false;
  $("listings-close").onclick = () => setOpen(false);
  fold.onclick = () => collapse(!body.hidden);
  for (const box of Object.values(want)) box.onchange = () => {
    key = "";
    render();
    setSigns();
  };
  $("listings-source").href = SOURCE.url;
  panel.addEventListener("keydown", e => {
    e.stopPropagation();
    if (e.key === "Escape") setOpen(false);
  });

  return {
    open: () => setOpen(true),
    close: () => open && setOpen(false),
    /** Shell hooks: signs follow the walker and leave in Geometry mode. */
    frame: () => setSigns(),
    mode: () => {
      clearSigns();
      setSigns();
    },
    /** For tests. */
    get state() {
      return {open, loaded: !!snap, places: all.length, shown: list.children.length, signs: signs.children.filter(o => o.userData.illustration === SIGN_NOTE).length, flags: signs.children.filter(o => o.userData.illustration === FLAG_NOTE).length, failure};
    },
  };
}
