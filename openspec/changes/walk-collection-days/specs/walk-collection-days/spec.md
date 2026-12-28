# Spec Delta

## Purpose

The Medford Walk shows kerbside trash, recycling, compost and yard collection on the City's published calendar and street days, and keeps the published facts apart from illustration.

## ADDED Requirements

### Requirement: Calendar from the City's booklet
The Walk SHALL take the collection calendar only from the City's Waste and Recycling Services booklet for July 2026 to June 2027: weekly trash, alternating Blue and Green recycling weeks with Green starting Monday 6 July 2026, yard and leaves on the opposite week within the booklet's two seasons, and a one-day delay for the rest of the week after each of the five listed holidays. It SHALL show no collection on a date outside the booklet.

#### Scenario: A Blue week Monday
- **WHEN** the date is Monday 28 December 2026
- **THEN** the service is Monday's, in a Blue week, with no yard collection

#### Scenario: Christmas week
- **WHEN** the date is Friday 25 December 2026
- **THEN** there is no collection, and Friday's streets are served on Saturday 26 December 2026

#### Scenario: After the booklet ends
- **WHEN** the date is Monday 2 August 2027
- **THEN** the Walk draws no carts and no refuse truck

### Requirement: Street days from the City's street list
The Walk SHALL give a street a collection day and lid colour only when the City's street list gives one for the whole street. A street the list splits by house number or stretch, and any street not yet read from the list, SHALL have no day.

#### Scenario: A listed street
- **WHEN** the street is Fourth Street
- **THEN** its day is Monday and its lid is blue

#### Scenario: A split street
- **WHEN** the street is Forest Street, which the list splits by house number
- **THEN** the Walk records no day for it and draws no carts there

### Requirement: Carts on the collection day
On a listed street's collection day the Walk SHALL draw a trash cart at houses and three-deckers along it, and a recycling cart with the street's lid colour only in that colour's week. On any other day it SHALL draw none.

#### Scenario: The day after
- **WHEN** the date is Tuesday 29 December 2026 on Fourth Street
- **THEN** no carts stand at the kerb

### Requirement: Compost and yard waste
The Walk SHALL draw compost bins only on a listed street's trash day, following Garbage to Garden's weekly schedule, and leaf bags only in a yard and leaves week.

#### Scenario: Compost on the trash day
- **WHEN** the date is a listed street's trash day
- **THEN** some houses on it have a 12 gallon compost bin beside the carts

### Requirement: Refuse truck on collection days
The Walk SHALL draw a refuse truck only on a collection day, at most one at a time, and on a listed street only on that street's day. The truck SHALL carry no hauler's name or logo.

#### Scenario: Sunday
- **WHEN** the date is Sunday 27 December 2026
- **THEN** no refuse truck is drawn anywhere

### Requirement: Facts and illustration are labelled
The legend and README SHALL say that the day, week and lid colour are the City's, and that the truck, its hour and route, which houses put carts or compost bins out and where they stand are illustration.

#### Scenario: Legend line
- **WHEN** a visitor opens the Walk's legend
- **THEN** the carts line names the City as the source of the day and lid colour and calls the carts and their places illustration

### Requirement: Viewing another date
The Walk SHALL use today's date in Medford, and SHALL use the date in `?day=YYYY-MM-DD` instead when the page is opened with one.

#### Scenario: Override
- **WHEN** the page is opened with `?day=2026-12-28`
- **THEN** the street life shows that Monday's collection
