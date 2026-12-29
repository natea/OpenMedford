// Optional browser check of Ride along (openspec/changes/medford-ride-along) with playwright-core and a
// local Chrome. Serve the repository root, then run:
//   node medford/walk/ride.e2e.cjs [url ending in /medford/walk/] [screenshot dir]
// At 1400x900 and 390x844 (touch), against hand-written MBTA answers (no recorded response): no ride is
// offered before Live MBTA vehicles is on; a tap on a live bus opens its card and Ride along; the camera
// follows the drawn bus across polls and the drawn bus never passes the latest report; Chase and Seat;
// Escape and Get off put the view back where the walker was; a Departures row of the same trip offers
// Ride; the ride ends with its message when the bus leaves Medford, when its report is lost, when Live
// vehicles is turned off and in Geometry; nothing is stored, the address is unchanged, only
// api-v3.mbta.com is asked, at most 20 requests in any minute, and no page error.
const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
const {join, resolve} = require("node:path");
const {pathToFileURL} = require("node:url");
const {readFileSync} = require("node:fs");
const {gunzipSync} = require("node:zlib");
const base = process.argv[2] || "http://127.0.0.1:8000/medford/walk/";
const shots = process.argv[3];
const VIEW = "#-1398.3,-325.6,90";
const MBTA = "https://api-v3.mbta.com";
const root = resolve(__dirname, "../..");
const layer = f => JSON.parse(readFileSync(resolve(root, "data/medford/layers/" + f), "utf8"));

let V = null, R = null, SHAPES = null, BOUNDARY = null, TILES = null;

/** A point s ft along the first shape of a route and direction. */
function on(route, direction, s) {
  const shape = SHAPES.find(m => m.route === route && m.direction === direction);
  let k = 1;
  while (k < shape.cum.length - 1 && shape.cum[k] < s) k++;
  const ax = shape.pts[2 * k - 2], ay = shape.pts[2 * k - 1], bx = shape.pts[2 * k], by = shape.pts[2 * k + 1];
  const L = Math.hypot(bx - ax, by - ay) || 1, t = Math.max(0, Math.min(1, (s - shape.cum[k - 1]) / L));
  return {x: ax + (bx - ax) * t, y: ay + (by - ay) * t};
}
/** A hand-written /vehicles answer, with fresh report times. Vehicle data only. */
function vehicleBody(list) {
  const data = [], included = [];
  for (const v of list) {
    const [lon, lat] = V.unproject(v.x, v.y);
    data.push({type: "vehicle", id: v.id, attributes: {latitude: lat, longitude: lon, bearing: null,
      current_status: v.status || "IN_TRANSIT_TO", direction_id: v.direction, updated_at: new Date(Date.now() - 3000).toISOString()},
    relationships: {route: {data: {type: "route", id: v.route}}, trip: {data: {type: "trip", id: v.trip}}}});
    included.push({type: "trip", id: v.trip, attributes: {headsign: v.headsign}});
  }
  return {data, included};
}
/** A /predictions answer: the ridden bus's trip leaving a stop near Medford Square, and a trip with no drawn vehicle. */
function predictions() {
  const at = m => new Date(Date.now() + m * 60000).toISOString(), rel = (type, id) => ({data: id ? {type, id} : null});
  return {data: [
    {type: "prediction", id: "p1", attributes: {departure_time: at(3), schedule_relationship: null, stop_sequence: 4, revenue: "REVENUE", trip_headsign: null},
      relationships: {route: rel("route", "96"), trip: rel("trip", "trip-ride"), stop: rel("stop", "2379"), schedule: rel("schedule", null)}},
    {type: "prediction", id: "p2", attributes: {departure_time: at(12), schedule_relationship: null, stop_sequence: 4, revenue: "REVENUE", trip_headsign: null},
      relationships: {route: rel("route", "95"), trip: rel("trip", "trip-none"), stop: rel("stop", "2379"), schedule: rel("schedule", null)}},
  ], included: [
    {type: "trip", id: "trip-ride", attributes: {headsign: "Harvard"}, relationships: {route: rel("route", "96")}},
    {type: "trip", id: "trip-none", attributes: {headsign: "West Medford"}, relationships: {route: rel("route", "95")}},
    {type: "stop", id: "2379", attributes: {name: "Main St @ High St", platform_code: null}, relationships: {parent_station: rel("stop", null)}},
  ]};
}

