# Spec Delta

## Purpose

Sets how a visual change to the Walk is looked at, judged and recorded, and how working method taken from outside projects is adapted and credited before an assistant or contributor may use it here.

## ADDED Requirements

### Requirement: Fixed review views
The project SHALL keep a published list of review views for the Medford Walk: at least five places, each at a near, middle and far distance at eye height, in at least three looks that include one daylight look and Blue hour. Each view SHALL be reachable by a link.

#### Scenario: A reviewer opens a view
- **WHEN** a reviewer opens the link of a listed view
- **THEN** the Walk shows that place, distance and look without further input

#### Scenario: Captures can be repeated
- **WHEN** the capture command is run twice on the same commit
- **THEN** both runs produce the same set of views with the same names

### Requirement: Before and after record
A change to how the Walk looks SHALL come with captures of the review views before and after, at desktop and phone size, and a plain statement of the weakest thing in view that the change set out to fix.

#### Scenario: A light change is proposed
- **WHEN** a contributor proposes a change to a look
- **THEN** the change includes before and after captures of every review view in that look and names the fault it addresses

#### Scenario: A view got worse
- **WHEN** an after capture shows a review view worse than before
- **THEN** the record says so and the change is not reported as done

### Requirement: Realism work stays illustration
Realism work SHALL change only illustrated objects and illustrated light. It SHALL NOT add, move or alter a record, and Geometry mode SHALL show nothing it adds.

#### Scenario: Geometry mode
- **WHEN** a visitor switches to Geometry mode after a realism change
- **THEN** every object the change added is absent and every record draws as before

#### Scenario: Inspecting an added object
- **WHEN** a visitor selects an object that realism work added
- **THEN** the inspector says it is illustration

### Requirement: Outside method is adapted and credited
Method taken from an outside project SHALL be rewritten for this project before use, with the source project, license, commit and date recorded beside it. Outside instruction files SHALL NOT be installed unchanged as assistant skills.

#### Scenario: A skill is taken from another repository
- **WHEN** a contributor wants to use a skill file from another project
- **THEN** the parts that apply are rewritten in the Walk's realism note with the source, license and commit, and the original file is not added to the assistant skills folder

#### Scenario: Outside text conflicts with project rules
- **WHEN** outside method tells the reader to invent a named shop, a person's likeness, a road defect or any other fact about a real place
- **THEN** that part is left out and the realism note lists it as not adopted
