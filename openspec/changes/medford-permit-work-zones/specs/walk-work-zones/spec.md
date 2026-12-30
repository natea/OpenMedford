# Spec Delta

## Purpose

Construction crews in the Medford Walk stand only where a City of Medford street-work permit says work was allowed, so that what the view shows of building work traces to a public record and the rest is marked as illustration.

## ADDED Requirements

### Requirement: Permit list from pages a person supplies
The project SHALL keep a list of City of Medford street-work permits in which each row carries the permit number, address, permit type, sub type, status and issue date as the City's permit search showed them. Rows SHALL come only from results a person loaded themselves or from a file the City provided. No program in the project SHALL request pages from the City's website or permit portal.

#### Scenario: A row traces to the City's search
- **WHEN** a reader takes a permit number from the list
- **THEN** the same number, address, type, status and issue date can be found in the City's public permit search

#### Scenario: Building the zones makes no request
- **WHEN** the work zones are rebuilt or checked
- **THEN** no network request is made

### Requirement: No personal details
The permit list SHALL NOT hold the name of an applicant, owner, contractor or company, nor the City's free-text work description. It SHALL describe the work in a few words of the project's own.

#### Scenario: A description names a company
- **WHEN** the City's work description for a permit names a company or a work order
- **THEN** the list holds neither, only a short phrase such as "gas leak repair"

### Requirement: Street work is a stated reading
Each row SHALL say whether the project reads the permit as street work, and the data's README SHALL state the rule used. Permits for tree work, pest management and events SHALL be read as not street work.

#### Scenario: A pest management permit
- **WHEN** a permit's type is Integrated Pest Management
- **THEN** it is in the list, marked as not street work, and no crew stands for it

### Requirement: Zones are placed by assessor address or not at all
A street-work permit SHALL be placed at the centre point of the single assessor parcel whose site address equals the permit's address, or whose range of street numbers holds it. Permits at one address SHALL make one zone. A permit whose address matches no parcel, or several parcels at different places, SHALL be listed as unplaced with the reason and SHALL NOT be drawn. Every street-work permit SHALL be either placed or listed as unplaced.

#### Scenario: An address in a number range
- **WHEN** a permit is at 120 MAIN ST and the assessor lists one lot as 100-120 MAIN ST
- **THEN** the zone is placed at that lot

#### Scenario: An address the assessor does not list
- **WHEN** a permit is at an address no parcel carries
- **THEN** it appears under unplaced with "no parcel has this site address" and the Walk draws nothing for it

#### Scenario: Two permits at one address
- **WHEN** two street-work permits share an address
- **THEN** there is one zone that names both permits

### Requirement: A zone is active for a stated time from the issue date
The Walk SHALL draw a zone's crew only from a permit's issue date until a stated number of days later (60), since the City's results give no end date. The number SHALL be recorded with the zones and described as an assumption.

#### Scenario: A permit issued in the future
- **WHEN** the Walk's date is before a permit's issue date
- **THEN** no crew stands for that permit

#### Scenario: An old permit
- **WHEN** the Walk's date is 60 days or more after the issue date of every permit at a zone
- **THEN** no crew stands there

#### Scenario: Another date
- **WHEN** the Walk is opened with `?day=YYYY-MM-DD`
- **THEN** zones are active or not by that date

### Requirement: Construction avatars stand only at work zones
With Rocketbox avatars chosen, an avatar dressed for a building site SHALL be drawn only in a work zone's crew, and a crew SHALL be made only of those avatars. No such avatar SHALL be cast as a person walking or jogging on a street.

#### Scenario: A street with no permit
- **WHEN** the walker stands in Medford Square with avatars chosen and no zone is within sight
- **THEN** nobody in view wears a hard hat or site clothes

#### Scenario: At a zone
- **WHEN** the walker comes within sight of an active zone with avatars chosen
- **THEN** a crew of three stands at the sidewalk's edge in front of the permit's address, on the nearest street, each a different avatar

#### Scenario: The Simple setting
- **WHEN** People is set to Simple
- **THEN** no crew is drawn at any zone

### Requirement: The record is kept apart from illustration
The Walk's README and the permit data's README SHALL say that a permit issued for an address on a date is the record, and that the crew, its size, where exactly it stands, what it does and how long it stays are illustration. They SHALL say that a permit does not show work is under way.

#### Scenario: A reader asks what is real
- **WHEN** a reader opens the permit data's README
- **THEN** it names the source, the day the results were read, who read them, how they were transcribed, how many of how many results are held, and the limits

### Requirement: The zones are checked against their inputs
The project check SHALL fail when the zones file differs from a rebuild from the permit list and the parcel table.

#### Scenario: A row is edited without rebuilding
- **WHEN** an issue date in the permit list is changed and the zones are not rebuilt
- **THEN** `python3 check_project.py` fails and names the command to run
