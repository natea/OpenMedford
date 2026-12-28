# source-register Specification

## Purpose
Records every dataset a build reads, with its publisher, license, dates and checksum, so that any number on the map can be traced to a source another person can check.

## Requirements

### Requirement: Every source is registered
Each dataset used by a city build SHALL have a register entry with publisher, source URL, license, date and date type, date checked, coverage, coordinate system and checksum.

#### Scenario: Unregistered source
- **WHEN** a build reads a dataset with no register entry
- **THEN** the project check fails and names the dataset

### Requirement: A changed source stops the build
A build SHALL compare each source with its recorded checksum and row count and SHALL stop before replacing any output when either differs.

#### Scenario: Publisher updates a layer
- **WHEN** a downloaded layer's checksum differs from the register
- **THEN** the build stops, keeps the previous outputs and tells the contributor to review the new edition

### Requirement: Licenses stay separate
Data under share-alike or attribution terms SHALL be stored in its own files, SHALL carry its license notice and extract date, and SHALL NOT be merged into tables derived from public records.

#### Scenario: OpenStreetMap extract
- **WHEN** an OpenStreetMap extract is added for a city
- **THEN** it is stored in its own directory with an ODbL notice and its extract timestamp, and views that draw it show the attribution

### Requirement: Gaps are recorded
The register SHALL list each wanted dataset that could not be found or obtained, with the date searched and what would settle it.

#### Scenario: Missing layer
- **WHEN** no public source exists for a wanted layer
- **THEN** the register lists it as unavailable with the search date, and no feature is drawn for it
