# Design

## Context

See proposal.md for motivation. What shapes the approach:

- Project context: Cambridge files are the regression fixture and are never edited.
- `building-models/gather.py`, `identity.py`, `model.py`, `apply.py` and `batch.py` hold Cambridge values (the City site, the City open data table, `data/building-dates.csv`, the City shapefiles, Cambridge Walk tiles).
- `survey.py`, `draft.py`, `build.py`, `check.py` and `gate.py` take one work folder as their only argument and import none of the above. They read `facts.json` and `points.npy` from that folder.
- Medford and Cambridge share EPSG 2249 and the USGS 2021 Central Eastern Massachusetts laser scan.
- Medford has `data/medford/footprints.csv` (17,942 rows, snapshot `medford-2026-12-27`), parcel overlaps, parcels with style and storeys, and `data/medford/lidar-heights.csv`.
- The Medford assessor site (`gis.vgsi.com/medfordma`) shows a photo, a layout sketch, building attributes and a floor area table per building, with the notice "All rights reserved", no terms and no photo date. One page was read on 2026-12-28 to learn this.

## Goals / Non-Goals

**Goals:**

- A Medford laser model of one building, then one block, scored by the kit's own scorer.
- One photo reading from a hand-saved page, to prove that step on Medford.
- No edit to any Cambridge file.

**Non-Goals:**

- A citywide run. The step after the block is a new decision.
- Showing models in Medford Walk or the atlas.
- Merging upstream's newer kit.
- Finding assessor pages by script.

## Decisions

### 1. A Medford front end, the kit's back end unchanged

New code in `medford/models/` writes the work folder (`facts.json`, `points.npy`) in the shape `gather.py` writes it, then runs `survey.py`, `draft.py`, `build.py`, `check.py` and `gate.py` as subprocesses.

Alternative: move Cambridge's values out of `gather.py` into `cities/cambridge.py` and make the kit city-aware. Rejected for now because it edits the regression fixture and would conflict with upstream, where the kit is changing daily. It is the right change to offer upstream later, once Medford shows what a second city needs.

### 2. The first task is a spike on one building

Whether the back end accepts a MassGIS footprint is not established. Task group 1 builds one work folder by the shortest path and runs the five steps. If a step needs a Cambridge-only fact, the work stops and the owner sees what it was.

### 3. Fields with no Medford source stay empty

Cambridge's facts include nearby porch, stair and deck outlines and the City's peak height. MassGIS has none of these. They are written as empty lists or null. `lidar-heights.csv` supplies the comparison height under its own name, not as the City's.

### 4. No OpenStreetMap in a model

Cambridge picks the front of a house from the City's street centrelines. Medford's street network is OpenStreetMap in its own share-alike layer. The laser tier does not need a front: the frame's axis comes from the footprint's dominant edge direction. In the photo tier the person who saved the page states which side faces the street, recorded as `reported`.

### 5. Identity

A record is keyed by snapshot `medford-2026-12-27` and `source_row`, and also holds `struct_id` and the primary parcel `loc_id` (rank 1 in `building-parcel-overlaps.csv`). The Medford check recomputes these from the committed tables. `identity.py` is not used because it reads Cambridge tables and builds Cambridge links.

### 6. Where things live

| What | Where | In git |
| --- | --- | --- |
| Code and tests | `medford/models/` | yes |
| Model records | `data/medford/models/<source_row>.json` | yes |
| Work folders, points, GLB, comparison images | `sources/medford/models/work/<source_row>/` | no |
| Saved assessor pages and images | `sources/medford/assessor-pages/` | no |

`/sources/medford/` is already ignored, so no ignore rule changes.

### 7. Saved assessor pages

The owner finds the property on the assessor site in a browser and saves the page, the photo and the sketch image into a folder named for the row. The tool is given that folder. It checks the page's parcel identifier against the parcel's `map_par_id` and its location against `site_addr` before reading anything else. The reader works from an allow list: Style, Stories, Exterior Wall 1 and 2, Roof Structure, Roof Cover, Year Built, Living Area and the Building Sub-Areas table. Everything else on the page is ignored. Nothing in the tool can fetch a page.

Alternative: derive the assessor's record number from the parcel. Not possible from MassGIS tables without running a search on the site, which the Cambridge kit also refuses to do.

### 8. Laser points

Read from the same public USGS tile store `gather.py` uses, for a box 45 ft around the footprint. The 18 tiles already on disk from `medford-lidar-heights` are in a different layout, so they are not reused in the pilot. The tool refuses a row that `lidar-heights.csv` stopped for a registration shift.

### 9. Scores are labelled with the kit that made them

Upstream corrected the scorer after this branch forked (`check.py` differs by 17 lines at upstream `8ba1fb78`). Scores from this branch are not comparable with upstream's published figures. Each record carries the kit fingerprint, and the pilot report says so. Merging upstream is the owner's separate call.

### 10. The pilot block

The owner names the block. The one building for the spike is a plain pitched-roof house on that block with a height and no flags in `lidar-heights.csv`.

## Risks / Trade-offs

- [The back end assumes City footprints, which are drawn at the roof edge. MassGIS outlines may sit differently and carry a registration shift] → the spike measures it on one building, and `lidar-heights.csv` already records the shift per unit.
- [Flat roofs fit poorly, as the heights gates found] → flagged in the record, reported separately, not counted as passing.
- [A saved assessor page holds an owner's name] → it stays under the ignored `sources/medford/`, the reader uses an allow list, and a test feeds it a page with owner fields.
- [Reuse terms for assessor photos are unconfirmed] → the photo is only linked, no image is committed, and the record says `unconfirmed`. The unsent request in `docs/medford/requests/assessor-engineering-gis.md` can carry the question.
- [A copied facts contract drifts when upstream changes the kit] → a test runs the back end on a tiny fixture folder, so a mismatch fails loudly after any merge.
- [Comparison images contain the assessor photo] → they stay in the work folder and are not posted or committed.

## Open Questions

- Whether to offer the city-aware change to upstream. Decide after the block.
- How Medford Walk would draw a model. A later change.
