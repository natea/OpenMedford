# Medford Walk, round 4: controls, movement and feel

Branch natea/walk-feel, head 03b318b. I merged openspec/port-to-medford (08f50ad) and rebuilt the bundle; the rebuild needed no hand fixes.

## Commits
- 474dd7b: Street and Rooftops views, a Bike pace, the light picker on the bar, a Geometry key, one credit line, the Places tick, the Turn card closing after a jump, a 2.5 ft side clamp on the smoothed line, and a shared link that keeps pace and view.
- 180ab10: walking a main street on a phone keeps 8 ft right of the centreline, nearer the fronts.
- 8619b76: held keys stop 11 ft from a wall (was 6), clear of a stoop's steps and railings.
- 3b4c1c6: Display groups its switches under Show and Walking, adds Street life and Round map switches and folds the sources into the legend. The cover fades in 200 ms.
- 12943a9: README (movement paragraph).
- 03b318b: the haze is halved in the Rooftops view (light.mjs, marked).

## What changed for each gap
- **No overview camera (the biggest gap):** Rooftops follows the Cambridge rooftop rig: 260 ft range, a 38° angle and a camera at least 30 ft above the ground. Drag changes the angle, wheel and pinch zoom, and Walk and Bike work from above. `?view=roof` survives the URL rewrite. In the Rooftops view, every look's haze density is halved, so Spring mist no longer washes out the far blocks.
- **Pace too slow:** Bike uses Cambridge's CRUISE_SPEED (17.6 ft/s) and BIKE_EYE_HEIGHT from viewer/bike.mjs. Pressing it again stops.
- **Light picker buried in Display:** moved to a pill on the bar, where Cambridge has it. The looks stay in light.mjs. The pill is hidden in Geometry.
- **Geometry lacked a key:** a "Records only" key with swatches for every record-drawn colour.
- **Credits clutter:** now one corner line: OSM, the City notice (or "layers off" / "not in this build"), "Illustrated where no record" and a Sources button. The full list is folded into the legend.
- **Places tick invisible (broken):** a grid overflow hid it. Fixed, and the current place is marked with aria-current.
- **Turn card stayed open after a search jump (broken):** it closes on every jump.
- **Railing through the lens (broken):** the wall gap is now 11 ft. The critic's key sequence no longer clips.
- **Phone walk hugging the centre:** on main streets the eye eases 8 ft right once walking and resets on a jump. The opening headings stay at 108 and 113, per the ruling.
- **Display thin versus Cambridge:** grouped, with Street life and Round map switches added.

## Captures
/tmp/gauntlet/capture-feel-r4/. 47 files with index.json. The cover was gone at: Square 2490 ms desktop and 2656 ms phone; Vine St 2279 ms desktop and 2307 ms phone.

## Frame times (1400x900 / 390x844)
- **Street level (e2e on 03b318b):**
  - Desktop: frame 16.7 ms median, 16.7 ms p95; work 6.3 / 10.5 ms.
  - Phone: frame 16.7 / 16.8 ms; work 5.4 / 9.2 ms.
- **Rooftops (steady state):**
  - Desktop: frame 16.7 / 16.7 ms; work 6.0 / 8.2 ms; 336 calls; 1.34M triangles.
  - Phone: frame 16.7 / 16.7 ms; work 5.6 / 7.4 ms; 166 calls; 0.6M triangles.

## Shared-file edits (small, marked "[gauntlet feel r4]")
- **geo.mjs:** writeState writes pace and view=roof.
- **light.mjs:** a haze helper picks the rooftop fog and halves the density there.
- **walk.e2e.cjs:** checks for Rooftops pitch and height, walking from above, view=roof in the URL, Bike speed, eye height and stopping, and the Turn card closing on a jump.
- **app.mjs:** unchanged.

## Checks (on 03b318b)
- check_project.py: green in .venv, under bare python3.13 and with --viewer.
- check_cities.py, medford/check_pages.py: green.
- node --test: 64 pass, 0 fail.
- walk e2e: passed.
- bundle --check: matches.

## Rules
The critic asked for nothing the rules forbid.

## What still loses
- **Cover:** 2.3–2.7 s here against Cambridge's 1.5–2.4 s. The cost is the other builders' first tile builds (about 120 ms each for the first 8) plus the first frame's upload. I tried rendering under the cover; it moved settle later for no gain, so I reverted it.
- **Road off-centre after the Franklin St turn:** the camera is 0.0 ft from the nav centreline, so this is the drawn street section (ground and streets).
- **Not mine:** the Park St roadway tree goes to trees, per the lead; the car on the kerb goes to life.
- **Display:** still fewer switches than Cambridge. There is no terrain or surfaces toggle.
