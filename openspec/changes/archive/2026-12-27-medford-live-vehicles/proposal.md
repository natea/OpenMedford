# Proposal

## Why

The Medford Walk draws buses and trains on real MBTA route shapes and, since task 4.13 of `port-to-medford`, signs them with their route. But when one passes is made up, so a signed 96 driving by is not a 96 that is there. The owner asked (2026-12-27) for the realtime data, so that what drives by is what is running.

The MBTA's GTFS Realtime files (`cdn.mbta.com/realtime/VehiclePositions.pb` and its JSON forms) answer without an `Access-Control-Allow-Origin` header, so a static page cannot read them. The MBTA V3 API `/vehicles` endpoint carries the same vehicle positions, allows any origin and filters by route. Checked 2026-12-27: it returned 28 vehicles for eight Medford routes with no key. The Departures board (task 4.12) already uses the same service under the same rules.

## What Changes

- Add an opt-in **Live vehicles** switch to the Medford Walk's Display menu, off by default.
- While it is on, the browser asks `https://api-v3.mbta.com/vehicles` for the routes in the Medford transit layers (14 bus routes, Green-E, Orange, CR-Lowell) about every 10 seconds, and the Walk draws each reported vehicle where the MBTA says it is.
- While it is on, the illustrated buses and trains are not drawn, so a vehicle in view is never a mix of real and made up. They return when it is off.
- A live bus is signed with its real route and its trip's headsign. A live train is signed with its line name and its trip's headsign, which the feed does give for a live trip.
- A vehicle moves smoothly between reports along its route's shape. It is never moved past what the last report supports, and a vehicle with no fresh report is removed, not kept moving.
- The Walk states on screen when live vehicles are on, when they were last checked, and when the MBTA cannot be reached.
- The Display menu, the README and the illustration labels say which vehicles are live positions and which are illustration.
- No key, no account, nothing saved to `data/`, nothing kept in the address. Cambridge files are not touched.

## Capabilities

### New Capabilities

- `live-vehicles`: opt-in drawing of MBTA vehicles at their reported live positions in the Medford Walk: when the network is used, which vehicles are shown, how a report becomes a position on the street, what is shown when a report is stale, missing or off the mapped shape, and how live vehicles are told apart from illustration.

### Modified Capabilities

None. `openspec/specs/` holds no archived capability yet. The departures requirement added to `street-network` in the unarchived `port-to-medford` change is not changed; this change shares its request budget and its opt-in rule.

## Impact

- Code: `medford/walk/src/` (a new pure module for reading and placing vehicle reports, a small network module, `life.mjs` for drawing and for holding back the illustrated vehicles, `ui.mjs` and `index.html` for the switch and the status line, `departures.mjs` or a shared helper for the request budget), `medford/walk/walk.css`, generated `medford/walk/app.js`.
- Tests: `medford/walk/walk.test.mjs` (pure rules), `medford/walk/walk.e2e.cjs` (stubbed MBTA).
- Docs: `medford/walk/README.md`.
- External service: MBTA V3 API, unauthenticated, 20 requests a minute for each client address, shared with the Departures board. No new dependency, no paid service.
- Privacy: as with the board, the MBTA sees the browser's address and the route ids asked for. The request does not carry the walker's position.
- Not affected: the Cambridge viewer, the Medford data layers, the atlas, the build scripts.
