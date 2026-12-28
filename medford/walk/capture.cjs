// Matched screenshots of the Medford Walk and the Cambridge walk, for side-by-side review.
// Serve the repository root, make playwright-core available (NODE_PATH) with a local Chrome, then run:
//   node medford/walk/capture.cjs http://127.0.0.1:8000/ /tmp/walk-capture
// Saves, at desktop 1400x900 and phone 390x844 (device pixel ratio 1, touch):
//   medford-<place>-<illustrated|geometry>-<desktop|phone>.png  for five Medford places
//   cambridge-<central|side-street>-<desktop|phone>.png        the Cambridge walk, as the bar
// and index.json with each URL, the frame and work time while settled, and the load time.
// Each shot waits until the scene has finished loading: for Medford, every tile in range and the street
// section block are built (medfordWalk.stats().settled); for Cambridge, the cover is gone and the scene
// is no longer aria-busy. Then two more frames and a short pause.
const {chromium} = require("playwright-core");
const {mkdirSync, writeFileSync} = require("node:fs");
const {join} = require("node:path");

const base = new URL(process.argv[2] || "http://127.0.0.1:8000/");
const out = process.argv[3] || "walk-capture";
mkdirSync(out, {recursive: true});

// Medford views: #east,north,heading on the Medford grid (feet) or a place key.
const MEDFORD = [
  ["medford-square", "#medford-square"],             // Medford Square, the opening view (views.mjs): High Street, east along the shop fronts
  ["west-medford", "#-7627.1,829.6,0"],              // West Medford, the OpenStreetMap place point
  ["salem-street-shops", "#-660.1,-190,88"],         // Salem Street shop block, looking east
  ["residential-side-street", "#1032.2,197.1,169"],  // Vine Street, a residential street
  ["wellington", "#5848.8,-2952.6,105"],             // Wellington, Third Street by the OpenStreetMap place point
];
const CAMBRIDGE = [
  ["central", "walk.html#street=central"],           // the owner's bar
  ["side-street", "walk.html#point=4338,-1581"],     // Norfolk Street, an ordinary side street
];
const SIZES = [
  ["desktop", {viewport: {width: 1400, height: 900}}],
  ["phone", {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, deviceScaleFactor: 1}],
];
const frames = page => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));

async function medford(browser, size, opts, name, hash, mode) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const url = new URL("medford/walk/" + (mode === "geometry" ? "?mode=geometry" : "") + hash, base).href;
  const t0 = Date.now();
  await page.goto(url);
  await page.waitForFunction(() => window.medfordWalk && window.medfordWalk.ready && window.medfordWalk.stats().settled,
    null, {timeout: 120000});
  const loaded = Date.now() - t0;
  await frames(page);
  await page.waitForTimeout(1200);
  const s = await page.evaluate(() => {
    const st = window.medfordWalk.stats();
    return {frame: st.frame, work: st.work, structures: st.structures, tiles: st.tiles, block: st.block, light: st.light};
  });
  const file = `medford-${name}-${mode}-${size}.png`;
  await page.screenshot({path: join(out, file)});
  await ctx.close();
  return {file, url, loaded_ms: loaded, errors, ...s};
}

async function cambridge(browser, size, opts, name, link) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const url = new URL(link, base).href;
  const t0 = Date.now();
  await page.goto(url);
  await page.locator("#cover").waitFor({state: "hidden", timeout: 120000});
  await page.waitForFunction(() => !document.querySelector("#scene").hasAttribute("aria-busy"), null, {timeout: 120000});
  const loaded = Date.now() - t0;
  await frames(page);
  await page.waitForTimeout(1500);
  const file = `cambridge-${name}-${size}.png`;
  await page.screenshot({path: join(out, file)});
  await ctx.close();
  return {file, url, loaded_ms: loaded, errors};
}

(async () => {
  const browser = await chromium.launch({channel: "chrome", headless: !process.env.HEADED,
    args: ["--enable-gpu", "--use-angle=metal", "--ignore-gpu-blocklist"]});
  const shots = [];
  for (const [size, opts] of SIZES) {
    for (const [name, hash] of MEDFORD)
      for (const mode of ["illustrated", "geometry"]) {
        const r = await medford(browser, size, opts, name, hash, mode);
        console.log(r.file, `${r.loaded_ms} ms to settle; work a frame median ${r.work.median} ms, 95th ${r.work.p95} ms`);
        shots.push(r);
      }
    for (const [name, link] of CAMBRIDGE) {
      const r = await cambridge(browser, size, opts, name, link);
      console.log(r.file, `${r.loaded_ms} ms to settle`);
      shots.push(r);
    }
  }
  await browser.close();
  writeFileSync(join(out, "index.json"), JSON.stringify({base: base.href, taken: new Date().toISOString(), shots}, null, 1) + "\n");
  const bad = shots.filter(s => s.errors.length);
  if (bad.length) {
    console.error("Page errors:", JSON.stringify(bad.map(s => [s.file, s.errors])));
    process.exit(1);
  }
  console.log(`${shots.length} screenshots in ${out}`);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
