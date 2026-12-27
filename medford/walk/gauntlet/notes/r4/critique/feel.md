# Critique r4: controls, movement and feel

First page: the Cambridge walk (`walk.html`). Second page: the Medford walk (`medford/walk/`). Both were driven in headless Chrome (playwright-core, Metal), at 1400x900 and 390x844 with touch, on 2026-12-27. Screenshots and measurements are in `/tmp/gauntlet/critique-r4/feel/` (run-desk.json, run-phone.json, ui.json). The scripts are in `../scripts/`.

## Verdicts

| # | Matched pair (A / B shown blind, then revealed) | Better | Why |
|---|---|---|---|
| 1 | Commercial square, first ten seconds, desktop. A = Medford Square, B = Central. `_early-square.png` | **FIRST WINS** | B shows a full street with controls at 1 s. A is a blank cream cover ("Drawing the streets and buildings · 0%") at 1 s and still at 3 s (53%), and settles at 4.1 s. |
| 2 | Commercial square, walking, turning and collisions, desktop. A = Central, B = Medford. `*-square-desk-walking6s`, `*-turn4s`, `*-collide` | **SECOND WINS** | Both hold 16.7 ms median frames while walking, with a p95 of 16.7 ms. Both "Turn" buttons open the same junction card. When I hold ↑ into a façade, B stops at a readable shopfront ("The Lighthouse"). A walks into the glass and ends up with a blurred office interior filling the screen. |
| 3 | Residential street, still and first ten seconds, desktop. A = Vine St, B = Norfolk St. `_early-resid.png`, `*-resid-desk-still` | **FIRST WINS** (narrow) | The controls look the same. B is drawn at 1 s. A is a cream cover at 1 s (33%) and at 3 s (73%), and settles at 3.8 s. |
| 4 | Search, desktop. A = Medford "Salem", B = Cambridge "Norfolk". `*-ui-desk-search*.png` | **SECOND WINS** | Both lists are clean and typed. Pressing Enter in A puts you in the road on Salem Street, looking along it. In B you land in a parking lot, tilted, with sky filling half the screen. |
| 5 | Illustrated ↔ Geometry toggle, desktop. A = Cambridge, B = Medford. `_toggle-desk.png` | **FIRST WINS** | A switches instantly in both directions. B reloads the page (`?mode=geometry`). Going back to Illustrated, it still shows Geometry at 0.3 s while the Illustrated button is already lit, and only catches up after 1–3 s. |
| 6 | Display menu, desktop and phone. A = Medford, B = Cambridge. `*-ui-desk-display.png`, `_phone-sheet.png` | **FIRST WINS** | B has about 18 switches: wires, film contrast, texture detail, surfaces, terrain, live transit, bike share and local places. A has five switches and an honest note. On A you cannot turn down the look or add a layer. |
| 7 | Phone, square and side street: walk, places menu, swipe to look, inspector. `_phone-sheet.png`, `_early-phone.png` | **TIE** | A swipe turns the Medford view (heading 113 → 156). Medford also keeps Illustrated/Geometry on the phone, which Cambridge hides. Medford shows a first frame at 3 s against 1 s for Central, but Norfolk St in Cambridge also shows its cover at 1 s. Medford adds a two-line, 8 px attribution strip under the control bar. |

**Overall: FIRST WINS (narrowly).** In the moment-to-moment feel, Medford now matches Cambridge and sometimes beats it: frame times are equal, the bar is the same, turning at junctions is the same, and its collisions and search landing are better. It loses on what a visitor feels first and on switching: several seconds of blank cover, a toggle that reloads the page, and a thin Display menu.

## Biggest remaining gap

**The first three to four seconds are a blank cream page.** On desktop, Cambridge shows the full street and controls 1 s after navigation. Medford shows only the "Medford Walk · Drawing the streets and buildings · NN%" cover until 3.8–4.1 s (a warm cache, the same server for both). See `_early-square.png`, `_early-resid.png`, `med-square-desk-t1s.png`, `med-square-desk-t3s.png` and `cam-square-desk-t1s.png`.

What a builder should do: drop the cover as soon as the tile under the camera and the near street block have been drawn once, with the bar active. Let the distant tiles, street life and shadows stream in behind a live, walkable view. Check that at 1 s after `goto`, `med-square-desk-t1s.png` shows a street, not the cover.

## Further gaps, largest first

