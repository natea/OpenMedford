# Critique r2: buildings and fronts

Judged on the running pages at http://127.0.0.1:8791/ on 2026-12-27, headless Chrome (ANGLE Metal), 1400x900 and 390x844 (touch). First = Cambridge walk (`walk.html`), second = Medford Walk (`medford/walk/`), both in Illustrated mode with the default Spring mist light.

Screenshots: `/tmp/gauntlet/critique-r2/buildings/`. Raw frames are in `raw/` (`<place>-<desk|phone>-<0start|1left|2right|3walking|4afterwalk>.png`, plus fixed-heading close-ups `med-*-face-*`). Scripts are in `/tmp/gauntlet/critique-r2/scripts/` (`shots.cjs`, `close.cjs`).

## Verdicts

Pairs were saved as `pair-<n>-A.png` / `pair-<n>-B.png` in random order. The key is in `ab-key.txt`.

| # | Pair | A / B | Better | Verdict | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | Commercial square, opening view, desktop | A=Medford, B=Cambridge | B | **FIRST WINS** | B is framed by buildings of different kinds: a curtain-wall office, brick blocks with cornices, steeples in the distance. In A about half the frame is sky over a wide road. The buildings are two low flat-roofed strips, both red brick with the same thin grey cornice and the same navy shopfront frame. |
| 2 | Commercial front, close up, desktop | A=Medford, B=Cambridge | B (narrowly) | **FIRST WINS** | A's shopfront holds up close: deep reveals, lit rooms, an awning and a recessed door. But its sign band is an empty pale beige strip and the bulkhead is a flat panel. Above, the windows have flat casings under a thin cornice. B has window caps and sills, a parapet with a dentil cornice, and a darker framed sign band. I did not count B's named signs. |
| 3 | Commercial, phone strip (start, left, right, after walking) | A=Cambridge, B=Medford | A | **FIRST WINS** | On the phone, B's opening shows a thin strip of building under a big sky. After walking, B shows awnings as flat brown slabs stuck to the wall. A keeps buildings filling both sides of the frame. |
| 4 | Residential street, opening view, desktop | A=Cambridge, B=Medford | B | **SECOND WINS** | B is the better street: two-storey porches with balusters, gable fronts, clapboard in several colours, stoops with rails and houses set on lawns. A is good but plainer: flat-fronted clapboard and brick, with less roof showing. |
| 5 | Residential house, close up, desktop | A=Medford, B=Cambridge | B | **FIRST WINS** | B's house has pedimented window heads, a door with a transom and number, a brick foundation, stone steps with rails, and gable trim with eaves. A's porch house has a good shingle wall and a stacked porch. But its main roof rises as a steep dark pyramid with no eaves. The porch roof is a flat dark slab, and the windows on the stepped side wall are cut down to slivers. |
| 6 | Residential, phone strip | A=Cambridge, B=Medford | neither | **TIE** | Both read as believable house streets at phone size. B has more roof variety and A has crisper window trim. Neither breaks. |
| 7 | Commercial, after walking, desktop | A=Cambridge, B=Medford (Salem St) | A | **FIRST WINS** | A shows a continuous street wall of shopfronts with different materials. B's view is held by a 7-storey brick box with identical windows top to bottom. It has no base storey, no entrance and no top. |

**Overall: FIRST WINS.** Medford's houses now match Cambridge, and on an ordinary street (pair 4) they beat it. The commercial places are still clearly behind. That is the kind of place the owner opens on.

### Feel (measured)

| | Cambridge Central | Medford Square | Cambridge Norfolk St | Medford Vine St |
| --- | --- | --- | --- | --- |
| Time to settled first frame, desktop (first load) | 3.7 s | 8.5 s | 3.9 s | 4.1 s |
| Same, phone | 3.1 s | 7.0 s | 3.5 s | 3.2 s |
| Frame interval holding W for 6 s, desktop: median / p95 / max | 16.7 / 16.7 / 183 ms | 16.7 / 16.8 / 100 ms | 16.7 / 16.7 / 16.8 ms | 16.7 / 16.7 / 50 ms |

Frame time while walking is a tie. The Medford Square cold load is about twice as long as Central Square's. A repeat load of the same page was 2.0 to 3.0 s.

