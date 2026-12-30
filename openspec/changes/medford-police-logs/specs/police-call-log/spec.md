# Spec Delta

## Purpose

Shows the Medford Police Department's published dispatch log by day and by street, with each row traced to the City's file, personal detail left out and the limits of the log stated.

## ADDED Requirements

### Requirement: Dispatch logs only
The call table SHALL be built only from the Medford Police Department's daily dispatch logs. Arrest logs SHALL NOT be fetched, stored or shown, and no output SHALL hold the name, age or home address of a person.

#### Scenario: The list page offers an arrest log
- **WHEN** the fetch reads a list page that links both a dispatch log and an arrest log
- **THEN** only the dispatch log is saved, and the arrest log is not requested

#### Scenario: A person's name in an output
- **WHEN** the check finds a published row with text outside the call type, disposition and street columns' allowed forms
- **THEN** the check fails and names the row

### Requirement: Locations are reduced to a street
A published row SHALL give at most a street name, or two street names for a corner. It SHALL NOT hold a house number, unit, floor, business or building name, or an officer's name.

#### Scenario: An address with a unit
- **WHEN** a log entry's location is a house number, street and unit
- **THEN** the published row holds the street name only

#### Scenario: A business with an address
- **WHEN** a log entry's location is a business name followed by an address
- **THEN** the published row holds the street name only, and the business name appears in no output

#### Scenario: A corner
- **WHEN** a log entry's location is two streets joined by "&"
- **THEN** the published row holds both street names

### Requirement: Sensitive call types carry no street
A row whose call type is on the reviewed sensitive list SHALL be published with its date, call type and disposition and no street. A call type that has not been reviewed SHALL be treated as sensitive until the owner classes it.

#### Scenario: A medical call
- **WHEN** a log entry's call type is `MEDICAL`
- **THEN** the published row has an empty street and the reason "withheld by call type"

#### Scenario: A call type not seen before
- **WHEN** a log holds a call type code that is on neither the sensitive list nor the reviewed list
- **THEN** its rows are published without a street, and the build lists the code for review

### Requirement: Text is kept as written
The call type and disposition SHALL be published as the log writes them. A plain-language label SHALL appear only for a code in the reviewed list, and the page SHALL mark it as the project's reading, not the City's.

#### Scenario: A code with no reviewed label
- **WHEN** the page shows a call whose code has no reviewed label
- **THEN** it shows the code alone

### Requirement: A street is matched or left unlocated
A street name SHALL be taken as a Medford street only when it matches a street name in the Medford assessor table after a recorded list of spelling rules. Any other location SHALL stay unlocated, SHALL be counted, and SHALL NOT be drawn on the map.

#### Scenario: A highway
- **WHEN** a log entry's location is `I93N`
- **THEN** the row is published as unlocated and counted in the day's total

#### Scenario: A spelling the rules do not cover
- **WHEN** a street text matches no assessor street name
- **THEN** the row is unlocated and the text is listed for review without its house number

### Requirement: Every row traces to the City's file
Each published row SHALL carry the call number, the log's date and the source file's name. Each source file SHALL have a register row with its URL, date retrieved, checksum and entry count, and the page SHALL link the City's file for each day shown.

#### Scenario: Checking a row
- **WHEN** a reader opens a day on the page
- **THEN** the day shows a link to the City's PDF for that date and the date the project retrieved it

#### Scenario: Entry count differs
- **WHEN** the number of rows built from a file differs from the number of entries counted in it
- **THEN** the check fails and names the file

### Requirement: A changed file is not overwritten
When the City's file for a date differs from the copy already registered, the build SHALL stop, keep the earlier outputs and report the date.

#### Scenario: The City reissues a day
- **WHEN** a fetched log's checksum differs from the register row for that date
- **THEN** the build stops before replacing any output and tells the contributor to review the new file

### Requirement: Limits are stated on the page
The page SHALL state the dates covered, the date of the latest file, that a call for service is not a crime or a finding, that the log omits calls, what the project leaves out and why, and that counts are not rates.

#### Scenario: A gap in the dates
- **WHEN** no log is held for a date inside the covered range
- **THEN** the page shows that date as "no log held" and not as a day with no calls

### Requirement: Calls can be read by day and by street
The page SHALL list the calls for a chosen day and for a chosen street, SHALL filter by call type, and SHALL mark on a map only the whole streets that have calls in view. It SHALL NOT place a point at an address.

#### Scenario: Choosing a street
- **WHEN** a reader picks a street that has located calls
- **THEN** the page lists those calls with date, time, call type and disposition, and the map marks the whole street

#### Scenario: Sensitive calls in a day
- **WHEN** a reader opens a day that has medical calls
- **THEN** they appear in the day's list and total with no street, and nothing is marked on the map for them

### Requirement: A row can be withheld on request
The build SHALL leave out any row whose call number is on the project's withheld list and SHALL count it as withheld without giving a reason.

#### Scenario: A withheld call
- **WHEN** a call number is added to the withheld list and the table is rebuilt
- **THEN** the row is gone from the table and the page, and the day's note says one row is withheld

### Requirement: The City's site is read gently
Fetching SHALL happen only when a person runs it, SHALL make at most one request every five seconds, SHALL skip files already held, and SHALL NOT send any detail of the contributor.

#### Scenario: A second run
- **WHEN** the fetch runs again with no new logs listed
- **THEN** it requests list pages only until it meets a file it already holds, and downloads nothing
