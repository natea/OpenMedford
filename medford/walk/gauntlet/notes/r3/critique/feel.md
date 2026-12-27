# Critique r3: controls, movement and feel

Judged on the running pages at http://127.0.0.1:8791/ on 2026-12-27, headless Chrome (playwright-core, Metal), 1400x900 and 390x844 (touch). First = Cambridge walk (`walk.html#street=central`, Norfolk St `#point=4338,-1581`). Second = Medford walk (`medford/walk/#medford-square`, Vine Street `#1032.2,197.1,169`). Screenshots: `/tmp/gauntlet/critique-r3/feel/`. Scripts: `/tmp/gauntlet/critique-r3/scripts/`.

## Verdict

**Overall: FIRST WINS.** The second page is now smooth, quick to travel, and its inspector is better. But it gives you one eye-level camera and three switches, while the first gives you a city to play with. On a phone, the Medford Square opening is mostly road and sky.

### A/B pairs

Files are in `feel/ab/`. A and B were shuffled per pair (key in `ab/key.json`). I judged each pair blind on this piece, then unblinded.

| Pair | A | B | Winner | Why (this piece only) |
| --- | --- | --- | --- | --- |
| 01 square, desktop, standing | second | first | **FIRST** | B's bar offers Views (tours), Race, Street/Rooftops, light and music. A has Places, Illustrated/Geometry and Display, plus a three-line credit strip with red text laid over the bottom of the scene. |
| 02 square, phone, standing | second | first | **FIRST** | A's opening frame is about 70% asphalt and sky, with shop fronts cut to slivers at both edges. B frames the square, signals and street. |
| 03 residential, desktop, standing | first | second | TIE | Both read well at eye level. The second's bar is calmer but offers less. |
| 04 residential, phone, standing | second | first | **SECOND** (narrow) | A exposes Illustrated/Geometry on the phone (the first hides it), and its two rows are tidier. |
| 05 square, desktop, walking 10 s | second | first | **SECOND** (narrow) | In B a red car drives through the camera and fills the left third (`cam-square-desktop-walk10s.png`). A is clean, though it walks on the double yellow line. |
| 06 square, phone, walking 5 s | first | second | **FIRST** | B is again a wide empty road with distant buildings. A keeps signals, cars and fronts in frame. |
| 07 residential, desktop, walking 10 s | first | second | TIE | Both are steady and centred. Frame time is identical. |
| 08 Display menu, desktop | first | second | **FIRST** | A has about 20 grouped switches (street life, surfaces, textures, film contrast, terrain, live trains and buses). B has three checkboxes, a light picker and a block of source text. |
| 09 collision, residential | second | first | TIE | Both stop at the wall and slide. A's stair railing passes through the lens. B ends nose-to-brick, with the screen filled by brick. |
| 10 inspector, residential, desktop | second | first | **SECOND** | A is short, plainly labelled, outlines the picked house on the ground, and explains the drawn height. B is a long table of IDs. |
| 11 inspector, square, phone | first | second | TIE | Both cards are readable and closable. B is shorter, A has more actions. |
| 12 just after a chosen turn (4x) | first | second | **FIRST** | A sits centred in its lane. B hugs the left kerb on Franklin Street, with the sidewalk edge under the camera. |
| 13 first 2.5 s, desktop square | second | first | **FIRST** | At 2.5 s A is still the cream cover. B already shows the finished square. |

Count: first wins 6, second wins 3, tie 4. Overall **FIRST WINS**.

### Measured

| | First (Cambridge) | Second (Medford) |
| --- | --- | --- |
| Cover gone, desktop (3 cold loads) | 1.5–2.4 s | 2.4–2.7 s |
| Cover gone, phone | 1.2–1.4 s | 2.2–2.6 s |
| Pop-in after the cover lifts | none seen | none seen (2.5 s, 5 s and settled frames match) |
| Frame time idle, median / p95 | 16.7 / 16.8 ms | 16.7 / 16.8 ms |
| Frame time walking 10 s, median / p95 / worst | 16.7 / 16.8 / 133 ms | 16.7 / 16.7 / 217 ms (one hitch each) |
| Walking at 4x through a turn, worst frame | 233 ms | 200 ms |
| Search pick to settled at the new place | 5.0 s (Hampshire St) | 0.9 s (Salem Street) |
| Tap Walk to response (phone) | about 50 ms | 50–115 ms |
| Minimap click | jumps there | jumps there |
| Hold Up arrow | walks | walks about 10 ft/s; Right turns about 75° per 0.9 s |
| Camera modes | Street, Rooftops, Walk, Bike, Race | Walk only |

