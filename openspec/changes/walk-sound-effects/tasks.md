# Tasks

## 1. Audio assets and sources

- [x] 1.1 Read the full Stability AI Community License and acceptable-use policy; quote the output, attribution and distribution clauses with links in `audio/sfx/SOURCES.md`. Verify: SOURCES.md contains the quotes and a go/no-go line.
- [x] 1.2 From the approved WAVs on the Spark, cut mono clips: bus loop, train loop, car loop, traffic loop, individual crow, goose and songbird calls (both seeds), two splashes. Crossfade loop points. Encode MP3 mono 64 kbps into `audio/sfx/`. Verify: `ffprobe` shows mono, total size under 300 KB, and loops play seamlessly in a quick listening page.
- [x] 1.3 Record each file in `audio/sfx/SOURCES.md` (model, license, prompt, seed, steps, guidance, generation date, source WAV, cut and encode commands). Verify: every file under `audio/sfx/` has a row.

## 2. Engine in the viewer

- [x] 2.1 Move `sound/soundscape.mjs` to `viewer/street-sound.mjs` and its tests to `viewer/street-sound.test.mjs`; keep the prototype page working by importing from the viewer path. Verify: `node --test viewer/street-sound.test.mjs` passes and `/sound/` still runs.
- [x] 2.2 Add clip loading (lazy, after first gesture, only when on), looped buffer voices with `playbackRate` Doppler, and call one-shots; add tests for clip selection and the no-fetch-when-off rule with a fake AudioContext. Verify: new tests pass.
- [x] 2.3 Add the on/off state (`open-cambridge.sfx.v1`), suspend on off or hidden, and no per-frame work when off. Verify: unit test that `update()` is a no-op when off; manual check that the context state is `suspended` after switching off.

## 3. Feeds from existing layers

- [x] 3.1 Return `speed` from `trafficAt` in `viewer/parkway-traffic.mjs` (zero when faded). Verify: extend `viewer/transit.test.mjs` or a new test asserting speed equals the fleet velocity.
- [x] 3.2 Add read-only `audible(x, y, range)` to `viewer/walk-buses.js` and `viewer/walk-trains.js` returning shown vehicles with position, heading, speed and `underground`. Verify: tests in `walk-buses.test.mjs` and `walk-trains.test.mjs` with fixture vehicles.
- [x] 3.3 Expose nearby pedestrian count and centroid from `viewer/streetside-life.mjs` `update()`. Verify: test in `streetside-life.test.mjs`.

## 4. Walk integration

- [x] 4.1 In `viewer/walk.js`, create the engine on the first trusted gesture (same events as music), set the listener from `cam` and `state.yaw` each street frame, and feed traffic, buses, trains and water. Verify: Playwright run shows `running` after a tap and live voice count above zero on Massachusetts Avenue.
- [x] 4.2 Add the Sound effects switch to `viewer/walk.html` next to the music control, with accessible label and pressed state. Verify: toggling off silences within 0.5 s and survives reload (Playwright).
- [ ] 4.3 Horn when standing in a simulated lane ahead of a car; splash on entering mapped water. Verify: Playwright places the camera in a lane and in the river and reads the engine event log.
- [ ] 4.4 Muffle or drop underground trains; skip audio in plain, X-ray, network and utilities modes. Verify: Playwright with Live trains near Central shows no surface train voice for underground cars.

## 5. Illustrative fire truck and flock

- [ ] 5.1 Schedule the occasional fire truck in `parkway-traffic.mjs` with red paint and light bar, not pickable, synthesized siren with Doppler. Verify: test that the truck appears at the scheduled time and is excluded from picking; Playwright shows Doppler above 1 approaching and below 1 receding.
- [ ] 5.2 Add the flock layer (instanced, deterministic, species by setting, hidden in reduced motion) and fire calls from member positions. Verify: test of species selection by setting; screenshot of the flock over the river.

## 6. Build, docs and checks

- [ ] 6.1 Document the feature and the switch in `audio/README.md` and the walk docs; link `docs/sound/explore.md`. Verify: links resolve.
- [ ] 6.2 Rebuild per the README (`python3 street_build.py`) from a fresh snapshot; confirm only expected generated files change. Verify: `git status` lists only Walk bundle and page outputs beyond source edits.
- [ ] 6.3 Run `python3 check_project.py`, `npm ci --prefix viewer --ignore-scripts --no-audit --no-fund` and `python3 check_project.py --viewer`. Verify: all pass.
- [ ] 6.4 Compare the same place and camera before and after on desktop and phone width (Massachusetts Avenue at Central, Memorial Drive, a park); record frame times and screenshots under `docs/sound/`. Verify: no frame-time regression beyond 1 ms at the same camera.

## Workflow follow-up

- Owner listens to the trimmed clips in Walk and approves the mix before merge.
- Archive the change after review.

## 7. Medford Walk

- [x] 7.1 Import the shared engine (`viewer/street-sound.mjs`) and the clips in `audio/sfx/` into the Medford Walk (`medford/walk/src/`) through `medford/walk/bundle.mjs`. Fetch nothing before the first gesture, and nothing at all when sound is off. Verify: a unit test with a fake AudioContext.
- [x] 7.2 Add the Sound effects switch to `medford/walk/index.html` beside the existing controls. Use the same `open-cambridge.sfx.v1` setting, an accessible label and a pressed state. Verify: the switch silences within 0.5 s and the choice survives a reload (Playwright).
- [x] 7.3 Feed the engine from the Medford Walk's own sources:
  - illustrated traffic (car loops with Doppler)
  - live MBTA buses and trains, with underground Orange Line track muffled or dropped
  - nearby people
  - birds by setting (crows, geese by the Mystic and the Fells, songbirds in parks)
  - water near mapped water and pools

  Verify: the engine's live voice count is above zero in Medford Square and at Wellington. Done in `medford/walk/src/sound.mjs` from `life.mjs` `audible()`. No Medford track is underground (the Orange Line, the Green Line extension and the Lowell Line run on the surface or in an open cut), so no train is muffled. People are synthesized footfalls (no clip; no crowd murmur). No flock is drawn: calls come from a point overhead.
- [x] 7.4 Skip audio in the Geometry view and in reduced-motion mode. Add no per-frame work when sound is off. Verify: frame time at Medford Square, with sound off, within 1 ms of before.
- [x] 7.5 Add the sound sources to the Sources panel, citing `audio/sfx/SOURCES.md`. Run `node --test medford/walk/walk.test.mjs`, `python3 medford/check_pages.py` and `python3 check_project.py`.
