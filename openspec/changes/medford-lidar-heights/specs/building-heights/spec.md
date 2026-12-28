## Purpose

Gives each mapped structure of a city a height and a roof shape class measured from a dated lidar point cloud, labelled by what it measures and kept apart from heights published by others, so that 3D views and later shadow tools rest on a stated, checked measurement.

## ADDED Requirements

### Requirement: One LiDAR record per structure
The heights table SHALL hold exactly one record for each structure in the city's footprint table, keyed by the footprint's snapshot and row, with ground elevation, the published height (99th percentile of building-class returns above ground), the highest building-class return, the 90th percentile roof height, point counts, roof shape class, the registration shift applied, status and flags.

#### Scenario: Every structure is present
- **WHEN** the heights build finishes for Medford
- **THEN** the table has one record per MassGIS Medford structure, and the check fails if any row is missing or repeated

#### Scenario: Structure without a result
- **WHEN** a structure has fewer than 20 building-class returns inside its outline or fewer than 10 ground returns around it
- **THEN** its height is null, its status names the reason, and the structure is drawn flat

### Requirement: Heights name their basis and source date
Each LiDAR height SHALL carry `height_basis` set to `lidar-2021-p99-building-return`, units of US survey feet, and `height_source_date` set to the flight dates of the tile it came from.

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
Each record SHALL carry flags for vegetation returns above the roof, a tall feature above the main roof, an outline covering more than one building, an outline that disagrees with the building returns, a widened ground ring, an outline under 60 m², a flat roof of 1,000 m² or more, an outline dated after 2011 and an outline dated after the flight, and flagged records SHALL keep their values.

#### Scenario: Tree over a roof
- **WHEN** a non-building, non-noise return inside the outline lies more than 1 m above the highest building-class return
- **THEN** the record is flagged `vegetation_above_roof` and its height still comes from building-class returns only

### Requirement: Flat roofs are flagged as low confidence
Each record whose roof shape is `flat` SHALL carry the flag `flat_roof_low_confidence`, where flat means the same slope test as the accuracy gates (median slope of a 1 m highest-point grid of building-class returns under 10 degrees). A flagged height SHALL be published as measured with the flag, and SHALL NOT be dropped, adjusted or replaced because of the flag.

#### Scenario: Flat commercial roof
- **WHEN** a structure's roof shape is `flat` and it has a LiDAR height
- **THEN** the record carries `flat_roof_low_confidence` and its height is the same 99th percentile value an unflagged record would get

#### Scenario: Roof of another class
- **WHEN** a structure's roof shape is `pitched` or `unknown`
- **THEN** the record does not carry `flat_roof_low_confidence`

### Requirement: The citywide City comparison reports each roof class
The citywide comparison of LiDAR heights with City `HEIGHT` SHALL give the number compared, the median and the 90th percentile absolute difference overall and separately for flat, pitched and unknown roofs, with the counts of structures that were stopped and of structures with no City reference, and SHALL be labelled as a comparison and not as the stated accuracy.

#### Scenario: Reader checks flat roofs citywide
- **WHEN** a reader opens the citywide comparison report
- **THEN** it shows n, median and 90th percentile absolute difference for flat roofs beside the overall numbers and beside pitched and unknown roofs

### Requirement: A stopped structure keeps a row
In the citywide run a structure covered by a stop rule SHALL keep its row with the reason and no published height, and the run SHALL continue with the other structures. A tile that fails its register check SHALL still stop the run.

#### Scenario: Registration unit with an untrusted shift
- **WHEN** a registration unit's best shift is longer than 2.5 m during the citywide run
- **THEN** each structure in the unit has a row with stop reason `registration_untrusted` and no published height, and structures in other units are measured as usual

### Requirement: Outlines are registered to the points before measuring
The heights build SHALL estimate, for each registration unit, the horizontal shift of up to 3.0 m that puts the most building-class returns inside the unit's outlines, SHALL measure each structure on its outline moved by that shift, and SHALL record the shift on each record. The outline drawn in the atlas SHALL stay as mapped.

#### Scenario: Outlines sit off the roofs
- **WHEN** the best shift for a unit is 1.5 m west
- **THEN** each structure in the unit is measured on its outline moved 1.5 m west and its record carries that shift

#### Scenario: Shift too large to trust
- **WHEN** the best shift for a unit is longer than 2.5 m
- **THEN** every structure in the unit gets status `registration_untrusted` and no height

### Requirement: Structures without a City outline are labelled
A structure with a LiDAR height and no matched City outline SHALL keep its height, SHALL carry the `no_city_reference` flag, and SHALL be left out of every stated accuracy figure, and the documentation SHALL give the number of such structures beside each figure.

#### Scenario: Building built after 2011
- **WHEN** a MassGIS outline dated after 2011 has a LiDAR height and matches no City outline
- **THEN** its height is shown with the flags `no_city_reference` and `outline_after_2011`, and the documentation says the stated accuracy was not checked for it

### Requirement: Accuracy is stated from a checked sample
The heights documentation SHALL state the accuracy of the published height as measured against an independent source on named sample blocks that were not used to choose the method, with the number of buildings, the median and the 90th percentile absolute difference, overall and by roof class. Numbers from blocks used to choose the method SHALL be labelled as tuning numbers.

#### Scenario: Accuracy claim
- **WHEN** a reader looks up how accurate Medford LiDAR heights are
- **THEN** the documentation gives the sample blocks, n, median and 90th percentile difference overall and for flat, pitched and unknown roofs, and claims nothing for structure types the sample did not cover

### Requirement: A failed gate stops the citywide run
The citywide heights run SHALL NOT start unless the second gate's blocks, measured under rules frozen before they were measured, together give an absolute median difference of 0.5 m or less and a 90th percentile of 1.0 m or less between the published height and the matched City `HEIGHT`. The first gate's failed result SHALL stay on record.

#### Scenario: Gate fails
- **WHEN** the second gate's blocks give a 90th percentile absolute difference over 1.0 m
- **THEN** the citywide run refuses to start and reports the gate result

### Requirement: Bad inputs or results stop the build
The heights build SHALL stop before replacing any output, keeping the previous outputs, when a tile's size or checksum differs from its register row, a registration unit's best shift is longer than 2.5 m, fewer than 90 percent of a registration unit's structures of 60 m² or more (where it holds 10 or more) or 95 percent citywide get a usable height, or free disk is under twice the tiles still to fetch. Structures under 60 m² SHALL be counted and reported separately.

#### Scenario: Changed tile
- **WHEN** a downloaded tile's SHA-256 differs from its register row
- **THEN** the build stops, names the tile and leaves the previous heights table in place

#### Scenario: Low usable share
- **WHEN** fewer than 90 percent of a registration unit's structures of 60 m² or more get status `ok`
- **THEN** the build stops and lists the unit with its status counts

#### Scenario: Small outbuildings without returns
- **WHEN** structures under 60 m² get no height
- **THEN** they are reported in their own count and do not lower the usable share

### Requirement: Every tile is registered
Each lidar tile the build reads SHALL have a source register row with publisher, URL, flight dates, publication date, size, SHA-256, coordinate system and license.

#### Scenario: Unregistered tile
- **WHEN** the build finds a structure whose tile has no register row
- **THEN** the check fails and names the tile
