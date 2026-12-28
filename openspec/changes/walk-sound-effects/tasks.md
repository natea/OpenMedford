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
