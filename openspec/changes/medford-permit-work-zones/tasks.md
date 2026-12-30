# Tasks

## 1. Permit list and zones

- [x] 1.1 Transcribe the 30 results the owner loaded on 2026-12-30 into `data/medford/permits/street-work.csv` with no names or City descriptions; verify 30 rows and that each has a year-month-day issue date
- [x] 1.2 Write `data/medford/permits/README.md` with the source, who read it and when, the columns, the street-work rule and the limits; verify it states 30 of 4,784 and that rows are unchecked
- [x] 1.3 Add `medford_walk/workzones.py` that places street-work permits at assessor parcels and lists the rest as unplaced; verify `python3 -m medford_walk.workzones` reports 15 zones and names 8 unplaced permits
- [x] 1.4 Run the builder's `--check` from `check_project.py`; verify `python3 check_project.py` passes and fails after an unrebuilt edit to the CSV

## 2. Crews in the Walk

- [x] 2.1 Mark the nine construction avatars `"at": "workzone"` in `cast.json`; verify a 75 second sample of Medford Square with avatars chosen fetches none of them
- [x] 2.2 Stand a crew of three at each active zone within sight, at the sidewalk's edge on the nearest street; verify at 64 Salem St that three different construction avatars appear and one kneels
- [x] 2.3 Add tests that every zone's permits are street-work rows with the same issue date and that every street-work permit is placed or unplaced; verify `node --test medford/walk/walk.test.mjs` passes
- [x] 2.4 Add README lines to `medford/walk/README.md` and `medford/walk/avatars/README.md` separating the record from illustration; verify both name `data/medford/permits/`
- [x] 2.5 Regenerate the bundle with `node medford/walk/bundle.mjs`; verify `python3 check_project.py --viewer` passes

## 3. Open before this is relied on

- [ ] 3.1 The owner checks the 30 rows against the City's permit search and corrects any; verify by a note in the data README giving the date checked
- [ ] 3.2 Decide how the list is refreshed (more pages by hand, or a City export) and record it in the data README; verify the README names the route and who does it
- [ ] 3.3 Resolve the seven unplaced addresses (360 Salem St, 80 Harvard Av, 84 High St, 451 Boston Av, 689 Fellsway, 0 Jerome St, "5 Walkling ct on North St") by finding how the assessor lists each lot, or leave them unplaced with the reason; verify with the builder's unplaced list
- [ ] 3.4 View a second and third zone in the Walk (120 Main St, 3 Gibson Cr) on desktop and phone and confirm the crew stands at the kerb, not in the road or a building; verify with a still of each
- [ ] 3.5 Confirm `?day=2027-03-01` shows no crews and `?day=2027-01-16` shows one at 22 Prescott St; verify with the Walk's people statistics
