# Critique r4: buildings and fronts

The first page is the Cambridge walk (`walk.html`). The second page is the Medford walk (`medford/walk/`).
Pages were served at http://127.0.0.1:8791/ and driven in headless Chrome (playwright-core with Metal ANGLE) on 2026-12-27.
Screenshots are in `/tmp/gauntlet/critique-r4/buildings/`. The scripts are in `buildings/_scripts/` (`bshoot.cjs`, `roof.cjs`) and the measurements are in `_scripts/log.jsonl`.
For each place: a standing shot (`0stand`), the view turned right and then left toward the fronts (`1right`, `2left`), the view after 4 s holding W (`3walked`), the Rooftops view (`4rooftops`) and a click on a front (`5click`).

## Verdicts

| Pair (kind of place, view) | A | B | Better | Verdict |
| --- | --- | --- | --- | --- |
| 1. Commercial, desktop, close on shopfronts | `med-square-desk-1right.png` | `cam-central-desk-1right.png` | B | **FIRST WINS** |
| 2. Commercial, desktop, corner building close and at distance | `cam-central-desk-2left.png` | `med-square-desk-2left.png` | A | **FIRST WINS** |
| 3. Commercial, desktop, after walking along the street | `med-square-desk-3walked.png` | `cam-central-desk-3walked.png` | B, narrowly | **FIRST WINS** |
| 4. Commercial, phone | `pair1-phone-commercial-A_then_B.png` (left two = Cambridge, right two = Medford) | | A | **FIRST WINS** |
| 5. Commercial, roofline from above | `cam-central-desk-4rooftops.png` | `med-square-desk-4rooftops.png` | A | **FIRST WINS** |
| 6. Residential, desktop, close on house fronts | `cam-norfolk-desk-1right.png` | `med-vine-desk-1right.png` | A, narrowly | **FIRST WINS** |
| 7. Residential, desktop, porch close-up | `med-vine-desk-2left.png` | `cam-norfolk-desk-2left.png` | A | **SECOND WINS** |
| 8. Residential, desktop, after walking | `med-vine-desk-3walked.png` | `cam-norfolk-desk-3walked.png` | Even | **TIE** |
| 9. Residential, phone | `pair2-phone-residential-A_then_B.png` (left two = Medford, right two = Cambridge) | | Even | **TIE** |

**Residential overall: TIE.** Medford's two-tier porches with balustrades, gables, shingle and clapboard and varied paint read as real Medford houses (`med-vine-desk-2left.png`). This is the best building work on the second page. Cambridge still wins the frontal close-up on window heads (pedimented), house numbers, glazed doors, brick foundations and fences (`cam-norfolk-desk-1right.png`). The Medford front in that view has flat dark-trimmed windows and plain blue slab doors on a grey concrete plinth.

**Commercial overall: FIRST WINS, clearly.**

**Overall for buildings and fronts: FIRST WINS.**

## Biggest gap: Medford's shopfronts are blank

Ground-floor shop glass in Medford Square, on Salem Street and in West Medford reads as flat beige or cream panels with the same diagonal light streak on every pane. There is nothing behind the glass and the sign bands are empty or unreadable.
- In `med-square-desk-1right.png` the sign fascias are plain purple, navy and grey bands. One sign is cut to a lone "E", one says "Ehisuya" in type too small to read, and the glass behind them is pale and empty.
- In `med-square-desk-2left.png` the big green corner storefront has three bays of glass with nothing in them but streaks.
- In `pair1-phone-commercial-A_then_B.png` (rightmost frame) the shop under the purple band is blank cream.
- In `med-westmed-desk-1right.png` the left wall's windows show odd coloured dots instead of a room.

Against this, Cambridge's shops at the same distance show readable names (Dunkin, Leader Bank, Central Square, 675, Mike's Subs), lit interiors with shelving and goods, awnings, mullioned glass with depth, and people at the doors (`cam-central-desk-1right.png`, `cam-central-desk-3walked.png`). That is the difference a viewer sees first in a square.

