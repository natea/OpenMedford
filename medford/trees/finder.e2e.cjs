// Optional browser test with playwright-core and a local Chrome installation.
// Serve the repository root, then run: node medford/trees/finder.e2e.cjs [url ending in /medford/trees/] [screenshot dir]
const {chromium} = require("playwright-core");
const assert = require("node:assert/strict");
const {join} = require("node:path");
const base = process.argv[2] || "http://127.0.0.1:8000/medford/trees/";
const screenshots = process.argv[3];

async function check(browser, phone) {
  const viewport = phone ? {width: 390, height: 844} : {width: 1400, height: 900};
  const page = await browser.newPage({viewport, hasTouch: phone, isMobile: phone});
  page.setDefaultTimeout(8000);
  const errors = [];
  const $ = selector => page.locator(selector);
  const shot = name => screenshots && page.screenshot({path: join(screenshots, `trees-${phone ? "phone" : "desktop"}-${name}.png`)});
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", res => {if (!res.ok()) errors.push(res.url());});
  await page.route("**/*", route => {
    if (new URL(route.request().url()).origin === new URL(base).origin) return route.continue();
    errors.push(route.request().url());
    return route.abort();
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {value: {writeText: async value => {window.copied = value;}}});
  });
  const ready = async () => {
    await page.waitForFunction(() => !document.querySelector("#query").disabled);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
  };
  await page.goto(base);
  await ready();
  assert.match(await $("#total").innerText(), /10,151 records/);
  assert.match(await $("#credit").innerText(), /City of Medford GIS: reuse terms unconfirmed/);
  assert.match(await $(".caveat").innerText(), /not proof that a tree stands there today/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), viewport.width);
  await shot("open");

  // A record link with the snapshot date and row.
  await page.goto(base + "?ref=x#date=2026-12-27&row=8868&extra=1");
  await ready();
  await $("#detail").waitFor();
  assert.equal(await $("#treeName").innerText(), "Elm, American");
  assert.match(await $("#near").innerText(), /503 Main St/);
  assert.match(await $("#fields").innerText(), /Trunk diameter\s+60/);
  assert.match(await $("#identifier").innerText(), /row 8868 · snapshot Dec 27, 2026/);
  await $("#share").click();
  assert.equal(await page.evaluate(() => window.copied), base + "#date=2026-12-27&row=8868");
  await shot("record");
  await $("#next").click();
  assert.doesNotMatch(page.url(), /row=8868$/);
  await page.goBack();
  await page.waitForFunction(() => document.querySelector("#identifier").innerText.includes("8868"));
  await $("#close").click();
  await $("#legend").waitFor();

  // Street search with the keyboard or a tap.
  await $("#query").fill("high st");
  if (phone) await page.getByRole("option", {name: /^High St/}).tap();
  else {await $("#query").press("ArrowDown"); await $("#query").press("Enter");}
  assert.equal(await $("#query").inputValue(), "High St");
  assert.equal(await $("#total").innerText(), "115 records");
  // Species search by scientific name.
  await $("#species").fill("acer rubrum");
  if (phone) await page.getByRole("option", {name: /^Maple, Red/}).tap();
  else {await $("#species").press("ArrowDown"); await $("#species").press("Enter");}
  assert.equal(await $("#species").inputValue(), "Maple, Red");
  await $("#random").click();
  await $("#detail").waitFor();
  assert.equal(await $("#treeName").innerText(), "Maple, Red");
  assert.match(page.url(), /street=High\+St&species=Maple%2C\+Red&date=2026-12-27&row=\d+$/);
  await $("#reset").click();
  assert.match(await $("#total").innerText(), /10,151 records/);

  // Park and planting year filters, and a quick group.
  await $("#park").selectOption("*");
  assert.equal(await $("#total").innerText(), "2,581 records");
  await $("#year").selectOption("2022");
  const both = await $("#total").innerText();
  await $("#park").selectOption("");
  assert.equal(await $("#total").innerText(), "175 records");
  assert.match(page.url(), /year=2022/);
  await $("#year").selectOption("none");
  assert.equal(await $("#total").innerText(), "9,586 records");
  await $("#reset").click();
  const sites = page.getByRole("button", {name: "Vacant site or stump, 1,310 records"});
  if (!phone) {
    await sites.click();
    assert.equal(await $("#total").innerText(), "1,310 records");
    await $("#next").click();
    assert.match(await $("#fact").innerText(), /not a standing tree/);
    await $("#reset").click();
  }
  await $("#park").selectOption("Thomas Brooks Park");
  assert.equal(await $("#total").innerText(), "875 records");
  await shot("park");
  await $("#reset").click();
  assert.ok(/records/.test(both));

  // A blank inventory name shows the planting layer species and says so.
  await page.goto(base + "#date=2026-12-27&row=9981");
  await page.waitForFunction(() => document.querySelector("#identifier").innerText.includes("9981"));
  assert.equal(await $("#treeName").innerText(), "Elm 'Princeton'");
  assert.match(await $("#fields").innerText(), /Common name\s+blank in the inventory/);
  assert.match(await $("#fields").innerText(), /Planted\s+2024/);
  await $("#close").click();

  // Sources and planting lists.
  await $("#about").click();
  assert.equal(await $("#references li").count(), 5);
  assert.match(await $("#limits").innerText(), /972 vacant planting sites and 338 stumps/);
  assert.match(await $("#limits").innerText(), /50 pairs of rows lie within 3 feet/);
  await page.keyboard.press("Escape");
  await $("#sources").waitFor({state: "hidden"});
  await $("#openPlantings").click();
  assert.match(await $("#plantingSummary").innerText(), /2020: 101 entries listing 121 trees. The document states 120/);
  await $("#plantingYear").selectOption("2022");
  assert.match(await $("#plantingSummary").innerText(), /139 entries listing 180 trees. The document states 181/);
  await $("#plantingFilter").fill("ginkgo");
  assert.ok(await $("#plantingRows tr").count() > 0);
  await shot("plantings");
  await page.keyboard.press("Escape");
  await $("#plantings").waitFor({state: "hidden"});

  // Keyboard map use.
  await $("#map").press("+");
  await $("#map").press("ArrowRight");
  await $("#map").press("Enter");
  await $("#detail").waitFor();
  await page.keyboard.press("Escape");
  await $("#legend").waitFor();
  await $("#fit").click();
  await page.goto(base + "#date=2020-01-01&row=8868");
  await page.getByText(/Link unavailable/).waitFor();
  assert.equal(await $("#detail").isVisible(), false);
  assert.deepEqual(errors, []);
  await page.close();
  console.log((phone ? "Phone" : "Desktop") + " Medford tree finder passed.");
}

(async () => {
  const browser = await chromium.launch({channel: "chrome", args: ["--disable-gpu"]});
  try {
    await check(browser, false);
    await check(browser, true);
  } finally {await browser.close();}
})().catch(err => {console.error(err); process.exitCode = 1;});
