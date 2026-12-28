# Spec Delta

## Purpose

Gives the Walk street view positional sound effects for traffic, transit, people, birds and water, with a visitor control to turn them off, using only audio the project may publish.

## ADDED Requirements

### Requirement: No sound before interaction
Walk SHALL NOT play any sound effect, or fetch any sound-effect file, before the visitor's first interaction with the page.

#### Scenario: Page load is silent
- **WHEN** a visitor opens Walk and has not clicked, tapped or pressed a movement key
- **THEN** no sound effect plays and no file under `audio/sfx/` has been requested

#### Scenario: First interaction starts sound
- **WHEN** sound effects are on and the visitor first taps the scene or presses a movement key
- **THEN** sound effects begin within one second

### Requirement: Sound effects can be turned off
Walk SHALL offer a Sound effects on/off control, separate from the music control, that silences every sound effect immediately and is remembered in the same browser.

#### Scenario: Turning sound off
- **WHEN** the visitor switches Sound effects off
- **THEN** all sound effects fade to silence within half a second and none start until they switch it back on

#### Scenario: Choice persists
- **WHEN** the visitor turned Sound effects off and later reloads Walk
- **THEN** Sound effects stay off and no sound-effect file is fetched

#### Scenario: Independent of music
- **WHEN** the visitor mutes music
- **THEN** sound effects keep their own on or off state

### Requirement: Spatial sound follows the listener
Each located sound SHALL be rendered relative to the camera's position and facing: its direction (left, right, front, behind) and loudness change as the source or the visitor moves or turns.

#### Scenario: Source to the left
- **WHEN** a bus idles 30 ft directly to the visitor's left
- **THEN** its sound is heard mainly in the left channel

#### Scenario: Turning around
- **WHEN** the visitor turns 180 degrees with the bus still in place
- **THEN** the bus is heard mainly in the right channel

#### Scenario: Distance
- **WHEN** a source moves from 30 ft to 300 ft away
- **THEN** it becomes clearly quieter, and it is inaudible beyond the range where the matching vehicle is drawn

### Requirement: Moving sources shift pitch as they pass
Sounds attached to moving vehicles SHALL be pitch-shifted by their speed relative to the visitor, higher while approaching and lower while receding.

#### Scenario: Fire truck pass-by
- **WHEN** the illustrative fire truck passes a standing visitor at 48 mph
- **THEN** its siren pitch is about 6.5 percent higher approaching than at closest approach and about 6 percent lower receding

### Requirement: Traffic din reflects nearby traffic
A background traffic sound SHALL rise with the number and nearness of drawn vehicles and fall to silence where none are near.

#### Scenario: Busy avenue
- **WHEN** the visitor stands on Massachusetts Avenue with simulated street life on
- **THEN** a traffic din is audible and louder than on a side street with no vehicles within 260 ft

#### Scenario: Street life off
- **WHEN** Simulated street life is switched off and live buses are off
- **THEN** no traffic din or car sound plays

### Requirement: Vehicle sounds
Simulated cars and buses and live MBTA buses and trains, when shown, SHALL each be audible as positional sources near the visitor, with buses and trains distinct from cars.

#### Scenario: Bus passes
- **WHEN** a bus passes within 40 ft of the visitor
- **THEN** a bus engine is heard moving across the stereo field with a falling pitch after it passes

#### Scenario: Live train
- **WHEN** Live trains is on and a surface or elevated train is within 400 ft
- **THEN** a train sound is heard from the train's direction

#### Scenario: Underground train
- **WHEN** a live train runs underground beneath the visitor
- **THEN** it is heard only as a muffled low rumble, or not at all

### Requirement: Horn when standing in a car's path
A simulated car SHALL sound its horn, at most once per approach, when the visitor stands in its lane and contact would occur within about two seconds.

#### Scenario: Stepping into the avenue
- **WHEN** the visitor stops in a travel lane ahead of an approaching simulated car
- **THEN** the car honks once from its own position

### Requirement: Birds overhead
Bird calls SHALL come from an illustrative flock overhead, visible in the sky, with crows, geese and songbirds chosen by setting (river, park, street).

#### Scenario: Flock overhead
- **WHEN** the visitor walks along the river with sound on
- **THEN** a flock is visible overhead and its calls come from its position

### Requirement: Splash in water
Walk SHALL play a splash when the visitor enters mapped water, and quieter sloshing while moving in it.

#### Scenario: Entering water
- **WHEN** the visitor walks or rides from land into a mapped water polygon
- **THEN** one splash plays at their position

### Requirement: Illustration stays separate from records
Illustrative sound sources (fire truck, flock, simulated traffic) SHALL never be presented as live or recorded data and SHALL NOT change municipal layers, navigation or transit records.

#### Scenario: Fire truck is scenery
- **WHEN** the illustrative fire truck appears
- **THEN** it has no incident card or live label and selecting it reveals no record

### Requirement: Only publishable audio ships
Every audio file shipped with Walk SHALL be synthesized at run time, CC0, CC BY 4.0 with credit, or generated output the project may publish, and SHALL be listed with its source, license and generation details.

#### Scenario: Audit of shipped files
- **WHEN** a reviewer lists files under `audio/sfx/`
- **THEN** each one has an entry giving source or model, license, prompt or URL, seed and edits

### Requirement: Sound costs nothing when off
When sound effects are off, the tab is hidden, or the visitor is in a non-street view, Walk SHALL do no per-frame audio work.

#### Scenario: Hidden tab
- **WHEN** the visitor switches to another tab
- **THEN** the audio context is suspended until they return
