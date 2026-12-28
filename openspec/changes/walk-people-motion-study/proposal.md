# Proposal

## Why

The street people in the Walk (`viewer/street-people.mjs`) move by hand-tuned formulas. Their feet are planted by IK, walking blends into running with speed, and age and body type scale stride, stoop and arm swing. But every curve, from how far the knee bends in swing to how much the pelvis tilts, was set by eye. Nobody has checked them against how people really move, and the differences between people (older and younger walkers, different builds, someone carrying a bag) are a handful of multipliers rather than anything measured.

Recorded human motion can replace those guesses. The CMU Motion of Body (MoBo) database was considered and does not fit: it is 2001 treadmill video for gait recognition, with no 3D joint data, four treadmill conditions and 25 subjects of whom 23 are men. The CMU Graphics Lab Motion Capture Database does fit: 2,605 trials in 6 categories, captured at 120 Hz from 41 markers, with joint angles in ASF/AMC (and BVH conversions), a Locomotion category with walking and running, and terms that allow the data inside a product that is not resold as data.

## What Changes

- **Study.** Survey the CMU database's trial descriptions and pick the locomotion trials that bear on street life: walking at different paces, running and jogging, starting, stopping and turning, carrying something, and any styled walks (for example an actor told to walk as an older person). Record each chosen trial with its subject and trial numbers, description, frames used and the terms it is used under. Fetch only those files, one at a time, with their SHA-256 pinned, as the site asks not to be crawled.
- **Measure.** Parse ASF/AMC, cut each trial into gait cycles at heel strike, and express each joint's angle as a curve over the cycle (0 to 100 percent): hip, knee and ankle flexion; pelvis tilt, drop and rotation; trunk lean and twist; shoulder and elbow swing; head pitch and yaw. Relate stride length and cadence to speed, scaled by leg length.
- **Compare.** Sample the same curves from the current procedural gait at the same speeds and report where they differ, joint by joint, as a page anyone can open.
- **Imbue.** Drive the characters' walk and run from the measured curves, stored as a few Fourier terms per joint and blended by speed. Keep the existing IK as a correction layer so feet stay planted on any ground and at any speed. Replace the hand-set age and body multipliers with variation taken from the data (differences between subjects and trials), so no two people walk quite alike.
- **Show.** Add a side-by-side view to the people demo: the recorded skeleton, the old procedural walk and the new data-driven walk, in step.
- **Out of scope.** Cycling, wheelchairs, strollers and dogs stay procedural: the database is not known to hold these, and the survey will say whether it does. Faces, hands and clothing motion are out of scope. Nothing here is live data or a record of real people in Medford; the people stay illustration.

## Capabilities

### New Capabilities
- `walk-people-motion`: How the Walk's street people get their walking and running motion from recorded human motion capture: which recordings are used and under what terms, how curves are derived from them, how they drive the characters, and how the result is checked.

### Modified Capabilities
(none)

## Impact

- **New builder:** `medford_walk/motion/` (Python 3.13, standard library plus NumPy if the project allows) to fetch the pinned trials, parse ASF/AMC, segment cycles and write the curves.
- **New data:** `data/motion/` with a trial register (`trials.csv`: subject, trial, description, frames, SHA-256, terms) and the derived `gait-curves.json`, expected to be tens of kilobytes. Raw AMC files are not committed unless the owner decides otherwise.
- **Viewer:** `viewer/street-people.mjs` reads `gait-curves.json`; `medford/walk/people/` gains the comparison view; `medford/walk/app.js` is rebuilt by `node medford/walk/bundle.mjs`.
- **Checks:** unit tests for the parser and segmentation against a hand-checked trial; a test that the shipped curves match a rebuild; the existing walk tests keep passing.
- **Licensing:** the CMU terms are quoted with a link in `data/motion/SOURCES.md` before any file is fetched, with the acknowledgment the site asks for (mocap.cs.cmu.edu and NSF grant EIA-0196217).
- **Performance:** no added cost per frame beyond evaluating a few harmonics per joint; no change to draw calls.
