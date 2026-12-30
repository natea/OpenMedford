# Proposal

## Why

The round 4 critiques of the Medford Walk (27 December 2026, `medford/walk/gauntlet/notes/r4/critique/`) still name the same faults: at Blue hour the lamps turn the asphalt into "a flat orange-tan carpet", the daylight foreground is "too dark and muddy", Medford Square's roadway is bare and shopfronts are blank. "After rain" changes only the light; the road stays dry. The Walk also has no draw-call or triangle budget and no quality setting, and a real phone GPU has never been measured.

The Mumbai Dreams project publishes 38 assistant skills under the MIT license (`mumbai-dreams/mumbai-dreams`, `.claude/skills/`, read at commit `c0efbdc4` on 2026-12-30). They are written for a game set in Mumbai, so most of their content does not transfer: left-hand traffic, Indian vehicles, hawkers, missions, police. About eight hold method that does: how to review a street by looking, how to light it from measured ratios, how to make a road wet, how to break up a flat surface, and how to set and measure a frame budget. The owner asked whether these can raise the realism of the 3D world.

They can, as method. They cannot be installed as they are: they would tell an assistant to invent shops, stalls, potholes and animals on real Medford streets, which AGENTS.md forbids outside labelled illustration.

## What Changes

**In this change (Medford Walk, Illustrated mode only):**

- **A realism note for the Walk, adapted from the skills.** One file, `medford/walk/REALISM.md`, holds the parts that transfer, rewritten for Medford (feet, right-hand traffic, New England streets, the fact and illustration rule). A thin `.claude/skills/walk-realism/SKILL.md` points to it, as `model-building` points to its workflow. The MIT notice, the source commit and the list of skills used are recorded. No Mumbai skill is copied in whole.
- **A look-first review.** Before and after any visual change: capture five fixed Medford places at three distances (about 6, 25 and 130 ft) in three looks, name the weakest thing in view in plain words, and fix that first. Uses the existing `capture.cjs` and gauntlet places.
- **A frame budget and a quality setting.** Written limits for draw calls, triangles, texture memory and frame time at the fixed places. A Display setting with Low, Medium and High. One measurement on a real phone.
- **Light from ratios.** Retune the Medford looks from the sun-to-sky ratios in the light skill, so shade is not muddy by day and lamps make pools, not a carpet, at Blue hour. Medford values only; the shared `viewer/lighting.js` is not edited.
- **A wet road in "After rain".** Three ground states side by side (dry high spots, damp film, standing water), with lamp and window reflections. Falling rain as an option. Puddles are illustration and are labelled so.
- **Calm picture.** With reduced motion set, people, vehicles and rain hold still or are left out, as the Cambridge walk already does.

**Suggested next, each as its own change (not specified here):**

| Suggestion | From skill | Why it waits |
| --- | --- | --- |
| Shopfronts with depth: a shader room behind the glass, no added triangles | `shops-and-signs` | Needs `medford-photo-facades` (which fronts are shops) and `walk-landmarks` (names). No invented shop names on real buildings |
| Surface wear: grain, pattern and wear at three scales; repeat broken over 30 to 130 ft | `textures-for-everything` | Follows `walk/MATERIALS.md`; best judged after the light is settled |
| Tree trunks with a root flare and bark relief; a near and far swap that cannot be seen | `tropical-trees` | Species and positions stay from the City inventory; only the method transfers |
| Light versions of the detailed cars (75,000 to 110,000 triangles each today) | `realistic-vehicles`, `gaming-pc-performance` | Only if the budget measurements show the cars are the cost |
| Photo mode: free camera, frames, a caption that names the place, the look and "illustration" | `photo-mode` | New interface; wants the owner's design |
| Sound mix by loudness plan | `city-sound` | Belongs to `walk-sound-effects`, which is in progress |

**Not adopted:** the game skills (missions, police, weapons, damage, money, saves, controller), Mumbai buildings, sea and trains, street animals, hawkers and stalls, potholes and road works (an invented defect on a real street reads as a claim about that street), and the Rocketbox people library (the Walk's people are already skinned, varied and invented).

Out of scope: Cambridge (its files and outputs stay byte-identical), Geometry mode, any change to records, and any push or publish.

## Capabilities

### New Capabilities

- `walk-realism-review`: how a visual change to the Walk is looked at, judged and recorded, and how method taken from outside projects is adapted and credited.
- `walk-frame-budget`: the Walk's per-frame limits, its quality setting and how frame time is measured.
- `walk-light-and-weather`: the Walk's illustrated looks, wet ground, rain and the calm picture.

### Modified Capabilities

(none)

## Impact

- New: `medford/walk/REALISM.md`, `.claude/skills/walk-realism/SKILL.md`, a third-party notice for the MIT source.
- Changed: `medford/walk/src/light.mjs` (Medford tuning), `ground.mjs`, `surfaces.mjs`, `life.mjs`, `pace.mjs`, `ui.mjs`, `style.mjs`, `capture.cjs`, `walk.test.mjs`, `medford/walk/README.md`; `medford/walk/app.js` is regenerated by `bundle.mjs`.
- Read only: `viewer/rain.js`, `viewer/lighting.js` and other shared viewer modules. If one of them must change, that stops the task and goes to the owner.
- No new dependency, no new data layer, no request at view time.
- Overlaps: `walk-osm-ground-and-furniture` (parking and ground cover change what gets wet), `walk-sound-effects` (rain sound), `medford-photo-facades` and `walk-landmarks` (shopfronts).
