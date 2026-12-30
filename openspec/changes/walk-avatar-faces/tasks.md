# Tasks

## 1. Sources and setup

- [ ] 1.1 Pin GNM: choose a commit of `https://github.com/google/GNM`, install it into a local virtual environment outside the repository (Python 3.13, NumPy backend), load Head v4 with `GNM.from_remote`, and record the commit, the model file's name, size and SHA-256, and the date checked. Verify by printing the vertex count (17,821 expected) and the model's units and axes.
- [ ] 1.2 Read the 68 channel names from the model (`expression_names` on the OpenXR head) and confirm `OpenXRConversion.openxr_to_pca` gives the same coefficients on two runs. Verify by a script that prints the names and a zero difference between the runs.
- [ ] 1.3 Check whether the Rocketbox FBX for `female_adult_01` at the pinned commit already has facial blendshapes (open it in Blender and list shape keys, or find them elsewhere in that repository). Record the answer in the avatars README under Limits, as the known fallback. Verify by the listed shape-key names or a stated "none".
- [ ] 1.4 Read the GNM `LICENSE` and the model's licence on its download page, and write `medford/walk/avatars/LICENSE-GNM.md` (Apache 2.0 notice, repository, commit, what was derived). Verify the file names the pinned commit.

## 2. Reading the built avatars

- [ ] 2.1 Write `medford/walk/avatars/faces_mesh.mjs`: decode one avatar GLB (meshopt decoder from `viewer/node_modules/three`) and print, as JSON, rest positions and normals in metres, part ranges (body, head, opacity), each vertex's dominant bone, the face-bone positions, and the scale that turns metres back into the file's own position units. Verify with a Node test in `medford/walk/walk.test.mjs` that `female_adult_01` reports 80 joints, the 28 face bones and a head part of 1,921 vertices.
- [ ] 2.2 Add `medford/walk/avatars/faces.json`: the GNM repository, commit and model version, the ten shape recipes as channel weights, the landmark table (face bone to GNM vertex), and the limits (transfer distance, facing, fit error, fade at neck and hairline). Verify the file parses and a test asserts every recipe names only channels from task 1.2.

## 3. The bake, on three avatars

