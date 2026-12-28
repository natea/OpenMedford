# Spec Delta

## Purpose

Walk names landmark buildings from OpenStreetMap, anchored to MassGIS structures, with each source cited.

## ADDED Requirements

### Requirement: Official geometry, OpenStreetMap names
The Walk SHALL take a structure's outline and height only from MassGIS, City or LiDAR records. It SHALL take a landmark's name and kind only from OpenStreetMap, and SHALL NOT draw an OpenStreetMap building outline where a MassGIS structure stands.

#### Scenario: Chevalier Theatre
- **WHEN** a visitor clicks MassGIS structure `232168_907828` on Forest Street
- **THEN** the record shows "Chevalier Theatre", kind "theatre", OpenStreetMap way 29686962 and Wikidata Q115227398
- **AND** the outline and height shown are the MassGIS and City values, with the height marked as not recorded

### Requirement: Uncertain matches stay unmatched
The build SHALL record a named OpenStreetMap building as matched only when exactly one MassGIS structure meets the overlap thresholds both ways. Otherwise it SHALL record the row as unmatched or ambiguous and draw no name.

#### Scenario: Two structures under one name
- **WHEN** a named OSM outline covers two MassGIS structures about equally
- **THEN** `landmarks.csv` lists it as ambiguous with both structure IDs, and the Walk shows no name on either

### Requirement: Historic status comes from MACRIS
The Walk SHALL call a building historic only when a MACRIS record for it has been checked and recorded with its inventory number and check date.

#### Scenario: OSM historic tag only
- **WHEN** a building has `historic=yes` in OpenStreetMap and no checked MACRIS record
- **THEN** the Walk shows no historic label for it
