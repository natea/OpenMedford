# Medford Walk, round 3: controls, movement and feel

Branch `natea/walk-feel`, merged up to the integrated round 2 (`openspec/port-to-medford` 89c1bba, a fast-forward; the bundle matched a rebuild). Not pushed.

## Commits

| Commit | What |
| --- | --- |
| 44b1afa | Walk rounds the street's kinks and looks down the route ahead; held keys stop short of walls; the link follows the walker |
| e613183 | A clean structure card and selection band; a forked street's two Turn rows told apart |
| c182bdd | Back to Illustrated swaps in one frame; Display drops the debug readout and styles Light; Places marks where you are |
| eb7df6b | The cover lifts sooner and says what it is doing |
| 0319106 | README: the round 3 feel changes |
| 44f3259 | Held keys stop 6 ft from a wall; Medford Square on a phone faces the shop fronts, looking level; the Places tick no longer clips |

## Each gap and what changed

**Biggest gap: Walk does not hold the street at Medford Square.** The route the critic walked is the real OSM geometry. Brooks Lane runs NE from High Street and then hooks back NW into Bradlee Road. The old Walk snapped the view to each polyline segment, so every vertex gave a jink. Now (`src/movement.mjs`):
- The walked point trails the centreline by about 9 ft (exponential smoothing by distance walked), which rounds kinks and corners.
- The view steers toward the route 38 ft on, following the chosen turn past its junction (`routeAt`). Any look the walker has dragged to is kept relative to the route.
- The − and + steps still land exactly on the line, and a jump puts you back on it.

Replaying the critic's test (Walk, 4x, Turn, the first Left) and logging every 200 ms gives these results:
- The camera stays within **2.9 ft** of the centreline. Before, the route swung 45 to 50 ft.
- The heading changes smoothly: through the Brooks Lane hook it eases from 25° to 308° over about 5 s, and no step is larger than about 16°. Before, it jinked about 50° and back.

The new e2e check walks Medford Square at 4x for 3 s. It asserts the camera stays within 4 ft of the centreline, the heading changes by less than 0.3 rad per 100 ms, and the hash changes.

**Further gap 1: slow first view, and no status line on the phone cover.**
- Under the cover nothing is drawn (`app.mjs`, marked). New materials compile in parallel (`renderer.compileAsync`). The cover lifts once the view has settled and a compile begun after that has finished, so the first visible frame does not stall on shaders.
- The next 8 tiles' data are fetched together (`app.mjs` `pump`, marked).
- The builders take 100 ms slices under the cover, up from 40 (`pace.mjs`, marked). The fade is 0.25 s, down from 0.45.
- The cover now names the place or street and the work under way, on the phone too, for example "Opening Vine Street · Drawing the streets and buildings · 80%".

Times are measured the critic's way (cover opacity below 0.05), headless Chrome on this Mac:

| Page | Desktop | Phone |
| --- | --- | --- |
| Medford Square | 1.92–2.24 s (critic r2: 2.7–3.4 s) | 1.73–2.11 s (critic r2: 2.3–2.6 s) |
| Vine St | 1.97–2.48 s (critic r2: 2.4 s) | 1.73–2.51 s (critic r2: 2.3–2.6 s) |

What gates the cover is the ground builder's street-section block, which settles at about 2.4 s on desktop. In the profile that block is about 590 ms of build, 345 ms of lazy kerb and street lookups and 120 ms of paving grain. That is the ground piece, not mine.

