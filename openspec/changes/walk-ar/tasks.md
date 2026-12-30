# Tasks

## 1. Gate and sample block

- [ ] 1.1 Owner reviews proposal.md and approves stage 1 and stage 2; verify the approval is recorded in the pull request or work note
- [ ] 1.2 Owner picks one Medford block; set its parcel as `scene_lot` in `cities/medford.py` and verify `python3 check_cities.py` passes
- [ ] 1.3 Run `python3 -m layers.scene --city medford --out /tmp/medford-block` and verify it writes an index, a GLB and a JSON; record what fails if it does not

## 2. AR-ready export

- [ ] 2.1 Spike USDZ conversion of the sample GLB with Three.js `USDZExporter` under Node and with `usd-core`; write the result and the choice into design.md decision 2, and verify the chosen output opens in a USDZ viewer
- [ ] 2.2 Add the AR profile to `layers/scene.py` (buildings only, own output directory, 25 MB failure, size and triangle count in the index); verify with a new test that the package has no tree, vehicle or ground mesh and that an oversized fixture fails
- [ ] 2.3 Add the USDZ step and extend `viewer/check-city.mjs` to compare building count and bounds between GLB and USDZ; verify the check passes on the sample block and fails on a deliberately rescaled file
- [ ] 2.4 Open the sample package on one iPhone and one Android phone; verify one named structure measures its recorded height in the AR viewer and record device, OS version and date
- [ ] 2.5 Add the AR companion to `building-models/pack.py`; verify `python3 building-models/test_kit.py` passes and the packed folder holds the USDZ beside `model.glb`
- [ ] 2.6 Rebuild the Cambridge sample scene and verify its files match `SHA256SUMS`
- [ ] 2.7 Document the profile in `layers/SCENES.md`, including the model rules taken from the inCitu guide and the measured size of the sample; verify the documented command runs as written

## 3. Block on a table

- [ ] 3.1 Write the scaled table package for the sample block with the scale in its index; verify the check confirms bounds equal the full-size bounds times the scale
- [ ] 3.2 Try two or three scales on a real table, pick one, and record the choice in design.md
- [ ] 3.3 Add the "View in AR" link to the Walk place panel with device detection and the no-AR fallback; verify with tests in `medford/walk/walk.test.mjs` for iOS, Android and desktop user agents
- [ ] 3.4 Rebuild `medford/walk/app.js`, add the AR line to Legend and Sources, and verify `python3 check_project.py --viewer` passes
- [ ] 3.5 Owner reviews stages 1 and 2 on a phone and decides whether stage 3 goes ahead

## 4. On the street (gated on 3.5)

- [ ] 4.1 Check on real devices which phone browsers offer WebXR `immersive-ar`; record browser, version and date in `medford/walk/README.md`
- [ ] 4.2 Add the on-street mode: start from the `here.mjs` fix, refuse outside the drawn tiles or when location is declined; verify with tests for refused, unavailable and outside cases
- [ ] 4.3 Add two-point manual alignment and the permanent "approximate" notice; verify with a unit test that two corner pairs give the expected position and rotation, and that labels are hidden before alignment
- [ ] 4.4 Draw outlines at recorded height with record and illustration labels and the source panel; verify a structure with no recorded height shows "not recorded"
- [ ] 4.5 Verify in an end-to-end run that no request during an AR session carries coordinates, heading or image data
- [ ] 4.6 Walk the sample block with the mode on, compare three structure corners by eye, and record what was off and by roughly how much, with date and device

## 5. Outside models (gated on owner approval)

- [ ] 5.1 Add the asset register and its check to `check_project.py`; verify the check fails on an unlisted model file and on a missing license
- [ ] 5.2 Read the Polyhaven and Fab license terms at their source, record URL and date checked in the register notes, and read 3D Warehouse terms to decide whether it stays deferred
- [ ] 5.3 Write the scan intake steps (public objects only, faces and plates removed, location metadata stripped, decimated, raw scan kept out of git) in `walk/MATERIALS.md`; verify by taking one owner-approved scan of a public object through them
- [ ] 5.4 Show one registered prop in the Walk and in an AR package with its illustration label; verify the package still passes the 25 MB check

## 6. Scenarios in place (gated on a scenario existing)

- [ ] 6.1 Define where a scenario's model, author, date and label are stored, separate from the factual layer; verify the factual package builds identically with and without a scenario present
- [ ] 6.2 Show one scenario in AR with its label, author and date in the view, and a toggle to hide it; verify by test that the label cannot be turned off while the scenario is visible

## 7. Integration

- [ ] 7.1 Run `python3 check_project.py` and `python3 check_project.py --viewer` and verify both pass
- [ ] 7.2 Run `openspec validate walk-ar --strict` and verify it passes
- [ ] 7.3 Report changed paths, tests run, devices tested and anything unverified, for the owner's review of sources, rights and privacy

## Workflow follow-up

- Archive the change after the owner's review.
