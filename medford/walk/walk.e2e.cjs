// Optional browser test with playwright-core and a local Chrome installation.
// Serve the repository root, then run:
//   node medford/walk/walk.e2e.cjs [url ending in /medford/walk/] [screenshot dir]
// Opens the walk at Medford Square on desktop (1400x900) and phone (390x844), checks the attribution,
// the City notice, the place menu, picking and the address, that geometry mode holds no illustration,
// takes same-camera screenshots of both modes, and measures the frame time while walking.
// It then opens the departures board against a stubbed MBTA response: no request leaves the server
// before the board is opened, only api-v3.mbta.com is asked while it is open, and none after it closes.
const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
const {join} = require("node:path");
const base = process.argv[2] || "http://127.0.0.1:8000/medford/walk/";
const shots = process.argv[3];
const VIEW = "#-1398.3,-325.6,90";
const MBTA = "https://api-v3.mbta.com";

/** A V3 API /predictions response: a Green Line train 3 min late and a bus with no schedule to compare. */
function predictions() {
  const at = m => new Date(Date.now() + m * 60000).toISOString();
  const rel = (type, id) => ({data: id ? {type, id} : null});
  return {data: [
    {type: "prediction", id: "p1", attributes: {departure_time: at(4), schedule_relationship: null, stop_sequence: 1, revenue: "REVENUE", trip_headsign: null},
      relationships: {route: rel("route", "Green-E"), trip: rel("trip", "t1"), stop: rel("stop", "70511"), schedule: rel("schedule", "s1")}},
    {type: "prediction", id: "p2", attributes: {departure_time: at(9), schedule_relationship: "ADDED", stop_sequence: 5, revenue: "REVENUE", trip_headsign: null},
      relationships: {route: rel("route", "96"), trip: rel("trip", "t2"), stop: rel("stop", "2379"), schedule: rel("schedule", null)}},
    {type: "prediction", id: "p3", attributes: {departure_time: null, schedule_relationship: null, stop_sequence: 9, revenue: "REVENUE", trip_headsign: null},
      relationships: {route: rel("route", "Green-E"), trip: rel("trip", "t3"), stop: rel("stop", "70512"), schedule: rel("schedule", null)}},
  ], included: [
    {type: "schedule", id: "s1", attributes: {departure_time: at(1), stop_sequence: 1, pickup_type: 0, stop_headsign: null},
      relationships: {route: rel("route", "Green-E"), trip: rel("trip", "t1"), stop: rel("stop", "70511")}},
    {type: "trip", id: "t1", attributes: {headsign: "Heath Street"}, relationships: {route: rel("route", "Green-E")}},
    {type: "trip", id: "t2", attributes: {headsign: "Harvard <b>"}, relationships: {route: rel("route", "96")}},
    {type: "trip", id: "t3", attributes: {headsign: "Medford/Tufts"}, relationships: {route: rel("route", "Green-E")}},
    {type: "stop", id: "70511", attributes: {name: "Medford/Tufts", platform_code: null}, relationships: {parent_station: rel("stop", "place-mdftf")}},
    {type: "stop", id: "70512", attributes: {name: "Medford/Tufts", platform_code: null}, relationships: {parent_station: rel("stop", "place-mdftf")}},
    {type: "stop", id: "2379", attributes: {name: "Main St @ High St", platform_code: null}, relationships: {parent_station: rel("stop", null)}},
  ]};
}

