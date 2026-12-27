# Design

## Context

See proposal.md for why. What shapes the approach:

- The Walk is a static page with no server. `medford/walk/src/life.mjs` owns the illustrated buses and trains: it spawns them on MBTA shapes (`plan.busLines`, `plan.railLines`), moves them with `runLiner`, places them with `poseOn` and `poseBetween`, and since task 4.13 signs them from the shape's route. Trains are several car meshes hung along a shape.
- The Departures board (`src/board.mjs`, `src/departures.mjs`) already calls the MBTA V3 API under an opt-in rule, with a 20 s poll and a 4 s minimum gap. Unauthenticated clients get 20 requests a minute.
- The V3 API reports positions as longitude and latitude. Everything the Walk draws is in local feet on the Medford grid (EPSG 2249 minus 763,000 E and 2,978,000 N). No longitude and latitude conversion exists in `medford/walk/src/` or `viewer/` today.
- The transit layers give, for each bus pattern, a route, a direction and a line; for each rail shape a route, a direction and a line; and `data/medford/layers/mbta-stations.json` gives stations in longitude and latitude alongside `service-shapes.json` station points in feet.
- AGENTS.md: never invent a missing value, keep illustration apart from records, regenerate `app.js` from source, change no Cambridge file.

## Goals / Non-Goals

**Goals:**

- One request every 10 s covers every Medford route.
- Live vehicles reuse the existing vehicle models, signs and placement code.
- The pure rules (projection, reading a report, snapping, the movement bound, the request budget) are testable in Node without a browser.
- With the switch off, the Walk behaves exactly as it does today and makes no new request.

**Non-Goals:**

- Ride along (following or boarding a vehicle).
- Arrival predictions on the vehicles themselves. The Departures board has them.
- Vehicles outside Medford's drawn area, or on routes not in the Medford layers.
- An API key, a proxy, or reading the GTFS Realtime protobuf files.
- Occupancy, vehicle labels or car numbers, though the feed has some of them.

## Decisions

