# Design

## Context

See proposal.md for the motivation. What shapes the approach:

**The avatars (observed in this checkout, branch `natea/rocketbox-avatars` merged in).**
- 105 GLB files in `medford/walk/avatars/`, built by `build.py` and `convert_blender.py` (Blender 5.2, then gltfpack 1.3.0 with meshopt and quantized positions). `sources.json` holds a SHA-256 for each; `check_project.py` runs `build.py --check`.
- Each file is one skinned mesh in three parts: body, head (about 1,700 to 1,900 vertices, one 512 px texture) and, for most, an "opacity" part with the hair and lash cards.
- The rig has 80 joints. 28 are face bones (`Bip01 MJaw`, `LEye`, `REye`, `LEyeBlinkTop`, `LMouthCorner`, `LInnerEyebrow`, `MUpperLip` and so on). The same names are on every avatar, children included. Nothing moves them today.
- The build exports no morph targets (`export_morph=False`).
- `src/avatars.mjs` clones a loaded model for each person (`cloneRigged`), runs one `AnimationMixer` each, and turns the neck and head toward a look target after the clips (`look()`). `src/life.mjs` starts a chat with `begin("chat", t, [from, to])`, where the pair of seconds is that person's speaking turn. three.js is 0.180.

**GNM (read from the repository and project pages on 2026-12-30; nothing below is from memory).**
- GNM Head v4 is a linear parametric head model: one 17,821-vertex topology, 253 identity and 383 expression coefficients, four joints (neck, head, two eyes). Vertex groups name the skin, eyes, teeth and gums, and tongue.
- Python only (3.12 and 3.13 tested), NumPy backend. No browser runtime and no glTF export. The model file is downloaded on first use from Hugging Face or Kaggle and cached in `~/.cache/gnm/`.
- `OpenXRConversion.openxr_to_pca` turns 68 named, FACS-like channel weights (for example `lip_corner_puller_l`, `eyes_closed_l`) into GNM expression coefficients by a regularized least-squares projection. That is deterministic.
- A semantic sampler offers 20 labelled expressions (HAPPY, SURPRISE, SMILE_WIDE and others), but it samples from a VAE and its data is bundled for v3 only.
- Code and model assets are Apache 2.0. No tagged release exists, so a commit must be pinned.
- GNM has no tool for fitting to another mesh or moving expressions to another topology. This change writes that step.
- Not stated on the pages read, to be read from the model at build time: the units and axes of GNM vertices, the 68 channel names in order, and the size of the model file.

**Rocketbox (its README, read 2026-12-30).** Since 2022 the avatars also come with facial blendshapes (15 visemes, 48 FACS, an ARKit set). The README does not say whether they are inside the FBX files at the pinned commit that `build.py` fetches. The repository was archived on 2 Oct 2026.

**Project rules that apply.** Avatars are illustration and must be described as such. Sample one case and ask for human review before a bulk import. Keep unrelated output churn out of the diff. Never hand-edit bundles. Sources, licences, dates checked and digests are recorded.

## Goals / Non-Goals

**Goals:**
- Expression shapes that come from GNM, fitted to each avatar automatically, with a build that reproduces them byte for byte.
- The 105 avatar files stay byte-identical, so this change does not need Blender or the Rocketbox download.
- A faces engine that is pure and deterministic from a seed, so it is tested in Node without a browser.
- A cost a reader can state: bytes per avatar, and no per-frame work for far people.

**Non-Goals:**
- GNM identity sampling, and with it GNM's gender and ethnicity labels. Not used anywhere in this change.
- GNM teeth, tongue, eyeballs and textures. The avatars keep their own.
- Phoneme-accurate speech. The mouth moves in a speech-like rhythm only.

## Decisions

### 1. GNM is a build-time tool; the browser gets baked shapes

`faces.py` runs GNM offline and writes plain data. The Walk never loads GNM.

*Why:* GNM has no browser runtime, the head model is far larger than an avatar, and a street person's face covers a few dozen pixels. A dozen fixed shapes blended in the browser is all the Walk can show.

*Alternative:* port GNM's linear model to JavaScript and evaluate it live. Rejected: megabytes of basis for no visible gain, and the transfer to the Rocketbox head would still be needed.

### 2. Fit GNM to each avatar head, then carry the expression over

For each avatar, in the avatar's bind pose:

