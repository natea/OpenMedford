# Design

## Context

The Walk's street life is built from pure plan modules (`life-streets.mjs`), mesh builders (`life-props.mjs`) and the simulation (`life.mjs`). Detailed vehicles are GLB files in `tour/traffic/` loaded by `cars.mjs`. The City's booklet gives the calendar but no street days; the street list page (https://www.medfordma.org/for-residents/recycling/street-lists) refuses automated readers. The PDF in `sources/medford/recycling/` is the Engineering Division's public and private street list and has no collection days.

## Goals / Non-Goals

**Goals:**
- Collection shown on the right day for streets whose day is known, with sources in the code and README.
- Nothing drawn where the record is silent: unknown dates, split streets.

**Non-Goals:**
- Routes, hours, a compost truck, address-level days, Cambridge.

## Decisions

1. **A pure calendar module, `waste.mjs`.** `dayNumber`, `service`, `streetDay` and `collection` are data and arithmetic with no scene code, so the test suite checks them against the booklet date by date. Alternative: a generated JSON file. The lists are kept as printed in `waste-streets.mjs`, a second pure module, so the record and the rule that reads it stay apart.
2. **Sample first.** One list (F) was read by hand as the sample AGENTS.md asks for, checked against the saved page, and the owner approved the bulk import. The other fifteen lists were then read twice, independently, and the reads compared.
3. **Split streets get no day.** Matching house-number ranges needs the address layer and is left for a later task.
4. **One dedicated truck.** The sim tries every 2 seconds to place one refuse truck on a street whose day is today; elsewhere a rare truck on any collection day. One at a time keeps it an event.
5. **Look-alike livery.** The hauler's colours with no name or logo, as the owner chose for the delivery trucks. The model reuses the CC0 van cab of the other trucks, so it has two axles where the real trucks have three.
6. **Compost share is assumed.** No record says who subscribes. One house in four, green bin, both stated as illustration.
7. **Date read once.** `?day=` is read when life is created, because the page rewrites its address afterwards. Today's date is taken in America/New_York.

## Risks / Trade-offs

- Most list images are dated 2013 by the City, though the City's page still shows them. A day may have changed without the picture being replaced.
- A hand transcription can carry a slip that two reads share.
- The booklet ends 30 June 2027; after that nothing is drawn until a new calendar is added.
- A truck can turn from its street into a listed street whose day is not today.
- With Cars set to Simple no refuse truck is drawn; carts still are.
