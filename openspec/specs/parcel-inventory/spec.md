# parcel-inventory Specification

## Purpose
Provides the table of a city's assessing parcels with stable identity and area measures, as the base layer every other record joins to.

## Requirements

### Requirement: One row per source parcel
The inventory SHALL contain exactly one row for each polygon in the source parcel layer, including rights of way and water, and SHALL keep the source identifier as text.

#### Scenario: Row count matches the source
- **WHEN** the Medford parcel inventory is built
- **THEN** its row count equals the source layer's feature count recorded in the register

### Requirement: Measured and recorded areas stay separate
Each row SHALL report the area measured from the mapped polygon and, separately, any area recorded by the assessor, each with its units, and SHALL leave a missing value empty.

#### Scenario: Recorded area absent
- **WHEN** a parcel has no assessor-recorded area
- **THEN** the recorded area is empty and the measured area is still reported

### Requirement: Doubtful rows are flagged
The inventory SHALL flag repaired geometry, multipart polygons, duplicate identifiers and areas that differ from the recorded value by more than five percent, and SHALL keep those rows.

#### Scenario: Duplicate identifier
- **WHEN** two source polygons share an identifier
- **THEN** both rows are kept and both carry a duplicate flag