**Further gap 2: inspector selection and card.**
- The selection marker (`buildings.mjs`, marked, small) is now one flat band 1.6 ft wide on the ground. It runs round the outside of the MassGIS outline and follows the terrain at each vertex. It is depth-tested, so the walls hide it where they should. Before, three lines were drawn through everything at a guessed height.
- The card (`ui.mjs`, `walk.css`):
  - The title is the parcel's site address in plain case ("16 High St"), with no ID.
  - A muted line follows: "Structure · MassGIS records".
  - There is one primary button, "Open in the parcel map".
  - A labelled table in plain words gives Use, Style, Storeys, Built, Footprint (the outline's area) and Height. Use reads "Small retail and services stores (under 10,000 sq. ft.) (imputed by the assessor)", and Style reads "Mixed use commercial".
  - The required sentence "Height not recorded; drawn from N storeys as illustration." stays.
  - The structure ID, LOC_ID, the raw assessor text, the address as recorded, the snapshot and row, and the outline source sit under Record details.

**Further gap 3: duplicate Turn option.** It was a real fork: High Street splits into two branches of the same name, at −7.5° and +10.6°. Where two rows would read the same, the Turn menu now says "↖ Bear left · High Street toward Salem Street" and "↗ Bear right · High Street toward Clippership Drive". The turn plan shows the same label.

**Further gap 4: mode switch and Display.**
- Going back to Illustrated, the Geometry frame is held over the view (copied right after one render). The builders take the cover's larger slice meanwhile. Once walls, windows and trees are in, the held frame is removed in one frame. The hold lasted under 0.8 s in my runs and is capped at 2.5 s.
- Going to Geometry still swaps at once, so no illustrated frame is ever shown while Geometry is chosen.
- The Display status line says only "Drawing the streets ahead…" while tiles load. The counts and frame time appear only with `?debug`.
- The Light select is styled as a pill. The select element is created by `light.mjs`; I only styled it in `walk.css`.
- The Places menu marks the current place with a ✓ and `aria-current`.

**Broken items:**
- The selection marker, the duplicate Turn row, the walk path and the mode-switch pop-in are fixed as above.
- The debug readout is gone, and the Light select is styled.
- Collision: held keys now stop about 6 ft from a footprint. The test pushes W into the nearest structure for 5 s and ends 6.25 ft from the outline. At a shopfront the view is now the display window, not a grey sign board flush with the eye.
- The hash did not follow the walker because `ctx.save()` was a debounce whose timer reset every frame. It is now a throttle (`app.mjs`, marked), so the hash updates while walking and a copied link puts you where you are.

**Also:** on a portrait screen, Medford Square opens at a 142° heading, looking level (`views.mjs` `portraitTilt`, a camera choice). The shop fronts now fill the frame instead of sky. Desktop is unchanged at 108°.

## Captures

All captures are in `/tmp/gauntlet/capture-feel-r3/`, with `index.json`. Names match the critic's `med-*` files in `/tmp/gauntlet/critique-r2/feel/`:
- `0-settled`, `1-menu`, `2-display`, `4-inspect-right`, `5b-geo-1650ms`, `5c-back-150ms` and `5c-back-1500ms`, `7-turnmenu` (the square shows the High Street fork), `9b-pushed-wall-5s` and `6b-walk-6s`, for both places on desktop and phone.
- `walk1x-med-square-03s.png` to `36s.png`: the critic's 1x walk from the opening view, taking the first Left (Brooks Lane).

## Frame time (walk.e2e.cjs, after the last commit)

- Desktop 1400x900: frame interval median 16.7 ms (p95 16.8). Main-thread work median 8.1 ms (p95 9.2).
- Phone 390x844: frame interval median 16.7 ms (p95 16.7). Main-thread work median 6.2 ms (p95 8.3).

## Shared-file edits (all marked)

- `src/app.mjs`:
  - `save()` throttles instead of debouncing `[gauntlet feel]`.
  - `frame()` compiles in parallel instead of rendering while covered `[gauntlet feel r3]`.
  - `pump()` fetches the next tiles' data together `[gauntlet feel r3]`.
- `src/buildings.mjs`: `showPicked()` draws the ground band `[gauntlet feel r3]`.
- `src/pace.mjs`: the covered budget is 100 ms (the existing `[gauntlet feel]` line).
- `walk.e2e.cjs`: the Walk-at-4x block `[gauntlet feel r3]`.

My own files: `src/movement.mjs`, `src/ui.mjs`, `src/views.mjs`, `walk.css` (feel rules) and `README.md` (the movement paragraph).

## Checks

- `check_project.py` in .venv, bare python3.13 and with `--viewer`: all exit 0.
- `check_cities.py`: passed. `medford/check_pages.py --docs`: 51 files.
- Walk and fronts tests: 40 pass. `bundle.mjs --check`: matches.
- `walk.e2e.cjs`: passed, including the new Walk check.

## What still loses

- **First view.** About 1.9 to 2.5 s, against Cambridge's 0.65 to 0.9 s as the critic measured it. The gate is the ground builder's street-section block, and life and the far skyline also spend about 0.3 s of main thread under the cover. I did not defer them, because they would then pop in after the lift.
- **Brooks Lane is an odd lane.** Walk now follows it smoothly, but it is a short service lane that hooks round a parking area, so a walker who takes that Left still sees kerb ends, a mapped sidewalk piece and lawns at the hook (`walk1x-med-square-18s` to `24s`). That is the mapped street and the ground drawing. A parked car (life) sits at the lane edge at 9 s, and a person can walk through the camera.
- **Porches.** Held keys stop 6 ft from the footprint, but an illustrated porch drawn outside the footprint can still come close (`med-resid-desktop-9b`).
- **The return to Illustrated is held, not instant.** It is a held frame of up to about 0.8 s at the square, not Cambridge's single frame. The tiles are rebuilt for each mode, and keeping both drawings would change every builder.
- **The selection band is drawn round the outline at ground level.** Where an illustrated porch or bay stands outside the outline, the band passes under it.
- **Not checked:** real phones and GPUs; a minimap tap on a phone. The critic could not judge the minimap tap either, and I did not retest it.