1. **Geometry ↔ Illustrated is a page reload, not a switch.** The URL gains `?mode=geometry` and the view is torn down. Going back, the Illustrated button lights up while the Geometry scene stays on screen for over 0.3 s, and the illustrated street takes 1–3 s to appear. Cambridge flips instantly both ways. See `med-ui-desk-art-back-0.3s.png` vs `cam-ui-desk-art-back-0.3s.png` (`_toggle-desk.png`). Fix: switch materials and layers in place, or at least keep the old frame and button state in step.
2. **The Display menu is thin.** It has City layers, Street life, Round map, Stroll and Capture mouse. Cambridge's has wires, film contrast, texture/surface detail, terrain, transit, bike share, local places and an X-ray view. A visitor on a slow laptop cannot turn off film or texture effects to get speed back, and nobody can add a layer. See `med-ui-desk-display.png` vs `cam-ui-desk-display.png`. Add the switches that already have Medford data behind them (wires/poles, film contrast, surface detail, transit stops) rather than inventing any.
3. **The opening camera stands in the travel lane, and traffic drives through it.** At Medford Square, a station wagon passes through the viewer and fills the lower-left quarter of the frame (`med-ui-desk-art-back-3.3s.png`). A van does the same 1 s after a click (`med-square-desk-click1.png`). Cambridge's opening spot is also on the road, but a car only comes close, without clipping (`cam-ui-desk-inspect0.png`). Fix: start on the kerb or footway, or make traffic yield to the camera.
4. **There is an extra attribution strip on the phone.** Under the control bar, two lines of about 8 px text ("(c) OpenStreetMap contributors · City of Medford GIS: reuse terms unconfirmed · Sources") take about 25 px of the bottom edge, and the text can't be read at arm's length (`_early-phone.png`, `_phone-sheet.png`). Fold it into the Display menu's "Legend and sources", or into one tap target.

## Plainly broken or ugly in the second page (this piece only)

- Cars clip through the camera at the opening view (`med-ui-desk-art-back-3.3s.png`, `med-square-desk-click1.png`).
- During the toggle back from Geometry, the button state and the scene disagree for about 1–3 s (`med-ui-desk-art-back-0.3s.png`).
- After walking 6 s from the Medford Square opening view, a dark ring on a post at the left kerb (a sign seen edge-on?) reads as a stray object (`med-square-desk-walking6s.png`). It is minor.
- None of the Medford runs logged a page error. No frame took over 50 ms while idle, and walking had at most one hitch of 67 ms.

## Measurements

| Run | Settled (ms) | Idle frame median / p95 | Walking frame median / p95 / max | Moved in 6 s Walk |
|---|---|---|---|---|
| Cambridge Central, desktop | 3206 (picture at ≤1 s) | 16.7 / 16.7 | 16.7 / 16.7 / 16.8 | (hash doesn't track) |
| Medford Square, desktop | 4084 (cover to ~4 s) | 16.7 / 16.7 | 16.7 / 16.7 / 33.3 | 53 ft |
| Cambridge Norfolk St, desktop | 3247 (picture at ≤1 s) | 16.7 / 16.8 | 16.7 / 16.7 / 66.6 | — |
| Medford Vine St, desktop | 3767 (cover to ~3.8 s) | 16.7 / 16.7 | 16.7 / 16.8 / 66.7 | 53 ft |
| Cambridge Central, phone | 9976 (picture at ≤1 s) | 16.7 / 16.8 | 16.7 / 16.7 / 16.8 | — |
| Medford Square, phone | 8478 (picture at ~3 s) | 16.7 / 16.8 | 16.7 / 16.8 / 66.7 | 52 ft |
| Cambridge Norfolk St, phone | 4122 (cover at 1 s) | 16.7 / 16.8 | 16.7 / 16.8 / 50 | — |
| Medford Vine St, phone | 3094 (cover at 1 s) | 16.7 / 16.8 | 16.7 / 16.8 / 33.5 | 51 ft |

Collisions: on Medford, holding ↑ for 5 s toward a façade moved 34 ft and stopped at the shopfront (`med-square-desk-collide.png`). On Cambridge, the same test ended inside the glass (`cam-square-desk-collide.png`).

What I could not verify: Cambridge's walking speed, because its hash does not update while walking. I also did not test a real GPU-limited phone. These runs were headless Chrome on a Mac, emulating a phone.
