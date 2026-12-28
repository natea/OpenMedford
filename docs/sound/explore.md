# Sound effects for Walk: exploration

Checked 2026-12-27. This note covers licensing, an audio engine design, collision with vehicles and a small working prototype at [sound/index.html](../../sound/index.html). It is a proposal. Nothing in Walk itself has changed.

## Summary

- **Epidemic Sound does not fit.** Its licenses cover sound placed "in the background of your Productions" (videos and similar), forbid "standalone" use and forbid repackaging the files "as ... sound effects". Committing its files to this public repository or serving them as loose files from the static site would break those terms. Games and apps are covered only on Business Plus (from $100 a month, billed annually) or Enterprise, and even then the no-standalone clause still applies to the raw files.
- **Synthesize first.** Every sound on the owner's list except realistic birdsong and a recognizable MBTA train can be made convincingly with the Web Audio API, with no license and no download. Walk already does this for the bike bell (`viewer/bike.mjs` `ringBell`) and the Charles Circuit engine (`viewer/circuit-sound.mjs`).
- **For the rest, use CC0 clips from Freesound**, filtered by license, and record each file in `sound/SOURCES.md`. CC BY 4.0 also works with per-file credit.
- **Collision is a design decision, not a technical one.** Checking the player against every illustrative car costs almost nothing. But today the traffic code deliberately fades a car out when the player stands in its path, and its builder says the traffic is "never used for ... collision data". Making cars hit people changes that stance.
- **The prototype works.** It demonstrates positional audio, a Doppler siren pass-by, a traffic bed scaled by car count, horns, a crash with knockback, a pond splash, a crowd and a bird flock. All verified through the AudioContext state and node graph (details below).

## Licensing evidence

### Epidemic Sound

Pages read without an account. Quotes are verbatim.