/** Click a control that sits in the menu's sheet on a phone, opening the sheet when it is closed. */
async function press(page, selector) {
  if (!(await page.locator(selector).isVisible())) await page.locator("#display > summary").click();
  await page.locator(selector).click();
}

const sleep = (page, ms) => page.evaluate(ms => new Promise(r => setTimeout(r, ms)), ms);
const rideState = page => page.evaluate(() => window.medfordWalk.ride.state);
const notice = page => page.evaluate(() => document.getElementById("notice").textContent);

async function settle(page) {
  await page.waitForFunction(() => window.medfordWalk && window.medfordWalk.ready, null, {timeout: 60000});
  await page.waitForFunction(() => {
    const s = window.medfordWalk.stats();
    return s.loading === 0 && s.tiles > 0;
  }, null, {timeout: 60000});
  await sleep(page, 600);
}

/** Where the drawn bus is on screen (its roof), turning the walker to face it first. */
async function aimAt(page, id) {
  return page.evaluate(async id => {
    const W = window.medfordWalk, T = W.ctx.THREE, p = W.modules.life.livePose(id);
    const h = (Math.atan2(p.x - W.ctx.state.x, p.y - W.ctx.state.y) * 180) / Math.PI;
    W.goTo(W.ctx.state.x, W.ctx.state.y, (h + 360) % 360);
    await new Promise(r => setTimeout(r, 700));
    const q = W.modules.life.livePose(id), v = new T.Vector3(q.x, q.z + 5, -q.y).project(W.camera);
    const r = W.ctx.renderer.domElement.getBoundingClientRect();
    return {x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height};
  }, id);
}

