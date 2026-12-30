# Spec Delta

## Purpose

Sets the rules for models that do not come from public records, such as phone scans, downloaded props and design scenarios, so they can appear in AR without weakening the record.

## ADDED Requirements

### Requirement: Every outside model is registered
An outside model SHALL NOT be shown or exported unless a register entry gives its source URL or capture credit, license, date obtained, file checksum, file size and triangle count.

#### Scenario: Unregistered prop
- **WHEN** the project check finds a model file with no register entry
- **THEN** the check fails and names the file

### Requirement: Licenses that allow redistribution only
The register SHALL accept a model only under a license that permits redistribution in an open repository, and SHALL record any attribution the license requires.

#### Scenario: License not established
- **WHEN** a model's license is unknown or does not permit redistribution
- **THEN** the model is refused and stays out of the repo

### Requirement: Outside models are illustration
An outside model SHALL be labelled as illustration wherever it is shown, and SHALL NOT change any recorded outline, height or date.

#### Scenario: A scanned bench
- **WHEN** a registered scan of a bench is shown in the Walk or in AR
- **THEN** it carries the illustration label and its credit, and no record field changes

### Requirement: Scans are cleared for privacy
A scan SHALL be accepted only after faces, licence plates and embedded location metadata are removed, and only of things in public view. Scans of private interiors SHALL be refused.

#### Scenario: Scan with a readable plate
- **WHEN** a submitted scan shows a readable licence plate
- **THEN** the scan is refused until the plate is removed

### Requirement: Generated models are not evidence
A model produced by a text-to-3D or other generative tool SHALL NOT be used as a building, as evidence, or as a record of any place.

#### Scenario: Generated building offered
- **WHEN** a generated model is offered to stand in for a real structure
- **THEN** it is refused

### Requirement: Scenarios are kept apart
A design scenario SHALL be stored and shown separately from the factual layer, with its author, date and the label "scenario" visible in every view, including AR.

#### Scenario: Street cross-section in AR
- **WHEN** a visitor views a proposed street cross-section in AR
- **THEN** the view shows the scenario label, author and date, and the factual layer can be shown without it

### Requirement: Size budget for outside models
An outside model SHALL meet a stated per-asset size budget, and a package that includes outside models SHALL still meet the 25 MB limit.

#### Scenario: Heavy prop
- **WHEN** a registered prop exceeds the per-asset budget
- **THEN** the build fails and reports the measured size
