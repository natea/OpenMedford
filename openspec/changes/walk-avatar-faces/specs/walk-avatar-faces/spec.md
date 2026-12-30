# Spec Delta

## Purpose

Gives the Medford Walk's Rocketbox avatars facial expressions that differ from person to person and change with what the person is doing, from expression shapes whose source is recorded and credited.

## ADDED Requirements

### Requirement: People have resting moods of their own
With Rocketbox avatars chosen, each person SHALL hold a resting facial expression chosen for that person, so that people on a street do not all share one face. Most resting moods SHALL be relaxed or pleasant. The same person SHALL keep the same resting mood for as long as they are on the street.

#### Scenario: A street shows a mix of faces
- **WHEN** twenty avatar people are on the street
- **THEN** at least three different resting moods are among them, and more than half are relaxed or pleasant rather than frowning

#### Scenario: A mood is stable
- **WHEN** a person walks out of view and back into view without leaving the street
- **THEN** their resting mood is the one they had before

### Requirement: People blink and their eyes follow their gaze
A person near the camera SHALL blink at irregular intervals of a few seconds, and their eyes SHALL turn toward what their head is turning to, within the range eyes can turn.

#### Scenario: Blinking
- **WHEN** a person stands within view of the camera for 30 seconds
- **THEN** they blink several times, not in step with the person beside them, and each blink lasts a fraction of a second

#### Scenario: Eyes lead the head
- **WHEN** a curious person turns their head toward the walker
- **THEN** their eyes point at the walker as well, and return to straight ahead when the head does

### Requirement: Talking shows on the face
When two people stop to talk, the one whose turn it is SHALL move their mouth as in speech for that turn, and the other SHALL keep their mouth at rest and show a listener's reactions. A person on a phone call SHALL move their mouth in bursts, with pauses.

#### Scenario: Turns in a conversation
- **WHEN** two people talk and the first half of the conversation is the first person's turn
- **THEN** only the first person's mouth moves in the first half and only the second person's in the second half

#### Scenario: The listener is not blank
- **WHEN** a person is listening in a conversation
- **THEN** they look at the speaker and now and then smile or raise their brows

### Requirement: People react to the walker and to what they are doing
A curious person who turns to look at the walker at close range SHALL sometimes greet them with raised brows and a smile that fades. A person dancing SHALL smile broadly, and a person running SHALL show effort. The reaction SHALL end when its cause ends, and the face SHALL return to the resting mood.

#### Scenario: A greeting
- **WHEN** the walker comes within a few steps of a curious person who turns to look at them
- **THEN** that person may raise their brows briefly and smile, and the smile fades within a few seconds

#### Scenario: After a moment
- **WHEN** a person finishes dancing and walks on
- **THEN** their face eases back to their resting mood rather than snapping

### Requirement: Faces cost nothing until an avatar is drawn
The Walk SHALL NOT fetch any face file while People is set to Simple. With Rocketbox avatars chosen it SHALL fetch a face file only for an avatar it fetches. Faces SHALL be animated only for people near the camera; a person farther away SHALL hold their resting mood.

#### Scenario: Simple people fetch nothing
- **WHEN** a visitor uses the Walk with People set to Simple
- **THEN** no file under `avatars/faces/` is requested

#### Scenario: One face file per avatar drawn
- **WHEN** Rocketbox avatars is chosen and a person is cast as an avatar
- **THEN** that avatar's face file is requested once, and no face file is requested for an avatar nobody is cast as

#### Scenario: Far faces are still
- **WHEN** a person is too far away for their face to be read
- **THEN** no per-frame face work is done for them

### Requirement: A missing face file does not break a person
If an avatar's face file fails to load, or does not match the avatar file it was built for, that avatar SHALL still be drawn and animated as before, with its neutral face, and the Walk SHALL show no error to the visitor.

#### Scenario: The face file is missing
- **WHEN** an avatar loads and the request for its face file fails
- **THEN** the person appears, walks and turns their head as before, with a neutral face

#### Scenario: The face file is for another build
- **WHEN** a face file's recorded vertex count differs from the loaded avatar's
- **THEN** the face file is ignored and the person is drawn with a neutral face

### Requirement: Expression shapes are built reproducibly from recorded sources
Every face file SHALL be produced by the build from a pinned GNM commit, a recorded GNM model file, a recipe file in the repository and the avatar file it belongs to. The build SHALL record a SHA-256 of each input and output, SHALL refuse an input whose digest has changed, and SHALL offer an offline check that the files on disk agree with the record. The avatar files SHALL stay byte-identical.

#### Scenario: Offline check passes
- **WHEN** `python3 check_project.py` runs on a clean checkout without GNM installed
- **THEN** it confirms every face file and every avatar file matches its recorded digest

#### Scenario: A changed input is refused
- **WHEN** the build is run and the GNM model file's digest differs from the recorded one
- **THEN** the build stops and names the file, and writes nothing

#### Scenario: A stale face file is caught
- **WHEN** an avatar file is rebuilt and its face file is not
- **THEN** the offline check fails and names that avatar

### Requirement: The source of the faces is credited and described as illustration
The Walk's Sources line, the avatars README and a licence notice beside the face files SHALL credit GNM with its licence, repository and the commit used, and SHALL say what was done with it. They SHALL say that the expressions are illustration, made from a model, and do not show the mood of anyone seen in Medford.

#### Scenario: Credits are present
- **WHEN** a visitor opens the Sources panel with Rocketbox avatars chosen
- **THEN** it names GNM and its licence next to the Rocketbox credit

#### Scenario: The README records the source
- **WHEN** a reader opens `medford/walk/avatars/README.md`
- **THEN** the sources table has a GNM row with the repository, the commit, the date checked and the licence, and the text says the expressions are illustration

### Requirement: Every expression can be reviewed on every avatar
The avatar demo page SHALL let a reviewer see each expression shape, at full strength and in motion, on any avatar in the cast, without opening the Walk.

#### Scenario: Reviewing one avatar
- **WHEN** a reviewer opens the demo page and picks an avatar in the close-up
- **THEN** they can show each expression by name, set its strength, and play talking, blinking and each resting mood

#### Scenario: Reviewing the cast
- **WHEN** a reviewer picks one expression for the line-up
- **THEN** every loaded avatar in the line shows it, and an avatar without a face file is marked