async function check(browser, phone) {
  const viewport = phone ? {width: 390, height: 844} : {width: 1400, height: 900};
  const ctx = await browser.newContext({viewport, hasTouch: phone, isMobile: phone, deviceScaleFactor: phone ? 2 : 1});
  const page = await ctx.newPage();
  const errors = [], outside = [], asked = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => m.type() === "error" && errors.push("console: " + m.text()));
  page.on("response", r => r.ok() || errors.push(r.status() + " " + r.url()));
  await page.route("**/*", route => {
    const url = route.request().url();
    if (new URL(url).origin === new URL(base).origin) return route.continue();
    if (!url.startsWith(MBTA + "/")) {
      outside.push(url);
      return route.abort();
    }
    asked.push({url, t: Date.now()});
    if (url.startsWith(MBTA + "/predictions?"))
      return route.fulfill({contentType: "application/vnd.api+json", headers: {"access-control-allow-origin": "*"}, body: JSON.stringify(predictions())});
    // The bus advances 120 ft along route 96 toward Harvard with each answer, as a bus at 8 mph would.
    const k = state.polls++;
    const list = state.fleet === "empty" ? [] : [{id: "y1901", route: "96", direction: 1, trip: "trip-ride", headsign: "Harvard",
      ...(state.fleet === "left" ? state.leftAt : on("96", 1, state.s0 + 120 * k))}];
    return route.fulfill({contentType: "application/vnd.api+json", headers: {"access-control-allow-origin": "*"}, body: JSON.stringify(vehicleBody(list))});
  });
  const state = {polls: 0, fleet: "moving", s0: 1207 + 150, leftAt: LEFT};
  const name = phone ? "phone" : "desktop";
  const shot = async n => shots && page.screenshot({path: join(shots, `ride-${name}-${n}.png`)});
  const out = {name};

  await page.goto(base + VIEW);
  await settle(page);
  const url0 = page.url();
  // Nothing offered before Live vehicles is on; nothing asked.
  assert.equal(await page.locator("#ride").isVisible(), false);
  assert.equal(await page.evaluate(() => window.medfordWalk.ride.on), false);
  assert.deepEqual(asked, [], "no MBTA request before Live vehicles is on");
  // An illustrated bus cannot be ridden: its card says so and offers Live MBTA vehicles (when one comes by).
  const illustrated = await page.evaluate(async () => {
    const W = window.medfordWalk, T = W.ctx.THREE, find = () => {
      let m = null;
      W.scene.traverseVisible(o => o.name === "MBTA bus (illustration)" && (m = o));
      return m;
    };
    for (let k = 0; k < 40 && !find(); k++) await new Promise(r => setTimeout(r, 500));
    let m = find();
    if (!m) return null;
    const h = Math.atan2(m.position.x - W.ctx.state.x, -m.position.z - W.ctx.state.y) * 180 / Math.PI;
    W.goTo(W.ctx.state.x, W.ctx.state.y, (h + 360) % 360);
    await new Promise(r => setTimeout(r, 500));
    if (!(m = find())) return null;
    W.ctx.world.updateMatrixWorld();
    const v = new T.Vector3(m.position.x, m.position.y + 5, m.position.z).project(W.camera);
    W.pick((v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight);
    return document.getElementById("info").innerText;
  });
  if (illustrated) {
    assert.match(illustrated, /Illustrated bus[\s\S]*cannot be ridden[\s\S]*Show live MBTA vehicles/);
    assert.equal(await page.locator("#info [data-ride]").count(), 0, "no Ride along on an illustrated bus");
    assert.deepEqual(asked, [], "the card itself asks nothing");
    await shot("illustrated-card");
    out.illustrated = "card checked";
  } else out.illustrated = "no illustrated bus came by";
  await page.evaluate(() => window.medfordWalk.goTo(...location.hash.slice(1).split(",").map(Number)));
  await page.evaluate(() => document.getElementById("info").hidden = true);
  await page.locator("#display > summary").click();
  await page.locator("#live").check();
  await page.locator("#display > summary").click();
  await page.waitForFunction(() => window.medfordWalk.modules.life.livePose("y1901"), null, {timeout: 20000});
  const walker = await page.evaluate(() => ({...window.medfordWalk.ctx.state}));

  // 1. Start from a tap on the live bus.
  const at = await aimAt(page, "y1901");
  const walker2 = await page.evaluate(() => ({x: window.medfordWalk.ctx.state.x, y: window.medfordWalk.ctx.state.y, heading: window.medfordWalk.ctx.state.heading}));
  if (phone) await page.touchscreen.tap(at.x, at.y);
  else await page.mouse.click(at.x, at.y);
  await page.waitForSelector("#info [data-ride]", {timeout: 5000}).catch(async e => {
    await shot("tap-failed");
    console.error("tap at", at, "info:", await page.locator("#info").innerText().catch(() => ""), await page.evaluate(() => {
      const W = window.medfordWalk, p = W.modules.life.livePose("y1901");
      return {p: p && [p.x, p.y, p.z], state: W.ctx.state, cam: W.camera.position.toArray()};
    }));
    throw e;
  });
  const card = await page.locator("#info").innerText();
  assert.match(card, /Bus 96 to Harvard/);
  assert.match(card, /Illustration: the bus body/);
  await shot("card");
  if (phone) await page.locator("#info [data-ride]").tap();
  else await page.locator("#info [data-ride]").click();
  await page.waitForFunction(() => window.medfordWalk.ride.on);
  let st = await rideState(page);
  assert.equal(st.id, "y1901");
  assert.equal(st.view, "chase");
  assert.equal(st.title, "Bus 96 to Harvard");
  assert.match(st.meta, /MBTA position reported \d+:\d\d[ap] ET · checked \d+:\d\d[ap] ET/);
  assert.ok(st.stops.length >= 1 && st.stops.length <= 3, JSON.stringify(st.stops));
  assert.ok(st.stops.every(s => /\d+ ft$|\d mi$/.test(s) || /No more mapped stops/.test(s)), "distances, no times: " + st.stops);
  assert.equal(await page.locator("#nav").isVisible(), false, "the walk bar is hidden while riding");

  // 2. Follow across polls: the camera stays with the drawn bus, which never passes the latest report.
  const follow = await page.evaluate(async () => {
    const W = window.medfordWalk, life = W.modules.life, cam = W.camera.position;
    const worst = {ahead: -Infinity, gap: 0, far: 0}, s = [];
    const t0 = performance.now();
    while (performance.now() - t0 < 22000) {
      await new Promise(r => requestAnimationFrame(r));
      const p = life.livePose("y1901");
      if (!p) return {lost: true};
      const shape = p.item.shape, m = shape.cum, pts = shape.pts;
      let best = null;
      for (let k = 1; k < m.length; k++) {
        const ax = pts[2 * k - 2], ay = pts[2 * k - 1], dx = pts[2 * k] - ax, dy = pts[2 * k + 1] - ay, L2 = dx * dx + dy * dy || 1;
        const t = Math.max(0, Math.min(1, ((p.x - ax) * dx + (p.y - ay) * dy) / L2)), d = Math.hypot(ax + t * dx - p.x, ay + t * dy - p.y);
        if (!best || d < best.d) best = {d, s: m[k - 1] + t * Math.sqrt(L2)};
      }
      worst.ahead = Math.max(worst.ahead, best.s - p.item.s);
      worst.far = Math.max(worst.far, Math.hypot(cam.x - p.x, -cam.z - p.y));
      s.push(best.s);
    }
    return {...worst, moved: s[s.length - 1] - s[0], polls: W.live.state.checked, ride: W.ride.on};
  });
  assert.ok(!follow.lost && follow.ride, "the ride runs across the polls");
  // The drawn centre trails the report by the bus's own geometry at most (poseOn spans +-16 ft around s).
  assert.ok(follow.ahead <= 1, "the drawn bus is never past the latest report: " + follow.ahead.toFixed(2) + " ft");
  assert.ok(follow.moved > 150, "the bus moved along the route: " + follow.moved.toFixed(0) + " ft");
  assert.ok(follow.far < 90, "the camera keeps with the bus: " + follow.far.toFixed(0) + " ft");
  out.follow = {ahead: +follow.ahead.toFixed(2), moved: Math.round(follow.moved), far: Math.round(follow.far)};
  await shot("chase");
  // Drag to look round, then the Seat view.
  const box = await page.locator("#scene").boundingBox();
  if (!phone) {
    await page.mouse.move(box.width / 2, box.height / 3);
    await page.mouse.down();
    await page.mouse.move(box.width / 2 + 120, box.height / 3 + 30, {steps: 6});
    await page.mouse.up();
    assert.notEqual(await page.evaluate(() => window.medfordWalk.ride.ride.orbit), 0, "a drag turns the view");
    await page.mouse.wheel(0, 300);
    assert.ok(await page.evaluate(() => window.medfordWalk.ride.ride.zoom) > 1, "the wheel goes further");
  }
  if (phone) {
    // The bar shows the route, the live status and the next stop; a tap opens the view button and the note.
    assert.equal(await page.locator("#ride-view").isVisible(), false);
    assert.ok((await page.locator("#ride").boundingBox()).height < 90, "the ride bar is low");
    assert.match(await page.locator("#ride-brief").innerText(), /Live MBTA · [\s\S]*(Next in|No more mapped stops)/);
    await page.locator("#ride-more").tap();
    assert.equal(await page.locator(".ride-note").isVisible(), true);
  }
  if (phone) await page.locator("#ride-view").tap();
  else await page.locator("#ride-view").click();
  assert.equal((await rideState(page)).view, "seat");
  await sleep(page, 800);
  const seat = await page.evaluate(() => {
    const W = window.medfordWalk, p = W.modules.life.livePose("y1901"), c = W.camera.position;
    return {over: c.y - p.z, d: Math.hypot(c.x - p.x, -c.z - p.y)};
  });
  assert.ok(seat.over > 7 && seat.over < 10 && seat.d < 30, "the seat eye at the front of the bus: " + JSON.stringify(seat));
  await shot("seat");
  // The frame time while riding, with tiles streaming round the moving camera.
  const frame = await page.evaluate(async () => {
    const W = window.medfordWalk;
    W.frameTimes.length = 0;
    await new Promise(r => setTimeout(r, 4000));
    return W.stats().frame;
  });
  out.frame = frame;
  assert.ok(frame.median < (phone ? 40 : 34), "frame interval while riding: " + JSON.stringify(frame));
  if (phone) await page.locator("#ride-view").tap();
  else await page.locator("#ride-view").click();
  // Keys do not walk the walker during a ride; Escape gets off.
  await page.keyboard.down("KeyW");
  await sleep(page, 500);
  await page.keyboard.up("KeyW");
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !window.medfordWalk.ride.on);
  assert.equal((await rideState(page)).ended, "exit");
  assert.match(await notice(page), /You got off/);
  await sleep(page, 300);
  const back = await page.evaluate(() => {
    const W = window.medfordWalk, c = W.camera.position;
    return {x: W.ctx.state.x, y: W.ctx.state.y, heading: W.ctx.state.heading, cam: Math.hypot(c.x - W.ctx.state.x, -c.z - W.ctx.state.y)};
  });
  assert.ok(Math.hypot(back.x - walker2.x, back.y - walker2.y) < 0.5, "the walker is where they were: " + JSON.stringify([back, walker2]));
  assert.ok(Math.abs(back.heading - walker2.heading) < 1, "and faces the same way");
  assert.ok(back.cam < 15, "the view is the walker's again");
  assert.equal(await page.locator("#nav").isVisible(), true);

  // 3. From a Departures row of the same trip. A row whose trip has no drawn vehicle offers no Ride.
  await page.locator("#display > summary").click();
  await page.locator("#departures").click();
  await page.waitForSelector(".board-ride", {timeout: 15000});
  assert.equal(await page.locator(".board-row").count(), 2);
  assert.equal(await page.locator(".board-ride").count(), 1, "only the trip with a drawn vehicle offers Ride");
  const clear = await page.$eval(".board-list li.rideable", li => {
    const row = li.querySelector(".board-row").getBoundingClientRect(), ride = li.querySelector(".board-ride").getBoundingClientRect();
    const info = li.querySelector(".board-info").getBoundingClientRect(), time = li.querySelector(".board-time").getBoundingClientRect();
    return row.right <= ride.left + 0.5 && info.right <= time.left + 0.5;
  });
  assert.ok(clear, "the Ride button sits beside the row's times, and the stop name wraps clear of them");
  await shot("board");
  if (phone) await page.locator(".board-ride").tap();
  else await page.locator(".board-ride").click();
  await page.waitForFunction(() => window.medfordWalk.ride.on);
  assert.equal((await rideState(page)).trip, "trip-ride");
  if (!phone) {
    // The panel and the board do not overlap.
    const a = await page.locator("#ride").boundingBox(), b = await page.locator("#board").boundingBox();
    assert.ok(a.y >= b.y + b.height || a.x >= b.x + b.width, "ride panel clear of the board");
  } else assert.equal(await page.locator("#board").isVisible(), false, "on a phone the board closes for the ride");
  const panel = await page.locator("#ride").boundingBox();
  assert.ok(panel.x >= 0 && panel.x + panel.width <= viewport.width + 0.5 && panel.y + panel.height <= viewport.height, "the panel fits");
  // The bus is above the panel in the Chase view.
  await sleep(page, 400);
  const bus = await page.evaluate(() => {
    const W = window.medfordWalk, T = W.ctx.THREE, p = W.modules.life.livePose("y1901"), v = new T.Vector3(p.x, p.z + 5, -p.y).project(W.camera);
    return {x: (v.x + 1) / 2 * innerWidth, y: (1 - v.y) / 2 * innerHeight};
  });
  assert.ok(bus.y < panel.y && bus.y > 0 && bus.x > 0 && bus.x < viewport.width, "the bus is in view above the panel: " + JSON.stringify(bus));
  await shot("board-ride");
  await page.locator("#board-close").count() && await page.evaluate(() => window.medfordWalk.board.close());

  // 4. The bus leaves Medford: its next report lies outside the boundary, still on the drawn shape.
  state.fleet = "left";
  await page.evaluate(() => window.medfordWalk.live.poll());
  await page.waitForFunction(() => !window.medfordWalk.ride.on, null, {timeout: 15000});
  assert.equal((await rideState(page)).ended, "left");
  assert.equal(await notice(page), "Ride ended: this bus left Medford.");
  await shot("left-medford");

  // 5. The report is lost: the bus is absent from the next answer.
  state.fleet = "moving";
  await page.evaluate(() => window.medfordWalk.live.poll());
  await page.waitForFunction(() => window.medfordWalk.ride.available("y1901"), null, {timeout: 15000});
  await page.evaluate(() => window.medfordWalk.ride.start("y1901"));
  state.fleet = "empty";
  await page.evaluate(() => window.medfordWalk.live.poll());
  await page.waitForFunction(() => !window.medfordWalk.ride.on, null, {timeout: 15000});
  assert.equal((await rideState(page)).ended, "absent");
  assert.equal(await notice(page), "Ride ended: the MBTA no longer reports this bus.");

  // 6. Live vehicles off, and Geometry.
  state.fleet = "moving";
  await page.evaluate(() => window.medfordWalk.live.poll());
  await page.waitForFunction(() => window.medfordWalk.ride.available("y1901"), null, {timeout: 15000});
  await page.evaluate(() => window.medfordWalk.ride.start("y1901"));
  await page.evaluate(() => window.medfordWalk.live.set(false));
  await page.waitForFunction(() => !window.medfordWalk.ride.on);
  assert.equal((await rideState(page)).ended, "live");
  assert.equal(await page.evaluate(() => window.medfordWalk.ride.start("y1901")), false, "no ride without Live vehicles");
  await page.evaluate(() => window.medfordWalk.live.set(true));
  await page.waitForFunction(() => window.medfordWalk.ride.available("y1901"), null, {timeout: 15000});
  await page.evaluate(() => window.medfordWalk.ride.start("y1901"));
  await press(page, "#mode");
  await page.waitForFunction(() => !window.medfordWalk.ride.on && window.medfordWalk.stats().mode === "geometry");
  assert.equal((await rideState(page)).ended, "geometry");
  assert.equal(await notice(page), "Ride ended: Geometry draws no vehicles.");
  assert.equal(await page.evaluate(() => window.medfordWalk.ride.start("y1901")), false, "no ride in Geometry");
  await press(page, "#art");
  await page.waitForFunction(() => window.medfordWalk.stats().mode === "illustrated");
  await sleep(page, 500); // the address is written at most every 150 ms (app.mjs ctx.save)

  // 7. Nothing stored, the address the walker's, only the MBTA asked, within the limit, no error.
  const kept = await page.evaluate(() => ({local: localStorage.length, session: sessionStorage.length, url: location.href}));
  assert.deepEqual([kept.local, kept.session], [0, 0], "no browser storage");
  assert.equal(new URL(kept.url).search, new URL(url0).search, "the address query is unchanged");
  assert.doesNotMatch(kept.url, /ride|vehicle|y1901|trip/i);
  const hash = new URL(kept.url).hash.slice(1).split(",").map(Number);
  assert.ok(Math.hypot(hash[0] - walker.x, hash[1] - walker.y) < 1, "the address keeps the walker's place, not the bus's");
  let worst = 0;
  for (const a of asked) worst = Math.max(worst, asked.filter(b => b.t >= a.t && b.t < a.t + 60000).length);
  assert.ok(worst <= 20, "requests in any minute: " + worst);
  assert.ok(asked.every(a => /^https:\/\/api-v3\.mbta\.com\/(vehicles|predictions)\?/.test(a.url) && !/api_key|latitude=|longitude=/.test(a.url)));
  assert.deepEqual(outside, [], "only api-v3.mbta.com was asked");
  assert.deepEqual(errors, [], "no page or console error");
  out.asked = asked.length;
  out.worst = worst;
  await ctx.close();
  return out;
}

