# Tasks

Nothing here is committed, pushed or posted without the owner's yes. Each review task stays unticked until the owner answers.

## 1. Spike: one building through the unchanged kit

- [ ] 1.1 Owner names the pilot block; record its rows in `docs/medford/building-models.md`; verify each row exists in `data/medford/footprints.csv` under snapshot `medford-2026-12-27`
- [ ] 1.2 Create a Python 3.13 environment with `building-models/requirements.txt` outside the repository tree or under an ignored path; verify `python building-models/test_kit.py` passes in it
- [ ] 1.3 Pick one plain pitched-roof house on the block with a height and no flags in `data/medford/lidar-heights.csv`; verify the choice and its row are written in the note
- [ ] 1.4 Write a throwaway script under `sources/medford/models/` that builds `facts.json` and `points.npy` for that row from the MassGIS structures archive and the USGS tile store; verify both files exist and the point count and ground height are printed
- [ ] 1.5 Run `survey.py`, `draft.py`, `build.py`, `check.py` and `gate.py` on the work folder; verify each exits zero or record the exact error and the Cambridge-only fact it needed
- [ ] 1.6 Write the spike result in `docs/medford/building-models.md`: roof error, coverage, the flat box figure for the same building, the kit fingerprint, and what did not work; verify every number reproduces from the work folder
- [ ] 1.7 Review gate: owner reads the note and decides go, change the approach, or stop

## 2. Medford front end

- [ ] 2.1 Add `medford/models/lookup.py`: row to structure identifier, footprint and primary parcel from the committed tables; verify a unit test covers a normal row, an unknown row, and a row with no rank 1 parcel
- [ ] 2.2 Add `medford/models/gather.py` writing the work folder per design decisions 3, 4 and 8, refusing rows stopped in `lidar-heights.csv`; verify a test checks the facts keys against a fixture and that a stopped row exits with its reason
- [ ] 2.3 Add `medford/models/model.py` with `start`, `finish` and `save`, running the kit steps as subprocesses; verify the spike building rebuilds to the same score as task 1.6
- [ ] 2.4 Add a fixture test that runs the kit's back end on a tiny synthetic work folder; verify it fails when a required facts key is removed
- [ ] 2.5 Document the commands in `docs/medford/building-models.md`; verify each documented command runs as written

## 3. Records and check

- [ ] 3.1 Define the Medford record (identity, frame, parts with sources, scores, gate, `made_with`, the `flat_roof_low_confidence` flag) and write it from `save` to `data/medford/models/<source_row>.json`; verify the spike building's record holds every field the spec names
- [ ] 3.2 Add `medford/models/check.py`: identity against the committed tables, source labels, no opening other than `guess` in a laser record, no image file beside the records, no owner or sale field names; verify a test feeds it one bad record per rule
- [ ] 3.3 Run the Medford check the way the other Medford checks are run from `check_project.py`; verify `python3 check_project.py` passes and `git status` shows no change under `building-models/` or any Cambridge output

## 4. One block, laser tier

- [ ] 4.1 Build laser models for every row on the pilot block; verify each row has a record or a stated reason for none
- [ ] 4.2 Write the block report in `docs/medford/building-models.md`: per row the roof error, coverage, flat box figure, gate result and flags, with pitched and flat roofs reported apart; verify the table reproduces from the records
- [ ] 4.3 Render the before and after views for the owner in the work folder only; verify no image is tracked by git
- [ ] 4.4 Review gate: owner looks at the block and decides go to the photo step, fix first, or stop

## 5. One building, photo tier

- [ ] 5.1 Add `medford/models/vision.py`, the saved page reader with the allow list in design decision 7; verify a test page with owner, mailing and sale fields yields only the allowed attributes and floor areas, and that a page for another parcel is refused
- [ ] 5.2 Write the saving steps for the owner in `docs/medford/building-models.md` (which page, which two images, which folder); verify the steps name no script that contacts the assessor site
- [ ] 5.3 Owner saves the page, photo and sketch for one building on the block
- [ ] 5.4 Extend `gather.py` to add the saved photo and sketch to the work folder with link, checksum, date saved, empty photo date when none is given, and terms `unconfirmed`; verify a test asserts no network call is made for assessor material
- [ ] 5.5 Read the photo following `building-models/READING.md`, apply it and review it by the steps in `building-models/WORKFLOW.md` section 3, recording the model and effort level; verify the record names the reader and that the floor area check against the saved page is in the record
- [ ] 5.6 Add the photo result to the note: what is measured, what is read, what is guessed, and what the photo could not show; verify no image and no owner detail is in any tracked file
- [ ] 5.7 Review gate: owner decides what comes next (more blocks, upstream merge, Walk, the Assessor request) and whether anything is committed

## 6. Integration

- [ ] 6.1 Run `python3 check_project.py` and the Medford model tests; verify both pass and paste the output in the report to the owner
- [ ] 6.2 Run `git grep` over tracked files for owner, mailing and sale field names from the assessor page and for image files under `data/medford/models/`; verify no match

## Workflow follow-up

- Archive the change after the owner's last review.
- Offering a city-aware kit to upstream, and drawing models in Medford Walk, are separate changes.
