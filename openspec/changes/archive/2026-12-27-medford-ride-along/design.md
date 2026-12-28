# Design

## Context

See proposal.md for why. What shapes the approach:

- `life.mjs` draws each live vehicle from the poller's list (`liveUpdate`) and moves it every frame with `vehicles.mjs` `retarget` and `stepVehicle`: toward the latest report at the speed that covers the gap in one poll, never past it, standing still at `STOPPED_AT`, removed when absent from an answer or older than 90 s. A bus runs on its snapped shape 5.5 ft right of it; a train runs on the drawn track with its consist hung behind the head.
- `live.mjs` polls `/vehicles` every 10 s inside the shared budget (`budget.mjs`, 18 a minute for the board and the vehicles together). It knows, for each report of the last answer, whether it was drawn, outside the Walk's tiles or off the mapped route.
- `movement.mjs` owns the camera each frame and the keys, drag, wheel and pinch. Modules run their `frame` in creation order; the light module renders last.
- The transit layers give each typical bus pattern its stops in order (inside the City only) and each station its point and routes. The schedule feed in the layers has no times per stop that the Walk loads.
- Cambridge's ride (`viewer/walk.js` `followRide`, `advanceRide`, `leaveRide`; `viewer/ride-camera.js` `frameRide`, `seatRide`, `rideHeading`) follows the vehicle layer's own latest frame, never a raw GPS point, ends with a message when the trip has no fresh position on a mapped street or track, and leaves the pedestrian where they were.
- AGENTS.md: never invent a missing value, keep illustration apart from records, regenerate `app.js` from source, change no Cambridge file.

## Goals / Non-Goals

**Goals:**

- Follow a drawn live vehicle smoothly, with the same honesty rules as the drawing: no position beyond the latest report.
- Say why a ride ended, every time.
- Pure rules testable in Node: the ride state, the follow camera, the heading ease, the stops ahead, the end conditions.
- No new request, nothing stored, nothing in the address.

**Non-Goals:**

- Riding an illustrated (simulated) bus or train, or driving. Cambridge has those; Medford's illustrated transit is not a trip.
- Arrival times at the next stops. They would need `/predictions` for the trip (a new request every poll); the board already shows times for the stops near the walker.
- Following a vehicle outside Medford's boundary or off the mapped shapes.
- Interior models of the vehicles.

## Decisions

**1. Follow the drawn vehicle, not the report.**
The ride reads the pose of the live vehicle that `life.mjs` draws (`life.livePose(id)`: position, heading, ground, kind, report row and snapped shape). That pose already obeys the live movement rules, so the camera can never be ahead of what the MBTA reported, and a vehicle that is not drawn cannot be followed. Alternative: a second easing of the raw report in the ride module, which would duplicate the rules and could disagree with the drawing.

**2. Two views, after Cambridge's.**
Chase (default): the eye 72 ft behind a bus or 125 ft behind a train's head, at a pitch of 0.36 rad above the horizontal, looking at a point 6 ft over the vehicle's base; never lower than 12 ft over the ground under the eye. Seat: the eye 1 ft ahead of the vehicle's front (a bus front is 20 ft ahead of its centre; a train's head is the reported point) at 8.5 ft over the road for a bus and 10 ft over the ground for a train, looking along the heading, tilted by the drag. Dragging turns the view (orbit, and elevation in Chase, tilt in Seat); a wheel step or a pinch scales the Chase range between 0.5 and 2.2. The view's heading eases toward the vehicle's heading at a rate of 4 a second (`easeAngle`, as `rideHeading`) so a corner of the polyline does not snap the frame. Values are constants in `ride.mjs`.

**3. Start only from a drawn live vehicle.**
A ride can start when Live MBTA vehicles is on, the Walk is Illustrated, and the vehicle is drawn now. Entry points: the card of a tapped live vehicle (a Ride along button), and a Ride button on a Departures row whose trip id matches a drawn live vehicle's trip. A board row without a drawn vehicle has no Ride button; nothing is guessed from a prediction. The report row gains its trip id (`readVehicles`), which the feed already sends in the `trip` relationship.

**4. Next stops from the layers, measured from the latest report.**
For a bus, the stops of the snapped pattern (`bus-routes.json` stops in order); for a train, the stations on its route (`service-shapes.json`). Each stop is projected onto the snapped shape; one farther than 120 ft (bus) or 400 ft (station) from it is not listed. A stop is ahead when it lies more than 30 ft past the report's distance along the shape (the report, not the eased drawn point). The panel lists up to three, nearest first, with the distance along the shape rounded to 10 ft. With none left the panel says "No more mapped stops in Medford on this route". No time is shown, since the layers hold none the Walk loads.

**5. End conditions, checked every frame, with one message each.**
In order: Geometry mode ("Geometry draws no vehicles"; it also turns Live vehicles off, so it is checked first); Live vehicles off ("Live vehicles is off"); the vehicle not drawn: absent from the last answer ("The MBTA no longer reports this bus"), its report outside the Walk's area ("This bus left Medford"), off the mapped route ("This bus left the mapped route"), or dropped for age ("This bus's last report is more than 90 seconds old"); the latest report outside Medford's boundary (`data.boundary`, even-odd test) ("This bus left Medford"); the trip changed ("This bus finished its trip"). Each ends the ride, shows the message as a notice for 6 s, and restores the walker's view. Escape and Get off end it with no message beyond "You got off".

**6. The walker stays put.**
A ride changes the camera only. `ctx.state` (position and heading, which the address keeps) is not changed, so the address never carries a vehicle's position and getting off returns the view to the walker. Tiles stream around the camera, so the town loads around the vehicle; the phone cap of live vehicles counts from the ridden vehicle while riding so it is never left out.

**7. Input during a ride.**
`movement.mjs` asks the ride module first: while a ride runs, the walking keys, the walk bar and the wheel do not move the walker; drag, wheel and pinch go to the ride's view; Escape ends the ride. A tap still reads a record. The walk bar and Turn card are hidden while riding.

**8. Vehicle models.**
The existing illustrated bus and train bodies (`fleet-detail.mjs`) are used. The ride panel and the live vehicle card say the body, its lane offset, the car count and the easing are illustration around the MBTA's reported position.

**9. Frame time.**
The ride adds no mesh. The panel text is rebuilt at most four times a second. The phone keeps the live caps (6 buses, 2 trains) and the three-car train cap.

## Risks / Trade-offs

- [The vehicle stands still between reports when the MBTA has not moved it] → that is the honest view; the panel shows the report's time so a pause reads as the report, not a fault.
- [Seat view inside a body drawn without an interior] → the eye sits just ahead of the front, so no inside face is seen; the panel says the body is illustration.
- [A report jumps back more than 40 ft] → the drawn vehicle is placed there at once (live-vehicles decision 5), and the camera follows; a jolt is preferred to inventing motion.
- [Phone frame time with tiles streaming around a moving camera] → the e2e measures the frame interval while riding at 390x844.
- [The trip ends inside Medford and the vehicle starts another] → the ride ends with "finished its trip" rather than silently riding another trip, as in Cambridge (`riding()` in `viewer/ride-camera.js`).

## Migration Plan

No data migration. The ride is offered only while Live vehicles is on, which is off by default. Rollback is reverting the commit; no stored state exists.

## Open Questions

- Whether to offer arrival times for the next stops from `/predictions?filter[trip]=` within the budget (one request every 30 s would fit). Not in this change.
