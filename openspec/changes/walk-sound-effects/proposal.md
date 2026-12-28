# Proposal

## Why

Walk is silent apart from music and the bike bell. Street sound tells you where traffic is, that a bus is passing behind you or that you have stepped into the river, and it makes the city feel inhabited. The exploration in `docs/sound/explore.md` showed this can be done without any restricted audio: Web Audio synthesis plus a test batch of clips generated locally with Stable Audio 3 Small SFX, which the owner has listened to and approved.

## What Changes

- Add positional sound effects to Walk while walking or biking: the traffic din around you, individual cars and buses passing, horns when you stand in a car's path, live trains, a passing fire truck siren, birds overhead and a splash when you step into water.
- Every moving or located sound is spatial: it pans left and right, front and back, gets louder as it approaches and shifts pitch as it passes (Doppler), relative to where the camera stands and faces.
- Add a **Sound effects** on/off control next to the existing music control. It persists between visits, is independent of music, and no effect plays before the visitor interacts with the page.
- Ship a small set of generated clips (birds, crows, geese, cars, street traffic, train, bus, splash) under `audio/sfx/`, with each file's model, license, prompt and seed recorded. Sounds that synthesize well (horn, siren) stay synthesized. No crowd murmur: a short generated loop repeats too obviously.
- Add an occasional illustrative fire truck on the simulated traffic lanes and a small illustrative bird flock, both clearly scenery and never presented as live data.
- Out of scope: cars physically colliding with the player (crash, knockback). The current "personal space" fade stays. Collision remains an open owner decision from the exploration.

## Capabilities

### New Capabilities
- `walk-sound`: Positional sound effects in the Walk street view, their triggers, the on/off control, and the rules for which audio sources may ship with the project.

### Modified Capabilities
(none; no existing specs)

## Impact

- **Viewer source:** a new shared sound module in `viewer/` (from `sound/soundscape.mjs`), `viewer/walk.js` (start on gesture, feed the listener and sources each frame), `viewer/walk.html` (toggle), `viewer/parkway-traffic.mjs` (expose vehicle speed; schedule the illustrative fire truck), small read-only accessors on `viewer/walk-buses.js` and `viewer/walk-trains.js` for nearby vehicle positions, and a flock layer.
- **Generated outputs:** `walk/app.js` and `walk.html` rebuilt with `python3 street_build.py`. No hand edits to bundles.
- **Assets:** about 300 KB of mono audio in `audio/sfx/`, loaded lazily after the first interaction, never on page load. `sound/SOURCES.md` (or `audio/sfx/SOURCES.md`) lists every file.
- **Licensing:** clips are outputs of Stable Audio 3 Small SFX under the Stability AI Community License (free below USD 1M annual revenue). The full license and acceptable-use policy must be read and recorded before release. No Epidemic Sound, Sonniss, Pixabay, BBC RemArc or MBTA audio.
- **Performance:** a fixed pool of voices (5 desktop, 3 phone); audio adds no work when muted or when the tab is hidden.
- **Dependencies:** none new.
