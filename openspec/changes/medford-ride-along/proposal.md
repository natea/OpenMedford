# Proposal

## Why

Since `medford-live-vehicles` the Medford Walk can draw the MBTA buses and trains where the MBTA reports them, and the Departures board lists the trips leaving the stops near the walker. The owner approved (2026-12-27) the next step: follow one of those vehicles in 3D, as the Cambridge walk lets a visitor ride a live bus or train (upstream commit 18af9cda, `viewer/ride-camera.js`). Seeing the street from a real 96 as it runs is the point; it must not become a way to show a vehicle where the MBTA has not put it.

## What Changes

- Add **Ride along** to the Medford Walk. From a drawn live vehicle (tap it) or from a Departures board row whose trip has a drawn live vehicle, the camera follows that vehicle along its route.
- Two views: **Chase** (behind and above the vehicle, the default) and **Seat** (at the front, looking along the route). Drag turns the view, the wheel or a pinch comes nearer or goes further in Chase.
- The camera follows the drawn live vehicle, which already eases toward the latest MBTA report and never past it (`vehicles.mjs` `retarget` and `stepVehicle`). The ride adds no movement rule of its own.
- A ride panel shows the route, the trip's headsign, the next mapped stops ahead of the latest report (from the pinned schedule feed in `data/medford/layers/`), when the position was checked, and which parts are illustration.
- The ride ends, with a message that says why, when the latest report lies outside Medford's boundary, when the MBTA no longer reports the vehicle where it can be drawn (absent, too old, or off the mapped route), when the trip changes, when Live vehicles is turned off, and when the Walk switches to Geometry. Escape or the **Get off** button ends it too, and the walker is where they were before the ride.
- Off by default and only offered while Live MBTA vehicles is on in Illustrated mode. No new request to the MBTA, nothing stored, nothing added to the address, no key.

## Capabilities

### New Capabilities

- `ride-along`: following one live MBTA vehicle in the Medford Walk: when a ride may start, how the camera follows a reported vehicle, what the ride panel shows and from which source, when and how a ride ends, and what it may not do (request, store, extrapolate).

### Modified Capabilities

None. `live-vehicles` (unarchived, in `medford-live-vehicles`) is not changed in its requirements: the ride reads the vehicles it already draws, and the request stays the one poll every 10 seconds.

## Impact

- Code: `medford/walk/src/ride.mjs` (new, pure: ride state, follow math, next stops, end conditions), `medford/walk/src/ride-panel.mjs` (new: the panel, the camera and the start and end of a ride), small hooks in `life.mjs` (a live vehicle's pose and card), `live.mjs` (where each report of the last answer went), `vehicles.mjs` (the trip id on a row, the stops on a shape), `board.mjs` (a Ride button on a row), `movement.mjs` (keys and drag go to the ride while one runs), `ui.mjs` (the live vehicle card), `app.mjs`, `index.html`, `walk.css`, generated `app.js`.
- Tests: `medford/walk/walk.test.mjs` (pure rules), a new browser check `medford/walk/ride.e2e.cjs` with hand-written MBTA responses.
- Docs: `medford/walk/README.md`.
- External service: none new. The ride uses the Live vehicles answers already requested.
- Not affected: the Cambridge viewer, the Medford data layers, the build scripts.
