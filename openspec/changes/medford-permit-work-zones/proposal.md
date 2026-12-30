# Proposal

## Why

With Rocketbox avatars chosen, the Medford Walk cast people in hard hats and tool belts on any sidewalk, as if every street were a building site. The owner asked that construction workers appear only where the City's permit system shows someone has pulled a permit for work at that location. The City's public permit search lists street-work permits by address and issue date, so the Walk can place a crew where a permit says work was allowed and say where that fact came from.

## What Changes

- **A street-work permit list.** `data/medford/permits/street-work.csv` holds permits read from the City of Medford's public permit search: number, address, type, sub type, status, issue date, a few words on the work in this project's wording, and this project's reading of whether it is street work. The first 30 rows are the newest of 4,784 results the owner loaded in their own browser on 30 December 2026, transcribed from a screenshot. No applicant or owner is shown on the results page or kept.
- **No program reads the portal.** The City's website and permit portal turn automated readers away. Rows enter the list only from pages the owner loads and hands over, or from a file the City provides.
- **Work zones at assessor parcels.** A builder places each street-work permit at the centre point of the assessor parcel with that site address (or whose number range holds it). Permits at one address make one zone. An address that matches no single parcel is listed as unplaced and draws nothing: 15 zones are placed today and 8 permits at 7 addresses are not.
- **Construction avatars only at work zones.** The nine avatars dressed for a building site are never cast on an ordinary street. For 60 days from a permit's issue date, a crew of three stands at the sidewalk's edge in front of the address: one faces the road and kneels to the work now and then, two stand by. Nobody else is cast in a crew.
- **Only with avatars chosen.** The Simple figures have no work clothes, so the Simple setting draws no crew.
- **README lines and a data README** that separate the record (a permit was issued for this address on this date) from illustration (the crew, its size, where exactly it stands, what it does, the 60 days).
- **Checks.** The project check rebuilds the zones and compares; the Walk's tests hold the zones to the permit list.

Out of scope: crawling the remaining results, building permits (a different search), trenches, cones, barriers, machines or closed lanes, work zones in the Simple setting, a permit layer on the Medford map, Cambridge.

## Capabilities

### New Capabilities
- `walk-work-zones`: construction crews in the Medford Walk at addresses with a City of Medford street-work permit, from a hand-supplied permit list, with the record kept apart from illustration.

### Modified Capabilities

None.

## Impact

- New data: `data/medford/permits/street-work.csv`, `workzones.json`, `README.md`.
- New builder: `medford_walk/workzones.py` (standard library only), run with `--check` by `check_project.py`.
- Walk: `medford/walk/avatars/cast.json` (nine avatars marked for work zones), `medford/walk/src/life.mjs` (crews), `medford/walk/src/avatars.mjs` (the cast dealt by place, shared with the beach rule), regenerated `medford/walk/app.js` and `index.html`, tests in `medford/walk/walk.test.mjs`, README lines.
- Depends on the Rocketbox avatars work (pull request 5 of this fork), which is not merged yet.
- Publishes street addresses with permits, some of them homes, in a public repository. They are public records on the City's search; no names are kept.
- No new dependency, no network request at build time, no change to Cambridge files or outputs.
