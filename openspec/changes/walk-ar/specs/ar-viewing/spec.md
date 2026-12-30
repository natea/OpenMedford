# Spec Delta

## Purpose

Lets a visitor see the record in augmented reality, as a small model on a table or at full size on the street, without mistaking illustration for record or giving up their location or camera images.

## ADDED Requirements

### Requirement: View a block on a table
The Walk SHALL offer a "View in AR" link for a place that has an AR package. The link SHALL open the package in the phone's AR viewer at a reduced scale that is stated on the page.

#### Scenario: Phone with an AR viewer
- **WHEN** a visitor on a phone with a built-in AR viewer taps "View in AR" for a block
- **THEN** the block's model opens in that viewer, and the page states the scale used

### Requirement: Fallback without AR
Where the device has no AR viewer, the link SHALL say so and SHALL offer the ordinary Walk view of the same place.

#### Scenario: Desktop browser
- **WHEN** a visitor on a desktop browser opens a "View in AR" link
- **THEN** the page says AR is not available on this device and links to the same place in the Walk

### Requirement: Full-size view needs a manual alignment
The on-street AR mode SHALL require the visitor to line the overlay up with a real feature before it shows labels, and SHALL let them redo the alignment at any time.

#### Scenario: First use on a street
- **WHEN** a visitor starts the on-street mode
- **THEN** the overlay appears near their position and no label is shown until they confirm the alignment

### Requirement: Approximate placement is stated
The on-street AR mode SHALL show a notice that placement is approximate for as long as the overlay is visible.

#### Scenario: Aligned overlay
- **WHEN** the overlay is aligned and labels are showing
- **THEN** the notice that placement is approximate is still on screen

### Requirement: Record and illustration are told apart
Every item shown in AR SHALL be marked as record or as illustration. A record item SHALL give its source and date when selected.

#### Scenario: Selecting a structure
- **WHEN** a visitor selects a structure outline in AR
- **THEN** the panel shows its recorded height, or says the height is not recorded, with the source and snapshot

### Requirement: Location and camera stay on the device
The AR views SHALL NOT send the visitor's location, orientation or camera frames to any server, and SHALL NOT store them.

#### Scenario: Network during an AR session
- **WHEN** a visitor uses the on-street mode for a full session
- **THEN** no request carries their coordinates, heading or an image

### Requirement: Outside the drawn area
When the visitor's position is outside the area the Walk has data for, or location is refused, the on-street mode SHALL NOT start and SHALL say why.

#### Scenario: Location refused
- **WHEN** a visitor declines the location request
- **THEN** the on-street mode does not start, the reason is shown, and the table view is still offered