**1. V3 API `/vehicles`, one request for all Medford routes.**
`GET /vehicles?filter[route]=<17 ids>&include=trip&fields[vehicle]=latitude,longitude,bearing,current_status,direction_id,updated_at&fields[trip]=headsign`. Route ids come from the transit layers at run time, validated with the same id pattern the board uses. Alternatives: the GTFS Realtime CDN files (no CORS header, checked 2026-12-27, so unreadable from a page); a proxy (the project has no server and the owner asked for the V3 API); a bounding-box filter (the API filters by latitude, longitude and radius for stops, not vehicles; route filtering is exact and keeps the walker's position out of the request).

**2. A shared request budget for the board and the vehicles.**
A small pure scheduler holds the timestamps of the last minute's requests and answers "may I send now, and if not, when". Both the board and the vehicle poller ask it before sending. Vehicles poll every 10 s (6 a minute); the board keeps 20 s (3 a minute) plus its re-asks on moving, already spaced 4 s apart. The cap is set to 18 a minute to leave headroom. On HTTP 429 both back off using `x-ratelimit-reset` when present, otherwise 30 s. Alternative: independent timers, which can exceed 20 a minute while walking past many stops.

**3. Project longitude and latitude in the browser with the EPSG 2249 formula.**
A pure Lambert Conformal Conic forward function with the Massachusetts Mainland constants (NAD83, standard parallels 41°43′ and 42°41′, origin 41°N 71°30′W, false easting 200,000 m, false northing 750,000 m, US survey feet), minus the Medford origin. Verified in the unit tests against the four stations, which the repository holds in both systems: the test passes only if each projected station lies within a few feet of its `service-shapes.json` point. Alternatives: a local linear fit from the stations (four points, all in the south and west, poor in the north); shipping proj4 (a dependency for one formula).

**4. Snap to the route's shape within a tolerance; otherwise do not draw.**
A report is matched to the mapped shapes of its route and `direction_id` and projected onto the nearest one. Within tolerance (buses 120 ft, rail 150 ft; GPS in a street canyon is rough and shapes are approximate) the vehicle is placed on the shape at that distance along it, which gives a clean heading and keeps trains on the drawn track. Beyond tolerance the vehicle is **not drawn** and is counted in the status line ("2 off the mapped route"). The spec allows drawing at the raw position, but a bus drawn through a building reads as an error, and the count keeps the omission visible. Bus patterns in the layers are the typical ones only, so a bus on a variant can legitimately fall outside; that is the main expected cause. The tolerance values are constants in one place, stated in the README.

**5. Movement: ease along the shape to the latest report, never beyond.**
Each live vehicle keeps `s` (distance along its shape) and a target `s` from the latest report. Each frame `s` moves toward the target at the speed that would cover the gap in one poll interval, capped at a plausible maximum, and stops at the target. No dead reckoning past the target. `STOPPED_AT` pins the vehicle at its target at once. A report that puts the target behind the current `s` by more than a small slack (a GPS correction, or a new trip) places the vehicle at the target without animating backwards. Alternative: extrapolate at the last observed speed, which looks livelier and invents position, so it is rejected.

**6. Age limit and removal.**
A report whose `updated_at` is more than 90 s old is not drawn. A vehicle absent from a successful response is removed at once. After a failed request, drawn vehicles stand still and are removed as they pass 90 s. The MBTA updates positions roughly every few seconds for buses; 90 s tolerates one or two missed polls.

**7. Live mode replaces the illustrated transit in `life.mjs`.**
`life.mjs` gains a `live` state. While it is set, the spawn step skips `addLiner` for buses and trains and drops any illustrated ones; the live list is drawn with the same `makeBus`, `makeTrain`, `poseOn`, `poseBetween` and blob shadows. Cars, people and street furniture are unchanged. Live meshes carry their own label (`userData.live`, name "MBTA bus (live position)") and are **not** tagged as illustration, and the illustration label list gains nothing, since a reported position is not illustration. Geometry mode draws no vehicles, as today; the poller does not run there. Alternative: a separate module with its own meshes, which would duplicate placement and shadow code.

**8. Signs.**
Bus front: route and the trip's headsign from the feed (`include=trip`), upper-cased by the sign painter, drawn as text on a canvas, so markup is inert. Side and rear: route number. Train: line name and headsign. Where a report has no trip or headsign, the sign shows the route alone. Sign textures are cached by text and capped in number, with the oldest disposed, since headsigns are open-ended.

**9. The switch and status.**
Display menu, under the Transit heading beside Departures: a checkbox "Live MBTA vehicles" with a one-line note ("asks the MBTA every 10 seconds while on"). While on, a status line in the same panel and a small chip by the map read "Live vehicles on · N in Medford · checked 9:14a ET", or the failure text. Not written to the address or to storage. Disabled in Geometry mode with the reason in its title.

**10. Phone limits.**
The illustrated cap is one bus on a phone. Live mode cannot hide real vehicles to save frames, so on a phone it draws the nearest vehicles up to a cap (6 buses, 2 trains) and says "nearest 6 of N" when more are in range. Trains keep the existing phone cap of three cars.

## Risks / Trade-offs

- [The projection is wrong by more than a few feet] → the station test fails the build; the tolerance for it is stated in the test.
- [A route's typical shape differs from the trip's real path] → the vehicle is omitted and counted, never forced onto the wrong street. Trade-off: some real buses are not drawn.
- [Rate limit shared with other tabs or people behind one address] → backoff on 429 and a visible "delayed" state. No key is added without the owner's say.
- [Empty streets] → with live mode on, a quiet hour shows no buses. The status line gives the count so an empty street is understood as real.
- [A train's reported position is one point for a whole train] → the consist is hung behind that point along the shape, as the illustrated trains are. The car count is the fleet's typical one, which is illustration around a reported position; the README says so.
- [MBTA terms] → the developers page and license terms were not opened in this session beyond the endpoint check. The README repeats that, as it does for the board.
- [Frame time] → live vehicles are at most a few dozen meshes of the existing kind; the e2e frame measure runs with live mode on.

## Migration Plan

No data migration. The switch is off by default, so shipping it changes nothing until used. Rollback is reverting the commit; no stored state exists.

## Open Questions

- Whether a tapped live vehicle should open a card (route, headsign, status, report time). It does not change the specs or tasks above and can follow.