async function board(page, viewport, outside, shot) {
  assert.deepEqual(outside, [], "no request leaves the server before the board is opened");
  const asked = [];
  await page.route(MBTA + "/**", route => {
    asked.push(route.request().url());
    return route.fulfill({contentType: "application/vnd.api+json", headers: {"access-control-allow-origin": "*"}, body: JSON.stringify(predictions())});
  });
  assert.equal(await page.locator("#board").isVisible(), false);
  await page.locator("#display > summary").click();
  await page.locator("#departures").click();
  assert.equal(await page.locator("#displayPanel").isVisible(), false, "the Display menu closes behind the board");
  await page.waitForSelector(".board-row");
  assert.equal(await page.locator("#departures").getAttribute("aria-expanded"), "true");
  assert.match(await page.locator("#board-caption").innerText(), /bus stops? within 1,000 ft of you, straight line/);
  const rows = await page.locator(".board-row").allInnerTexts();
  assert.equal(rows.length, 2, "the train ending its trip here is not a departure");
  assert.match(rows[0], /E\s+Heath Street\s+Medford\/Tufts\s+3 min late\s+4 min/);
  assert.match(rows[1], /96\s+Harvard <b>\s+Main St @ High St\s+No schedule to compare\s+9 min/);
  assert.equal(await page.locator("#board-list b").count(), 0, "feed text is never read as markup");
  assert.match(await page.locator(".board-foot").innerText(), /MBTA V3 API.*only while this board is open.*Checked \d+:\d\d[ap] ET/s);
  const here = await page.evaluate(() => window.medfordWalk.board.state.stops);
  assert.ok(asked.length >= 1 && asked.every(u => u.startsWith(MBTA + "/predictions?")));
  assert.equal(new URL(asked[0]).searchParams.get("filter[stop]"), here.join(","));
  // Nothing in the board runs off the screen, under the top row or over the Walk controls.
  const box = await page.locator("#board").boundingBox();
  const top = await page.locator("#searchbox").boundingBox(), nav = await page.locator("#nav").boundingBox();
  assert.ok(box.x >= 0 && box.x + box.width <= viewport.width + 0.5, "board fits the width");
  assert.ok(box.y >= top.y + top.height - 0.5 && box.y + box.height <= nav.y + 0.5, "board sits between the top row and the Walk controls");
  await shot("departures");

  // The board follows the walker: at a station the stop list changes and a new request names it.
  const before = asked.length;
  await page.evaluate(() => {
    const W = window.medfordWalk, s = W.ctx.data.transit.rail.stations.find(x => x.id === "place-mdftf");
    W.goTo(s.point[0], s.point[1], 0);
  });
  await page.waitForFunction(() => window.medfordWalk.board.state.stops[0] === "place-mdftf", null, {timeout: 10000});
  await page.waitForFunction(() => /^Medford\/Tufts station/.test(document.querySelector("#board-caption").textContent));
  await page.waitForSelector(".board-row");
  await page.waitForFunction(() => window.medfordWalk.board.state.ready);
  assert.ok(asked.length > before, "a new set of stops is asked for");
  assert.match(new URL(asked.at(-1)).searchParams.get("filter[stop]"), /^place-mdftf(,|$)/);
  // A row is a button to its stop; Rail and Bus filter the list.
  await page.locator("#board-filters button", {hasText: "Bus"}).click();
  assert.equal(await page.locator(".board-row").count(), 1);
  await page.locator("#board-filters button", {hasText: "All"}).click();
  // Pinning a station from the list keeps its board while walking away.
  await page.selectOption("#board-stop", "place-welln");
  await page.waitForFunction(() => window.medfordWalk.board.state.pinned === "place-welln" && window.medfordWalk.board.state.ready, null, {timeout: 15000});
  assert.match(await page.locator("#board-caption").innerText(), /^Wellington station.*within 600 ft of the station/);
  // Escape closes it, and no request follows.
  await page.locator("#board-stop").press("Escape");
  assert.equal(await page.locator("#board").isVisible(), false);
  assert.equal(await page.locator("#departures").getAttribute("aria-expanded"), "false");
  const closed = asked.length;
  await page.evaluate(() => new Promise(r => setTimeout(r, 1500)));
  assert.equal(asked.length, closed, "a closed board asks nothing");
  assert.deepEqual(outside, [], "only api-v3.mbta.com was asked");
  await page.unroute(MBTA + "/**");
  return asked.length;
}
/** Buses and trains in view carry the route of the MBTA shape they follow (illustration around a record). */
async function signs(page) {
  await page.waitForFunction(() => {
    let n = 0;
    window.medfordWalk.scene.traverse(o => /^MBTA bus/.test(o.name) && n++);
    return n > 0;
  }, null, {timeout: 60000});
  const found = await page.evaluate(() => {
    const out = [];
    window.medfordWalk.scene.traverse(o => {
      if (/^MBTA bus/.test(o.name)) out.push({route: o.userData.route, signs: o.children.filter(c => /^bus route sign/.test(c.name)).map(c => c.name)});
    });
    return {out, routes: window.medfordWalk.ctx.data.transit.bus.routes.map(r => r.name)};
  });
  for (const b of found.out) {
    assert.ok(found.routes.includes(b.route), "a bus is signed with a route in the MBTA layer");
    assert.deepEqual(b.signs, Array(3).fill(`bus route sign (route ${b.route})`), "front, door side and rear");
  }
  return found.out.map(b => b.route);
}

