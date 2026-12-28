# Design

## Context

See proposal.md for motivation and specs/walk-sound/spec.md for required behavior. Relevant current state:

- `viewer/walk.js` `frame()` moves the camera; `draw()` updates street life (`streetsideLife`) and simulated traffic (`parkwayTraffic`) at about 18 Hz while Simulated street life is on and live buses are off.
- `viewer/parkway-traffic.mjs` `trafficAt(seconds, areas)` is a pure function returning each simulated vehicle's `x, y, yaw, bus, fade`. Speed is per-fleet `velocity` but not returned. `update()` fades a car out when the camera stands in its path.
- Live buses (`viewer/walk-buses.js`) keep a private map whose `bus.shown.at` and `heading` glide toward MBTA reports. Live trains (`viewer/walk-trains.js`) keep private `vehicles`; underground trains are hidden unless X-ray is on.
- `audio/music.js` (`<oc-music>`) owns music in its own AudioContext, starts on the first trusted gesture, stores `{muted, level}` in `localStorage` (`open-cambridge.music.v1`) and exposes `duck()`.
- `viewer/bike.mjs` `ringBell()` already synthesizes the bell in a separate context.
- The prototype engine `sound/soundscape.mjs` (pure helpers tested in `sound/soundscape.test.mjs`) implements listener updates, Doppler, voice pooling, traffic bed, horn, splash and bird one-shots.
- Approved clips: 16 Stable Audio 3 Small SFX outputs (two seeds each for songbirds, crows, geese, crowd, train, bus, splash, siren), stereo 44.1 kHz, 4 to 10 s, on the Spark under `~/wangp/outputs/walk-sound-test/`; MP3 previews in `sound/samples/` (untracked).

## Goals / Non-Goals

**Goals:**
- One sound engine module in `viewer/`, testable under `node --test`, driven by data Walk already computes.
- Spatial rendering for every located source, with Doppler computed in script.
- Under 300 KB of audio, lazily loaded.

**Non-Goals:**
- Vehicle collision, knockback or crash sounds.
- Sound in Memorial Drive frame, Charles Circuit, Journey or map pages (they keep their own audio, if any).
- Sound for every live vehicle in the city: only those within audible range.

## Decisions

**Engine location.** Move `sound/soundscape.mjs` to `viewer/street-sound.mjs` and its tests to `viewer/street-sound.test.mjs`, so `check_project.py --viewer` runs them. Keep `sound/` as the standalone prototype. Alternative: import from `sound/` at build time; rejected because viewer modules and tests live in `viewer/`.

**One context for effects, separate from music.** A second AudioContext keeps mute state and `duck()` independent and avoids changing `music.js`. Cost is one extra audio thread. Alternative: share music's context; rejected because `<oc-music>` creates it lazily and suspends it on pause.

**Spatial model.** `PannerNode` per voice, `HRTF` on desktop and `equalpower` on phones (`pointer: coarse` or width ≤ 760 px), `inverse` distance with `refDistance` 18 to 40 ft by source type. Listener follows `cam.position` and `state.yaw` each frame (x east, y up, z = -north; eye 5.75 ft walking, 4.9 ft on the bike). Firefox falls back to `setPosition`/`setOrientation`.

**Clips become mono and source-attached.** The generated clips have stereo images and some baked motion. For spatial use each is converted to mono so the panner alone places it:
- Bus and train: cut a 3 to 5 s steady section with crossfaded loop points; loop it on the vehicle voice, pitch via `playbackRate` × Doppler factor, gain by speed.
- Crows, geese, songbirds: split into individual calls (one-shots) and fire them from flock members' positions.
- Crowd: dropped. The owner heard the 7 s generated loop repeat too obviously (2026-12-27), and the synthesized murmur reads as hiss.
- Cars and the traffic bed: a steady car loop on each car voice and a 9 s traffic loop as the bed, generated with the same model after the owner found the synthesized engines sounded like a swarm of bees.
- Splash: one-shot at the visitor's position.
- Siren: keep the synthesized wail. It loops exactly and its Doppler is computed; the generated siren clip has its own baked pass-by and cannot follow a moving truck.
- Car engines, tires, horn and traffic bed stay synthesized.
Encode MP3 mono 64 kbps (Safari decodes MP3 everywhere; Opus support in `decodeAudioData` is uneven). Use both approved seeds where variety helps (birds, splash); one seed elsewhere. Budget check: about 20 s of mono 64 kbps audio is about 160 KB.