1. **Landmarks from the rig.** The face bones sit at known places on the face (eye centres, nose, jaw, mouth corners, brows). The matching GNM vertices are picked once and kept in `faces.json`. This gives correspondences for every avatar with no manual work per avatar.
2. **Fit.** Solve for scale, rotation, translation and the 170 head identity coefficients so the GNM neutral head matches the avatar's head: landmarks first, then a few rounds of closest-point fitting on the skin, with the identity coefficients regularized toward zero. The model is linear, so each round is a least-squares solve in NumPy.
3. **Expressions.** For each recipe, get GNM expression coefficients from `openxr_to_pca`, evaluate the fitted head with and without the expression, and take the per-vertex difference.
4. **Transfer.** Each avatar vertex on the head and opacity parts takes the difference at its closest point on the fitted GNM **skin** surface (barycentric). It is kept only if that point is near (a few millimetres) and the two surfaces face the same way. Otherwise the vertex does not move. Displacements fade to zero toward the neck and the hairline so the seam with the body and the hair cards stay put. Lash cards sit on the lids and move with them.
5. **Report.** The build writes, per avatar, the fit error at the landmarks and the largest displacement of each shape, and refuses to write a face file when the fit error is over a set limit.

*Why closest-point transfer:* it is simple, has no solver to tune per avatar, and works for small displacements on a surface that has been fitted first.

*Alternatives:*
- **Use Rocketbox's own blendshapes** instead of GNM. They are made for this exact mesh, so there is no transfer to get wrong. Not chosen because the owner asked for GNM, because the pinned FBX files may not contain them, and because it would mean rebuilding all 105 avatar files. It is the fallback if the pilot (Decision 8) shows the GNM transfer is not good enough, and task 1.3 checks whether the pinned files have them so that fallback is a known quantity.
- **Solve face-bone poses** that best match the GNM shapes, and ship only bone offsets. Smaller files, and the lashes and teeth follow for free. Not chosen: about 20 bones cannot reproduce a cheek rising or a lip pressing, and the fit is another solver to trust.
- **Replace the head** with a GNM head. Rejected: neck seam, hair cards, textures and ten times the vertices.

### 3. Recipes are named channel weights, not samples

`medford/walk/avatars/faces.json` lists the shapes. Each is a set of OpenXR channel weights, for example a smile is the lip corner pullers and a little cheek raiser. Ten shapes to start: `smile`, `grin`, `browsUp`, `browsDown`, `squint`, `blink`, `cornersDown`, `funnel`, `wide`, `press`.

*Why:* named weights are readable in review, and the projection is deterministic, so the same recipe gives the same bytes. The semantic sampler draws from a VAE and covers v3 only.

The channel names are read from the model (`expression_names`) and a recipe naming an unknown channel stops the build.

### 4. The jaw and the eyes use the rig's bones

Opening the mouth rotates `Bip01 MJaw`. Gaze rotates `Bip01 LEye` and `REye`. GNM shapes do everything on the skin: lips, cheeks, lids, brows.

*Why:* the avatar's lower teeth, tongue and chin are already weighted to the jaw bone, and its eyeballs to the eye bones. A skin-only GNM shape that opened the mouth would leave the lower teeth behind. The morph shapes are applied before skinning, so lip shapes ride along with the jaw.

The jaw's hinge axis is found once per avatar at load: the bone's local axis closest to the head's left-to-right axis in the bind pose. The opening angle is one cast-wide constant, checked on the demo page.

*Alternative:* take the blink from the eyelid bones too. Not chosen: the closing angle would need tuning by eye per rig, while a GNM `blink` shape comes out of the same pipeline as the rest. Revisit if lids cut through the eyeball in the pilot.

### 5. One side file per avatar; the avatar files do not change

