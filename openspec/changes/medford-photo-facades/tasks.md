# Tasks

## 1. Gate: terms and coverage

- [ ] 1.1 Owner registers a Mapillary developer application and puts the token in a file outside the repository; verify the token is read from the environment, `git grep` finds no token, and no script logs it
- [ ] 1.2 Read Mapillary's current developer terms on derived data and attribution, and KartaView's terms, and write `docs/medford/photo-facades-gate.md`; verify each claim has a URL and a UTC check date, and that the note says yes, no or unclear for each service
- [ ] 1.3 Measure Mapillary coverage of Medford by street length (photo within 25 m of each OSM street segment) and by capture year, keeping only ids, positions, angles and dates under `sources/medford/imagery/`; verify the numbers in the gate note reproduce from the saved responses
- [ ] 1.4 Count MassGIS structures with a street-facing edge within 40 m of a photo that faces it, for Mapillary and KartaView; verify the count and the method are in the gate note
- [ ] 1.5 Amend `docs/medford/street-imagery.md` rule 5 to name the separate photo layer as the one exception; verify the claims check in that file still passes
- [ ] 1.6 Review gate: owner reads the gate note and decides go, KartaView only, or stop, and decides where extraction runs (design decision 5); leave unticked until the owner answers

## 2. One sample block

- [ ] 2.1 Choose one block at Medford Square with mixed shopfronts and upper storeys, named by bounding streets and coordinates in the gate note
- [ ] 2.2 Write the matcher (design decision 4) and list candidate photos per street-facing edge for the sample block; verify no photo is written inside the repository
- [ ] 2.3 Run the extraction form on the sample block and write `data/medford/photo/sample.csv` with the fields in the spec; verify the check rejects a record without a photo URL, date or license
- [ ] 2.4 Give the owner a review sheet that lists each front with its values and photo page links (links only, no images); owner marks each value right or wrong
- [ ] 2.5 Review gate: compute agreement per field from the owner's marks; stop the change if below 85 percent on non-null values; leave unticked until the owner has marked the sheet

## 3. Layer build

- [ ] 3.1 Build `data/medford/photo/facades.csv` for all matched fronts, with `LICENSE` (CC BY-SA 4.0), `README.md` and credit lines; verify `--check` finds no repeated edge and no record without source, date, license and confidence
- [ ] 3.2 Register the run in `data/medford/source-dates.d/photo.csv` with service, query date and counts; verify the register check names a changed file
- [ ] 3.3 Add the image guard to the check (no image file or embedding from a photo service anywhere in the repository or built site); verify with a planted test file that the check fails and names it
- [ ] 3.4 Write the disagreement report against LiDAR height, assessor Style and land use; verify no fact table changes when the layer is built
- [ ] 3.5 Document method, sample agreement per field and limits in `docs/medford/photo-facades.md`; verify every number traces to a CSV row or command output

## 4. Walk

- [ ] 4.1 Let `medford_walk/fronts.py` override wall material, palette colour, drawn storeys and shopfront from records with confidence `agreed` or `single`; verify Geometry mode captures are unchanged
- [ ] 4.2 Add the `--no-photo` switch; verify a switched-off build is byte-identical to the build before this change, and a switched-on build changes only the Walk's front data and sources panel
- [ ] 4.3 Show photo year, service, license, link and the `dated` mark in the inspector, and the credits (with the Mapillary logo if their terms ask for it) in the sources panel; verify on desktop and phone
- [ ] 4.4 Compare Medford Square and one residential street before and after at the same camera, desktop and phone; verify frame time stays within the Walk's current budget

## 5. Integration

- [ ] 5.1 Run `python3 check_project.py`, `python3 check_project.py --viewer` and `python3 check_cities.py`; verify all pass and Cambridge outputs are byte-identical
- [ ] 5.2 Review gate: owner reviews the fronts, the license file and the credits before anything is published; leave unticked until the owner has reviewed