let LEFT = null;
(async () => {
  V = await import(pathToFileURL(resolve(__dirname, "src/vehicles.mjs")).href);
  R = await import(pathToFileURL(resolve(__dirname, "src/ride.mjs")).href);
  SHAPES = V.routeShapes(layer("service-shapes.json"), layer("bus-routes.json"));
  BOUNDARY = JSON.parse(gunzipSync(readFileSync(resolve(root, "data/medford/osm/boundary.json.gz"))).toString("utf8")).features.flatMap(f => f.g);
  const manifest = JSON.parse(readFileSync(resolve(root, "data/medford/walk/manifest.json"), "utf8"));
  TILES = new Set(manifest.tiles.map(t => t.tile.join(",")));
  // The first point along route 96 toward Harvard past Medford Square that lies outside Medford's
  // boundary but inside the Walk's drawn tiles, so the bus is still drawn there.
  const shape = SHAPES.find(m => m.route === "96" && m.direction === 1);
  for (let s = 1400; s < shape.len && !LEFT; s += 20) {
    const p = on("96", 1, s), key = [Math.floor(p.x / 1000), Math.floor(p.y / 1000)].join(",");
    if (!R.inMedford(p.x, p.y, BOUNDARY) && TILES.has(key)) LEFT = p;
  }
  assert.ok(LEFT, "route 96 leaves Medford inside the drawn tiles");
  const browser = await chromium.launch({channel: "chrome", headless: process.env.HEADED ? false : true,
    args: ["--enable-gpu", "--use-angle=metal", "--ignore-gpu-blocklist"]});
  const results = [];
  for (const phone of [false, true]) results.push(await check(browser, phone));
  await browser.close();
  for (const r of results) console.log(`Ride along ${r.name}: ${JSON.stringify(r)}`);
  console.log("Medford Walk ride along browser checks passed.");
})().catch(e => {
  console.error(e);
  process.exit(1);
});
