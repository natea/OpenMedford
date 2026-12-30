# Spec Delta

## Purpose

Keeps the Walk smooth as detail is added: written per-frame limits, a quality setting the visitor controls, and frame time measured in a way that can be repeated.

## ADDED Requirements

### Requirement: Published frame budget
The project SHALL publish limits for the Medford Walk in Illustrated mode at each review place: draw calls, triangles, texture memory and main-thread work a frame, for desktop and for phone size. Each limit SHALL be a number with the date and device it was set on.

#### Scenario: Reading the budget
- **WHEN** a contributor reads the Walk's documentation
- **THEN** they find one table of limits by place and size, with the measured values beside them

#### Scenario: A change goes over a limit
- **WHEN** the budget check runs on a change that puts a review place over a limit
- **THEN** the check fails and names the place, the limit and the measured value

### Requirement: Quality setting
The Walk SHALL offer a quality setting with Low, Medium and High in the Display menu. The choice SHALL be remembered in the same browser and SHALL be settable by link. Each level SHALL say in one line what it changes.

#### Scenario: Choosing Low
- **WHEN** a visitor chooses Low
- **THEN** the costly effects named for that level are off or reduced and the view keeps every record it showed before

#### Scenario: Choice persists
- **WHEN** a visitor chose a level and reloads the Walk
- **THEN** the same level is in use

### Requirement: No silent loss of detail
When the Walk lowers detail by itself because frames are slow, it SHALL say so in the Display menu and SHALL NOT do so while the page is hidden.

#### Scenario: Slow frames
- **WHEN** frame time stays over the level's limit and the Walk reduces an effect
- **THEN** the Display menu shows which effect was reduced and why

#### Scenario: Hidden tab
- **WHEN** the page is in a hidden tab
- **THEN** the Walk makes no change to its quality level

### Requirement: Honest measurement
Published frame times SHALL name the device, browser, renderer, place and view size, and SHALL give the median and the slowest one in a hundred frames. A figure from an emulated or software renderer SHALL be marked as such.

#### Scenario: No phone was available
- **WHEN** a phone figure comes from an emulated view on a desktop machine
- **THEN** the table says it is emulated and that a phone GPU was not measured

#### Scenario: A real phone is measured
- **WHEN** the owner runs the measurement on a phone
- **THEN** the table gains a row with that phone's model, browser and figures
