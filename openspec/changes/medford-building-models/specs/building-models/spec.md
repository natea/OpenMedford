# Spec Delta

## Purpose

Gives a mapped structure a 3D model record built from its footprint and a dated laser scan, and optionally from a photo reading, so that roofs, wings and openings rest on stated sources and every part says whether it was measured, read, recorded, reported or guessed.

## ADDED Requirements

### Requirement: A model record names one structure in one snapshot
Each model record SHALL carry the city, the footprint snapshot, the source row, the structure identifier, the primary parcel identifier, the coordinate system and the local frame it was built in.

#### Scenario: Record matches the footprint table
- **WHEN** the model check runs on a Medford record
- **THEN** it passes only if the snapshot is the current Medford footprint snapshot and the row's structure identifier and primary parcel match the committed tables

#### Scenario: Footprint snapshot has changed
- **WHEN** a record's snapshot differs from the current footprint snapshot
- **THEN** the check fails and names the record, and the record is not rebuilt or shown until a person has confirmed the match

### Requirement: The laser tier needs no photo and no assessor page
The system SHALL build a model of a structure from its footprint and the laser scan alone, with roof and wall parts labelled `laser` and every window and door labelled `guess`.

#### Scenario: Laser model of one building
- **WHEN** a contributor starts a laser model for a Medford row
- **THEN** the record holds the fitted roof and wings, no photo or assessor source, and no opening labelled other than `guess`

#### Scenario: Too little laser
- **WHEN** the structure has no ground returns around it or its row has a stop reason in the LiDAR heights table
- **THEN** no model is built and the reason is reported

### Requirement: Every part names its source
Each part of a model SHALL be labelled `laser`, `photo`, `record`, `reported` or `guess`, and a part on a wall that no source shows SHALL be labelled `guess`.

#### Scenario: Unseen wall
- **WHEN** a model has a wall that neither the photo nor a person's report describes
- **THEN** its openings are labelled `guess`

### Requirement: Each record carries its score and gate result
Each record SHALL state the median distance between its roof and the laser returns, the share of returns the roof covers, the same figure for the flat box at the published LiDAR height, and the gate's pass or its reasons for review.

#### Scenario: Roof fits poorly
- **WHEN** the median roof error is above the gate's limit or the roof covers too few returns
- **THEN** the record is marked for review with the reason, and it is not counted as passing

#### Scenario: Flat roof
- **WHEN** the structure is flagged `flat_roof_low_confidence` in the LiDAR heights table
- **THEN** the record repeats that flag

### Requirement: Assessor material comes only from pages a person saved
The system SHALL read a Medford assessor page, photo or sketch only from a local file that a person saved, and SHALL make no request to the assessor site.

#### Scenario: No saved page
- **WHEN** a photo model is started for a row with no saved page
- **THEN** the tool stops, says which file is missing, and makes no network request for it

#### Scenario: Saved page is for another property
- **WHEN** the saved page's parcel identifier and location do not match the row's primary parcel
- **THEN** the tool stops and reports both values

### Requirement: Owner and sale details are never read or written
The assessor page reader SHALL take only named building attributes and the floor area table, and no record, log or work file that git tracks SHALL hold an owner name, mailing address, sale or valuation.

#### Scenario: Page with owner details
- **WHEN** a saved page that shows an owner and a sale history is read
- **THEN** the resulting facts hold only the allowed building attributes and floor areas

### Requirement: Photos are linked, dated honestly and never stored
A record that uses a photo SHALL give the photo's public address, a checksum of the file read, the date the page was saved, and reuse terms `unconfirmed`. The photo date SHALL be empty when the source gives none. No photo, sketch or image made from one SHALL be committed.

#### Scenario: Undated assessor photo
- **WHEN** the saved photo carries no capture date
- **THEN** the record's photo date is empty and the date saved is recorded separately

#### Scenario: Repository check
- **WHEN** the model check runs
- **THEN** it fails if any image file sits beside the model records

### Requirement: Each record says how it was made
Each record SHALL name the kit's commit and script fingerprint, the build date, and who made the reading: a named model with its effort level, or a person.

#### Scenario: Reader unknown
- **WHEN** the model and effort level of a reading cannot be established
- **THEN** the record says `unknown` and no value is guessed

### Requirement: Medford records stay apart from Cambridge
Medford model records SHALL be stored and checked apart from Cambridge's, and building a Medford model SHALL leave every Cambridge file and output byte for byte unchanged.

#### Scenario: Cambridge regression
- **WHEN** a Medford model has been built and saved
- **THEN** `python3 check_project.py` passes and `git status` shows no change under `building-models/` or any Cambridge output
