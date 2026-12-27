// Optional browser test with playwright-core and a local Chrome installation.
// Serve the repository root, then run:
//   node medford/walk/walk.e2e.cjs [url ending in /medford/walk/] [screenshot dir]
// Opens the walk at Medford Square on desktop (1400x900) and phone (390x844), checks the attribution,
// the City notice, the place menu, picking and the address, that geometry mode holds no illustration,
// takes same-camera screenshots of both modes, and measures the frame time while walking.
const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
const {join} = require("node:path");
const base = process.argv[2] || "http://127.0.0.1:8000/medford/walk/";
const shots = process.argv[3];
const VIEW = "#-1398.3,-325.6,90";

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
  assert.deepEqual(errors, []);
  const all = await page.evaluate(() => window.medfordWalk.buildTimes);
  const near = all.filter(b => b.level === 3).map(b => b.ms).sort((a, b) => a - b);
  const q = p => near.length ? near[Math.min(near.length - 1, Math.floor(p * near.length))] : 0;
  await ctx.close();
  return {name, frame, work, structures: s.structures, tiles: s.tiles, nearTiles: near.length, nearMedian: q(0.5), nearMax: near[near.length - 1] || 0};
}

(async () => {
  const browser = await chromium.launch({channel: "chrome", headless: process.env.HEADED ? false : true,
    args: ["--enable-gpu", "--use-angle=metal", "--ignore-gpu-blocklist"]});
  const out = [];
  for (const phone of [false, true]) out.push(await check(browser, phone));
  await browser.close();
  for (const r of out) console.log(`${r.name}: ${r.structures} structures in ${r.tiles} tiles; frame interval median ${r.frame.median} ms (95th percentile ${r.frame.p95}) over ${r.frame.frames} frames; main-thread work a frame median ${r.work.median} ms (95th percentile ${r.work.p95}); near-field vector tile build median ${r.nearMedian} ms, longest ${r.nearMax} ms over ${r.nearTiles} builds`);
  console.log("Medford Walk browser checks passed.");
})().catch(e => {
  console.error(e);
  process.exit(1);
});
