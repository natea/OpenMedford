# Spec Delta

## Purpose

Gives the Walk's street people walking and running motion derived from recorded human motion capture, with the recordings named, their terms recorded, and the result checked against the recordings.

## ADDED Requirements

### Requirement: Every recording used is named and its terms recorded
The project SHALL keep a register of every motion-capture trial the curves are derived from, giving the database, subject and trial numbers, the description as published, the frames used, the file's SHA-256, the setting if known, and the terms of use, and SHALL quote those terms with a link before any file is fetched.

#### Scenario: A curve traces to its trials
- **WHEN** a maintainer reads `data/motion/gait-curves.json`
- **THEN** every curve lists the register rows it was derived from

#### Scenario: A changed source file is refused
- **WHEN** a fetched file's SHA-256 differs from the register
- **THEN** the builder stops with an error naming the file and writes nothing

### Requirement: The database is not crawled
The builder SHALL request only the files named in the register, one at a time, and SHALL reuse its local cache rather than fetch a file again.

#### Scenario: Rebuild with a full cache
- **WHEN** every registered file is already cached and matches its SHA-256
- **THEN** a rebuild makes no network request

### Requirement: Curves are reproducible
The derived curves SHALL be rebuilt byte for byte from the registered files by one command, and the project check SHALL fail if the committed curves differ from a rebuild.

#### Scenario: Check catches a hand edit
- **WHEN** someone edits `gait-curves.json` by hand
- **THEN** `python3 check_project.py` reports that the curves do not match a rebuild

### Requirement: Characters follow the measured curves
At any walking or running speed covered by the registered trials, each joint angle of a street person over a gait cycle SHALL stay within a stated tolerance of the measured curve for that speed, apart from the IK correction, and feet in stance SHALL not slide more than a stated distance per step.

#### Scenario: Knee in swing
- **WHEN** a person walks at a speed covered by the trials
- **THEN** its knee flexion over the cycle stays within the tolerance of the measured curve at that speed

#### Scenario: Planted feet
- **WHEN** a person walks or runs on level ground
- **THEN** a stance foot moves less than the stated distance between heel strike and toe off

### Requirement: Unmeasured motion is labelled
Motion not derived from the register (cycling, wheelchairs, strollers, dogs, and any age or body adjustment the data does not support) SHALL be marked as procedural in the code and on the comparison page.

#### Scenario: Comparison page shows provenance
- **WHEN** a visitor opens the comparison view for an older walker
- **THEN** the page says which parts of the motion come from recordings and which are set by hand

### Requirement: No claim about real people
The people SHALL remain illustration: no page SHALL present their motion as representative of Medford residents or of any age, sex or group, and the register SHALL state what is unknown about the recorded subjects.

#### Scenario: Register states what is unknown
- **WHEN** a maintainer reads `data/motion/SOURCES.md`
- **THEN** it states that the database publishes no subject ages, sexes or heights
