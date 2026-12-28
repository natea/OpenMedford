## Purpose

Lets a visitor switch on a small simulated robot that walks one Medford block in the Walk, moving as recorded from a policy trained in a physics simulator, while keeping it clearly apart from every public record.

## ADDED Requirements

### Requirement: The robot is opt-in and loads nothing until switched on
The Medford Walk SHALL show no robot by default and SHALL fetch no robot, recording, policy or physics file until the visitor switches the robot on.

#### Scenario: Fresh visit
- **WHEN** a visitor opens the Medford Walk without touching the Robot switch
- **THEN** no robot is drawn and no robot-related file is requested

#### Scenario: Switched on
- **WHEN** the visitor switches the robot on
- **THEN** the robot files load and the robot appears on its block

### Requirement: The robot is labelled simulation and never shown as a record
While the robot is on, the Walk SHALL show the text "Simulated robot. Not a record." The robot and any ground, kerb or wall built for it SHALL be flagged as illustration, SHALL NOT appear in Geometry mode, and SHALL NOT change any record, count or inspector value.

#### Scenario: Geometry mode
- **WHEN** the visitor switches to Geometry with the robot on
- **THEN** no robot or robot-built ground is drawn

#### Scenario: Records unchanged
- **WHEN** the site is built with and without the robot files
- **THEN** every record, count and inspector value is the same

### Requirement: Motion comes from a recorded or trained policy, with its source stated
The robot's motion SHALL come from a run recorded from a policy trained in Isaac Lab, or from that policy run live in the browser, and the legend SHALL state the physics engine it was trained on, the training date, the robot model and its licence, and whether the motion is a replay or live.

#### Scenario: Reader checks the source
- **WHEN** a visitor opens the legend with the robot on
- **THEN** it names the training physics, the date, the robot model and licence, and replay or live

### Requirement: Robot assets carry a clear open licence
The site SHALL ship robot meshes and policy files only under a licence that permits public web display, and SHALL NOT ship NVIDIA's supplied course checkpoint.

#### Scenario: Unclear licence
- **WHEN** a robot mesh or policy file has no stated licence permitting public display
- **THEN** the check fails and names the file

### Requirement: Robot files fit the static site
Each robot-related file SHALL be under 25 MiB, and the robot SHALL need no server beyond static hosting.

#### Scenario: Oversized file
- **WHEN** a robot file is 25 MiB or larger
- **THEN** the check fails and names the file
