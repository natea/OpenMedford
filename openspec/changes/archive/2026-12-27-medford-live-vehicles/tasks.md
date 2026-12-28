# Tasks

## 1. Pure rules (no browser, no network)

- [x] 1.1 Add the EPSG 2249 forward projection (longitude and latitude to Medford local feet) as a pure function in `medford/walk/src/`. Verify: a unit test projects each station in `data/medford/layers/mbta-stations.json` and finds it within the stated few-foot tolerance of its point in `service-shapes.json`.
- [x] 1.2 Add the vehicle request URL builder for `/vehicles` (route ids from the layers, `include=trip`, sparse fields). Verify: unit test checks the origin, path, fields and that an invalid route id throws; no key and no coordinates appear in the URL.
- [x] 1.3 Add the report reader: from a V3 response to `{id, route, direction, x, y, bearing, status, updated, headsign}`, dropping reports with a bad id, no position, a route outside the layers, or an `updated_at` older than 90 s. Verify: unit tests with a fixture response cover each drop and a headsign containing `<b>`.
- [x] 1.4 Add snapping: match a report to the shapes of its route and direction, return the shape and distance along it within tolerance (bus 120 ft, rail 150 ft), or "off the mapped route". Verify: unit tests place a point on a real route 96 line, a point 500 ft off it, and a point on the other direction's line.
- [x] 1.5 Add the movement rule: ease toward the target, never past it, hold when `STOPPED_AT`, jump on a backward correction. Verify: unit tests step the rule through two reports and assert the position never exceeds the target.
- [x] 1.6 Add the shared request budget (18 a minute cap, backoff on 429 using `x-ratelimit-reset` or 30 s). Verify: unit test simulates a minute of board and vehicle requests and counts 20 or fewer.

## 2. Network and state

- [x] 2.1 Add the vehicle poller: 10 s interval while on and the tab is visible, abort on off or hidden, one request site, failure and rate-limit states exposed. Verify: unit source check that the module has one fetch site guarded by the on and visible test, as the board has.
- [x] 2.2 Move the Departures board onto the shared budget without changing its behaviour. Verify: the existing board unit tests and the board section of `walk.e2e.cjs` pass unchanged.

## 3. Drawing

- [x] 3.1 In `life.mjs`, add the live state: while on, spawn no illustrated bus or train and drop existing ones; cars, people and furniture unchanged. Verify: e2e asserts no mesh named "(illustration)" bus or train exists while live is on, and that they return when it is off.
- [x] 3.2 Draw live buses and trains from the poller's list with the existing models, placement and shadows; name and label them as live positions, not illustration. Verify: e2e with a stubbed response asserts a bus mesh within a few feet of the stubbed position's projection and a train on the Orange Line track.
- [x] 3.3 Sign live vehicles with route and trip headsign (route alone when none), with a capped texture cache. Verify: e2e reads the sign mesh names for the stubbed route and headsign; a frame is rendered and looked at for a bus front and a train end.
- [x] 3.4 Apply the phone cap (nearest 6 buses, 2 trains) and report "nearest N of M". Verify: e2e at 390x844 with a stub of ten buses asserts six drawn and the status text.

## 4. Interface

- [x] 4.1 Add the "Live MBTA vehicles" checkbox and note under Display > Transit in `index.html`, wired in `ui.mjs`; disabled in Geometry mode with a reason. Verify: e2e toggles it, checks `aria` state, and checks it is disabled in Geometry mode.
- [x] 4.2 Add the status line and the chip: on, count in Medford, count off the mapped route, last checked time, failure and delayed texts. Verify: e2e asserts each text against stubbed success, an empty response, a 429 and a failed request.
- [x] 4.3 Style the switch, status and chip in `walk.css` for desktop and phone. Verify: screenshots at 1400x900 and 390x844 show nothing overlapping the toolbar, the board or the Walk controls.

## 5. Privacy and limits checks

- [x] 5.1 Extend `walk.e2e.cjs`: no MBTA request before the switch is on, only `api-v3.mbta.com` while on, none after off, none in Geometry mode, and 20 or fewer in a minute with the board open too. Verify: the e2e run prints the counts and passes.
- [x] 5.2 Assert nothing is stored: no `localStorage`, `sessionStorage` or address change from live mode. Verify: e2e reads storage and the URL after a session.
- [x] 5.3 Run once against the real MBTA API by hand with the switch on and record the date, time, vehicle count and number off the mapped route. Verify: the figures are in the README's "checked" note; no fixture is taken from that run.

## 6. Documents and checks

- [x] 6.1 Update `medford/walk/README.md`: a "Live vehicles" section (what is asked, how often, tolerances, age limit, what is and is not real, the phone cap), the table row, the "no third-party request unless" sentence and the Limits list. Verify: the Medford page link check in `check_project.py` passes.
- [x] 6.2 Rebuild `medford/walk/app.js` with `node medford/walk/bundle.mjs`. Verify: `node medford/walk/bundle.mjs --check` reports a match.
- [x] 6.3 Run `node --test medford/walk/walk.test.mjs`, `python3 check_project.py`, `python3 check_project.py --viewer`, `python3 -m unittest test_medford_walk test_medford_pages` and `openspec validate medford-live-vehicles`. Verify: all pass, and Cambridge outputs are unchanged (`git status` shows no Cambridge path).
- [x] 6.4 Report changed paths, evidence, tests run and anything unverified on the status page. Verify: the page is updated with the commit id.

## Workflow follow-up

- Commit only when the owner asks. No push, publish or merge without the owner's approval.
- Archive this change after the owner accepts it.