**Doppler in script.** f' = f(c − v_L·u)/(c − v_S·u), c = 1,125 ft/s, clamped 0.5 to 2. Applied to oscillator `frequency` or buffer `playbackRate`. Web Audio 1.1 has no built-in Doppler.

**Data feeds.**
- Simulated traffic: add `speed` to each pose from `trafficAt` (the fleet `velocity`; zero when faded out) and feed poses within 400 ft.
- Live buses and trains: add a read-only `audible(x, y, range)` accessor on each layer returning `{x, y, heading, speed, underground}` for shown vehicles, speed estimated from the glide step. No change to feeds or records.
- Pedestrians: count `streetPose` figures within 200 ft and their centroid (the update loop already iterates them).
- Water: `inWater(e, n, water)` from `walk-trains.js` on each position change; trigger on the land-to-water transition.

**Illustrative fire truck.** Every 3 to 6 minutes of street time, when the visitor is near a simulated lane, one extra pose with `siren: true` runs a lane at 48 mph using the existing vehicle geometry with red paint and a light bar. It is not pickable and has no card.

**Flock.** One `InstancedMesh` of up to 24 simple wing sprites circling 40 to 90 ft above the nearest park, river or street, positions from a deterministic function of street time. Species by setting: geese near the river and Fresh Pond, crows on streets, songbirds in parks and on tree-lined blocks. Hidden in reduced-motion mode (sound still plays, from a fixed position).

**Toggle.** A "Sound effects" switch in the music panel area of the toolbar (`viewer/walk.html`), state in `localStorage` key `open-cambridge.sfx.v1` (`{on: boolean}`), default on. The engine is created on the same trusted gestures music listens for. Clips are fetched only after the first gesture with sound on.

**Update rate and cost.** Audio parameters update in `draw()` alongside traffic (about 18 Hz) with `setTargetAtTime` smoothing of 20 to 40 ms. Voice pool: 5 desktop, 3 phone, plus siren, crowd, traffic bed and short one-shots. Skip all audio work when off, hidden, in plain/analysis modes or when no street view is active; suspend the context when off or hidden.

## Risks / Trade-offs

- [Generated clips may contain faint speech-like artifacts or steady tones] → Owner listens to the trimmed set before merge; `cut.py` low-passes at 9 kHz and notches known tones.
- [Stability AI Community License terms not yet read in full] → Task to read and quote the license and acceptable-use policy in SOURCES before release; if incompatible, ship synthesis only.
- [Rebuilding `walk/app.js` with `street_build.py` regenerates other outputs] → Rebuild from a fresh snapshot per README and keep unrelated output churn out of the diff.
- [Phones: HRTF and many voices cost CPU] → equalpower and a 3-voice pool on phones; measure frame time before and after at the same camera.
- [iOS ringer switch silences Web Audio] → Set `navigator.audioSession.type = "playback"` where available; untested on device, note in docs.
- [Sound surprises people in public] → Nothing plays before interaction; the off switch is one tap away and remembered.

## Migration Plan

Additive. Rollback is reverting the viewer change and rebuilding; the off switch covers individual visitors. No data migration.

## Open Questions

- Exact loop points and which seed per sound: chosen by ear during implementation without changing behavior.
- Default loudness of effects relative to music (start at effects master 0.8, music unchanged), tuned by ear.
