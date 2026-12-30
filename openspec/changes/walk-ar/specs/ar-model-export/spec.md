# Spec Delta

## Purpose

Produces model packages of a block or a single building that open in phone AR viewers and third-party AR tools, while keeping each model tied to the records it was built from.

## ADDED Requirements

### Requirement: Paired AR formats
An AR package SHALL contain a GLB file and a USDZ file built from the same geometry, so that it opens in both Android and iOS built-in AR viewers.

#### Scenario: One block, two files
- **WHEN** an AR package is built for a block
- **THEN** the package holds one GLB and one USDZ with the same building count and the same bounds to within one centimetre

### Requirement: True scale in metres
An AR package SHALL be authored at 1:1 scale in metres with the vertical axis up, so that a building placed in AR has its recorded size.

#### Scenario: Recorded height survives export
- **WHEN** a structure with a recorded peak height is exported
- **THEN** the height of its solid in the package equals the recorded height converted to metres, to within one centimetre

### Requirement: Size limit
The build SHALL fail for any AR file larger than 25 MB and SHALL report the measured size and triangle count of every file it writes.

#### Scenario: Oversized block
- **WHEN** an AR file for a requested area would exceed 25 MB
- **THEN** the build stops with the measured size and writes no package for that area

### Requirement: Buildings only
An AR package SHALL contain building exteriors only. It SHALL NOT contain interiors, terrain, vehicles, people or trees.

#### Scenario: Street trees are left out
- **WHEN** a block with mapped street trees and parked-car illustration is exported with the AR profile
- **THEN** the package contains no tree, vehicle or ground mesh

### Requirement: Source identity travels with the package
An AR package SHALL carry an index that names the city, the footprint snapshot, each building's source row, the source dates and a checksum for every file.

#### Scenario: Tracing a building back
- **WHEN** a reader picks a building node in the package
- **THEN** the index gives its snapshot and source row, and the checksum of the file matches the index

### Requirement: Unknown heights stay unknown
The build SHALL NOT give a solid to a structure with no recorded height. It SHALL list that structure in the index as an outline without a solid.

#### Scenario: Structure with no height
- **WHEN** a block includes a structure whose height is not recorded
- **THEN** the package has no solid for it and the index lists it as unmeasured

### Requirement: Existing exports are unchanged
Adding the AR profile SHALL NOT change the bytes of any existing scene export or packed building model.

#### Scenario: Cambridge fixture
- **WHEN** the Cambridge sample scene is rebuilt after this change
- **THEN** its files match the recorded checksums
