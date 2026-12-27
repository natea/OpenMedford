## Purpose

Lets a visitor walk into one scanned room from a building door in the Medford Walk, while keeping the room clearly an illustration, small enough for the static site, and captured only with consent.

## ADDED Requirements

### Requirement: Interiors are opt-in and load nothing until asked
The Medford Walk SHALL fetch no interior file until the visitor presses Go inside on a structure that has one, and SHALL hold at most one interior in memory.

#### Scenario: Fresh visit
- **WHEN** a visitor walks past a structure with an interior without pressing Go inside
- **THEN** no interior file is requested

#### Scenario: Leaving
- **WHEN** the visitor presses Back outside
- **THEN** the interior's geometry, materials and textures are disposed and the walker stands at the door facing the street

### Requirement: Interiors are labelled illustration and never records
While inside, the Walk SHALL show "Illustration from a scan" with the scan date. Interior objects SHALL be flagged as illustration, SHALL NOT appear in Geometry mode, and SHALL NOT change any record, count or inspector value.

#### Scenario: Geometry mode
- **WHEN** the visitor switches to Geometry while inside
- **THEN** no interior geometry is drawn

### Requirement: Each interior has consent and a placement record
Each interior SHALL have an `interior.json` naming the structure ID, snapshot and row, parcel LOC_ID, door wall, door offset, bearing, floor height, scan date, app and version, a permission note date, and who checked the placement. A mismatch with the footprint SHALL be recorded as unresolved, not corrected by stretching.

#### Scenario: Missing permission
- **WHEN** an interior has no permission note date
- **THEN** the check fails and names the interior

### Requirement: Interior files are small and clean
Each `room.glb` SHALL be under 8 MiB and SHALL carry no metadata beyond a fixed generator string. No raw export, point cloud or reference photo SHALL be committed.

#### Scenario: Oversized or tagged file
- **WHEN** a room file is 8 MiB or larger, or its asset or extras carry other metadata
- **THEN** the check fails and names the file

### Requirement: No other people's homes or unconsented spaces
The site SHALL include interiors only of spaces the owner controls, or of buildings whose owner gave written permission, and SHALL NOT include HM3D, other Matterport datasets or any scan whose source and consent are not recorded.

#### Scenario: Dataset scene
- **WHEN** an interior's source is a third-party dataset
- **THEN** the check fails