**Action:** give each illustrated shop bay a visible interior (a back wall, shelves or counters, warm light, some depth), and drop the shared diagonal streak from shop glass. Where a record or OpenStreetMap gives a shop name, put it on the fascia at a size readable from the kerb. Where no name exists, leave the band plain rather than showing broken or cut text. Do this before anything else on the square.

## Further gaps, largest first

1. **The square's rooflines are uniform and bare.** From Rooftops (`med-square-desk-4rooftops.png`), High Street is lined by huge featureless grey roof slabs with no bulkheads, mechanical units, skylights, chimneys or stepped parapets. At street level (`med-square-desk-3walked.png`, `med-square-desk-0stand.png`) nearly every block is a two-to-three-storey flat box with the same cornice. Cambridge breaks its skyline with penthouses, rooftop boxes, a church spire and rose window, and mixed heights (`cam-central-desk-4rooftops.png`, `cam-central-desk-2left.png`). **Action:** vary parapet height and cornice profile from building to building, and add roof furniture to large flat roofs.
2. **Upper-floor windows repeat one reflection.** On brick commercial and institutional walls (`med-salem-desk-1right.png`, `med-square-desk-1right.png`), every pane carries the same bright diagonal stripe. At a glance this reads as a tiled texture, not glass. Cambridge mixes dark glass, curtains and lit rooms (`cam-norfolk-desk-1right.png`). **Action:** vary glass per window (dark, curtained, lit, reflective) and break the identical streak.
3. **Residential fronts lack small trim.** On the Vine Street duplex (`med-vine-desk-1right.png`), the windows have thin dark casings with no heads or visible sills. The doors are flat blue rectangles with no panels, glass or house number, and the foundation is a plain grey band. Cambridge's Norfolk Street house has pedimented heads, a glazed panelled door, a number plate, a brick foundation and a porch with columns (`cam-norfolk-desk-1right.png`). **Action:** add window heads and sills, panelled or glazed doors, and brick or stone foundations to the residential kit.
4. **Plain walls and windows on far buildings.** Mid-distance commercial and institutional fronts are blank walls with painted window rectangles: the grey block at the end of Playstead Road (`med-westmed-desk-1right.png`) and the brick wall at the left of `med-salem-desk-1right.png`, whose windows reach the ground with no base course and no door in view. **Action:** give every ground floor a base course and at least one door, and give flat walls a texture or bay rhythm.

## Plainly broken or ugly in the second page (this piece)

- **The loading cover stays over the scene after it reports settled (phone).** In `med-square-phone-0stand.png` (third frame of `pair1-phone-commercial-A_then_B.png`), the "Medford Walk" title and "Back to the Medford atlas" link are still printed across the buildings 1.2 s after `medfordWalk.stats().settled` was true. Cambridge's cover is gone by the time its scene stops being busy.
- **Cut and illegible sign text** on High Street (`med-square-desk-1right.png`): a lone "E" on the right fascia and tiny "Ehisuya" text.
- **Identical streak on every pane** (gap 2), most visible at `med-salem-desk-1right.png`.
- I saw no z-fighting, pop-in or floating fronts in these captures. Clicking a front opened a record card ("16 High St", storeys 2, built 1900) and outlined the building in yellow (`med-square-desk-5click.png`). The card labels the height as illustration, as it should.

## Feel (measured, for context)

Measured from the Medford page's own settled flag, or from Cambridge's cover hiding and scene leaving aria-busy, both at 1400×900:

| Place | Time to settle |
| --- | --- |
| Cambridge Central | 2.4 s |
| Medford Square | 2.5 s |
| Norfolk Street | 1.6 to 4.3 s |
| Vine Street | 2.4 s, but 12.4 s on one cold run |
| West Medford | 5.5 s |

On phone, both pages settled in 3.4 to 5.2 s.

Frame time over 4 s of holding W was a 16.7 ms median on both pages. Medford had isolated hitches while walking: 200 ms max on Vine Street (desktop), 67 ms on Vine Street (phone) and 33 ms elsewhere. Cambridge's max was 16.8 ms. These hitches belong to the performance critic, not this piece.

## A/B key

Recorded in the table above: in each row, "A" and "B" give the actual file. Cambridge is the first page; Medford (`med-*`) is the second.
