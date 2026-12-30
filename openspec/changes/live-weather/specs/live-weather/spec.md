# Spec Delta

## Purpose

Live weather lets a person in the Medford Walk choose a light that follows the real sun and the current weather near Medford. It governs when the Walk may contact a weather service, what the status line may say, and what stays illustration.

## ADDED Requirements

### Requirement: Live Medford is a choice and off by default

The Medford Walk SHALL offer a Live Medford entry in the Display menu's Light list. The Walk SHALL open with its existing default light unless the link asks for `light=live`. Choosing Live Medford SHALL be kept in the link as `light=live`.

#### Scenario: Opening the Walk with no light in the link

- **WHEN** the Walk is opened at an address with no `light` value
- **THEN** the default light is shown, no status line is shown, and no request is made to a weather service

#### Scenario: Choosing Live Medford

- **WHEN** the visitor picks Live Medford in the Light list
- **THEN** the page address carries `light=live` and the status line appears

#### Scenario: Opening a Live Medford link

- **WHEN** the Walk is opened at an address with `light=live`
- **THEN** Live Medford is selected in the Light list and the status line appears

### Requirement: Weather is requested only while Live Medford is on

The Walk SHALL contact a weather service only while Live Medford is the chosen light in Illustrated mode. The requests SHALL be those of the shared module `viewer/live-weather.js` and SHALL carry no position of the walker or the visitor. Leaving Live Medford or Illustrated mode SHALL stop further requests.

#### Scenario: Another light is chosen

- **WHEN** the visitor changes the Light list from Live Medford to Daylight
- **THEN** the status line is hidden, falling rain or snow is removed, and no further weather request is made

#### Scenario: Geometry mode

- **WHEN** the visitor switches to Geometry mode with Live Medford chosen
- **THEN** the status line is hidden, no rain, snow or live sky is drawn, and no further weather request is made

#### Scenario: Walking across the city

- **WHEN** the walker moves from Medford Square to Wellington with Live Medford on
- **THEN** the weather requests are unchanged

### Requirement: The status line names what it shows and where it came from

While Live Medford is on, the Walk SHALL show a status line with the current time and, when a reading is held, the temperature, the conditions and the source with the time the reading was reported. The line SHALL state that the reading comes from Boston Logan or from an Open-Meteo estimate for Cambridge, not from a station in Medford.

#### Scenario: A reading from the National Weather Service

- **WHEN** the latest KBOS observation is held
- **THEN** the line shows the time, the temperature in degrees Fahrenheit, the conditions as reported and "NWS KBOS" with the report time, and its explanation says the observation is from Boston Logan

#### Scenario: A reading from Open-Meteo

- **WHEN** the KBOS observation is unavailable and Open-Meteo answers
- **THEN** the line names Open-Meteo as the source with the report time

### Requirement: A missing or old reading is never filled in

When no weather service answers, or the reading held is more than 90 minutes old, the Walk SHALL show "Solar time only (weather offline)" and SHALL draw the sky from the sun position alone. It SHALL NOT show a temperature, a condition, rain or snow.

#### Scenario: Both services fail

- **WHEN** Live Medford is on and neither service returns a usable reading
- **THEN** the line reads "Solar time only (weather offline)" and no rain or snow is drawn

### Requirement: Weather effects are illustration

The live sky, clouds, fog, falling rain and falling snow SHALL be drawn in Illustrated mode only and SHALL be described on the page and in the README as illustration set by a reading, not as a record of conditions on any street.

#### Scenario: Rain is reported

- **WHEN** Live Medford is on in Illustrated mode and the reading reports rain
- **THEN** falling rain is drawn around the walker and the light follows the shared rain look

#### Scenario: Snow is reported

- **WHEN** the reading reports snow
- **THEN** falling snow is drawn in place of rain

### Requirement: Cambridge is unchanged

This change SHALL NOT edit any file under `viewer/` or `walk/`, or any Cambridge output.

#### Scenario: After the change is built

- **WHEN** the Medford Walk bundle has been rebuilt
- **THEN** `git status` shows no changed file under `viewer/` or `walk/`, and `walk.html` is unchanged
