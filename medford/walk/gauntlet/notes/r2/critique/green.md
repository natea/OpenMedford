# Critique round 2: trees and greenery

Critic: fresh-eyes gauntlet critic. Piece judged: trees and greenery (tree form, leaves, trunks, scale, variety, density along the street, grass, planting).
Pages: first = `http://127.0.0.1:8791/walk.html` (Cambridge), second = `http://127.0.0.1:8791/medford/walk/` (Medford). Inspected 2026-12-27 in headless Chrome (playwright-core, Metal ANGLE), 1400x900 and 390x844 touch.
Screenshots: `/tmp/gauntlet/critique-r2/green/`. Blind pairs: `green/ab/<pair>-A.png` / `-B.png`, key in `green/ab-key.json`. Scripts: `/tmp/gauntlet/critique-r2/scripts/`.

## Verdicts

| Pair (blind A / B) | Which was which | Verdict | Why (greenery only) |
| --- | --- | --- | --- |
| p1 commercial square, desktop, standing | A = second, B = first | **FIRST WINS** | B has a continuous row of full street trees down both sides that closes into a green line at the vanishing point. A has about six small trees scattered along the left, one on the right, and a crown hanging into the top-right corner with no trunk in view. |
| p3 commercial square, desktop, after walking | A = first, B = second | **FIRST WINS** | A: regular rows of trees with trunks, crowns overlapping into a corridor. B: the same handful of young trees with wide gaps between them, and a flat patch of lawn lying on the asphalt in the travel lane that gets bigger as you approach. |
| p6 commercial square, phone, standing | A = first, B = second | **FIRST WINS** | B, the Medford Square opening view on a phone, has no tree in frame at all. A has a few trees down Mass Ave. |
| p2 residential street, desktop, standing | A = second, B = first | **TIE** | B has one fine close street tree: thick trunk, real branching, a tree pit in the sidewalk. A has lawns on both sides and more trees down the street, but its nearest tree is just a crown overhead whose branches run through the house wall. |
| p4 residential street, desktop, after walking (auto-walk, `w2-*-seq*`) | A = second, B = first | **SECOND WINS** | A (Vine St) has grass strips, front lawns and trees on both sides all the way down. B (Norfolk St) is mostly bare once you pass its one big maple. |
| p7 residential street, phone, standing | A = first, B = second | **FIRST WINS (narrow)** | A's close maple, with its trunk and pit, reads as a real street tree. B's trees are all mid-distance blobs. |
| p8 residential street, phone, after walking | A = second, B = first | **SECOND WINS** | A has lawns and several trees. B has a fence and pavement. |
| Extra: other Medford residential places (Hillside, Wellington) | not blind | — | Hillside (`strip-med-hillside.png`) and Wellington (`sbs-med-wellington.png`) are lush, with street trees on both sides. They are as green as anything in the first page. South Medford, Harvard St (`strip-med-south.png`) is almost treeless. |

**Residential overall: TIE, leaning second.** Medford's lawns and grass strips are better than Cambridge's. Cambridge's close trees are better made: upright trunks, pits, branching.
**Commercial overall: FIRST WINS, clearly.**
**OVERALL: FIRST WINS.** On a residential street the second page now matches or beats the first. Its showpiece, the commercial square, is still visibly barer and has a broken lawn on the road. It also has a recurring trunk problem that the first page does not have.

## Biggest remaining gap

**Medford Square looks treeless and hot next to Central Square's green corridor, and the opening view on a phone shows no tree at all.** Standing at the opening view and walking east along High Street:
- you see about 6 to 8 small young trees at irregular spacing, with long bare runs of storefront;
- the right side is almost empty;
- nothing closes into a green line at the vanishing point.

Central Square shows unbroken rows on both sides that merge into a canopy down the avenue. Files:
- `green/ab/p1-square-desk-still-A.png` (Medford) against `-B.png` (Cambridge)
- `green/ab/p3-square-desk-walked-B.png` (Medford) against `-A.png` (Cambridge)
- `green/strip-med-square.png` against `green/strip-cam-central.png`
- `green/med-square-phone-0still.png` (no tree in frame)

What would close it, within the no-invented-record rule:
- Make sure every City inventory tree and lidar crown along High Street is actually drawn at full near detail. Green stats at the square report 19 pits but only a few trees are in view.
- Draw the recorded young trees at a size that reads from 100 ft.
- Choose an opening heading, or a phone framing, that has recorded trees in it.

If the records really hold few trees there, the square has to earn its green through planting that is clearly labelled illustration (planters, tree pits), kept apart from the records.

