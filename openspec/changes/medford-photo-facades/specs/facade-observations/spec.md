## Purpose

Lets the illustrated street view draw a building front closer to the real one by reading a few coarse, dated observations from openly licensed street photos, without storing any image and without changing the map record.

## ADDED Requirements

### Requirement: No image data is stored
The facade layer, the repository and the built site SHALL contain no photo, crop, thumbnail, tile or image embedding taken from a street photo service.

#### Scenario: Check finds an image
- **WHEN** the check finds an image file or embedding derived from a street photo under the repository or the built site
- **THEN** the check fails and names the file

### Requirement: Each observation names its photo, date and license
Each facade record SHALL carry the structure's snapshot and row, the edge it describes, the photo page URL or URLs it was read from, each capture date, the service, the license and a confidence of `agreed` or `single`.

#### Scenario: Reader follows a drawn front to its source
- **WHEN** a reader opens a Medford building whose front was steered by a photo
- **THEN** the inspector shows the photo year, the service, the license and a link to the photo page

#### Scenario: Photos disagree
- **WHEN** two photos of the same front give different values for a field
- **THEN** that field is null in the record

### Requirement: The layer is separate, share-alike and removable
The facade layer SHALL live only under its own folder with its own license file and credits, SHALL be published under CC BY-SA 4.0, and SHALL be removable by one build switch that leaves every other output byte-identical.

#### Scenario: Layer switched off
- **WHEN** the site is built with the photo layer switched off
- **THEN** the Walk draws fronts as it did before this change and no other output differs

#### Scenario: Layer switched on
- **WHEN** the site is built with the photo layer switched on
- **THEN** only the Walk's front data and the sources panel differ from the switched-off build

### Requirement: Observations steer illustration only
A facade observation SHALL change only what Illustrated mode draws, and SHALL NOT fill, replace or alter any footprint, height, land use, name or other value from a record source, nor anything Geometry mode shows.

#### Scenario: Photo disagrees with a record
- **WHEN** a facade observation disagrees with a MassGIS, assessor, City or LiDAR value
- **THEN** the record value is unchanged, Geometry mode is unchanged, and the disagreement is listed in a report for human review

### Requirement: No people, vehicles, interiors or text are read
The extraction SHALL record only storeys visible, wall material class, palette colour, roof form and shopfront presence, and SHALL NOT record anything about people, vehicles, plates, interiors, or any lettering.

#### Scenario: Shop name visible in a photo
- **WHEN** a photo shows a shop sign with a name
- **THEN** no text from the photo is stored and the drawn sign still takes its name only from OpenStreetMap

### Requirement: Old photos are marked
A facade record whose newest photo was taken before 2019 SHALL be marked `dated`, and the inspector SHALL say so.

#### Scenario: Only a 2018 photo exists
- **WHEN** the newest photo of a front is from 2018
- **THEN** the record is marked `dated` and the inspector shows the year with that mark

### Requirement: A gate on terms and a checked sample precede any citywide run
The citywide extraction SHALL NOT start until a written gate note states, with URL and check date, that the service's terms allow this use, and a person has checked one sample block against its photos with at least 85 percent agreement on non-null values.

#### Scenario: Terms unclear
- **WHEN** the gate note cannot show that a service's terms allow deriving and publishing these attributes
- **THEN** no photo from that service is extracted

#### Scenario: Sample fails
- **WHEN** the human check of the sample block agrees with fewer than 85 percent of non-null values
- **THEN** the citywide run does not start and the result is reported to the owner

### Requirement: Accuracy is stated from the checked sample
The layer's documentation SHALL state the agreement measured on the human-checked sample, per field, with the number of fronts checked.

#### Scenario: Accuracy claim
- **WHEN** a reader looks up how reliable the facade observations are
- **THEN** the documentation gives the sample block, the number of fronts and the agreement per field, and claims nothing beyond it
