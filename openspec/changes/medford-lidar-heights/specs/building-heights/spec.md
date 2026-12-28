## Purpose

Gives each mapped structure of a city a height and a roof shape class measured from a dated lidar point cloud, labelled by what it measures and kept apart from heights published by others, so that 3D views and later shadow tools rest on a stated, checked measurement.

## ADDED Requirements

### Requirement: One LiDAR record per structure
The heights table SHALL hold exactly one record for each structure in the city's footprint table, keyed by the footprint's snapshot and row, with ground elevation, highest building-class return above ground, 90th percentile roof height, point counts, roof shape class, status and flags.

#### Scenario: Every structure is present
- **WHEN** the heights build finishes for Medford
- **THEN** the table has one record per MassGIS Medford structure, and the check fails if any row is missing or repeated

#### Scenario: Structure without a result
- **WHEN** a structure has fewer than 20 building-class returns inside its outline or fewer than 10 ground returns around it
- **THEN** its height is null, its status names the reason, and the structure is drawn flat

### Requirement: Heights name their basis and source date
Each LiDAR height SHALL carry `height_basis` set to `lidar-2021-highest-building-return`, units of US survey feet, and `height_source_date` set to the flight dates of the tile it came from.

#### Scenario: LiDAR height shown
- **WHEN** a contributor opens a Medford building that has a LiDAR height
- **THEN** the height is shown with its basis and its flight dates

### Requirement: LiDAR and City heights stay apart
A height from the City structure layer SHALL carry `height_basis` set to `city-axisgis-height`, SHALL live only in the City layer set, and SHALL never fill, replace or be averaged with a LiDAR height.

#### Scenario: LiDAR result missing where the City has a height
- **WHEN** a structure has no LiDAR height and its matched City outline has a positive `HEIGHT`
- **THEN** the structure's LiDAR height stays null and the City value appears only as a City layer value labelled with its own basis

#### Scenario: City layers switched off
- **WHEN** the City layer set is removed by its switch
- **THEN** every LiDAR height and flag is unchanged and the City comparison report is gone

### Requirement: Roof shape is classified or left unknown
Each record SHALL carry a roof shape of `flat`, `pitched` or `unknown`, set by a documented slope test on building-class returns, with `unknown` where the points do not decide it.

#### Scenario: Undecided roof
- **WHEN** the median roof slope falls between the flat and pitched limits, or too few points support a slope
- **THEN** the roof shape is `unknown`

### Requirement: Failure cases are flagged
Each record SHALL carry flags for vegetation returns above the roof, a tall feature above the main roof, an outline covering more than one building, an outline that disagrees with the building returns, and a widened ground ring, and flagged records SHALL keep their values.

#### Scenario: Tree over a roof
- **WHEN** a non-building, non-noise return inside the outline lies more than 1 m above the highest building-class return
- **THEN** the record is flagged `vegetation_above_roof` and its height still comes from building-class returns only

### Requirement: Accuracy is stated from a checked sample
The heights documentation SHALL state the accuracy of the published height as measured against an independent source on named sample blocks, with the number of buildings, the median and the 90th percentile absolute difference.

#### Scenario: Accuracy claim
- **WHEN** a reader looks up how accurate Medford LiDAR heights are
- **THEN** the documentation gives the sample blocks, n, median and 90th percentile difference, and claims nothing for structure types the sample did not cover

### Requirement: A failed gate stops the citywide run
The citywide heights run SHALL NOT start unless the gate blocks together give an absolute median difference of 0.5 m or less and a 90th percentile of 1.0 m or less between the published height and the matched City `HEIGHT`.

#### Scenario: Gate fails
- **WHEN** the gate blocks give a 90th percentile absolute difference over 1.0 m
- **THEN** the citywide run refuses to start and reports the gate result

### Requirement: Bad inputs or results stop the build
The heights build SHALL stop before replacing any output, keeping the previous outputs, when a tile's size or checksum differs from its register row, a tile's registration shift exceeds 1.0 m, fewer than 85 percent of a tile's structures (50 or more) or 90 percent citywide get a usable height, or free disk is under twice the tiles still to fetch.

#### Scenario: Changed tile
- **WHEN** a downloaded tile's SHA-256 differs from its register row
- **THEN** the build stops, names the tile and leaves the previous heights table in place

#### Scenario: Low usable share
- **WHEN** fewer than 85 percent of a tile's structures get status `ok`
- **THEN** the build stops and lists the tile with its status counts

### Requirement: Every tile is registered
Each lidar tile the build reads SHALL have a source register row with publisher, URL, flight dates, publication date, size, SHA-256, coordinate system and license.

#### Scenario: Unregistered tile
- **WHEN** the build finds a structure whose tile has no register row
- **THEN** the check fails and names the tile
