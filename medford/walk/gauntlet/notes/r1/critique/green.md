# Critique r1: trees and greenery

Judge: fresh-eyes critic. Pages driven 2026-12-27 in headless Chrome (playwright-core, GPU on) at http://127.0.0.1:8791/.
First = Cambridge walk (`walk.html`). Second = Medford Walk (`medford/walk/`).
Screenshots: `/tmp/gauntlet/critique-r1/green/` (raw), `green/ab/` (blind A/B contact sheets and `key.json`), `green/seq/` (4x walking sequences).
Scripts: `/tmp/gauntlet/critique-r1/tools/`.

## Verdicts

Each sheet holds four frames: start, turned toward the sidewalk, after 5 s of walking forward, and settled 3 s later. A and B were assigned at random (seed 7) and judged before I opened `key.json`.

| Pair | A | B | Better | Verdict | Why |
| --- | --- | --- | --- | --- | --- |
| p1 commercial, desktop | Cambridge Central Sq | Medford Square | A | FIRST WINS | A has rows of full, round street-tree crowns on both sides of the avenue that run all the way into the haze. B has three or four trees on one grass wedge. Their crowns are sparse and ragged, sit on 20 ft of bare trunk, and show a lot of sky through them. Nothing lines the sidewalks. |
| p2 commercial, desktop | Cambridge Central Sq | Salem Street shops | A | FIRST WINS | B has a few separate saplings: thin sticks topped by a single puff, one standing at the kerb edge against a brick wall. There is a park with trees in the distance, but no street canopy. |
| p3 residential, desktop | Medford Vine St | Cambridge Norfolk St | B | FIRST WINS | A shows no tree in any of the four frames. A 360° check from the same point shows one tree far off. B has a big red maple in a pit over the sidewalk and trees down the street. |
| p4 commercial, phone | Cambridge Central Sq | Medford Square | A | FIRST WINS (narrow) | On a phone, Medford's wedge trees fill the tall frame and read better than they do on desktop. Cambridge still has continuous rows on both sides. |
| p5 residential, phone | Medford Vine St | Cambridge Norfolk St | B | FIRST WINS | Same as p3: A is a bare street of lawns and houses. |
| (unmatched check) West Medford, Playstead Rd | | | | near TIE | Where City records are dense, the Medford row of street trees on one side looks about as good as Cambridge's (`med-westmed-d-0start.png`). |

**Overall: FIRST WINS.**

The tree models are the same kind at close range, because the second page uses the first page's generator. What loses for the second page is where trees appear, how many there are, and the crown form.

Feel was the same on both pages, so it does not decide anything here. Measured values:

- Settled frame time: 16.7 ms median on both (`green/run-all.json`).
- Walking at 1x: 16.7 ms median and p95 on both.
- Walking at 4x with screenshots running: p99 of 117 to 183 ms on both, caused by the screenshots themselves.
- Time to settle: Medford 3.6 to 8.4 s; Cambridge 3.6 to 7.1 s.
- No tree pop-in in the 4x walking sequences on either page (`green/ab/seq-*.png`).
- A tap on a Medford tree opens its City record with the species, diameter, and an illustration note (`med-square-d-tap-tree.png`). That matches Cambridge's tooltip (`cam-norfolk-d-tap-tree.png`).

## Biggest gap

**Ordinary residential streets in Medford have no trees.**

Walking about 600 ft down Vine Street at 4x passes 15 frames with no tree at all. The 16th frame shows a single sapling at a corner. You get grass, siding and sky. Norfolk St in Cambridge, the matched street, sits under a canopy.

The cause is visible in the data. The only trees drawn are City street-tree records. The nearest records to the Vine St point are 130 ft or more away, on Salem St. The page reports 48 trees "near" and 0 "distant" there.

To fix it without inventing records:

