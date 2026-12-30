# Tasks

Each group is one pull request. Run `python3 check_project.py` and `python3 check_project.py --viewer` before reporting a group done, and confirm Cambridge outputs and `SHA256SUMS` are unchanged.

## 1. Realism note and review views

- [ ] 1.1 Write `medford/walk/REALISM.md` from the skills listed in design decision 1, pinned to `mumbai-dreams/mumbai-dreams` commit `c0efbdc4` (MIT): for each skill, what was taken, what was changed for Medford (feet, right-hand traffic, fact and illustration), what was left out. Verify: every number in the note is in feet or marked as a ratio, and the "not adopted" list covers invented shops, stalls, animals and road defects
- [ ] 1.2 Add `.claude/skills/walk-realism/SKILL.md` as a pointer to the note, in the form of `model-building`. Verify: the file has only front matter and the pointer, and no Mumbai skill file is in the repository (`git ls-files .claude/skills`)
- [ ] 1.3 Ask the owner to review the note for license and credit; add `medford/walk/THIRD-PARTY.md` with the MIT notice if any passage is carried over closely. Verify: the owner's answer is recorded in the pull request
- [ ] 1.4 Add the review view list (five gauntlet places, three distances, three looks) and a `--review` mode to `medford/walk/capture.cjs`. Verify: two runs on one commit give the same 90 file names, and each listed link opens its view by hand
- [ ] 1.5 Capture the baseline set at desktop and phone size and write the weakest thing in view for each place in the pull request. Verify: the set is complete and the statements quote or update the round 4 faults
- [ ] 1.6 Document the review steps in `medford/walk/README.md`. Verify: the documented capture command runs as written

## 2. Frame budget and quality setting

- [ ] 2.1 Record draw calls, triangles, textures and frame times at the five places in the capture run's JSON. Verify: the JSON has all four figures for each place and size
- [ ] 2.2 Set the limits from the measured baseline plus stated headroom and publish the table in `medford/walk/README.md`, with device, browser, renderer and date, emulated figures marked. Verify: the table matches the JSON of the run it cites
- [ ] 2.3 Add the budget check script over the capture JSON, with a unit test for pass and fail. Verify: it fails with place, limit and value when a figure is raised by hand, and passes on the baseline
- [ ] 2.4 Add the Low, Medium and High setting to the Display menu, stored and settable with `?quality=`, with one line per level. Verify: tests in `walk.test.mjs` cover the stored choice, the link value and that no record is dropped at Low
- [ ] 2.5 Show in the Display menu when the Walk reduces detail by itself, and make no change while the page is hidden. Verify: a test drives slow frames and a hidden page and checks both
- [ ] 2.6 Ask the owner to run the measurement on a real phone and add the row. Verify: the table names the phone and browser, or still says a phone GPU was not measured

## 3. Light

- [ ] 3.1 Find the cause of the even orange road at Blue hour by switching lamp pools and the look's ambient off in turn at two review places; note the finding in the pull request. Verify: captures of each switch are attached
- [ ] 3.2 Retune the daylight looks in `medford/walk/src/light.mjs` (fill against sun, greyer skylight, light back from the street) without editing `viewer/lighting.js`. Verify: before and after captures of all daylight review views; shaded pavement shows paint and kerb; the grey version keeps road, walls and people apart
- [ ] 3.3 Bound the lamp pools and keep the Blue hour ambient cool. Verify: before and after captures of all Blue hour review views show separate pools with cooler road between, and no warm ground light where no lamp is drawn
- [ ] 3.4 Only if shade is still crushed: add a gentler day film curve chosen by look. Verify: captures before and after, or a note that the step was not needed
- [ ] 3.5 Update the light section of `medford/walk/README.md` and the note's light section with the values that proved right. Verify: the README names each changed value and where it is set

## 4. Wet road and rain

- [ ] 4.1 Spike: import `afterRain` from `viewer/rain.js` unchanged on one street with the mirror plane at the walker's ground height and normal; capture it and measure it against the budget. Verify: a written result that says use as is, or write `wet.mjs`; `git diff viewer/` is empty
- [ ] 4.2 Build the three ground states for roadway and parking in the "After rain" look, with seeded puddles under one water-level value. Verify: a unit test that the standing-water share stays at or under the set share and that the same position gives the same puddle
- [ ] 4.3 Add reflections at Medium and High and tone and sheen only at Low. Verify: review captures show a lamp or window reflected, reflections stay attached when turning, and the budget check passes at each level
- [ ] 4.4 Add optional falling rain, off unless chosen, stopping under drawn roofs, bridges and canopies. Verify: a test that it is off without the link value, and a capture from under a canopy
- [ ] 4.5 Label wet ground, puddles and rain as illustration in `style.mjs`, the legend and the inspector, and mark them `userData.illustration`. Verify: the existing Geometry mode test still passes and a new test finds the legend line
- [ ] 4.6 Document the look, its levels and its limits in `medford/walk/README.md` and the note. Verify: the README says puddles are illustration and that no weather or road condition is shown

## 5. Calm picture

- [ ] 5.1 Hold people, vehicles, rain and water ripple still when reduced motion is set, keeping walking and looking. Verify: a test with the media query on checks that positions do not change over time and movement keys still work
- [ ] 5.2 Add the one-line notice to the Display menu and to `medford/walk/README.md`. Verify: the line appears only when reduced motion is set

## 6. Integration

- [ ] 6.1 Regenerate `medford/walk/app.js` with `bundle.mjs` and run `python3 check_project.py --viewer`. Verify: all checks pass and no Cambridge output or `SHA256SUMS` line changed
- [ ] 6.2 Capture the full review set again and compare with the baseline of 1.5 at desktop and phone size. Verify: every view is the same or better, each named fault is answered, and anything unverified is listed
- [ ] 6.3 Update the "suggested next" list in the note with what the work showed (for example whether the detailed cars are the cost). Verify: each entry names the change that would carry it

## Workflow follow-up

- The owner reviews sources, rights and the pictures before anything is pushed or merged.
- Archive the change after review.
