# Tasks

## 1. Pure rules (no browser, no network)

- [x] 1.1 Carry the trip id on a live report row (`vehicles.mjs` `readVehicles`) and the stop ids on a bus shape (`routeShapes`). Verify: unit tests read a trip id, drop an invalid one, and find the 96 pattern's stops on its shape.
- [x] 1.2 Add `ride.mjs`: the follow camera for Chase and Seat, the heading ease, the zoom and look limits. Verify: unit tests place the Chase eye behind and above a vehicle heading north and east, the Seat eye ahead of its front, keep the eye over the ground, and ease a heading across north without a jump.
- [x] 1.3 Add the stops ahead of a report along its shape, with tolerances and the passed slack. Verify: unit tests on the real route 96 pattern and the Orange Line shape list stops in route order and drop passed and distant stops.
- [x] 1.4 Add the end conditions and their messages, and the board's rideable trip match. Verify: unit tests cover each reason in order, the boundary test against the OpenStreetMap boundary the Walk loads (`data/medford/osm/boundary.json.gz`), and a ride state that never moves beyond a stepped vehicle's target.

## 2. Wiring

- [x] 2.1 `life.mjs`: a live vehicle's pose and its list of drawn ids for the ride. `live.mjs`: where each report of the last answer went. Verify: the browser check reads a pose at the drawn mesh.
- [x] 2.2 `ride-panel.mjs`: start, follow each frame after the street life moves and before the light renders, end with a reason, restore the walker's view. Verify: browser check.
- [x] 2.3 `movement.mjs` and `ui.mjs`: keys, drag, wheel and pinch go to the ride; the live vehicle card offers Ride along; the walk bar hides while riding. `board.mjs`: a Ride button on rows with a drawn vehicle. Verify: browser check.
- [x] 2.4 `index.html` and `walk.css`: the ride panel on desktop and phone. Verify: screenshots at 1400x900 and 390x844.

## 3. Checks

- [x] 3.1 Add `medford/walk/ride.e2e.cjs` with hand-written `/vehicles` and `/predictions` answers: start from a tap and from a board row, follow between reports without passing the latest, Chase and Seat, the end messages for leaving Medford, a lost report and Live off, Escape, no console errors, nothing stored, the address unchanged, the request count, desktop and phone. Verify: the run passes and its screenshots are looked at.
- [x] 3.2 Update `medford/walk/README.md` with a Ride along section. Rebuild `app.js` with `node medford/walk/bundle.mjs`. Verify: `node medford/walk/bundle.mjs --check`.
- [x] 3.3 Run `node --test medford/walk/walk.test.mjs medford/walk/fronts.test.mjs`, `python3 -m unittest test_medford_walk`, `python3 medford/check_pages.py`, `openspec validate medford-ride-along --strict`. Verify: all pass; `git status` shows no Cambridge path.

## Workflow follow-up

- Commit on the topic branch. No push, publish or merge without the owner's approval.
- Archive this change after the owner accepts it.
