// Optional browser check of the sound effects (sound.mjs, openspec/changes/walk-sound-effects section 7)
// with playwright-core and a local Chrome (or CHROME_EXE). Serve the repository root, then run:
//   node medford/walk/sound.e2e.cjs [url ending in /medford/walk/] [phone]
// Nothing under audio/sfx/ is asked before a gesture; a tap on the view starts the audio, which runs with
// live voices in Medford Square and at Wellington; the switch suspends it within half a second and stops
// all audio updates; after a reload it stays off and a tap fetches nothing; Geometry is silent; no
// request leaves the server and no page error. Reads the engine's state and voice count, not the sound.
const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
const base = process.argv[2] && process.argv[2] !== "phone" ? process.argv[2] : "http://127.0.0.1:8000/medford/walk/";
/** Click a control that sits in the menu's sheet on a phone, opening the sheet when it is closed. */
async function press(page, selector) {
  if (!(await page.locator(selector).isVisible())) await page.locator("#display > summary").click();
  await page.locator(selector).click();
}

(async () => {
  const phone = process.argv.includes("phone");
  const exe = process.env.CHROME_EXE;
  const browser = await chromium.launch({...(exe ? {executablePath: exe} : {channel: "chrome"}), headless: process.env.HEADED ? false : true,
    args: ["--enable-gpu", "--use-angle=metal", "--ignore-gpu-blocklist"]});
  const ctx = await browser.newContext(phone ? {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true} : {viewport: {width: 1400, height: 900}});
  const page = await ctx.newPage();
  const sfx = [], errors = [], outside = [];
  page.on("request", r => {
    const u = r.url();
    if (u.includes("/audio/sfx/")) sfx.push(u);
    if (!u.startsWith(new URL(base).origin + "/") && !u.startsWith("data:") && !u.startsWith("blob:")) outside.push(u);
  });
  page.on("pageerror", e => errors.push(String(e)));
  const settle = async () => {
    await page.waitForFunction(() => window.medfordWalk && window.medfordWalk.ready, null, {timeout: 90000});
    await page.waitForFunction(() => { const s = window.medfordWalk.stats(); return s.loading === 0 && s.tiles > 0; }, null, {timeout: 90000});
    await page.waitForTimeout(2500);
  };
  const stats = () => page.evaluate(() => window.medfordWalk.sound.stats());
  await page.goto(base + "#-1398.3,-325.6,90");
  await settle();
  assert.equal(sfx.length, 0, "no clip before a gesture");
  assert.equal((await stats()).state, "not started");
  const out = {};
  // A tap on the view (a click on a desktop).
  if (phone) await page.touchscreen.tap(200, 560);
  else await page.mouse.click(700, 600);
  await page.waitForTimeout(2500);
  let s = await stats();
  out.square = {state: s.state, voices: s.voices, vehicleVoices: s.vehicleVoices, busVoices: s.busVoices, trains: s.trainVoices.length,
    recordedCars: s.recordedCars, trafficBed: s.trafficBed, trafficGain: s.trafficGain, steps: s.steps, clipsLoaded: s.clipsLoaded, birds: s.birds, events: s.log.map(e => e.name)};
  assert.equal(s.state, "running");
  assert.ok(s.voices > 0, "live voices in Medford Square");
  assert.equal(sfx.length, 18, "each clip fetched once");
  // Wellington, from the Places menu.
  await page.locator("#views > summary").click();
  await page.locator('#placeList [data-key="wellington"]').click();
  await settle();
  // Walk for a while so trains and cars come by.
  let best = {voices: -1};
  for (let i = 0; i < 12; i++) {
    await page.waitForTimeout(1000);
    s = await stats();
    if (s.voices > best.voices) best = {voices: s.voices, vehicleVoices: s.vehicleVoices, trains: s.trainVoices.length, steps: s.steps, birds: s.birds, state: s.state};
  }
  out.wellington = best;
  out.wellingtonTrainsSeen = await page.evaluate(() => window.medfordWalk.modules.life.stats().trains);
  assert.ok(best.voices > 0, "live voices at Wellington");
  // Off: silent within 0.5 s.
  const t0 = Date.now();
  await press(page, "#sfx");
  await page.waitForTimeout(450);
  const off = await page.evaluate(() => {
    const W = window.medfordWalk, e = W.sound.engine, s = e.stats();
    return {state: s.state, on: s.on, pressed: document.getElementById("sfx").getAttribute("aria-pressed"), updates: s.updates};
  });
  out.offAfterMs = Date.now() - t0;
  out.off = off;
  assert.equal(off.state, "suspended");
  assert.equal(off.pressed, "false");
  await page.waitForTimeout(1000);
  assert.equal((await stats()).updates, off.updates, "no audio updates while off");
  // Reload: stays off, a tap fetches nothing.
  sfx.length = 0;
  await page.reload();
  await settle();
  if (phone) await page.touchscreen.tap(200, 560);
  else await page.mouse.click(700, 600);
  await page.waitForTimeout(1500);
  out.reload = {pressed: await page.locator("#sfx").getAttribute("aria-pressed"), state: (await stats()).state, clips: sfx.length};
  assert.equal(out.reload.pressed, "false");
  assert.equal(out.reload.clips, 0);
  // Geometry: on again, then Geometry is silent.
  await press(page, "#sfx");
  await page.waitForTimeout(1500);
  out.onAgain = (await stats()).voices;
  await press(page, "#mode");
  await page.waitForTimeout(1500);
  s = await stats();
  out.geometry = {voices: s.voices, hearing: s.hearing, trafficGain: s.trafficGain};
  assert.equal(s.voices, 0);
  assert.deepEqual(errors, []);
  assert.deepEqual(outside, [], "nothing asked of another host");
  console.log(JSON.stringify(out));
  console.log("Medford Walk sound effects browser checks passed.");
  await browser.close();
})().catch(e => {
  console.error(e);
  process.exit(1);
});
