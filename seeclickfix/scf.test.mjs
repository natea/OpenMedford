// Run with: node --test seeclickfix/scf.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { local, sanitize, nearby, approxAddress, walkLink, reportLink, dryRunPayload, RateGate, issuesUrl, movedEnough } from "./scf.mjs";

test("projection matches layers/shapes.py local() to 0.05 ft", () => {
  // Reference values printed by: python3 -c "from layers import shapes; print(shapes.local(lon, lat))"
  const cases = [
    [-71.1037, 42.3655, 2266.37, -4533.7],
    [-71.1062, 42.4184, 1501.75, 14741.16],
    [-71.1188, 42.3734, -1827.23, -1673.37],
  ];
  for (const [lon, lat, e, n] of cases) {
    const [x, y] = local(lon, lat);
    assert.ok(Math.abs(x - e) < 0.05 && Math.abs(y - n) < 0.05, `${lon},${lat} -> ${x},${y}`);
  }
});

const raw = {
  id: 1, status: "Open", summary: "Pothole <b>", description: "secret detail", lat: 42.365512345, lng: -71.103798765,
  address: "12-14 Example St Cambridge, MA, 02139, USA", created_at: "2026-12-01T10:00:00-05:00",
  updated_at: "2026-12-02T10:00:00-05:00", html_url: "https://seeclickfix.com/issues/1-pothole",
  request_type: { title: "Pothole", organization: "Cambridge, MA" },
  reporter: { name: "Someone", avatar: { full: "https://x/y.jpg" } }, media: { image_full: "https://x/z.jpg" },
  private_visibility: false,
};

test("sanitize keeps only the allowlist", () => {
  const s = sanitize(raw);
  assert.deepEqual(Object.keys(s).sort(), ["created", "id", "lat", "link", "lng", "organization", "status", "summary", "type", "updated", "where"].sort());
  assert.equal(s.where, "Example St Cambridge");
  assert.equal(s.summary, "Pothole b");
  assert.equal(s.lat, 42.3655);
  assert.equal(JSON.stringify(s).includes("Someone"), false);
  assert.equal(JSON.stringify(s).includes("jpg"), false);
  assert.equal(JSON.stringify(s).includes("secret"), false);
});

test("sanitize rejects private, bad coordinates and foreign links", () => {
  assert.equal(sanitize({ ...raw, private_visibility: true }), null);
  assert.equal(sanitize({ ...raw, lat: "x" }), null);
  assert.equal(sanitize({ ...raw, html_url: "https://evil.example/issues/1" }).link, "");
  assert.equal(sanitize({ ...raw, html_url: "javascript:alert(1)" }).link, "");
});

test("nearby sorts by distance", () => {
  const p = { lat: 42.3655, lng: -71.1037 };
  const out = nearby([{ ...raw, id: 2, lat: 42.37, lng: -71.1037 }, raw], p);
  assert.deepEqual(out.map((r) => r.id), [1, 2]);
  assert.ok(out[0].meters < 20 && out[1].meters > 400);
});

test("approxAddress drops house numbers only", () => {
  assert.equal(approxAddress("Massachusetts Ave & Prospect St Cambridge, MA"), "Massachusetts Ave & Prospect St Cambridge");
  assert.equal(approxAddress("2-98 Chestnut St Medford, MA, 02155, USA"), "Chestnut St Medford");
});

test("walk link only inside Cambridge", () => {
  assert.equal(walkLink({ lat: 42.3655, lng: -71.1037 }), "../walk.html#point=2266,-4534");
  assert.equal(walkLink({ lat: 42.4184, lng: -71.1062 }), "");
});

test("report deep link and dry-run payload never claim to send", () => {
  assert.match(reportLink({ lat: 42.3655, lng: -71.1037 }), /^https:\/\/seeclickfix\.com\/web_portal\/community\/report\/location\?.*lat=42\.365500/);
  const d = dryRunPayload({ point: { lat: 42.3655, lng: -71.1037 }, address: "Mass Ave", requestTypeId: 14027, answers: { summary: "x" } });
  assert.equal(d.sent, false);
  assert.equal(d.body.anonymize_reporter, true);
});

test("rate gate and movement threshold", () => {
  let now = 0;
  const g = new RateGate(2, 1000, () => now);
  assert.equal(g.take(), true); assert.equal(g.take(), true); assert.equal(g.take(), false);
  now = 1001; assert.equal(g.take(), true);
  assert.equal(movedEnough(null, { lat: 0, lng: 0 }), true);
  assert.equal(movedEnough({ lat: 42, lng: -71 }, { lat: 42.0001, lng: -71 }), false);
  assert.match(issuesUrl({ lat: 42.3655, lng: -71.1037 }), /status=open%2Cacknowledged/);
});

test("Medford points link to the Medford Walk on its own grid", async () => {
  const { medfordLocal, sceneLink } = await import("./scf.mjs");
  // layers/shapes.py local() shifted by (761000-763000, 2963000-2978000): -498.25, -258.84
  const [e, n] = medfordLocal(-71.1062, 42.4184);
  assert.ok(Math.abs(e + 498.25) < 0.05 && Math.abs(n + 258.84) < 0.05);
  assert.deepEqual(sceneLink({ lat: 42.4184, lng: -71.1062 }), { city: "Medford", url: "../medford/walk/index.html#-498.3,-258.8,0" });
  assert.equal(sceneLink({ lat: 42.3655, lng: -71.1037 }).city, "Cambridge");
  assert.equal(sceneLink({ lat: 42.30, lng: -71.0 }), null);
});
