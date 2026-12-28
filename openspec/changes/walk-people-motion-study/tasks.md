# Tasks

## 1. Sources and terms

- [ ] 1.1 Read the CMU Graphics Lab Motion Capture Database terms and FAQ; quote the use, inclusion-in-products and acknowledgment clauses with links in `data/motion/SOURCES.md`, with a go/no-go line. Verify: SOURCES.md has the quotes and the line.
- [ ] 1.2 Record in SOURCES.md why the CMU MoBo database is not used (video only, no 3D joints, four treadmill conditions, 23 of 25 subjects men), with its technical report linked. Verify: the paragraph and link are present.
- [ ] 1.3 Survey the Locomotion listing and subject descriptions by hand; fill `data/motion/trials.csv` (database, subject, trial, description as published, setting, intended use, why chosen). Verify: the owner reviews the register before any fetch.

## 2. Builder

- [ ] 2.1 `medford_walk/motion/fetch.py`: fetch registered files one at a time into a cache outside the repository, pin SHA-256 on first fetch with the owner's approval, refuse mismatches. Verify: unit test with a fake server; a second run makes no request.
- [ ] 2.2 `medford_walk/motion/asf.py` and `amc.py`: parse skeletons and frames, forward kinematics in feet. Verify: a hand-checked trial's femur and tibia lengths and a standing frame match values read off the files.
- [ ] 2.3 Map ASF joints to the street-people bones and convert angles to the convention in `street-people.mjs`. Verify: test that a pure knee flexion in AMC gives a pure shin rotation about X of the same size.
- [ ] 2.4 Heel-strike detection and cycle segmentation; resample cycles to 101 points; drop outliers. Verify: on the hand-checked trial, the detected strikes match a manual count within two frames.
- [ ] 2.5 Fit Fourier harmonics per joint and trial; choose the count by residual and record it; express coefficients against dimensionless speed; write `data/motion/gait-curves.json` with register row ids per curve. Verify: rebuild is byte-identical; `--check` mode added to `check_project.py`.

## 3. Study and comparison

- [ ] 3.1 Sample the current procedural gait's joint angles over a cycle at the speeds the trials cover (headless, `node --test`). Verify: test produces the same 101-point curves twice.
- [ ] 3.2 Comparison page in `medford/walk/people/`: recorded skeleton, old procedural walk and data-driven walk side by side in step, with plots of each joint's curves and the provenance of each part. Verify: Playwright screenshot at 1400x900 and 390x844.
- [ ] 3.3 Write up the differences joint by joint in `docs/medford/people-motion.md`, quoting only numbers the builder printed. Verify: every number in the note appears in builder output.

## 4. Imbue the characters

- [ ] 4.1 In `viewer/street-people.mjs`, evaluate the curves at the person's phase and speed for hips, knees, ankles, pelvis, trunk, arms and head; keep IK as a bounded correction for stance feet. Verify: new unit test of angle tolerance and foot slide per step.
- [ ] 4.2 Style axes from principal components of the coefficients; each person draws a style from their seed within the observed spread. Verify: test that styles are deterministic per seed and stay within the spread.
- [ ] 4.3 Keep `gaitStyle()` age and body multipliers only where the data does not cover them, and label them procedural in code comments and on the comparison page. Verify: grep shows each kept multiplier with a `procedural` note.
- [ ] 4.4 Rebuild `medford/walk/app.js`; run `node --test medford/walk/walk.test.mjs`, `node --test medford/walk/fronts.test.mjs` and `python3 check_project.py --viewer`. Verify: all pass.

## 5. Review

- [ ] 5.1 Owner review of the comparison page and the Walk at Medford Square before merge. Verify: owner sign-off recorded in this file.
