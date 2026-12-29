# city-atlas Specification

## Purpose
Presents a city's parcels and structures as a flat-topped 3D atlas with parcel search that a visitor can open without an account, a key or a network connection.

## Requirements

### Requirement: The atlas works offline
The atlas for a city SHALL open from a local file or a static server with no external request needed to draw parcels and structures.

#### Scenario: Opening without a network
- **WHEN** a visitor opens the Medford atlas with networking disabled
- **THEN** parcels and structures are drawn

### Requirement: Search finds a lot
The atlas SHALL let a visitor find a lot by address or parcel identifier (LOC_ID, map-parcel id or assessor PROP_ID) and SHALL keep the selection in the page address for sharing.

#### Scenario: Search by address
- **WHEN** a visitor types a Medford street address that exists in the inventory
- **THEN** the lot is selected, its two area measures are shown and the page address encodes the selection

### Requirement: Dates and limits are visible
Each selected parcel or structure SHALL show its source, source date and any review flags, and the page SHALL state that it is an independent project with no City endorsement.

#### Scenario: Selecting a structure
- **WHEN** a visitor selects a structure
- **THEN** its source, source date, height basis and flags are shown

### Requirement: Unsupported tools stay hidden
A tool whose data does not exist for a city SHALL NOT appear in that city's site.

#### Scenario: Shadow study for Medford
- **WHEN** a visitor opens the Medford site before measured roof heights exist
- **THEN** no shadow study or zoning envelope tool is offered