`medford/walk/avatars/faces/<id>.bin`: a short header (version, shape names, the avatar file's vertex counts, one scale per shape), the list of vertices that move, and their displacements as signed bytes. Displacements are stored in the units of the built GLB's own position attributes, so the browser adds them without conversion. `faces/sources.json` records the GNM commit, the model file's name and digest, the recipe file's digest, and for each avatar the avatar file's digest and the face file's digest.

To read the built files the build uses a small Node helper (`faces_mesh.mjs`): it decodes a GLB with the meshopt decoder that ships with three.js and prints rest positions, normals, part ranges, skin weights' dominant bones and the face-bone positions for Python.

*Why:* the avatar files stay byte-identical, so the diff is only new files, and the build needs neither Blender nor the Rocketbox download. A face file is optional by construction, which gives the "missing face file" behaviour for free.

*Alternative:* add the shapes as glTF morph targets inside each GLB. Rejected: all 105 files and their digests change, the whole Blender pipeline must be rerun, and glTF needs every part of a mesh to carry the same targets, so the body would carry empty ones.

*Size:* about 1,200 moving vertices, three bytes each, ten shapes is roughly 36 KB before the host's compression. That is an estimate. The build prints the real total and the README records it.

### 6. The engine is a pure module; avatars.mjs applies it

`viewer/faces.mjs` has no three.js in it, like `viewer/retarget.mjs`. Given a seed it makes a person's face state; given the state, a time step and what the person is doing, it returns shape weights, a jaw angle and eye angles.

- **Mood.** Drawn once from the person's seed out of a short weighted list (at ease, bright, plain, thoughtful, tired, serious). Each is a small mix of shapes. The pleasant ones carry most of the weight. This alone fixes the stern street.
- **Blink.** A timer of 2 to 6 seconds, a blink of about 0.15 seconds, now and then a double.
- **Speech.** While it is the person's turn, a seeded syllable rhythm drives the jaw and cycles `funnel`, `wide` and `press`. Listeners get occasional small smiles and brow raises.
- **Reactions.** A greeting when `look()` locks on to the walker at close range, a grin for the dance, effort for a run, speech for a call. Each is a target the face eases toward and away from.
- **Eyes.** A share of the head's yaw and pitch, clamped, with small darts.

`avatars.mjs` fetches the face file with the avatar, checks its vertex counts against the loaded geometry, and adds the shapes as morph attributes on the head and opacity geometries before the first person is cloned. Clones share geometry but each has its own `morphTargetInfluences`, so each person has their own face. `Person.update` steps the face after `look()`. `life.mjs` already passes each talker their turn; the engine reads it from the moment.

*Why pure:* the behaviour in the spec (turns, blink timing, mood shares, easing back) is then tested with plain numbers in `node --test`, with no GPU.

### 7. Near faces only

`update` takes the distance to the camera. Beyond a face range (start at 60 ft, set on the demo page and a phone) the engine is not stepped and the influences stay at the resting mood, which was set once when the person was made.

### 8. Pilot three avatars, then the cast

The build takes `--only <id>`. The first run is `female_adult_01`, `male_adult_06` and `male_child_01`. The owner looks at them on the demo page. Only then are the other 102 built. This follows the project's rule to sample one case and ask for review before a bulk import, and it is where a bad transfer (lips crossing, lashes left behind, a child's proportions) is caught cheaply.

### 9. GNM is pinned and never committed

`faces.json` names the GNM repository, a full commit hash and the model version. The README's Rebuild section gives the install command for that commit into a local virtual environment. The model file stays in GNM's cache. `faces.py --check` reads only the repository's own files, so `check_project.py` needs no GNM. `requirements.txt` is not changed.

## Risks / Trade-offs

- [Closest-point transfer fails at the lips: an upper-lip vertex takes the lower lip's motion] → The facing test and the distance limit in step 4; the pilot review; if it persists, split the transfer by upper and lower face using the jaw bone's skin weights. Last resort: the Rocketbox blendshapes fallback in Decision 2.
- [The fit is poor on unusual heads: children, a helmet, a full beard, glasses] → The child is in the pilot. The build reports fit error per avatar and skips a face file above the limit, so that avatar keeps its neutral face. Skipped avatars are listed in the README.
- [GNM changes or disappears: no tagged release, weights on a CDN] → Commit pinned, model digest recorded, a changed input refused. The baked face files are in the repository, so the Walk does not depend on GNM being reachable.
- [Linear blink on a low-polygon lid cuts through the eyeball] → A blink lasts about 0.15 s. If it shows in the pilot, switch the blink to the eyelid bones (Decision 4).
- [Faces look uncanny close up, or over-acted] → Shape strengths are capped in the engine, the same way the talking clip is played at a little over half strength. The demo page plays every mood for review.
- [More to fetch] → An estimated 20 to 40 KB an avatar, fetched only with the avatar. Measured and written down in the README and the People tooltip.
- [A face file drifts from its avatar after an avatar rebuild] → `faces/sources.json` ties each face file to its avatar's digest and `--check` fails on a mismatch. The browser also checks vertex counts and falls back to neutral.
- [Reading too much into faces] → README, Sources line and tooltip say the expressions are illustration from a model and not the mood of anyone seen in Medford. No identity sampling, no demographic labels.
- [Licence] → Apache 2.0 notice shipped as `LICENSE-GNM.md`. The human review of sources and rights that `AGENTS.md` requires is a task, not an assumption.

## Migration Plan

Additive. Nothing is removed and no stored setting changes. Rollback is deleting `avatars/faces/`: every avatar then falls back to its neutral face through the missing-file path. Nothing is pushed, published or merged without the owner's approval.

## Open Questions

- The exact face range, jaw angle and mood shares. Set by eye on the demo page during the pilot; they change constants, not the design.
- Whether the six runners' effort face reads at jogging distance, or should be dropped.
