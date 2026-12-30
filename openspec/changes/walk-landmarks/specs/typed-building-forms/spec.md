## Purpose

The Walk draws a building of a known kind so that it reads as that kind, steered by the assessor Style, without changing its measured outline or height and without claiming details no record holds.

## ADDED Requirements

### Requirement: The assessor Style steers the drawn form
The Walk SHALL draw a typed form for a structure whose assessor Style is Fire Station, Churches, Parking Garage, Auto Sales Rpr, Car Wash, Serv Sta 1-Bay, Serv Sta 2-bay, Serv Sta 3-Bay or Gas Mart, and SHALL draw every other structure as it did before.

#### Scenario: Service station at 510 Main Street
- **WHEN** a visitor looks at the structure at 510 Main Street, whose assessor Style is "Serv Sta 2-bay"
- **THEN** its front shows two service bay doors and an office door, and its record says it is drawn as a service station from the assessor Style, as illustration

#### Scenario: Fire station
- **WHEN** a structure's assessor Style is "Fire Station"
- **THEN** its street wall shows apparatus bay doors

#### Scenario: Parking garage
- **WHEN** a structure's assessor Style is "Parking Garage"
- **THEN** its walls show open decks, one band per level, and a vehicle entrance on a street wall

#### Scenario: Style with no typed form
- **WHEN** a structure's assessor Style is not in the list
- **THEN** it is drawn exactly as before this change

### Requirement: A typed form stays inside the measured record
A typed form SHALL NOT change a structure's outline, SHALL NOT rise above its recorded height, and SHALL NOT add a building or canopy where MassGIS holds no structure.

#### Scenario: Church with no recorded tower
- **WHEN** a structure's assessor Style is "Churches"
- **THEN** it is drawn with a gabled roof, tall windows and a central door inside its recorded height, and no steeple or tower is added above that height

#### Scenario: Gas station forecourt
- **WHEN** a service station parcel holds no separate MassGIS structure for a pump canopy
- **THEN** no canopy or pumps are drawn

### Requirement: Counts and symbols come from a record
The Walk SHALL take the number of service bays from the Style where the Style states it, SHALL say on the record when a count of doors or levels is fitted to the wall or height instead of recorded, and SHALL NOT draw a religious symbol or a denomination unless a matched OpenStreetMap landmark records it.

#### Scenario: Fire station doors
- **WHEN** a fire station is drawn with apparatus doors fitted to its wall width
- **THEN** its record says the number of doors is illustration, not a recorded count

#### Scenario: House of worship with no OpenStreetMap match
- **WHEN** a structure's assessor Style is "Churches" and it has no matched landmark row
- **THEN** it carries no cross, other symbol or denomination

### Requirement: Typed forms are illustration
The record of a structure with a typed form SHALL name the Style it was drawn from and say the form is illustration, and Geometry mode SHALL show no typed form.

#### Scenario: Geometry mode
- **WHEN** a visitor switches to Geometry mode
- **THEN** a fire station, church, garage, dealer, car wash and service station each show only the recorded outline and height

### Requirement: Disagreement between sources is listed
Where a matched landmark's OpenStreetMap kind and the structure's assessor Style name different kinds of building, the Walk SHALL draw from the assessor Style, show both in the record, and the build SHALL list the row for a person to check.

#### Scenario: OpenStreetMap says theatre, assessor says church
- **WHEN** a matched landmark has `amenity=theatre` and the assessor Style is "Churches"
- **THEN** the record shows both with their sources, and the row appears in the list of disagreements
