## Purpose

Says where the Walk draws the trunk of a tree it knows only from a lidar crown, so that a guessed trunk does not block an illustrated front door, and so that a reader can tell a guessed or moved trunk from a recorded one.

## ADDED Requirements

### Requirement: A guessed trunk keeps clear of the illustrated front door
The Walk SHALL NOT draw the trunk of a lidar-only tree inside the footprint of an illustrated front door and stoop, including the trunk's own radius. Where the trunk guessed under the crown top falls inside that footprint, the Walk SHALL move it along the wall to the nearest point outside the footprint that is still under the recorded crown.

#### Scenario: Crown in front of a door
- **WHEN** a lidar-only crown's guessed trunk falls inside the door and stoop footprint of a structure
- **THEN** the trunk is drawn at the nearest point along the wall that is outside the footprint and no further from the crown top than half the recorded crown width

#### Scenario: Crown away from any door
- **WHEN** a lidar-only crown's guessed trunk is outside every door and stoop footprint
- **THEN** the trunk is drawn where it was drawn before this change

### Requirement: A tree with no room is left out
The Walk SHALL leave out a lidar-only tree whose trunk cannot be placed under its recorded crown without standing in a door and stoop footprint, inside a structure outline or on a roadway, and SHALL record the reason.

#### Scenario: No clear spot under the crown
- **WHEN** every point within half the recorded crown width of the crown top is in a door and stoop footprint, inside a structure outline or on a roadway
- **THEN** the tree is not drawn and its drop reason names the door

### Requirement: Recorded positions are not changed
The Walk SHALL draw a City-recorded tree at its recorded position whatever stands near it, and the move of a guessed trunk SHALL NOT change any value in the crown data.

#### Scenario: City street tree near a door
- **WHEN** a tree with a City record stands in front of an illustrated door
- **THEN** it is drawn at the City's recorded position

#### Scenario: Crown data after a rebuild
- **WHEN** the Walk is rebuilt with this rule
- **THEN** `data/medford/walk/green/canopy.json.gz` is byte-identical to the file before the change

### Requirement: A moved trunk says so
The card of a lidar-only tree whose trunk was moved SHALL say that the trunk position is a guess and that it was moved off an illustrated door, and SHALL still give the recorded crown height and width.

#### Scenario: Reader taps a moved tree
- **WHEN** a reader opens the card of a lidar-only tree whose trunk was moved
- **THEN** the card says the trunk position is a guess moved off an illustrated door, and shows the recorded crown height and width unchanged
