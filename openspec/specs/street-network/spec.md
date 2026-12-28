# street-network Specification

## Purpose
Draws a city's streets, sidewalks, crossings and transit from open sources, and provides the walkable street-level view built on them.

## Requirements

### Requirement: Streets come from a dated open extract
The street layer for a city SHALL be built from a single dated extract recorded in the source register, and each drawn feature SHALL keep its source identifier.

#### Scenario: Selecting a street
- **WHEN** a visitor selects a street segment in Medford
- **THEN** its name, source identifier and extract date are shown

### Requirement: Only mapped features are drawn
A sidewalk, crossing or signal SHALL be drawn only where the source maps one, and the site SHALL state the layer's coverage.

#### Scenario: Street with no mapped sidewalk
- **WHEN** a street has no sidewalk in the source
- **THEN** no sidewalk is drawn and the street is counted as unmapped in the coverage report

### Requirement: A visitor can walk the city
The walkable view SHALL let a visitor move along streets at eye level among the city's structures and SHALL open at a named place.

#### Scenario: Opening at Medford Square
- **WHEN** a visitor opens the walkable view at Medford Square
- **THEN** the camera starts on a street there with surrounding structures drawn at their recorded heights

### Requirement: Illustration is separable from record
The walkable view SHALL offer a geometry mode that removes illustrative detail and shows only sourced geometry.

#### Scenario: Switching to geometry
- **WHEN** a visitor switches to geometry mode at the same camera
- **THEN** inferred textures and details disappear and sourced shapes remain

### Requirement: Transit shows its source and precision
Rail and bus features SHALL show their publisher and edition, and an approximate alignment SHALL be labelled approximate.

#### Scenario: Selecting a rail line
- **WHEN** a visitor selects a Green Line segment in Medford
- **THEN** the publisher, edition and whether the alignment is approximate are shown

### Requirement: Live departures are opt-in and follow the walker
The walkable view SHALL list upcoming MBTA departures for the stops near the walker's position only after the visitor opens the departures board, SHALL request them from the MBTA only while the board is open, and SHALL label them as live predictions separate from the recorded layers.

#### Scenario: Opening the board at Medford Square
- **WHEN** a visitor opens the departures board while standing at Medford Square
- **THEN** the board names the stops within its stated straight-line reach and lists their predicted departures soonest first, with the time the MBTA was last asked

#### Scenario: Walking to another stop
- **WHEN** the visitor walks until a different set of stops is within reach
- **THEN** the board names the new stops and lists their departures

#### Scenario: Board never opened
- **WHEN** a visitor walks without opening the departures board
- **THEN** the page makes no request to any other server