| Question | Answer and source |
| --- | --- |
| Can the files sit in a public git repo or be served as files? | **No.** Business Plan Subscription Music License, section "No standalone use": "The purpose of this License is to make available for you the use of our music and sound effects in the background of your Productions in order to boost your own content." and "You may not make available, use or in any other way exploit the Licensed Works for the purpose of making the Licensed Works (in whole or in part) available on a standalone basis, hence without being synchronized with a Production". The same license forbids using them "in any way to repackage the Licensed Works or upload or use them, in whole or in part, ... as audio samples, music or sound libraries, sound effects, music beds". [Business license](https://www.epidemicsound.com/policy/business-subscription/). The [Creator license](https://www.epidemicsound.com/policy/creator-subscription/) has the same clauses. |
| Games and apps? | Sound effects page FAQ: "Yes, on the Business Plus and Enterprise plans, which cover up to 3 mobile apps and 3 games. The Creator, Pro, and Pro Plus plans do not cover use inside a game or app." [Sound effects](https://www.epidemicsound.com/sound-effects/) |
| General terms | "You may not transfer, display, perform, make available or otherwise use the Content except as expressly permitted under these Terms and under a valid License." [General Terms of Use](https://www.epidemicsound.com/policy/general-terms-and-conditions/) |
| After cancelling | "Content published while the subscription was active stays cleared for monetization forever. New content published after the subscription ends risks copyright claims." [Sound effects FAQ](https://www.epidemicsound.com/sound-effects/). For an always-on web game, every page load is arguably new use, so coverage would need a subscription held for as long as the site runs. This reading is mine and is unverified with Epidemic Sound. |
| Cost | Shown in $ (currency not stated) on [pricing](https://www.epidemicsound.com/pricing/) and the [business plan page](https://www.epidemicsound.com/our-plans/business-plan/): Creator $9.99/month billed $119.88 yearly; Pro $16.99/month billed $203.88 yearly; Pro Plus $39.99/month billed $479.88 yearly; Business $30/month billed $360 yearly; Business Plus "From $100 per month, billed annually" (from $1,200 yearly). Enterprise is custom with "a minimum term of 12 months". Only Business Plus and Enterprise cover games. |
| Who holds it | The license is granted to the subscriber ("you"), is "non-exclusive, non-transferable and non-assignable". In an open project, the owner (or a legal entity behind the project) would have to hold it. Contributors and forks would not be covered. |

Conclusion: even with Business Plus, the raw files could not be published in the repo, and every fork and local checkout would lack a license. Epidemic Sound fits a promotional video about Open Cambridge, not the game.

### Alternatives

| Source | License fit for a public MIT repo | Evidence |
| --- | --- | --- |
| **Web Audio synthesis** | Best. Our own code, MIT. | Precedent in `viewer/bike.mjs` and `viewer/circuit-sound.mjs`. |
| **Freesound, CC0** | Good. Redistribution allowed, no attribution required. The license filter works: [search with `license:"Creative Commons 0"`](https://freesound.org/search/?f=license:%22Creative+Commons+0%22) listed 389,724 sounds. Downloading needs a free account ("first make sure you are logged into your registered account", [FAQ](https://freesound.org/help/faq/)), so the owner or a contributor must fetch files. I did not download any. | CC0 deed: "You can copy, modify, distribute and perform the work, even for commercial purposes, all without asking permission." |
| **Freesound, CC BY 4.0** | Good with per-file credit in `sound/SOURCES.md` and an on-page credits link. | CC BY deed: "You must give appropriate credit, provide a link to the license, and indicate if changes were made." |
| Freesound, CC BY-NC | Avoid. Non-commercial only, which is unclear for a public site and blocks commercial reuse of the MIT project. | |
| **BBC Sound Effects (RemArc)** | No. Personal, educational or research use only. Its [licensing page](https://sound-effects.bbcrewind.co.uk/licensing) lists permitted use "For non-commercial, personal or research purposes" and says "Pro Sound Effects operate the commercial licensing of BBC sound effects." | |
| **Sonniss GDC bundle** | No for the repo. Commercial game use is fine, but the [license](https://sonniss.com/gdc-bundle-license/) says you "may not distribute, publish, sub-license or otherwise supply the sound effects as sound effects to any other person". Raw files in a public repo or on a static server are exactly that. | |
| Pixabay | No for the repo: "You cannot sell or distribute Content ... on a Standalone basis." ([summary](https://pixabay.com/service/license-summary/)) | |
| Mixkit | Not verified. The license text sits behind a link I could not read. | |
| **MBTA** | No. The [website terms](https://www.mbta.com/policies/terms-use) reserve "software, video, audio, pictures ..." as MBTA property and forbid users to "duplicate, publish, display, distribute, modify, or create derivative works from Platform Content ... unless specifically authorized in writing". I found no official sound library or media page with audio. The [developer license](https://www.mbta.com/developers) covers data, not media. A Wikimedia Commons search for MBTA Red Line audio returned no results. | |

## Per-sound plan

"Exists" means the data is already loaded by Walk today. Effort is a rough guess for a first version inside Walk, after the shared engine exists.

| # | Sound | Recommended source | License | What drives it | Data exists? | Effort |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Splash entering water | Synthesized (prototype has it). A CC0 splash later if wanted. | MIT / CC0 | Water polygons `water` from `walk/sites.dat` via `readCity()`. `inWater(e, n, water)` already exists in `viewer/walk-trains.js`. Trigger on the outside-to-inside transition. Today `roam()` and the bike may already keep the player out of water through `walls`; check whether the player can reach water at all. | Yes | Small |
| 2 | Horn when in front of a car | Synthesized two-tone horn | MIT | Car poses from `trafficAt(seconds, areas)` in `viewer/parkway-traffic.mjs`, which returns `x, y, yaw, bus`. Speed is the fleet `velocity`; add it to the returned pose. | Yes, plus a one-line pose change | Small |
| 3 | Bus pass-by "zroom" | Synthesized engine voice with Doppler. A CC0 diesel loop would be more convincing. | MIT / CC0 | Illustrative buses in `trafficAt` (`bus: true`). Live MBTA buses in `viewer/walk-buses.js` glide toward reported positions at up to `GLIDE_FT_S = 45`; derive velocity from the glide, not the feed. | Yes | Small |
| 4 | Trains | Synthesized rail rumble, wheel squeal and a generic door chime. Do not imitate MBTA announcements. A CC0 train pass-by from Freesound is the next step. | MIT / CC0 | Live train cars in `viewer/walk-trains.js` (`carsAt`). Underground trains are hidden unless X-ray is on (`if (underground && !xray) return`), so play a muffled low rumble for those, or only at portals. | Yes | Medium |
| 5 | Traffic din by car count | Synthesized brown-noise bed (prototype has it) | MIT | Count and distance of `trafficAt` poses near the camera. Measured counts in `walk/counts.json` (Hampshire at Prospect) and `walk/central-counts.json` could set a time-of-day level, kept clearly separate from the illustration. | Yes | Small |
| 6 | Crowd murmur | Synthesized formant murmur (prototype has it). Real murmur needs a CC0 recording; synthesis sounds like a distant crowd at best. | MIT / CC0 | `streetPose(index, seconds)` in `viewer/streetside-life.mjs` (701 routes, roles walk, jog, bike). Count figures within ~200 ft. | Yes | Small |
| 7 | Birds with a visible flock | Crows and geese synthesize passably. Songbirds need CC0 recordings to sound real. | MIT / CC0 | Nothing exists. Needs a new illustrative flock layer (instanced quads, boids or a fixed loop over parks and the river) placed from parks and water polygons. Never present it as wildlife data. | No, new layer | Medium |
| 8 | Crash when a car hits you | Synthesized (prototype has it) | MIT | Collision test against `trafficAt` poses. See the collision design. | Yes | Medium, mostly design |
| 9 | Siren with Doppler | Synthesized (prototype has it) | MIT | Nothing schedules emergency vehicles. Add an occasional illustrative vehicle on a `trafficAt` lane. Must not look like a live incident feed. | No, small addition | Small |

## Audio engine design

The prototype engine started as `sound/soundscape.mjs`. It now lives in [viewer/street-sound.mjs](../../viewer/street-sound.mjs), with tests in [viewer/street-sound.test.mjs](../../viewer/street-sound.test.mjs), and the prototype imports it from there.

- **One AudioContext**, created on the first user gesture (the same rule `audio/music.js` follows). Chrome: "If an `AudioContext` is created before the document receives a user gesture, it will be created in the "suspended" state, and you will need to call `resume()` after the user gesture." ([Chrome autoplay](https://developer.chrome.com/blog/autoplay)). Walk already starts music "when you interact with the scene"; sound effects should start on the same gesture.
- **Graph:** sources → per-source `PannerNode` → `sfx` gain → `master` gain → `DynamicsCompressor` (limiter) → destination. Music stays in its own context so the two mute separately.
- **Listener:** set from the camera each frame. Map viewer feet directly to audio units: x east, y up, z = -north (the three.js axes Walk already uses). Eye height 5.75 ft walking, 4.9 ft on the bike (`viewer/bike.mjs`). Firefox lacks `AudioListener.positionX`; MDN notes the deprecated setters "are currently the only way to set the orientation and position in Firefox", so the engine falls back to `setPosition` and `setOrientation`.
- **Panning:** `HRTF` on desktop, `equalpower` on phones (cheaper). Distance model `inverse` with `refDistance` 18 to 40 ft depending on the source, `rolloffFactor` about 1. MDN lists distance models "linear", "inverse" and "exponential", default "inverse" ([PannerNode](https://developer.mozilla.org/en-US/docs/Web/API/PannerNode)).
- **Doppler:** the Web Audio API 1.1 editor's draft ([spec](https://webaudio.github.io/web-audio-api/), read 2026-12-27) contains no `dopplerFactor`, `speedOfSound` or `setVelocity`. I did not find the changelog entry for the removal. The engine computes it: f' = f (c - v_listener·u) / (c - v_source·u), with c = 1,125 ft/s and u the unit vector from source to listener. Oscillators get the factor on `frequency`; a recorded clip would get it on `playbackRate`. At 48 mph the measured shift was ×1.067 approaching and ×0.941 receding, about 2.1 semitones, matching the formula.
- **Voices:** a fixed pool of vehicle voices reassigned to the nearest vehicles each frame (5 on desktop, 3 on phones), plus one siren voice, one traffic bed, one crowd bed and short one-shots (horn, crash, splash, birds) that free themselves after they stop. Walk draws at most 8 cars (4 on phones) within 610 ft (421 ft on phones), so 5 voices cover what you can see.
- **Update rate:** Walk redraws street life every 1/18 s while it moves. Audio parameters use `setTargetAtTime` with 20 to 40 ms smoothing so an 18 Hz update does not zipper.
- **Mute and settings:** a separate sound-effects toggle stored in `localStorage` (`open-cambridge.sfx.v1` in the prototype), mirroring `open-cambridge.music.v1`. Suspend the context when muted or when the tab is hidden. Start effects only after the first gesture and keep the mute one tap away next to the music note.
- **iOS:** the prototype sets `navigator.audioSession.type = "playback"` when available so Web Audio may play with the ringer switch on silent. I could not verify this behavior from a source page and have not tested on an iPhone.
- **Download budget:** synthesis costs no bytes beyond about 20 KB of script. If recordings are added, budget 300 KB total: mono Opus or AAC at 48 to 64 kbps, short one-shots of 0.5 to 2 s (8 to 16 KB each) and loops of 4 to 8 s (30 to 60 KB). Load them lazily after the first gesture, like the music, which fetches nothing on page load.

## Collision design

**Where positions live.** `trafficAt(seconds, areas)` in `viewer/parkway-traffic.mjs` is a pure function of the street clock. It walks the whole illustrative fleet: 231 vehicles (Mass Ave lanes 29 + 27 + 30 + 26, Memorial Drive 34 + 6 + 79). `parkwayTraffic().update()` calls it from `draw()` in `viewer/walk.js` while street motion is on. Live MBTA buses and trains have their own positions in `walk-buses.js` and `walk-trains.js`.

**What happens today.** `update()` computes each car's clearance from the camera and fades it out: "The user can roam anywhere on foot. Keep a clear personal space even for a camera deliberately placed in the path of a vehicle." The builder `walk/parkway-traffic.py` says the cache "is never used for routing, direction, public transit, street design or collision data." So cars pass through the player as a ghost, by design.

**Cost.** One oriented-box test per car is about 20 arithmetic operations. For 231 cars that is well under 0.1 ms per frame. Only cars within ~40 ft need the test, and `update()` already computes the distance and along/side offsets it needs. Cost is not the constraint.

**Test.** Player as a circle (radius 1.2 ft walking, about 2.5 ft on a bike) against the car's box (15 × 6.2 ft car, 40 × 8.5 ft bus) in the car's own axes. Write the comparison so NaN never counts as a hit (the prototype hit exactly this bug once: a vehicle with no position yet registered as a collision).

**Behaviour options on hit,** from gentlest to strongest:

1. **Warn only.** Horn at about 2.2 s to contact, then keep today's fade. No crash. Fits the project's "illustration, not simulation" stance best.
2. **Drivers stop.** Horn, then the car brakes hard and waits while you are in the lane; cars behind queue. The prototype has this as "Drivers brake for you". Needs car following in `trafficAt`, which today advances each platoon together and cannot stop one car.
3. **Bump.** Crash sound, short red flash, the player is pushed out of the lane, controls pause about 1.2 s, the car stops for 3 s. This is the prototype default.
4. **Respawn.** As 3, but the player returns to the nearest sidewalk.

I recommend option 2 with option 3 as an opt-in "game" setting, and keeping the flash gentle (no strobing) for photosensitive players. Live buses and trains should never collide: their positions are estimates of real vehicles and a crash with a real bus number on it would misrepresent the record.

## Prototype

Run from the repository root and open `/sound/`:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Port 8000 was taken by another worktree's server here, so I served the same command on 8031. No build step, no npm dependency, no audio files.

Controls: W or tap and hold to walk, A and D to turn, **Start sound**, **Send fire truck**, **Stand in traffic**, **Go to the pond**, Walk or Bike, a car-count slider, bird type, "Drivers brake for you" and "Respawn on hit". The panel shows the live AudioContext state and engine numbers. `window.__sound.stats()` returns them for scripted checks.

What I verified in headless Chromium through Playwright (screenshots cannot carry audio, and I did not listen with headphones):

- AudioContext reached `running` after the Start click, at 44,100 Hz, `HRTF` on desktop and `equalpower` at phone width.
- **Siren:** sampled every 0.4 to 0.5 s while it passed a listener on the sidewalk. Doppler factor stayed at 1.067 while approaching, crossed 1.0 abeam and settled at 0.941 receding, while the wail swept roughly 625 to 1,577 Hz. Expected for 70 ft/s: 1.066 and 0.941.
- **Traffic bed:** gain with 0, 2, 6, 14 and 28 cars on the avenue read 0, 0 to 0.006, 0.12 to 0.22, about 0.25 and about 0.38, with 0 to 16 cars inside 260 ft.
- **Horn and crash:** standing in the eastbound lane, the engine logged a `horn` event, then `crash`; the HUD recorded "1 · last: car at 28 mph". The player was pushed out of the lane.
- **Water:** walking into the pond logged `splash` then `slosh` events and "In water: yes".
- A 30-second soak including an automatic siren dispatch produced no page errors.
- `node --test sound/soundscape.test.mjs` (since moved to `viewer/street-sound.test.mjs`): 7 tests passed (Doppler, hit test, NaN guard, horn threat, traffic level, point in polygon).

Screenshots:

| Desktop, siren passing | Desktop, crash flash | Desktop, in the pond (bike) | Phone, siren passing |
| --- | --- | --- | --- |
| ![Desktop](prototype-desktop.png) | ![Hit](prototype-desktop-hit.png) | ![Pond](prototype-desktop-pond.png) | ![Phone](prototype-phone.png) |

Known gaps: the crowd murmur reads as hiss with formants rather than voices; songbirds are simple chirps; the scene is a top-down sketch, not the 3D Walk view; no iPhone test.

## Open questions for the owner

1. Should cars ever collide with the player, given the current "personal space" fade and the builder's "never used for ... collision data" note? If yes, which behaviour (warn, drivers stop, bump, respawn), and on by default or opt-in?
2. Is synthesis-only acceptable for the first release, with CC0 recordings added later per sound?
3. Would you accept CC BY 4.0 clips (with an on-page credits list), or CC0 only?
4. One mute for music and effects, or separate toggles? Should effects start with the music on first interaction?
5. Emergency vehicles and birds are pure illustration. Are they in scope, and how should they be labeled so nobody reads them as live data?
6. Do you want to ask Epidemic Sound in writing about open-source web games anyway? The license text says no; only they can grant an exception.

## Task list for a real build

1. Move `sound/soundscape.mjs` into `viewer/` as a shared module with its tests, and add it to the viewer test run.
2. Expose vehicle velocity from `trafficAt` (add `speed` to each pose) and add a test.
3. Create the effects context on the first scene gesture in `viewer/walk.js`; add a mute toggle next to `<oc-music>`; persist it.
4. Feed the listener from `cam` each frame; feed vehicles from `trafficAt`, figures from `streetPose`, water from `inWater`.
5. Add the traffic bed, vehicle voices, horn, splash and crowd. Measure frame time on a mid-range phone with the same camera before and after.
6. Decide collision (question 1). If yes, add the box test in `parkway-traffic.mjs` behind a flag and update the comment and the builder note.
7. Add live bus and train sounds keyed to `walk-buses.js` and `walk-trains.js`, muffled underground.
8. Optional: illustrative flock layer and an occasional emergency vehicle.
9. If recordings are added: fetch CC0 files (owner account), encode to Opus or AAC under the 300 KB budget, record each in `sound/SOURCES.md`, lazy-load after the first gesture.
10. Rebuild Walk from source per the README, run `python3 check_project.py --viewer`, and compare desktop and phone before and after.