- [ ] 3.1 Write `medford/walk/avatars/faces.py` fitting: landmarks, then closest-point rounds, solving scale, rotation, translation and the 170 head identity coefficients. Verify on `female_adult_01` that the printed landmark error is under the limit in `faces.json` and that a second run prints identical numbers.
- [ ] 3.2 Add expression transfer: recipe to GNM coefficients, per-vertex difference on the fitted head, closest point on the GNM skin with the distance and facing tests, fade at the neck and hairline, zero for teeth, tongue and eyeballs. Verify by the build's report: every shape moves some vertices, no vertex whose dominant bone is the tongue or an eye moves, and no displacement exceeds a sanity cap (for example 20 mm).
- [ ] 3.3 Write the face file (`faces/<id>.bin`: header, moving-vertex list, signed-byte displacements with a scale per shape, in the GLB's own position units) and `faces/sources.json` (GNM commit, model digest, recipe digest, and per avatar the avatar digest and face-file digest). Add `--only <id>`, refusal of a changed input, and `--check` (offline, no GNM). Verify that `--only female_adult_01` run twice gives the same digest, and that `--check` passes, then fails after one byte of the face file is changed.
- [ ] 3.4 Build the pilot: `female_adult_01`, `male_adult_06`, `male_child_01`. Verify three face files exist, `git status` shows no avatar `.glb` changed, and `python3 medford/walk/avatars/build.py --check` still passes.

## 4. Showing the shapes

- [ ] 4.1 In `medford/walk/src/avatars.mjs`, fetch an avatar's face file with the avatar, check its vertex counts, and attach the shapes as morph attributes on the head and opacity geometries before any person is cloned. A failed or mismatched file leaves the avatar as it is today, with a console warning and no visitor error. Verify with tests: a loaded pilot avatar has ten named morph targets; a missing file and a wrong vertex count both give a drawable avatar with none.
- [ ] 4.2 Extend the demo page (`medford/walk/avatars/demo.js`, `index.html`): in the close-up, a list of shapes with a strength slider, and a jaw-angle slider; in the line-up, one shape shown on everyone, with avatars that have no face file marked. Verify by serving the repository root and opening `/medford/walk/avatars/`: each shape shows on the three pilot avatars on desktop and at phone width.
- [ ] 4.3 Pilot review with the owner on the demo page: lips do not cross, lashes follow the lids, the lower teeth follow the jaw, the neck seam and hair do not move, the child looks right. Record what was seen and any recipe or limit changed. Verify by the owner's go-ahead for the rest of the cast, or a recorded decision to switch to a fallback from design.md Decision 2 or 4.

## 5. The faces engine

- [ ] 5.1 Write `viewer/faces.mjs` (no three.js): a face state from a seed with a resting mood from a weighted list, and a step function returning shape weights, jaw angle and eye angles. Add `viewer/faces.test.mjs` covering: the same seed gives the same mood; over 1,000 seeds at least three moods occur and more than half are relaxed or pleasant; weights stay within their caps.
- [ ] 5.2 Add blinking and eyes: irregular blinks a few seconds apart lasting a fraction of a second, eyes taking a clamped share of the head's yaw and pitch. Verify by tests: 30 simulated seconds give several blinks, two seeds do not blink in step, eye angles never exceed the clamp and return to zero with the head.
- [ ] 5.3 Add speech and listening: mouth movement only inside the person's turn, a listener's occasional smile or brow raise, bursts and pauses for a call. Verify by a test that, for a conversation split in two turns, each person's jaw moves only in their own half.
- [ ] 5.4 Add reactions: a greeting when the look locks on to the walker at close range, a grin for the dance, effort for a run, and easing back to the resting mood when the cause ends. Verify by tests that a reaction's weights rise, then return to the mood's weights within a few seconds without a jump between steps.

## 6. Faces in the Walk

- [ ] 6.1 In `Person` (`src/avatars.mjs`): make the face state from the person's seed, set the resting mood once, find the jaw's hinge axis and the eye bones, and step the face after `look()` only within the face range of the camera. Pass the camera distance from `src/life.mjs`. Verify by tests: a person beyond the range has unchanged influences across updates; a person within it does not.
- [ ] 6.2 Feed the engine what the person is doing: the chat turn already given to `begin("chat", ...)`, the call, the dance, the kind `run`, and whether `look()` is locked on to the walker. Verify with a test that two people started on a chat with turns `[0, t/2]` and `[t/2, t]` move their jaws in their own halves only.
- [ ] 6.3 Fetching: confirm no face file is requested with People set to Simple, and one per avatar drawn with Rocketbox avatars. Verify with a test beside the existing "avatars: Simple is the default" tests, using a counting fetch.
- [ ] 6.4 Rebuild the bundle with `node medford/walk/bundle.mjs` and run `node medford/walk/bundle.mjs --check`. Verify the check passes and the diff holds no hand edits to `medford/walk/app.js`.
- [ ] 6.5 Look at the Walk at one place and camera, before and after, on desktop and phone: a busy sidewalk, two people talking, a person greeting the walker. Verify by saved screenshots and a note of the frame rate with 48 avatars held, before and after.

## 7. The whole cast, credits and checks

- [ ] 7.1 Build the remaining avatars with `python3 medford/walk/avatars/faces.py`. Verify the report lists every cast member as built or skipped with its fit error, `faces/sources.json` has a row for each built one, and no avatar `.glb` changed.
- [ ] 7.2 Review the line-up on the demo page with the owner, one shape at a time, and remove or re-fit any avatar that looks wrong (a skipped avatar keeps its neutral face). Verify by a list of skipped avatars in the README, or "none".
- [ ] 7.3 Add `faces.py --check` to `check_project.py` after the avatars check. Verify `python3 check_project.py` passes without GNM installed.
- [ ] 7.4 Update `medford/walk/avatars/README.md`: a GNM row in the sources table (repository, commit, date checked, Apache 2.0), what was done with it, the measured size of the face files, the Limits (remove "No facial animation", add what faces do not do and that they are illustration), and the Rebuild steps for `faces.py`. Update the People tooltip's download figure in `medford/walk/index.html` from the measured total. Verify the test "avatars: every cast member's file is the one the build recorded" is extended to require the GNM commit, licence and repository in the README and passes.
- [ ] 7.5 Add GNM to the Walk's Sources line in `medford/walk/src/ui.mjs` next to the Rocketbox credit, and rebuild the bundle. Verify by a test on the Sources text and by opening the panel with Rocketbox avatars chosen.
- [ ] 7.6 Final checks: `python3 check_project.py`, `npm ci --prefix viewer --ignore-scripts --no-audit --no-fund`, `python3 check_project.py --viewer`, and `openspec validate walk-avatar-faces --strict`. Verify all pass, and that `git status` shows no change under any Cambridge path.
- [ ] 7.7 Report to the owner: changed paths, sources and licences, tests run, sizes measured, avatars skipped, and anything unverified. Verify by the owner's review of sources and rights before anything is pushed or published.

## Workflow follow-up

- Archive the change after the owner's review is done.
- Consider a later change for new face shapes per person (out of scope here; see proposal.md).
