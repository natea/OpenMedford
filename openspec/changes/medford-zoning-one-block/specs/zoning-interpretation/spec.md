# Spec Delta

## Purpose

Keeps ordinance text, mapped districts, interpretation and illustration for a place as separate, sourced and reviewable layers, so a reader can audit each without trusting the project's reading.

## ADDED Requirements

### Requirement: Layers stay separate
The record SHALL keep ordinance text, map districts, interpretation and illustration in separate files joined only by identifiers. No file SHALL combine values from two layers into one field.

#### Scenario: Text and district for the same parcel
- **WHEN** a parcel has a district in the map layer and a quoted section in the text layer
- **THEN** each value is stored in its own layer file and the link between them appears only in the interpretation layer

### Requirement: Ordinance text rows are sourced
Each text row SHALL record the section number, printed page, quoted text, edition date and the SHA-256 of the source file it was quoted from.

#### Scenario: A row without a checksum
- **WHEN** a text row has no source SHA-256 or no edition date
- **THEN** the record check fails and names the row

### Requirement: Districts are recorded as written
Each district row SHALL record the parcel identifiers, the map source, its snapshot date and the class exactly as the source writes it. Disagreeing sources SHALL each keep a row.

#### Scenario: Two map sources disagree
- **WHEN** `Zoning_2025` and a held map show different districts for one parcel
- **THEN** both rows are kept, the disagreement is listed in the interpretation open questions, and neither row is marked correct

### Requirement: Interpretation is reviewed and cited
The interpretation layer SHALL name its reviewer and review date, and every claim SHALL cite at least one text row and one district row. It SHALL be labelled as interpretation.

#### Scenario: Uncited claim
- **WHEN** an interpretation claim cites no text row or no district row
- **THEN** the record check fails and names the claim

### Requirement: Illustration depends on a stated interpretation
Any illustration SHALL cite the interpretation version it shows and carry the label "Illustration, not a zoning determination".

#### Scenario: Interpretation updated
- **WHEN** the interpretation version cited by an illustration is superseded
- **THEN** the illustration is marked stale until redrawn

### Requirement: No legal advice notice
Every file and any view of the record SHALL state that it is not legal advice and name the ordinance edition and map snapshot used.

#### Scenario: Opening any layer file
- **WHEN** a reader opens any file of the block record
- **THEN** its header shows the not-legal-advice notice, the edition date and the map snapshot

### Requirement: Building is gated
No data SHALL be fetched for the record and no layer file SHALL be written until the owner has approved the change, the ordinance edition in force and its effective date are established from a City source, and the owner has approved the block.

#### Scenario: Edition not established
- **WHEN** the ordinance edition in force has not been established from a City source
- **THEN** no layer file exists and `docs/medford/zoning-status.md` records the block as waiting on the City

### Requirement: Block choice is justified
The chosen block SHALL meet written criteria checked against the data, and the reason for choosing it SHALL be recorded with the candidates considered.

#### Scenario: Block crosses a district line
- **WHEN** a candidate block has parcels in more than one class on any map source
- **THEN** it is rejected and the rejection is listed with its reason
