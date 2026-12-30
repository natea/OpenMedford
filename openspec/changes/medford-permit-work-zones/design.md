# Design

## Context

See proposal.md for motivation. This change was built before it was proposed, in commits `7e7f4a35` (construction avatars off the street) and `a6d79488` (permit list, builder, crews) on top of the Rocketbox avatars branch. The design records the choices made there so they can be reviewed.

Constraints that shaped it:

- The City publishes no permit data set. medfordma.org answers automated readers with 403 and the CitizenServe portal with a verification page. The project does not work around either.
- AGENTS.md: public records only, no personal details, sample before a bulk import, a human verifies sources.
- The Walk already deals avatars by place for the beach (`"at": "beach"` in `cast.json`), with people who stand at fixed spots rather than walk the street graph.
- `data/medford/parcels.csv` gives every assessor parcel a site address and a centre point in state plane feet, so an address can be located with no outside geocoder.

## Goals / Non-Goals

**Goals:**
- Every crew traces to one or more permit numbers.
- Nothing is located by guesswork.
- The permit list can grow by hand (more screenshots, a City export) without code changes.

**Non-Goals:**
- A complete or current picture of street work in Medford.
- Showing the work itself (trench, plates, cones, machines).
- Permit data anywhere but the Walk.

## Decisions

**Transcribe from the owner's screenshot; do not crawl.** The owner offered their Chrome profile to page through all 4,784 results. That would be automation through a session the portal verified as a person, which is the thing its check exists to stop. Alternatives: ask the City for an export (slow, still the right route for the full set), or use construction sites mapped in OpenStreetMap (volunteer-entered, undated, not permits). The newest 30 results cover the last five weeks, which is the window that matters for crews.

**Keep a short phrase, not the City's description.** The descriptions carry company names and work order numbers that the Walk does not need. The permit number is the locator back to the full record.

**Place at the assessor parcel's centre, then stand the crew on the nearest street.** The parcel gives a checkable location for the address; the crew stands just behind the kerb on the side of the street nearest that point. Alternative: an outside geocoder, which would send addresses to a third party and return positions nobody can check against project data. Addresses that do not match exactly one place are left out rather than matched loosely; number ranges are the one loosening, because the assessor writes multi-number lots that way.

**60 days from the issue date.** The results show no end date. A trench permit's work is often over in days, a new building's lasts a year; 60 days keeps recent permits visible without leaving every permit up forever. It is recorded in the zones file and called an assumption. Alternative: per-type durations, deferred until the City's own durations are known.

**Crews of three, standing, from the nine site avatars.** Three reads as a crew and leaves three crews' worth of distinct avatars, with the existing rule that nobody's double stands within 150 ft. They stand rather than walk because the street life only walks people along sidewalks, and a crew that wanders off its zone would break the rule this change exists for.

**One rule for places.** `cast.want(kind, id, apart, at)` deals only avatars whose `at` equals the place asked for, so the street (no place) never gets beach or site avatars, and a beach or zone never gets anyone else. Work zones reuse the beach's fixed-spot code path.

**The zones file is fetched by the Walk, not listed in the walk manifest.** It lives with the permit data and has its own `--check`. The walk manifest covers MassGIS tiles and layer references; adding a file there would tie permit updates to a tile rebuild.

## Risks / Trade-offs

- [A transcription error puts a crew at the wrong house] → the data README says the rows are unchecked; task 3.1 has the owner check them against the portal; the permit number makes each row checkable.
- [Home addresses with permits are published] → they are public records; no names or descriptions are kept; the owner decides on publication by opening the pull request.
- [A crew stands where work ended weeks ago, or never started] → READMEs say a permit is not a sighting; the 60 days are stated.
- [The list goes stale and all crews vanish after 60 days] → that is the honest result; refreshing is a hand step (task 3.2).
- [Walkers pass through a crew standing on the sidewalk] → known; the crew stands at the kerb edge where the walking line rarely runs. Making walkers step round them is left for later.
- [Seven addresses are unplaced, among them 360 Salem St with three permits] → listed with reasons; task 3.3.

## Open Questions

- Will the City provide an export, and under what terms? It would replace hand transcription but not change the list's columns.
- Should durations differ by permit type once the City's own figures are known?