- Plant illustrated trees, labelled as such, on private lots: front and back yards on the parcel lawns, set back from the outlines. Use a mix of species and sizes, at a density like a real inner-suburb block. That means roughly one or two large trees visible per lot frontage, with crowns that reach over the roofs.
- Give them their own legend label and a tap text such as "illustration: no tree record". Keep them visibly apart from record trees, so nothing reads as a record.

Screens:

- `green/med-vine-d-0start.png` … `-3settled.png`
- `green/med-vine-pano-h0/h90/h180/h270.png` (360° from one point)
- `green/ab/seq-med-vine.png`, `green/ab/vine-pop.png`
- Against: `green/cam-norfolk-d-0start.png`, `green/ab/p3-residential-desktop-*.png`, `green/ab/p5-residential-phone-*.png`

## Further gaps, largest first

1. **Crowns are leggy and sparse, and don't match the species they name.**
   - What you see: Medford trees carry a clear trunk of about 15 to 20 ft, topped by ragged, windswept clumps of leaf cards with sky showing through.
   - Example: the tree in the square that opens as "Pear, Callery … crown follows a spire habit" is drawn as an open, flat-topped crown on a tall bare pole. A 14 in Callery pear is dense and upright-oval and branches low.
   - Cambridge's crowns start lower and read as solid rounded masses.
   - Fix: lower the crown base for street-sized trees, fill the crown, and make the habit visibly differ between species.
   - Screens: `green/med-square-d-0start.png`, `med-square-d-2walked.png`, `med-square-d-tap-tree.png` vs `cam-norfolk-d-0start.png`, `cam-central-d-0start.png`.
2. **No canopy in the distance, and no row along the commercial streets.**
   - What you see: trees stop at the 520 ft budget, and Medford Square and Salem St have no continuous sidewalk rows. Down Mass Ave in Cambridge, crowns run on both sides to the vanishing point and give the street its depth.
   - In Medford, the distant skyline boxes and terrain appear with no green between them. In West Medford the one-sided row ends after about six trees.
   - Fix: add a cheap far-tree layer (crown cards or impostors) for record trees beyond 520 ft. Add illustrated, labelled distant yard trees so the hills and blocks are not bare.
   - Screens: `green/med-square-d-0start.png`, `med-westmed-d-0start.png`, `med-salem-d-0start.png` vs `cam-central-d-0start.png`.
3. **Young trees look like sticks with a puff on top.**
   - What you see: on Salem St, saplings are a pencil-thin trunk with one small leaf ball. One stands at the kerb edge, pressed visually against a three-storey brick wall.
   - Fix: give them a stake or a tree-pit grate and a fuller small crown, or bias new plantings to a believable 15 to 20 ft size.
   - Screens: `green/med-salem-d-1side.png`, `green/ab/vine-pop.png` (right frame).
4. **The lawns are bare turf: no shrubs, hedges or beds.**
   - What you see: residential lots are a flat, even green carpet from the sidewalk to the clapboard, with nothing at foundations, fences or lot lines.
   - Norfolk St has fences and small planted verges.
   - Fix: add foundation shrubs, hedges along lot lines and a few beds (illustration, labelled), and break up the even grass tone.
   - Screens: `green/med-vine-pano-h180.png`, `med-vine-pano-h270.png`, `med-vine-d-1side.png`.

## Plainly broken or ugly in the second page (this piece)

- **Thin trunks are easy to tap through.** Two of seven taps aimed at tree pixels in Medford Square selected the building behind instead of the tree, at (633,470) and (826,500) on a 1400x900 view (`green/tools/tap2.cjs` output). Crown taps all hit the tree. This is minor, but a tap on a trunk should return the tree.
- **No other faults seen in this piece.** I saw no z-fighting, floating trees, or pop-in in the walking sequences. One thing outside this piece, noted for the builder who owns it: parked cars render semi-transparent in West Medford (`med-westmed-d-0start.png`).

## Not verified

- I did not test other times of day or light looks on either page, or autumn foliage.
- Frame times are from headless Chrome on this Mac with GPU flags, not a real phone.
