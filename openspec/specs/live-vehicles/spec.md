# live-vehicles Specification

## Purpose
Live vehicles lets a person in the Medford Walk choose to see the MBTA buses and trains that are running now, at the positions the MBTA reports, in place of the illustrated ones. It governs when the Walk may contact the MBTA for positions and what it may show from a report.

## Requirements

### Requirement: Live vehicles are opt-in

The Medford Walk SHALL request vehicle positions only while the person has turned Live vehicles on. It SHALL be off when the page opens, SHALL NOT be restored from the address or from saved settings, and SHALL stop requesting when it is turned off or the tab is hidden.

#### Scenario: Opening the Walk

- **WHEN** the Walk is opened from any address, including a shared link
- **THEN** no request for vehicle positions is made and Live vehicles is off

#### Scenario: Turning it on

- **WHEN** the person turns Live vehicles on
- **THEN** the Walk requests positions from `api-v3.mbta.com` only, for the routes in the Medford transit layers only, and the request carries no key and no position of the walker

#### Scenario: Turning it off or hiding the tab

- **WHEN** Live vehicles is turned off, or the tab is hidden while it is on
- **THEN** no further position request is made until it is on and the tab is visible again

### Requirement: The Walk stays within the MBTA's unauthenticated limit

With Live vehicles and the Departures board both in use, the Walk SHALL send no more than 20 requests a minute to the MBTA in total, and SHALL slow down when the MBTA answers that requests are being limited.

#### Scenario: Board and live vehicles together

- **WHEN** both are on for one minute while the walker moves between stops
- **THEN** the total number of requests to the MBTA in that minute is 20 or fewer

#### Scenario: The MBTA limits requests

- **WHEN** the MBTA answers a request with a rate limit response
- **THEN** the Walk waits before asking again and says that live positions are delayed

### Requirement: A live vehicle is drawn where the MBTA reports it

While Live vehicles is on, each vehicle the MBTA reports on a Medford route, with a position inside the area the Walk draws, SHALL be drawn at that reported position, facing its reported bearing or the direction of its route's shape. The Walk SHALL NOT draw a vehicle the MBTA did not report.

#### Scenario: A reported bus

- **WHEN** the MBTA reports a bus on route 96 at a position on High Street
- **THEN** a bus is drawn at that position on High Street, signed 96 with that trip's headsign

#### Scenario: A reported train

- **WHEN** the MBTA reports an Orange Line train near Wellington
- **THEN** a train is drawn on the Orange Line track at that position, signed with the line name and that trip's headsign

#### Scenario: A report away from the mapped shape

- **WHEN** a reported position is farther from every mapped shape of its route than the stated tolerance
- **THEN** the vehicle is drawn at the reported position as reported, or not drawn, and is never moved onto a shape it is not near

#### Scenario: A vehicle outside the drawn area

- **WHEN** a reported vehicle is on a Medford route but outside Medford's drawn area
- **THEN** it is not drawn

### Requirement: Movement between reports is bounded

Between reports a live vehicle MAY be moved smoothly toward its latest reported position. It SHALL NOT be moved beyond the latest reported position, and SHALL NOT be shown as moving when its latest report says it is stopped at a stop.

#### Scenario: Two reports ten seconds apart

- **WHEN** a vehicle is reported 400 ft farther along its route than in the previous report
- **THEN** it is shown travelling that 400 ft along the route's shape and stopping at the new position until a newer report arrives

#### Scenario: Stopped at a stop

- **WHEN** a vehicle's latest report says it is stopped at a stop
- **THEN** it is shown standing still at the reported position

### Requirement: Stale and missing reports are never filled in

A live vehicle SHALL be removed when the MBTA stops reporting it or when its latest report is older than the stated age limit. When the MBTA cannot be reached, the Walk SHALL say so and SHALL NOT keep moving vehicles, and SHALL NOT bring back illustrated vehicles while Live vehicles is on.

#### Scenario: A vehicle drops out of the feed

- **WHEN** a vehicle that was drawn is absent from the next successful response
- **THEN** it is removed

#### Scenario: An old report

- **WHEN** a report's update time is older than the age limit
- **THEN** that vehicle is not drawn

#### Scenario: The MBTA is unreachable

- **WHEN** a position request fails
- **THEN** the status line says live positions are unavailable, vehicles already drawn stand still and are removed once they pass the age limit, and no illustrated vehicle appears

### Requirement: Live and illustrated vehicles are never mixed

While Live vehicles is on, the Walk SHALL draw no illustrated bus or train. While it is off, every bus and train drawn is illustration and is labelled so. The Walk SHALL show whether Live vehicles is on and when positions were last checked.

#### Scenario: Switching on

- **WHEN** Live vehicles is turned on
- **THEN** the illustrated buses and trains are removed, and only reported vehicles are drawn, even if none is in view

#### Scenario: Switching off

- **WHEN** Live vehicles is turned off
- **THEN** the live vehicles are removed and the illustrated ones return, labelled as illustration

#### Scenario: Reading the state

- **WHEN** Live vehicles is on
- **THEN** the Walk shows that it is on, the time positions were last checked, and that a position is the MBTA's report, not a record

#### Scenario: Geometry mode

- **WHEN** the Walk is in Geometry mode
- **THEN** no vehicle is drawn, live or illustrated, and Live vehicles makes no request

### Requirement: Nothing from the live feed is stored or trusted as markup

The Walk SHALL NOT save vehicle reports, and SHALL treat every text value from the feed as plain text.

#### Scenario: A headsign containing markup

- **WHEN** a trip headsign contains characters such as `<b>`
- **THEN** they are shown as those characters on the sign and in any card, and are not interpreted

#### Scenario: After a session

- **WHEN** Live vehicles has been used and the page is closed
- **THEN** no file under `data/` and no browser storage holds a vehicle report