## Biggest gap

**Medford's commercial fronts are all one repeated kit, so a commercial street reads as one long building rather than a row of buildings.** Every commercial wall in Medford Square and on Salem Street has the same red brick, the same navy storefront frame and the same empty pale sign band. Each wall ends in the same thin grey flat cornice at one height, and one window rhythm runs unbroken along the whole outline. A 200 ft block on High Street (`raw/med-square-desk-2right.png`, `raw/med-square-face-s-desk.png`, `crop-square-shopfronts.png`) looks like one motel. Taller commercial buildings have no base storey, no entrance and no top (`raw/med-salem-face-s-desk.png`, `raw/med-salem-desk-0start.png`, `raw/med-salem-desk-4afterwalk.png`). Central Square (`raw/cam-central-desk-0start.png`, `raw/cam-central-desk-4afterwalk.png`) reads as many buildings, each with its own material, storey height, cornice and parapet line.

What the builder can do, as illustration and with nothing copied:
- Break each long commercial wall into storefront bays at parcel lines where they exist, or else every 25 to 40 ft. Give each bay its own wall finish or tone, cornice profile and parapet height (a step of 1 to 3 ft), with a pier between bays.
- Draw the sign band as a dark framed fascia with a moulding, not a pale empty strip. It needs no invented names.
- Give mid-rise commercial and residential blocks a distinct ground storey (a taller storey, an entrance with a canopy, a different base material), a belt course, and a heavier top cornice or parapet.
- Vary the shop interiors behind the glass. Today nearly every window shows the same lit bookshelf.

## Further gaps, largest first

1. **House roofs have no eaves or rake trim, and some roof forms are wrong.** Gable ends stop as a bare wall triangle under the roof edge, with no overhang and no rake board (`crop-vine-gable.png`, `raw/med-vine-down-desk.png`). The porch house on Vine Street gets a steep pyramid roof that looks like a tower, and its stacked porch has a flat dark slab roof (`crop-vine-porchroof.png`, `raw/med-vine-desk-1left.png`). Cambridge houses show a soffit, a rake board and returns (`raw/cam-norfolk-desk-2right.png`).
2. **Window and door trim on houses is flat.** Medford gives each window a plain flat casing, with no head cap, pediment or projecting sill. Doors have no transom, sidelights or number. The house number can come from the MassGIS site address the card already shows. Compare `raw/med-vine-desk-0start.png` with `raw/cam-norfolk-desk-2right.png`.
3. **The phone opening at Medford Square barely shows a building.** Most of the frame is sky and road, with one low strip on the right (`phone-strip-med-square.png`, first panel). Central's phone opening is framed by façades (`phone-strip-cam-central.png`). This is a camera choice for the opening view, and it decides the first impression of every building piece.
4. **Windows are cut to slivers where a wall steps back.** On stepped or short walls, the painted window rhythm drops windows a few inches wide against the corner board (`crop-vine-porchroof.png`, left side wall). On a wall too short for a full window, draw no window.

## Plainly broken or ugly in the second page (this piece)

- **The selection ring does not match the drawn building.** Tapping 16 High St draws its foot ring out across the sidewalk and into the road, well in front of the drawn shopfront (`raw/med-square-click-desk.png`). Either the wall is set back from the record outline or the ring is offset. In both cases it shows that the drawn front is not where the record says.
- **Gable-end walls meet the roof as a bare dark triangle** with no trim (`crop-vine-gable.png`). It reads as a missing piece more than a style.
- **Awnings and sign boards look like flat slabs stuck to the wall** at phone size after walking (`phone-strip-med-square.png`, fourth panel).
- Outside this piece, noted only: holding W from the Medford Square opening walked the camera into a parked truck within 6 s, and the truck's inside filled the screen (`raw/med-square-desk-4afterwalk.png`).

No z-fighting, pop-in of façades or missing walls showed in any frame I took. No page errors were logged on either page.

## Not verified

- Phone frames were taken at device pixel ratio 1, not on a real phone GPU.
- Only the Medford Square, Salem Street and Vine Street places were judged. West Medford and Wellington were not.
- The randomised A/B pairs were judged after I had already looked at the raw frames, so the blind is partial.