## Single biggest gap

**The second page has only one way to see the city: a walker's eye on the road.** The first page has a Street/Rooftops switch that lifts you to an oblique view over the blocks (`mini-cam-rooftops.png`), a Bike pace, and a light picker and Views menu right on the bar. In Medford there is no way to stand back and see a square or a street from above. "At distance" is only "farther down the same road", and the minimap is the only overview. Compare `pair-display-desktop.png`, `pair-placesmenu-desktop.png` and `mini-cam-rooftops.png` with any `med-*` frame.

**What to build:** a Street/Rooftops pair on the bar that raises the camera to about roof height at an oblique angle over the current spot and keeps walking and turning working from up there. Add a faster ride pace next to Walk, and move the light picker out of Display onto the bar. All three are generic controls, not Cambridge content.

## Further gaps, largest first

1. **The phone opening and walk in Medford Square are mostly empty road.** At 390x844 the camera stands on the High Street centre line, so fronts show only at the edges, and walking keeps it there (`med-square-phone-settled.png`, `touch-strip-medsq.png`, `strip-phone-med-square.png` against `strip-phone-cam-square.png`). On a phone, open and walk nearer one kerb, or aim so one row of fronts fills half the frame.
2. **The first seconds are slower.** The cover holds about 1 s longer than in the first page at both sizes, and at 2.5 s you still see the cover (`strip-first10-med-square-desktop.png` against `strip-first10-cam-square-desktop.png`, and the phone strips).
3. **A permanent credit strip covers the bottom of the 3D view.** It is 11 px, three lines on desktop and two on the phone, with "reuse terms unconfirmed" in red, under the control bar and on every frame (`med-square-desktop-settled.png`, `med-side-phone-settled.png`). The first page shows none in the view. Keep one short line and move the rest into Display → Legend and sources.
4. **Display is thin, and Geometry is hard to read.** Display holds three switches and a wall of source text (`pair-display-desktop.png`). Geometry switches to coloured bands and floating grey blobs with no on-screen key (`pair-geometry-square-desktop.png`). Add a two-line key when Geometry is on, and add the generic toggles a walker uses: street life, surfaces and terrain.

## Plainly broken or ugly in the second page (this piece)

- **A tree in the roadway.** On Park Street, after the walk auto-continues past Franklin Street, a full tree stands in the asphalt with a dirt ring, in the walking line (`corner-med-36.png`).
- **A stale Turn card after search.** After a search jump from Vine Street to Salem Street, the junction card stays open and still shows "Junction · 473 ft ahead, Left/Right · Franklin Street" from the previous street (`kb-med-8-searchjump.png`, against `kb-med-7-turnbtn.png`).
- **The walker hugs the kerb after a turn.** After the chosen left onto Franklin Street, the camera rides over the left kerb edge (`corner-med-20.png`).
- **Railing through the lens.** Walking into a house, the stair handrail passes through the camera (`kb-med-3-collide.png`).
- **A misplaced car.** A parked car sits up on the kerb with its wheels on the sidewalk edge, on Vine Street (`corner-med-14.png`).
- **No current-place marker.** The Places menu does not mark where you are. The first page ticks the current view (`pair-phone-menus.png`).

For fairness, one defect in the first page that the second does not share: a car drove through the camera while walking Mass Ave (`cam-square-desktop-walk10s.png`).

## Not verified

- Real phone hardware, GPU or thermal behaviour. All runs were headless Chrome on this Mac with simulated touch.
- Pinch, two-finger gestures and pointer-lock mouse look.
- Whether the Turn card's "Franklin Street" text on Salem Street is stale or a real nearby junction. The text and distance were identical before and after the jump, so I read it as stale.
