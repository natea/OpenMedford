# Design

## Context

See proposal.md for the motivation and specs/walk-people-motion/spec.md for the required behaviour. Current state:

- `viewer/street-people.mjs` builds each person as one skinned mesh with 16 bones (22 with a bicycle, wheelchair or stroller) authored facing +Z, Y up, in feet.
- `walk()` computes, per frame, ankle targets from a stance and swing schedule (`beta`, `lift`, heel roll), the hip height from the planted feet, then thigh and shin by two-bone IK, and sets pelvis, spine, chest and arms by formula. `gaitStyle()` scales stride, lift, heel roll, width, knee bend, stoop, arm swing and hip motion by age, body and cane.
- The CMU database serves each trial as an `.amc` file (Euler angles per frame, 120 Hz) with a per-subject `.asf` skeleton (bone lengths in inches times 0.45, joint axes and degrees of freedom). Trial descriptions are listed per subject on the site.

## Goals / Non-Goals

**Goals:**
- Curves for every joint the characters have, over one gait cycle, as functions of speed, derived reproducibly from named trials.
- Characters whose joint motion matches the recorded curves at matching speeds, with feet that still do not slide.
- Variation between people that comes from variation between recordings.

**Non-Goals:**
- Playing back raw clips as `THREE.AnimationClip`s in the Walk (kept only as the reference in the comparison view).
- Learning a motion model (neural or otherwise) or adding a runtime dependency.
- Motion for kinds the database does not cover.

## Decisions

**Survey first, by hand.** The trial descriptions are short free text. A person (or an agent with the owner's review) reads the locomotion listing and fills `trials.csv`; nothing is chosen by keyword alone. The register records why each trial was chosen.

**Fetch politely.** One request per pinned file, with a pause, never a crawl. Files are cached outside the repository; the builder checks each against its SHA-256 and fails on a mismatch.

**Retarget by angles, not positions.** Map ASF joints to our bones (root and lowerback to hips and spine, upperback and thorax to chest, lowerneck and upperneck to neck, head, humerus and radius to upper and fore arm, femur and tibia to thigh and shin, foot to foot). Convert each joint's Euler angles to our convention (flexion about X, forward positive as documented in `street-people.mjs`) and subtract the subject's standing pose, so curves are offsets from rest.

**Cycle segmentation.** Heel strike is found from the foot's height and forward velocity in world space after forward kinematics; a cycle runs from one heel strike of the left foot to the next. Cycles shorter or longer than 1.5 times the trial's median are dropped. Each kept cycle is resampled to 101 points.

**Compact curves.** Per joint and per trial, fit the first few Fourier harmonics (the count chosen in the study by the error it leaves, recorded in the register). Across trials, express coefficients as a function of speed normalised by leg length (dimensionless speed, Froude number). At run time, evaluate the harmonics at the person's phase and speed.

**IK stays.** The data sets the target angles; the existing IK then nudges thigh and shin so the stance foot stays where it was planted. The correction is limited and logged in tests, so a large correction shows a mismatch rather than hiding it.

**Variation.** Principal components of the coefficient vectors across trials give a few style axes. Each person draws a point along them from their seed, within the spread the data shows. Age is applied only if the study finds trials that support it; otherwise the existing `gaitStyle()` multipliers stay and are labelled as unmeasured.

## Risks / Trade-offs

- **Who was recorded.** The CMU pages give no subject ages, sexes or heights. Curves may reflect a narrow group, and styled walks performed by actors are performances, not measurements of older people. Mitigation: record this in the register and on the comparison page; do not claim the motion represents any group.
- **Euler conventions.** ASF axes and orders differ by joint; a wrong order gives plausible but wrong curves. Mitigation: a hand-checked trial with known knee and hip ranges in the tests, and the comparison view.
- **Treadmill versus street.** Some trials may be on a treadmill or in a small capture space with few full cycles. Mitigation: the register records the setting and cycle count; trials with fewer than two clean cycles are excluded.
- **Scope creep into a motion library.** Mitigation: only walk and run in this change.

## Open Questions

- Whether to commit any raw AMC files (smaller trials, for tests) or only derived curves. Owner decision.
- Whether to also consult datasets with non-commercial terms (for example AMASS or the Bandai Namco motion set, which include styled walks). Owner decision; this change uses only the CMU database.
- Whether NumPy is acceptable in `medford_walk/` or the builder must be standard library only.