## Further gaps, in order of size

1. **Trunks lean hard, and branches pass through houses.** Many lidar-placed trees have a trunk tilted 30 to 45 degrees towards the crown, so they look like they are falling. Some crowns sit over roofs with their branches going straight through a wall. Examples:
   - Wellington, the right-hand tree: `green/tap-med-wellington.png`, `green/sbs-med-wellington.png`
   - Medford Square, the middle street tree: `green/crop-med-square-left-trees.png`
   - Vine St, the tree over the house at top right, with branches crossing the siding: `green/crop-med-vine-overhang.png`

   The first page's trees stand upright with their trunks in pits (`green/crop-cam-norfolk-tree.png`).
2. **The trees look like one kind of tree.** Nearly every Medford tree is the same mid-size, rounded, light-green crown on a thin stem (`green/w2-med-vine-seq7.png`, `green/strip-med-hillside.png`). The first page's near trees show a big mature maple with a thick, forked trunk next to smaller ones. Medford needs more spread in age and size: large mature street maples and oaks next to young staked ones. Thick trunks would help most, because trunk diameter is a recorded field.
3. **Clicking a crown opens the house behind it.** Clicking the leaves of a tree in front of a house opens the house's parcel or structure card, not the tree:
   - `green/tap-med-wellington.png`: "Structure on parcel F_768921_2974959"
   - `green/tap-med-wellington-crown-left.png`: "91 THIRD ST · structure"

   Only a click on the thin trunk gives the tree card (`green/tap-med-wellington-trunk.png`). In the first page, clicking a crown gives the tree's species, trunk diameter and ID (`green/tap-cam-norfolk-crown.png`).
4. **Close street trees lack ground detail.** The first page's nearest trees sit in a dark tree pit cut into the sidewalk, which anchors them. Medford trees near the walker mostly stand straight in the lawn or the verge, with no pit, mulch ring or contact shadow that reads at street level. Only Wellington shows a pit, and it is faint. Compare `green/crop-cam-norfolk-tree.png` with `green/w2-med-vine-seq7.png`.

## Plainly broken or ugly in the second page (this piece)

- **A lawn polygon lies flat on the roadway** in Medford Square's eastbound travel lane, just ahead of the opening view. It is a hard-edged irregular green patch on the asphalt and grows as you walk toward it. Files: `green/crop-med-square-grasspatch.png`, `green/w2-med-square-seq5.png`, `green/w2-med-square-seq7.png`, `green/med-square-desktop-0still.png`.
- **Branches pass through house walls** on Vine St: `green/crop-med-vine-overhang.png`.
- **Trunks lean 30 to 45 degrees**, which reads as falling trees: `green/tap-med-wellington.png` (right side) and `green/crop-med-square-left-trees.png`.
- **A crown in the top-right corner of the Medford Square opening view has no visible trunk**, so it reads as growing from the building: `green/crop-med-square-overhang.png`.
- **Clicking a crown opens the wrong record** (item 3 above).

I saw no pop-in of trees during 8 s of auto-walk at any of the four Medford places (`w2-*-seq0..7`).

## Feel measurements (both pages)

| Place | First good frame | Settled | Frame time walking, median / p95 / max |
| --- | --- | --- | --- |
| Medford Square, desktop | 1.9 s | 7.1 s | 16.7 / 16.8 / 16.8 ms |
| Vine St, desktop | 0.9 s | 2.6 s | 16.7 / 16.8 / 99.9 ms (one hitch) |
| Medford Square, phone | 0.7 s | 4.5 s | 16.7 / 16.7 ms |
| Central, desktop | 2.0 s | 2.1 s | 16.7 / 16.7 ms |
| Central, phone | 4.4 s | 4.5 s | 16.7 / 16.8 ms |
| Norfolk, desktop | 2.2 s | 2.3 s | 16.7 / 16.7 ms |

Both pages hold vsync while walking. Medford Square takes 7 s to settle on desktop: the green module reports `wallMs` 2402 at the square against about 220 ms elsewhere. That is the slowest greenery build measured, and it falls on the opening view. Clicking a tree answers in under 1.1 s on both pages.

Raw data: `green/run-all.json`.

## Limits

- The headless Chrome has a GPU, so frame times are capped at the 60 Hz vsync. The p95 numbers don't show headroom.
- The keyboard walk in the first page drifted onto the sidewalk (`cam-norfolk-desktop-2walked-settle.png`). Pairs p4 and p8 therefore also use the auto-walk captures (`w2-cam-norfolk-seq*.png`).
- The blinding is weak because the two pages' interfaces differ. I judged the greenery only.
