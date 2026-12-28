# Spec Delta

## Purpose

Walk draws ground cover, barriers and street furniture where OpenStreetMap maps them, with only their look illustrated.

## ADDED Requirements

### Requirement: Mapped ground cover is drawn by type
Walk SHALL draw each mapped parking lot, wetland, wood, grass area, sand area, swimming pool and hard court with a surface for its type, in place of the default lawn.

#### Scenario: Parking lot
- **WHEN** a visitor views an `amenity=parking` surface lot
- **THEN** it is drawn as striped asphalt, not lawn

#### Scenario: Wetland
- **WHEN** a visitor views a `natural=wetland` area in the Fells or along the Mystic
- **THEN** it is drawn as wetland, visibly distinct from mown lawn

#### Scenario: Pitch without a surface tag
- **WHEN** a `leisure=pitch` with `sport=basketball` has no `surface`
- **THEN** it is drawn as a hard court with line paint

### Requirement: Mapped furniture stands at its mapped point
Walk SHALL place each mapped bench, bike rack, waste basket, picnic table, play structure and street lamp within 2 ft of its OpenStreetMap position.

#### Scenario: Mapped lamp suppresses rule lamps
- **WHEN** a street edge has at least one mapped `highway=street_lamp` within 40 ft
- **THEN** that edge gets no rule-placed lamps

#### Scenario: Picnic table in Tufts Park
- **WHEN** a visitor stands near OpenStreetMap node 14295334316
- **THEN** a picnic table stands there

### Requirement: Barriers have height
Walk SHALL draw mapped fences and walls as upright barriers at their mapped height, or 4 ft when none is mapped, with a gap at each mapped gate.

#### Scenario: Gate in a fence
- **WHEN** a `barrier=gate` node lies on a mapped fence
- **THEN** the fence has an opening at that node

### Requirement: No greenery on hard ground
Walk SHALL NOT place a LiDAR-only tree or shrub on a path, court, sand area, pool, pier or parking lot.

#### Scenario: Infield stays clear
- **WHEN** the Walk builds Tufts Park
- **THEN** no LiDAR-only shrub stands inside a mapped sand infield

### Requirement: Mapped platforms and stations are drawn
Walk SHALL draw each OpenStreetMap transit platform as a raised platform along its outline, and SHALL place each station's T sign at its OpenStreetMap position or platform, not the MBTA's approximate point, when the two are matched.

#### Scenario: Train at Wellington
- **WHEN** a visitor stands on the Wellington platform as an Orange Line train arrives
- **THEN** the train stops beside a raised platform whose edge lines up with the train floor within 0.5 ft

#### Scenario: West Medford sign
- **WHEN** a visitor looks for the West Medford commuter rail station
- **THEN** the T sign stands at the OpenStreetMap station or its platform, not on a nearby street

#### Scenario: Unmatched station
- **WHEN** an OpenStreetMap station has no MBTA station of the same name within 300 ft
- **THEN** it gets a plain sign with its OpenStreetMap name and no MBTA departures

### Requirement: Excluded infrastructure stays out
Walk SHALL NOT draw fire hydrants, surveillance cameras or power poles from OpenStreetMap.

#### Scenario: Hydrant node present
- **WHEN** the extract holds an `emergency=fire_hydrant` node
- **THEN** no layer includes it and nothing is drawn there
