# Proposal

## Why

The Rocketbox avatars on the Medford Walk all wear the same neutral face. Seen up close, and above all when two of them stop to talk, they read as stern. The avatars already carry a full set of face bones that nothing moves (`medford/walk/avatars/README.md`, Limits: "No facial animation"). Google's GNM head model, released under Apache 2.0, gives a documented, reproducible source of human facial expressions that can be fitted to each avatar's head.

## What Changes

- Each avatar gets a small set of expression shapes (a smile, a grin, raised and lowered brows, a squint, a blink, down-turned corners, and three mouth shapes for speech). They are baked offline from GNM Head v4 and fitted to that avatar's own head, then stored in one small face file beside the avatar. The 105 avatar files themselves do not change.
- A faces engine in the Walk moves those shapes, the jaw bone and the eye bones:
  - Every person has a resting mood of their own, so a street shows a mix of faces and most of them look at ease.
  - People blink, and their eyes follow what their head turns to.
  - Two people talking move their mouths in turn; the listener reacts.
  - A person who turns to look at the walker may raise their brows and smile.
  - The moments get a face: talking on a call, a grin while dancing, effort while running.
- The avatar demo page (`/medford/walk/avatars/`) shows every expression on every avatar, for review.
- The face files are fetched only with the avatar they belong to, so Simple people cost nothing new. An avatar whose face file is missing is drawn with its neutral face.
- GNM is credited in the README, in a licence notice beside the files and in the Walk's Sources line. `faces/sources.json` records the GNM commit, the model file and a SHA-256 of every input and output.
- Work is staged: three avatars first (a woman, a man, a child), reviewed by the owner on the demo page, then the rest of the cast.

Out of scope:

- New face shapes (a different nose, jaw or brow for each person). GNM can do it, but it pulls in hair cards, the neck seam and textures, and it would use GNM's gender and ethnicity labels. It is left for a later change.
- Replacing the Rocketbox heads with GNM heads, GNM textures, or GNM in the browser. GNM stays a build-time tool.
- Lip sync to audio (the people have no voices), faces for the Simple figures, and faces for the riders on bicycles and scooters.
- Cambridge files. Nothing under the Cambridge walk or its outputs is touched.

## Capabilities

### New Capabilities
- `walk-avatar-faces`: Facial expressions of the Medford Walk's avatars: what expressions a person shows and when, how they vary between people, what is fetched and when, what happens when a face file is missing, and how the source of the expression shapes is recorded and credited.

### Modified Capabilities
(none; the avatars have no spec yet)

## Impact

- **Walk source:** a new pure module `viewer/faces.mjs` (moods, blink, speech and reaction timing; no three.js, tested in Node), `medford/walk/src/avatars.mjs` (fetch and attach the face file, drive the face each frame), `medford/walk/src/life.mjs` (tell a person who they are talking with and whose turn it is), `medford/walk/avatars/demo.js` and `index.html` (expression review).
- **Build:** new `medford/walk/avatars/faces.py` with `--check`, a Node helper that reads the built avatar files, and a recipe file `faces.json`. `check_project.py` gains the offline `--check`.
- **Generated outputs:** `medford/walk/avatars/faces/<id>.bin` for each avatar (an estimated 20 to 40 KB each, about 2 to 4 MB for the cast; to be measured), `faces/sources.json`, and the rebuilt `medford/walk/app.js` from `node medford/walk/bundle.mjs`. No hand edits to bundles.
- **Dependencies:** none at run time. At build time only, the `gnm` Python package pinned to a commit (it has no tagged release) and the GNM Head v4 model file, which it downloads from Hugging Face or Kaggle. Neither is committed. `--check` needs neither.
- **Licensing:** GNM code and model assets are Apache 2.0. The baked shapes are a derived work shipped with a `LICENSE-GNM.md` notice. Rocketbox stays MIT with its notice. A human reviews sources and rights before release, as `AGENTS.md` requires.
- **Performance:** faces are animated only for people near the camera. Far people hold their resting mood. No new setting in the menu.
- **Documentation:** `medford/walk/avatars/README.md` (sources table, What was changed, Limits, Rebuild) and the People tooltip's download figure in `medford/walk/index.html`.
