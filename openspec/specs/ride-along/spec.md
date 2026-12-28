# ride-along Specification

## Purpose
Ride along lets a person in the Medford Walk follow one live MBTA bus or train in 3D. It governs when a ride may start, how the view follows the vehicle, what the ride shows and from which source, and when a ride ends.

## Requirements

### Requirement: A ride is opt-in and follows only a drawn live vehicle

The Medford Walk SHALL offer Ride along only while Live MBTA vehicles is on in Illustrated mode, and only for a live vehicle that is drawn at that moment. It SHALL be offered from a tapped live vehicle and from a Departures board row whose trip matches a drawn live vehicle. It SHALL NOT be offered in Geometry mode or for an illustrated vehicle.

#### Scenario: Opening the Walk

- **WHEN** the Walk is opened from any address, including a shared link
- **THEN** no ride is running and none is offered until Live MBTA vehicles is turned on

#### Scenario: Tapping a live bus

- **WHEN** the person taps a drawn live bus
- **THEN** its card names the route and headsign from the MBTA's report and offers Ride along

#### Scenario: A board row with a drawn vehicle

- **WHEN** a Departures row's trip is the trip of a drawn live vehicle
- **THEN** the row offers Ride along, and a row whose trip has no drawn vehicle does not

### Requirement: The view never runs ahead of the MBTA's report

While a ride runs the camera SHALL follow the drawn live vehicle, which moves toward its latest report and never past it, in a Chase view behind it or a Seat view at its front. The ride SHALL NOT extrapolate a position, and SHALL NOT follow a raw report that is not drawn.

#### Scenario: Between two reports

- **WHEN** two reports 300 ft apart along the route arrive 10 seconds apart
- **THEN** the followed point moves toward the second and never passes it before a third report

#### Scenario: Stopped at a stop

- **WHEN** the report says the vehicle is stopped at a stop
- **THEN** the followed point stands still

#### Scenario: Changing the view

- **WHEN** the person switches between Chase and Seat, or drags to look round
- **THEN** the view changes and the vehicle followed and its position do not

### Requirement: The ride panel says what is reported and what is illustration

While a ride runs the Walk SHALL show the route, the trip's headsign as the MBTA gives it, the next mapped stops ahead of the latest report from the schedule feed in the Medford layers, and the time of the last successful check. It SHALL say that the vehicle body, its lane offset and the easing between reports are illustration. It SHALL NOT show a time or a delay it does not have.

#### Scenario: Next stops

- **WHEN** a bus on route 96 is followed with three mapped stops of its pattern ahead
- **THEN** the panel lists those three in route order with their distances ahead along the route, and no arrival time

#### Scenario: No stop left

- **WHEN** no mapped stop of the route lies ahead inside Medford
- **THEN** the panel says there are no more mapped stops in Medford on this route

### Requirement: A ride ends with a reason

The ride SHALL end, return the view to the walker's unchanged position and say why, when the latest report lies outside Medford's boundary, when the vehicle is no longer drawn (absent from the MBTA's answer, outside the drawn area, off the mapped route, or older than 90 seconds), when the vehicle's trip changes, when Live MBTA vehicles is turned off, or when the Walk switches to Geometry. Escape and a Get off button SHALL end it at any time.

#### Scenario: The bus leaves Medford

- **WHEN** the followed bus's latest report lies outside Medford's boundary
- **THEN** the ride ends and the Walk says the bus left Medford

#### Scenario: The report is lost

- **WHEN** the followed vehicle is absent from a successful answer, or its last report passes 90 seconds while the MBTA cannot be reached
- **THEN** the ride ends and the Walk says which of the two happened

#### Scenario: Getting off

- **WHEN** the person presses Escape or Get off
- **THEN** the ride ends and the view is the walker's, at the position and heading the walker had before the ride

### Requirement: A ride asks nothing new and keeps nothing

A ride SHALL make no request beyond the Live vehicles poll, SHALL NOT write to browser storage, and SHALL NOT change the address. No key SHALL be used.

#### Scenario: A ride in progress

- **WHEN** a ride runs for a minute
- **THEN** the only MBTA requests are the Live vehicles polls and any Departures board polls, within 20 a minute together, and the address and browser storage are as before the ride

### Requirement: A ride works on a phone

On a phone the ride SHALL start and end by touch, its view SHALL turn by dragging and zoom by pinching, and the panel SHALL not cover the vehicle in the Chase view at 390 by 844.

#### Scenario: Riding at 390 by 844

- **WHEN** a ride starts from a tap on a live bus at 390 by 844
- **THEN** the bus is visible above the panel and the frame interval stays within the walk's phone budget
