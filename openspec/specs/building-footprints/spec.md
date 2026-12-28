# building-footprints Specification

## Purpose
Provides the table of mapped structures for a city with stable identity, geometry and clearly labelled heights, and links each structure to the parcels it overlaps.

## Requirements

### Requirement: Footprints are identified by snapshot and row
Each footprint SHALL be identified by the city snapshot and its one-based source row, with the publisher's own identifier kept as text alongside.

#### Scenario: Query by row
- **WHEN** a contributor queries a Medford footprint by row and snapshot
- **THEN** the record for that row is returned with its publisher identifier and source date

#### Scenario: Row from another snapshot
- **WHEN** a query supplies a row together with a different snapshot
- **THEN** the query is rejected

### Requirement: Heights state what they measure
Each height SHALL carry its basis (such as highest point or average roof height), its units and its source date. A missing or non-positive height SHALL be stored as null.

#### Scenario: Structure without a height
- **WHEN** the source gives no height for a structure
- **THEN** its height is null and the structure is drawn flat

### Requirement: Overlaps are preserved
The table of building and parcel overlaps SHALL keep every positive-area overlap, so that one structure can match several parcels or none.

#### Scenario: Structure across two parcels
- **WHEN** a structure overlaps two parcels
- **THEN** both overlaps are listed with their areas and neither is chosen as the only match

### Requirement: Coordinates share the project system
Footprint coordinates SHALL be stored in EPSG 2249 US survey feet, and a reprojected source SHALL agree with the publisher's own EPSG 2249 output within 0.01 ft on sampled points.

#### Scenario: Reprojection check
- **WHEN** the reprojection test compares sampled vertices with the publisher's EPSG 2249 output
- **THEN** every sampled vertex agrees within 0.01 ft
