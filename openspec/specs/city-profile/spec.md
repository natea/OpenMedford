# city-profile Specification

## Purpose
Holds everything specific to one city in a single profile, so that build scripts stay generic and a build is run by naming a city.

## Requirements

### Requirement: Builds name a city
Every build and check command SHALL accept a city name and SHALL read all city-specific values (source locations, layer and field names, expected counts, map origin, bounds, snapshot id, output paths) from that city's profile.

#### Scenario: Building a named city
- **WHEN** a contributor runs a build command with the city set to `medford`
- **THEN** the command reads only Medford sources and writes only Medford outputs

#### Scenario: Unknown city
- **WHEN** a command is given a city with no profile
- **THEN** it stops with an error that lists the available cities and writes nothing

### Requirement: Existing commands keep working
A command run without a city SHALL behave as it did before profiles existed and SHALL build Cambridge.

#### Scenario: Default city
- **WHEN** a contributor runs `python3 check_project.py` with no city argument
- **THEN** the Cambridge checks run and pass as before

### Requirement: Adding a city does not change another city
Introducing or editing one city's profile SHALL leave every other city's generated outputs byte-identical.

#### Scenario: Cambridge regression
- **WHEN** the Cambridge build runs after the Medford profile is added
- **THEN** every Cambridge output matches its recorded checksum

### Requirement: Shared code holds no city values
Scripts shared between cities SHALL contain no city-specific URL, layer name, expected count, checksum or coordinate origin.

#### Scenario: Scan for leftover values
- **WHEN** the project check scans shared scripts for known city values
- **THEN** it reports none outside the profiles
