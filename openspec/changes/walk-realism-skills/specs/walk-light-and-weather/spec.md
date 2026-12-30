# Spec Delta

## Purpose

Covers the illustrated light of the Walk: its looks, wet ground and rain, and a calm picture for visitors who ask for less motion. None of it reports weather or lamp measurements.

## ADDED Requirements

### Requirement: Shade stays readable by day
In every daylight look, a surface in shade SHALL stay readable: pavement, walls and people in shade keep visible detail and a neutral tone, neither black nor violet.

#### Scenario: Shaded pavement at midday
- **WHEN** a reviewer opens a daylight review view that has sunlit and shaded pavement
- **THEN** paint, kerb and joints are visible in the shaded part and its tone is a darker version of the sunlit part

#### Scenario: Grey test
- **WHEN** a review capture is turned to grey
- **THEN** the buildings, road and people still stand apart from each other

### Requirement: Lamps make pools at dusk
In Blue hour, each street lamp SHALL light a bounded pool on the ground that fades to the cool tone of the unlit road. Lamp light SHALL NOT tint the whole roadway evenly.

#### Scenario: Looking along a street at Blue hour
- **WHEN** a reviewer opens a Blue hour review view along a street with lamps
- **THEN** separate warm pools are visible with cooler road between them

#### Scenario: A street with no mapped lamps
- **WHEN** a Blue hour view shows a stretch with no lamps drawn
- **THEN** that stretch has no warm ground light

### Requirement: Wet ground after rain
In the "After rain" look the ground SHALL show dry, damp and standing-water areas side by side, and standing water SHALL reflect what stands above it. Standing water SHALL cover a minority of the roadway.

#### Scenario: Lamp reflected in the road
- **WHEN** a reviewer looks along a wet street toward a lit lamp or window
- **THEN** its reflection appears on the damp road and is sharper in standing water

#### Scenario: Not a mirror
- **WHEN** a reviewer looks at a wet review view from above eye height
- **THEN** most of the roadway is damp or dry and only a small share is a clear mirror

#### Scenario: Turning the camera
- **WHEN** the visitor turns in place on a wet street
- **THEN** reflections stay attached to the things they reflect

### Requirement: Wet ground and rain are illustration
Puddles, damp areas and rain SHALL be labelled illustration in the legend and inspector, SHALL NOT appear in Geometry mode, and SHALL NOT be presented as weather, drainage or road condition.

#### Scenario: Legend
- **WHEN** a visitor opens the legend in the "After rain" look
- **THEN** it says that the wet road and puddles are illustration and no weather or road record is shown

#### Scenario: Geometry mode
- **WHEN** a visitor switches to Geometry mode
- **THEN** no wet ground, puddle or rain is drawn

### Requirement: Falling rain is optional
The Walk SHALL offer falling rain as a choice the visitor makes. It SHALL be off unless chosen, and SHALL NOT fall under a drawn roof or canopy.

#### Scenario: Rain is off at first
- **WHEN** a visitor opens the Walk without a rain choice in the link
- **THEN** no rain falls

#### Scenario: Under a canopy
- **WHEN** rain is on and the visitor stands under a drawn canopy or bridge
- **THEN** no rain falls between the visitor and the canopy

### Requirement: Calm picture
When the visitor's system asks for reduced motion, the Walk SHALL hold street animation still: people and vehicles do not move, rain does not fall and water does not ripple. The visitor SHALL still be able to walk and look around.

#### Scenario: Reduced motion is set
- **WHEN** a visitor with reduced motion set opens the Walk
- **THEN** people and vehicles stand still, no rain falls, and the visitor can still move

#### Scenario: Reduced motion is not set
- **WHEN** a visitor without reduced motion set opens the Walk
- **THEN** street animation runs as before

### Requirement: Looks stay within the frame budget
Each look, including "After rain" with rain on, SHALL meet the published frame budget at every review place on the quality level it is offered at. An effect that cannot meet it at a level SHALL be reduced or left out at that level.

#### Scenario: Wet road on Low
- **WHEN** a visitor chooses "After rain" on the Low level
- **THEN** the road reads as wet by tone and sheen without the costly mirror pass, and the frame budget holds
