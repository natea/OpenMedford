// Optional Chrome check of the Medford parcel map. Serve the repository root first:
//   python3 -m http.server 8000 --bind 127.0.0.1
//   NODE_PATH=<folder holding playwright-core> node medford/map/browser-smoke.cjs [base-url] [screenshot-folder]
// Fails on a page error, a request outside the server, or a search or link that does not work.
'use strict';
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');

const base = (process.argv[2] || 'http://127.0.0.1:8000/').replace(/\/?$/, '/');
const shots = process.argv[3] || '';

async function check(browser, size, name) {
  const page = await browser.newPage({ viewport: size, deviceScaleFactor: 1 });
  const errors = [], outside = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('request', (r) => {
    const u = r.url();
    if (!u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:')) outside.push(u);
  });
  page.setDefaultTimeout(20000);
  const at = (s) => page.locator(s);

  // Search by street address.
  await page.goto(base + 'medford/map/');
  await page.waitForFunction(() => document.documentElement.dataset.parcels);
  assert.equal(await page.evaluate(() => document.documentElement.dataset.parcels), '14823');
  assert.equal(await page.evaluate(() => document.documentElement.dataset.structures), '17942');
  if (shots) await page.screenshot({ path: path.join(shots, `map-${name}-city.png`) });
  await at('#q').fill('85 george p hassett drive');
  await at('#list button').first().click();
  assert.match(await at('#details h2').innerText(), /85 GEORGE P HASSETT DR/);
  assert.match(await at('#details').innerText(), /F_762605_2977645/);
  assert.match(await at('#details').innerText(), /Measured area/);
  assert.match(await at('#details').innerText(), /Recorded lot size/);
  assert.match(await at('#details').innerText(), /FY2026/);
  assert.equal(new URL(page.url()).hash, '#lot=F_762605_2977645');
  if (shots) await page.screenshot({ path: path.join(shots, `map-${name}-parcel.png`) });

  // Search by map-parcel id, in a loose form.
  await at('#q').fill('m 9 13');
  await at('#list button').first().click();
  assert.match(await at('#details').innerText(), /M-09-13/);

  // Search by LOC_ID.
  await at('#q').fill('F_764244_2985295');
  await at('#list button').first().click();
  assert.match(await at('#details h2').innerText(), /80 AQUAVIA RD/);

  // Search by STRUCT_ID: imagery date and height with its basis.
  await at('#q').fill('231408_908612');
  await at('#list button').first().click();
  const s = await at('#details').innerText();
  assert.match(s, /STRUCT_ID 231408_908612/);
  assert.match(s, /Imagery date\s+2011/);
  assert.match(s, /28\.8 ft/);
  assert.match(s, /Height basis/);
  assert.match(s, /City of Medford GIS: reuse terms unconfirmed/);
  assert.equal(new URL(page.url()).hash, '#struct=231408_908612');
  assert.equal(await at('.share a').getAttribute('href'), '../atlas.html#row=1');
  if (shots) await page.screenshot({ path: path.join(shots, `map-${name}-structure.png`) });

  // A shared link reopens the same selection.
  const fresh = await browser.newPage({ viewport: size });
  fresh.on('pageerror', (e) => errors.push(String(e)));
  await fresh.goto(base + 'medford/map/#par=M-09-13');
  await fresh.waitForFunction(() => document.documentElement.dataset.selected);
  assert.match(await fresh.locator('#details').innerText(), /F_762605_2977645/);
  await fresh.goto(base + 'medford/map/#row=1');
  await fresh.waitForFunction(() => document.documentElement.dataset.selected === 'b:0');
  await fresh.close();

  // Clicking the map picks a feature.
  await at('#fit').click();
  const box = await at('#map').boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForFunction(() => document.documentElement.dataset.selected !== undefined);

  // The 3D atlas opens a shared structure link and links back to the same selection here.
  await page.goto(base + 'medford/atlas.html#struct=231408_908612');
  await page.waitForFunction(() => document.documentElement.dataset.drawn || document.documentElement.dataset.error);
  assert.equal(await page.evaluate(() => document.documentElement.dataset.error), undefined);
  await page.waitForFunction(() => /231408_908612/.test(document.getElementById('details').innerText));
  assert.equal(await at('.share a').getAttribute('href'), 'map/#struct=231408_908612');
  assert.match(await at('#lede').innerText(), /City of Medford GIS: reuse terms unconfirmed/);
  if (shots) await page.screenshot({ path: path.join(shots, `atlas-${name}-structure.png`) });
  await at('#q').fill('85 GEORGE P');
  await at('#list button').first().click();
  assert.equal(new URL(page.url()).hash, '#lot=F_762605_2977645');
  assert.equal(await at('.share a').getAttribute('href'), 'map/#lot=F_762605_2977645');

  assert.deepEqual(errors, []);
  assert.deepEqual(outside, []);
  await page.close();
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await check(browser, { width: 1400, height: 900 }, 'desktop');
    await check(browser, { width: 390, height: 844 }, 'phone');
    console.log('Medford parcel map browser check passed.');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
