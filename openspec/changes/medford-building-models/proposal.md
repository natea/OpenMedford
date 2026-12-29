# Proposal

## Why

Medford structures are drawn as flat-topped boxes at a LiDAR height. Open Cambridge now gives thousands of houses a measured roof, wings, dormers and chimneys from the same 2021 USGS laser scan that covers Medford (upstream pull request 233: median roof error 0.76 ft for the City's shape, 0.09 ft for the model). Medford already has every input that step needs. The study behind this proposal is the owner's page "Medford building models: can we do what Cambridge does?" (Open Artifacts `RjeqEXic2D2Rxbm8`, checked 2026-12-28).

Owner decisions of 2026-12-29 on that page:

1. Write this proposal first and stop for review before any code.
2. Assessor photos and sketches come only from pages the owner saves by hand. They are linked, never copied into the repository, and their reuse terms are recorded as unconfirmed.

## What Changes

- Add a Medford entry point to the building-model kit. It prepares the same work folder the Cambridge kit prepares (footprint, laser points, ground height, neighbours) from Medford tables, then runs the kit's existing measuring, drafting, building and scoring steps unchanged.
- Add a **laser tier**: roof, walls and wings from footprint and laser only, with no photo and no assessor page. Windows and doors are marked as guesses.
- Add a **photo tier** for one building: a reading of the assessor photo and sketch from a page the owner saved by hand, with the assessor's floor areas as a check.
- Add a reader for a saved Medford assessor page (Vision Government Solutions) that takes building attributes and floor areas only. It never reads the owner, mailing address, sale or valuation fields.
- Store Medford model records apart from Cambridge's, keyed by the Medford snapshot and row.
- Work in three owner-reviewed steps: one building, then one block, then one photo reading. Nothing wider, and nothing in the atlas or Walk, is part of this change.
- No Cambridge file is edited and no Cambridge output changes.

## Capabilities

### New Capabilities

- `building-models`: a per-building 3D model record for a city's structure, built from its footprint and a dated laser scan and optionally a photo reading, with every part labelled by its source, a score against the laser, and the identity checks that tie the record to one snapshot and row.

### Modified Capabilities

None. `building-footprints`, `parcel-inventory`, `source-register` and `city-profile` are read as they are. The LiDAR heights table from the change `medford-lidar-heights` is read for comparison only.

## Impact

- New code under `medford/models/` and its tests. New records under `data/medford/models/`.
- Work files, laser points, saved assessor pages and built models stay under `sources/medford/`, which git already ignores.
- Reads `data/medford/footprints.csv`, `data/medford/building-parcel-overlaps.csv`, `data/medford/parcels.csv`, `data/medford/lidar-heights.csv` and the MassGIS structures archive.
- Runs `building-models/survey.py`, `draft.py`, `build.py`, `check.py` and `gate.py` as they are on this branch. These take a work folder and hold no city values.
- Needs the kit's Python packages (`building-models/requirements.txt`) in a separate environment. No new paid service.
- Network: anonymous reads of the public USGS laser tiles only. No request is made to the assessor site by any script.
- Out of scope: merging upstream's newer kit, a citywide batch, showing models in Medford Walk or the atlas, street photos (the separate change `medford-photo-facades`), and any push, pull request or outside message.