async function settle(page) {
  await page.waitForFunction(() => window.medfordWalk && window.medfordWalk.ready, null, {timeout: 60000});
  await page.waitForFunction(() => {
    const s = window.medfordWalk.stats();
    return s.loading === 0 && s.tiles > 0;
  }, null, {timeout: 60000});
  await page.evaluate(() => new Promise(r => setTimeout(r, 600)));
}

async function measure(page, ms) {
  return page.evaluate(async ms => {
    const W = window.medfordWalk;
    W.frameTimes.length = 0;
    W.workTimes.length = 0;
    const e = new KeyboardEvent("keydown", {code: "KeyW"});
    dispatchEvent(e);
    await new Promise(r => setTimeout(r, ms));
    dispatchEvent(new KeyboardEvent("keyup", {code: "KeyW"}));
    const st = W.stats();
    return {frame: st.frame, work: st.work, build: W.buildTimes.slice()};
  }, ms);
}

async function check(browser, phone) {
  const viewport = phone ? {width: 390, height: 844} : {width: 1400, height: 900};
  const ctx = await browser.newContext({viewport, hasTouch: phone, isMobile: phone, deviceScaleFactor: phone ? 2 : 1});
  const page = await ctx.newPage();
  const errors = [], outside = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("response", r => r.ok() || errors.push(r.status() + " " + r.url()));
  await page.route("**/*", route => {
    if (new URL(route.request().url()).origin === new URL(base).origin) return route.continue();
    outside.push(route.request().url());
    return route.abort();
  });
  const name = phone ? "phone" : "desktop";
  const shot = async n => shots && page.screenshot({path: join(shots, `walk-${name}-${n}.png`)});

  await page.goto(base + VIEW);
  await settle(page);
  const credits = await page.locator("#credits").innerText();
  assert.match(credits, /\(c\) OpenStreetMap contributors/);
  assert.match(credits, /City of Medford GIS: reuse terms unconfirmed/);
  assert.equal(await page.locator("#place option").count(), 9, "eight places and a prompt");
  assert.equal(await page.locator('a.back[href="../index.html"]').count(), 1);
  let s = await page.evaluate(() => window.medfordWalk.stats());
  assert.equal(s.mode, "illustrated");
  assert.ok(s.illustrations.length > 0, "illustrated mode labels its illustration");
  // --- green.mjs (trees): branched trees stand at City records and lidar crowns, labelled, and a tap shows the record ---
  await page.waitForFunction(() => window.medfordWalk.stats().green && window.medfordWalk.stats().green.near > 0, null, {timeout: 60000});
  s = await page.evaluate(() => window.medfordWalk.stats());
  for (const want of [/tree trunks/, /tree crowns/])
    assert.ok(s.illustrations.some(([, label]) => want.test(label)), "trees are labelled as illustration: " + want);
  const tree = await page.evaluate(() => {
    const W = window.medfordWalk, T = W.ctx.THREE, v = new T.Vector3();
    let mesh;
    W.scene.traverse(o => o.userData.treeRanges && !o.material.alphaTest && (mesh = o));
    const p = mesh.geometry.attributes.position, r = mesh.geometry.index, el = W.ctx.renderer.domElement.getBoundingClientRect();
    // The first wood face of the nearest tree whose trunk is in front of the camera and not hidden
    // (round 3: checked with a ray, since a shop front can stand between the walker and a tree).
    const ray = new T.Raycaster();
    for (let k = 0; k < mesh.userData.treeRanges.length; k += 3) {
      v.fromBufferAttribute(p, r.getX(mesh.userData.treeRanges[k] * 3 + 6)).project(W.camera);
      if (!(Math.abs(v.x) < 0.9 && Math.abs(v.y) < 0.9 && v.z < 1)) continue;
      ray.setFromCamera(new T.Vector2(v.x, v.y), W.camera);
      const h = ray.intersectObjects(W.ctx.world.children, true).find(h => h.object.visible !== false);
      if (h && h.object.userData.kind === "trees") return [el.left + (v.x + 1) / 2 * el.width, el.top + (1 - v.y) / 2 * el.height];
    }
    return null;
  });
  if (tree) {
    await page.evaluate(([x, y]) => window.medfordWalk.ctx.emit("pick", {x, y}), tree);
    const info = await page.locator("#info").innerText();
    // A City tree's card keeps its record; a lidar crown's card gives the recorded height and width and
    // says the habit is illustration (round 2).
    if (/City of Medford tree inventory/.test(info)) assert.match(info, /Illustration: the (height, )?branches and leaves are drawn/);
    else if (/USGS 3DEP lidar/.test(info)) assert.match(info, /crown top \d+ ft above the ground[\s\S]*species is unknown/);
    else assert.fail("a tap on a tree shows a City or a lidar record: " + info);
  }
  // --- end green.mjs ---
  // --- light builder: the post pass, film curve and the labelled distance are illustrated-only ---
  assert.ok(s.light.post && s.light.film, "illustrated mode draws contact shade and the film curve");
  assert.ok(s.illustrations.some(([, l]) => /^distant ground/.test(l)), "the distant ground is labelled");
  if (await page.evaluate(() => !!window.medfordWalk.ctx.data.heights))
    await page.waitForFunction(() => window.medfordWalk.modules.distance.stats().skyline > 0, null, {timeout: 20000});
  // The Display menu's light looks change sun, sky and haze and stay in the link.
  assert.equal(await page.locator("#lightLook option").count(), 7, "seven illustrated light looks");
  await page.evaluate(() => { const l = document.getElementById("lightLook"); l.value = "golden"; l.dispatchEvent(new Event("change")); });
  await page.waitForFunction(() => /light=golden/.test(location.search));
  assert.equal(await page.evaluate(() => window.medfordWalk.modules.light.stats().look), "golden");
  await page.evaluate(() => { const l = document.getElementById("lightLook"); l.value = "springAfterRain"; l.dispatchEvent(new Event("change")); });
  await page.waitForFunction(() => !/light=/.test(location.search));
  // --- end light builder ---
  await shot("illustrated");

  await page.goto(base + "?mode=geometry" + VIEW);
  await settle(page);
  s = await page.evaluate(() => window.medfordWalk.stats());
  assert.equal(s.mode, "geometry");
  assert.deepEqual(s.illustrations, [], "geometry mode holds no illustrative object");
  assert.ok(!s.light.post && !s.light.film, "geometry mode has no post pass or film curve"); // light builder
  assert.ok(await page.locator("#lightLook").isDisabled(), "geometry mode has no light looks"); // light builder
  assert.equal(await page.locator("#illustration").isVisible(), false);
  await shot("geometry");

  // The toggle switches back and keeps the camera.
  await page.locator("#art").click();
  await settle(page);
  assert.match(page.url(), /#-1398\.3,-325\.6,90$/);
  assert.doesNotMatch(page.url(), /mode=geometry/);

  // Click the middle of the screen: a structure or the ground, each with its record.
  await page.mouse.click(viewport.width / 2, viewport.height * 0.62);
  await page.waitForSelector("#info:not([hidden])");
  const info = await page.locator("#info").innerText();
  // [gauntlet feel r2] A structure card leads with its parcel's address and folds the record details.
  assert.match(info, /Structure|Parcel LOC_ID|Record details/);
  const links = await page.locator("#info a").evaluateAll(as => as.map(a => a.getAttribute("href")));
  assert.ok(links.some(h => /^\.\.\/map\/#(struct|lot)=/.test(h)), "links the parcel map selection");

  // The City switch (in Display) removes every City layer and its notice.
  await page.locator("#display > summary").click();
  await page.locator("#city").click();
  await settle(page);
  assert.doesNotMatch(await page.locator("#credits").innerText(), /reuse terms unconfirmed/);
  assert.match(page.url(), /city=0/);
  await page.locator("#city").click();
  await settle(page);
  await page.locator("#display > summary").click();

  // The place menu moves the camera to the nearest street at the place.
  await page.locator("#views > summary").click();
  await page.selectOption("#place", "west-medford");
  await settle(page);
  const [px, py] = page.url().split("#")[1].split(",").map(Number);
  assert.ok(Math.hypot(px + 7627.1, py - 829.6) < 300, "West Medford, on its nearest street");
  await shot("west-medford");
  await page.goto(base + "?mode=geometry#-7627.1,829.6,0");
  await settle(page);
  await shot("west-medford-geometry");
  await page.goto(base + VIEW);
  await settle(page);
  await page.locator("#views > summary").click();
  await page.selectOption("#place", "medford-square");
  await settle(page);

  // Collisions: walk straight at the nearest structure for six seconds; the walker never ends inside it.
  const hit = await page.evaluate(async () => {
    const W = window.medfordWalk, x0 = W.state.x, y0 = W.state.y;
    const rec = W.nearbyStructures(x0, y0).map(r => ({r, cx: (r.bbox[0] + r.bbox[2]) / 2, cy: (r.bbox[1] + r.bbox[3]) / 2}))
      .filter(o => W.inside(o.cx, o.cy)).sort((a, b) => Math.hypot(a.cx - x0, a.cy - y0) - Math.hypot(b.cx - x0, b.cy - y0))[0];
    const half = Math.max(rec.r.bbox[2] - rec.r.bbox[0], rec.r.bbox[3] - rec.r.bbox[1]) / 2;
    let sx = 0, sy = 0;
    for (const a of [0, 90, 180, 270, 45, 135, 225, 315]) {
      sx = rec.cx + Math.sin(a * Math.PI / 180) * (half + 25);
      sy = rec.cy + Math.cos(a * Math.PI / 180) * (half + 25);
      if (!W.inside(sx, sy)) break;
    }
    const heading = (Math.atan2(rec.cx - sx, rec.cy - sy) * 180 / Math.PI + 360) % 360;
    W.goTo(sx, sy, heading);
    dispatchEvent(new KeyboardEvent("keydown", {code: "KeyW"}));
    await new Promise(r => setTimeout(r, 6000));
    dispatchEvent(new KeyboardEvent("keyup", {code: "KeyW"}));
    const x = W.state.x, y = W.state.y;
    return {inside: W.inside(x, y), moved: Math.hypot(x - sx, y - sy), toCentre: Math.hypot(x - rec.cx, y - rec.cy),
      start: Math.hypot(sx - rec.cx, sy - rec.cy), ground: Math.abs(W.camera.position.y - 5.5 - W.ground.surface(x, y))};
  });
  assert.equal(hit.inside, false, "the walker does not pass into a structure");
  assert.ok(hit.moved > 1 && hit.toCentre < hit.start, "the walker moved toward the wall");
  assert.ok(hit.ground < 0.01, "the walker stays on the terrain");
  assert.ok(await page.locator("#overview").isVisible(), "the overview map shows");
  // [gauntlet feel r3] Walk at 4x from Medford Square: the walked line keeps within a few feet of the
  // centreline, the view turns smoothly (no jink at the polyline's vertices), and the link follows.
  await page.locator("#views > summary").click();
  await page.selectOption("#place", "medford-square");
  await settle(page);
  const hash0 = page.url().split("#")[1];
  const track = await page.evaluate(async () => {
    const W = window.medfordWalk, m = W.ctx.get("movement"), nav = W.ctx.data.nav, out = [];
    m.setPace(4);
    m.setWalking(true);
    for (let i = 0; i < 30; i++) {
      await new Promise(r => setTimeout(r, 100));
      const {x, y} = m.position(); // [r4] the walked point (a phone's eye keeps to the right of it)
      out.push([nav.nearest(x, y).dist, -W.camera.rotation.y]);
    }
    m.setWalking(false);
    m.setPace(1);
    return out;
  });
  const wrap = a => Math.abs(Math.atan2(Math.sin(a), Math.cos(a)));
  assert.ok(Math.max(...track.map(t => t[0])) < 4, "Walk keeps to the street's centreline");
  assert.ok(Math.max(...track.slice(1).map((t, i) => wrap(t[1] - track[i][1]))) < 0.3, "Walk turns the view smoothly");
  await page.waitForTimeout(300);
  assert.notEqual(page.url().split("#")[1], hash0, "the link follows the walker");
  // [gauntlet feel r4] Rooftops lifts the view over the walker and Walk still moves it; Bike rides faster
  // and lower; a jump elsewhere closes an open Turn card.
  await page.locator("#roof").click();
  const roof = await page.evaluate(async () => {
    const W = window.medfordWalk, m = W.ctx.get("movement"), cam = W.camera.position;
    const over = () => cam.y - W.ctx.data.terrain.surface(cam.x, -cam.z);
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    const p0 = m.position(), up = over();
    m.setWalking(true);
    await new Promise(r => setTimeout(r, 1000));
    m.setWalking(false);
    const p1 = m.position();
    return {up, moved: Math.hypot(p1.x - p0.x, p1.y - p0.y), pitch: W.camera.rotation.x};
  });
  assert.ok(roof.up > 120 && roof.pitch < -0.4, "Rooftops looks down from above the roofs");
  assert.ok(roof.moved > 5, "Walk moves the walker under the Rooftops view");
  assert.ok(page.url().includes("view=roof"), "the link keeps the Rooftops view");
  await page.locator("#street").click();
  const ride = await page.evaluate(async () => {
    const W = window.medfordWalk, m = W.ctx.get("movement"), cam = W.camera.position;
    document.getElementById("bike").click();
    await new Promise(r => setTimeout(r, 300));
    const p0 = m.position(), t0 = performance.now();
    await new Promise(r => setTimeout(r, 1000));
    const p1 = m.position(), eye = cam.y - W.ctx.data.terrain.surface(cam.x, -cam.z);
    const speed = Math.hypot(p1.x - p0.x, p1.y - p0.y) / ((performance.now() - t0) / 1000);
    document.getElementById("bike").click();
    return {speed, eye, riding: m.riding(), walking: m.walking()};
  });
  assert.ok(ride.speed > 13 && ride.speed < 20, "Bike rides at about 12 mph, not " + ride.speed.toFixed(1) + " ft/s");
  assert.ok(ride.eye < 5.2, "Bike rides at a cyclist's eye height");
  assert.ok(!ride.riding && !ride.walking, "a second press stops the bike");
  await page.locator("#nextTurn").click();
  assert.ok(await page.locator("#turns").isVisible(), "the Turn card opens");
  await page.evaluate(() => window.medfordWalk.ctx.get("movement").goStreet(1032, 197));
  assert.ok(await page.locator("#turns").isHidden(), "a jump closes the Turn card");
  await page.locator("#views > summary").click();
  await page.selectOption("#place", "medford-square");
  await settle(page);

  const {frame, work, build} = await measure(page, 4000);
  assert.deepEqual(outside, [], "no request leaves the server");
  const signed = await signs(page);
  await shot("transit-signs");
  const asked = await board(page, viewport, outside, shot);
  assert.deepEqual(errors, []);
  const all = await page.evaluate(() => window.medfordWalk.buildTimes);
  const near = all.filter(b => b.level === 3).map(b => b.ms).sort((a, b) => a - b);
  const q = p => near.length ? near[Math.min(near.length - 1, Math.floor(p * near.length))] : 0;
  await ctx.close();
  return {name, frame, work, structures: s.structures, tiles: s.tiles, nearTiles: near.length, nearMedian: q(0.5), nearMax: near[near.length - 1] || 0, asked, signed};
}

(async () => {
  const browser = await chromium.launch({channel: "chrome", headless: process.env.HEADED ? false : true,
    args: ["--enable-gpu", "--use-angle=metal", "--ignore-gpu-blocklist"]});
  const out = [];
  for (const phone of [false, true]) out.push(await check(browser, phone));
  await browser.close();
  for (const r of out) console.log(`${r.name}: ${r.structures} structures in ${r.tiles} tiles; frame interval median ${r.frame.median} ms (95th percentile ${r.frame.p95}) over ${r.frame.frames} frames; main-thread work a frame median ${r.work.median} ms (95th percentile ${r.work.p95}); near-field vector tile build median ${r.nearMedian} ms, longest ${r.nearMax} ms over ${r.nearTiles} builds`);
  console.log(`Departures board: ${out.map(r => r.name + " " + r.asked + " stubbed MBTA requests").join(", ")}; none before it opened or after it closed.`);
  console.log(`Signed buses seen: ${out.map(r => r.name + " routes " + r.signed.join(", ")).join("; ")}.`);
  console.log("Medford Walk browser checks passed.");
})().catch(e => {
  console.error(e);
  process.exit(1);
});
