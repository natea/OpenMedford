# Ground and street section: critique round 3

Critic: fresh eyes, ground and street section only (road, sidewalk, kerb, driveway, crosswalk and paint, paving, gutters, lawns, water, ground to the horizon).
Pages: http://127.0.0.1:8791/walk.html (first) and http://127.0.0.1:8791/medford/walk/ (second), Illustrated mode, headless Chrome (playwright-core, Metal ANGLE), 1400x900 and 390x844 touch.
Screenshots: `/tmp/gauntlet/critique-r3/ground/`. Blind pairs: `ground/ab/pairN-A.png` / `pairN-B.png`, key in `ground/ab/key.txt`. Script: `/tmp/gauntlet/critique-r3/scripts/shots.cjs`.

## Verdicts

| Pair | What | A / B (revealed) | Verdict | Why |
| --- | --- | --- | --- | --- |
| 1 | Commercial, standing, desktop | A = Medford Square, B = Central Sq | **FIRST WINS** | B's junction is a full paint story: bold ladder crosswalks across every leg, green bike lanes, lane arrows, hatched median. A's High Street is one large cracked asphalt field with a double yellow and nothing else in the near 100 ft; the junction ahead shows only faint thin dashes. |
| 2 | Commercial, after walking 6 s | A = Central, B = Medford | **FIRST WINS** | A: lane arrows, hatched median island, bike lane, brick sidewalk band; the road reads as engineered. B: parking ticks and double yellow; better than standing, but sparse. |
| 3 | Commercial, look straight down | A = Central, B = Medford | **SECOND WINS** (narrow) | B's asphalt has worn, chipped yellow paint, cracks and a soft tree shadow; it reads as a real road. A is clean, uniform and a little sterile. B is marred by a sawtooth jog in one yellow line (see broken list). |
| 4 | Commercial, phone | A = Medford, B = Central | **FIRST WINS** | Same as pair 1 at phone size: B's crosswalk and bike-lane paint fill the lower half with structure; A's lower half is bare cracked asphalt. |
| 5 | Residential, standing, desktop | A = Norfolk St, B = Vine St | **TIE** | Both good. B: clean raised kerb, concrete flags with joints, grass verges, overhead wires; A: brick and concrete walk patches, tree pits with soil, driveway apron, a crosswalk at the far corner. B's kerb shows stepped blocks on the slope; A has more material variety. |
| 6 | Residential, look down | A = Vine, B = Norfolk | **TIE** | Near-identical asphalt and crack treatment. |
| 7 | Residential, after walking 8 s | A = Vine, B = Norfolk | **FIRST WINS** | B: brick sidewalk, granite kerb with a cut, soil tree pit, picket fence, zebra crossing ahead; the sidewalk zone changes as you walk. A: the same concrete strip and grass verge for the whole block, and the paved driveway at right stops at the lawn; the kerb and walk run unbroken across it. (Walking with W in the first page walked into a house wall on one run, `cam-norfolk-desktop-walked-settled.png`; that is a first-page fault, not counted here.) |
| 8 | Residential, phone | A = Norfolk, B = Vine | **TIE** | Both read well at phone size. |

Other places seen (no first-page match): Salem Street (`med-salem-*`) has a proper zebra crossing and kerb flares, and the Fells hills close the horizon in haze, which is good. Wellington (`med-wellington-desktop-stand.png`) is a good residential street; again its driveways stop at the sidewalk. West Medford (`med-westmed-desktop-stand.png`) opens facing a wall across a parking lot, so the first view of that place is mostly blank asphalt.

Feel: both run at vsync (median frame 16.7 ms, p95 16.7 to 16.8 ms) standing and while walking, at both sizes. The second page settled in 3.0 to 5.5 s against 3.0 to 3.5 s for the first. Its worst frame while walking was 33 ms; the first page had one 183 ms hitch on Central. No pop-in on the ground was visible in the walked frames.

**Overall: FIRST WINS.** Residential streets are now at par. Commercial ground still loses clearly: the first page's junctions read as busy, painted city intersections, and the second page's read as empty asphalt.

## Biggest remaining gap

**At commercial junctions and on main streets, the road paint is too sparse and too faint.** In Medford Square (High Street) and Salem Street, the 100 ft in front of the walker is cracked asphalt with a double yellow and nothing else. Crosswalks at the junction are thin dashed lines that disappear beyond about 150 ft (`med-square-desktop-stand.png`, `med-square-phone-stand.png`, `ab/pair1-A.png`, `ab/pair4-A.png`). The first page gives every leg of its junction wide, high-contrast continental crosswalks, stop bars, lane arrows and lane lines (`cam-central-desktop-stand.png`, `cam-central-desktop-walked-settled.png`).

What to do: where City or OSM data maps a crossing at a signalised or commercial junction, draw it as a wide (8 to 10 ft), bright, high-contrast ladder or continental crossing that reads at 200 ft, with a stop bar before it. On main streets, add lane edge lines, and lane arrows at the approaches to signals. Label all of it as illustration where no record gives it. Judge it by `#medford-square` on a phone: the lower half of the screen should show paint structure, not bare asphalt.

## Further gaps, largest first

1. **Driveways don't connect to the road.** A paved driveway ends at the lawn, and the concrete walk and full-height kerb run straight across it with no apron and no kerb drop (`zoom-med-vine-kerb-driveway.png`, `med-vine-desktop-walked-settled.png`, `med-wellington-desktop-stand.png` left). On every residential block this reads as cars being walled in. The first page draws aprons and kerb cuts (`cam-norfolk-desktop-stand.png`, right).
2. **The sidewalk is one material everywhere.** Residential walks are uniform concrete flags, and commercial walks have one red band. There are no tree pits around street trees on the walk, no brick sections and no granite kerb tone (`med-vine-*`, `med-wellington-*`, against `cam-norfolk-j-desktop-walked-settled.png`). Trees in Medford stand in a mulch ring in the lawn, never in a pit in the walk.
3. **A dark asphalt strip lies between the sidewalk and the shop fronts on High Street.** On the shop side of Medford Square, behind the walk, a dark grey road-coloured band runs along the storefronts, so the walk looks like a median with a trench behind it (`zoom-med-square-rightwalk.png`, right side of `med-square-desktop-stand.png`). The walk should run to the building line, or the strip should be paving.
4. **Kerbs step on slopes.** On Vine Street the kerb is a run of level blocks, each set at its own height, so a slope shows a visible staircase of step faces (`zoom-med-vine-kerb-driveway.png`, `med-vine-desktop-stand.png` right). The kerb top should follow the grade.

## Plainly broken or ugly in the second page (this piece)

- **Sawtooth in the double yellow centre line**: looking down at the opening of Medford Square, one of the two yellow lines jogs sideways in a sharp notch partway along, and a stray yellow segment sits apart from the pair (`med-square-desktop-down.png`, `ab/pair3-B.png`, `zoom-med-square-centreline-step.png`).
- **Dark trench strip** between the walk and the shop fronts on High Street (gap 3 above).
- **Stepped kerb** on sloped residential streets (gap 4 above).
- **West Medford opening view** faces a blank wall across a parking lot, so the ground there is an empty asphalt field (`med-westmed-desktop-stand.png`). This is about placement, not paving, but it is the first impression of that place's ground.
- No z-fighting, flicker or ground pop-in was seen in any captured frame. The UI over the ground stays readable at both sizes.
