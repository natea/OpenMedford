# Critique r4: trees and greenery

Critic: a fresh-eyes pass, 2026-12-27. The two walks ran from http://127.0.0.1:8791/ in headless Chrome (playwright-core, Metal GPU). Screenshots are in `/tmp/gauntlet/critique-r4/green/`. The raw frames are in `green/raw/`, the blind pairs are `pN-*-A.png` / `pN-*-B.png` with stacked `pN-*-AB.png`, and the key is `green/ab-key.json`. The capture script is `green/scripts/shoot.cjs`, with jobs in `jobs1-3.json` and the per-shot log in `raw/log.jsonl`.

First walk = Cambridge (`walk.html#street=central`, Norfolk St `#point=4338,-1581`). Second walk = Medford (`medford/walk/`: Medford Square, Vine St, West Medford, Salem St, Wellington).

## Verdicts

Each pair was judged blind, then unblinded with `ab-key.json`.

| Pair | Kind of place, view | Better (blind) | Which was which | Verdict |
| --- | --- | --- | --- | --- |
| p1 | Commercial square, standing, desktop | B | A=Medford Sq, B=Central | FIRST WINS |
| p2 | Commercial square, turned 90°, desktop | B | A=Medford, B=Central | FIRST WINS |
| p7 | Commercial square, standing, phone | A | A=Central, B=Medford | FIRST WINS |
| p10 | Commercial square, after walking 8 s, desktop | A | A=Central, B=Medford | FIRST WINS |
| p13 | Commercial square, Rooftops (distance) | B | A=Central, B=Medford | SECOND WINS |
| p4 | Residential street, standing, desktop | B | A=Vine, B=Norfolk | FIRST WINS (narrowly) |
| p8 | Residential street, standing, phone | B | A=Vine, B=Norfolk | FIRST WINS |
| p5 / p9 | Residential, turned to face the houses | Medford | p5 B=Vine, p9 A=Vine | SECOND WINS |
| p11 | Residential, after walking 4 s, desktop | B | A=Norfolk, B=Vine | SECOND WINS (narrowly) |
| p12 / p6 | Residential, after walking 8 s | Vine (Norfolk walked into a wall) | p12 A=Vine | not a fair pair, no verdict |
| p14 | Residential, Rooftops (distance) | A | A=Vine, B=Norfolk | SECOND WINS |

**Commercial square: FIRST WINS, clearly.** **Ordinary residential street: TIE.** At eye level along the street Cambridge's canopy wins. Medford wins on lawns, front-yard planting and the view from above.

**Overall for trees and greenery: FIRST WINS.** Most of the walk is spent at eye level looking down the street, and the owner's bar is set by Central Square. From there, the first walk has a continuous double row of full, mature street trees that frame the avenue. The second walk's square has two small trees in the far distance.

Medford's real advantages:
- Lawns and grass verges.
- Foundation shrubs by porches (`p5-resi-turn-desktop-B.png`, `p9-resi-turn-phone-A.png`).
- Staked young trees in cut tree pits at Wellington (`m-wl.png`).
- A green, wooded town and riverbanks from Rooftops (`p13-*-B.png`, `p14-*-A.png`). Cambridge hides its trees in Rooftops.
- Tapping a Medford tree opens an honest card ("Tree crown (species not recorded)", lidar top 20 ft, crown 26 ft, illustrated habit; `taps.png`).

None of these outweigh the eye-level street.

## Biggest remaining gap

**Medford Square has no street-tree canopy at eye level. High Street reads as a bare, treeless corridor where Central Square reads as a tree-lined avenue.**

What is visible:
- Standing at the Medford Square opening view (`p1-square-desktop-A.png`), the only trees are two small crowns about 300 ft away at the end of the street.
- After walking 8 s up High Street (`p10-square-fwd8-desktop-B.png`) there is one thin young tree on the left sidewalk and none on the right.
- On phone (`p7-square-phone-B.png`) the frame has no tree nearer than the far block.
- The Cambridge frames (`p1-*-B`, `p10-*-A`, `p7-*-A`) show 10 to 15 crowns per side, overlapping into a continuous green band at second-storey height, with near trees cutting the sky at the top of the frame.

The Rooftops view (`p13-square-roof-desktop-B.png`) shows the cause. Plenty of trees stand in the blocks around the square, but almost none line High Street's sidewalks.

To act on it:
- Fill the commercial frontage of Medford Square, High Street and Salem Street with sidewalk street trees at a regular spacing.
- Use larger, mature crowns that reach second-storey height and overhang the sidewalk.
- Mark them as illustration where no City or lidar record places a tree. Use real recorded positions wherever they exist.

Success looks like this: from the opening camera, a row of crowns frames both sides of the street into the distance and closes the gap in the sky above the kerb.

## Further gaps, largest first

1. **Medford's residential trees are too small and too sparse to form a canopy.**
   - On Vine St (`p4-resi-desktop-A.png`, `p8-resi-phone-A.png`, `p12-resi-fwd8-desktop-A.png`) the street trees are small rounded crowns roughly the height of a first-floor window. They stand one per several lots, and none overhang the roadway.
   - On Norfolk St (`p4-*-B`, `p8-*-B`) mature trees rise past the third storey, and their crowns lean over the sidewalk and into the frame.
   - Medford's lidar-sized crowns (the tapped Wellington tree is 20 ft tall) read as saplings next to 2.5-storey houses.
   - The leaf-off lidar flights probably under-read crown size. Scale the illustrated crown up toward a mature habit where the record allows, and add verge trees between the recorded ones.
2. **Crown and trunk proportions look wrong on some young trees.** In the Wellington turned view (`m-wl.png`, lower frame) a staked sapling in a fresh pit carries a broad, full crown almost as wide as the house bay behind it. The trunk is a thin stick with a stake, while the crown is a mature tree's. Pick one: either a smaller crown for staked trees, or drop the stake and thicken the trunk.
3. **Grass patches sit on paving with hard, square edges.** At West Medford, Playstead Road (`m-ws.png` upper frame, `m-wr.png` upper frame), a rectangle and a wedge of bright lawn lie flat on the asphalt beside the building and around a lamp post. There is no kerb, edging or worn margin, so they read as a texture decal rather than a planted strip.
4. **There is little understorey or variety in commercial areas.** Cambridge Central has raised planting beds, grass medians and planters visible from Rooftops (`p13-*-A`). Medford's square has none at street level. Medford has only one or two crown types in view, while Cambridge mixes broader and taller crowns. At minimum, add sidewalk planters or tree-pit planting on High Street and Salem Street.

## Plainly broken or ugly in the second walk (this piece)

- The flat grass decals on asphalt at West Medford (`m-ws.png`, `m-wr.png`) look misplaced (gap 3 above).
- On Wellington, a sapling-on-a-stake carries a mature crown (gap 2 above).
- I saw no tree z-fighting, floating trunks or trees standing in the roadway in any frame. Trees did not visibly pop in during 3 to 8 s walks, though headless capture at 60 Hz would not catch subtle fade-ins.

## Feel (measured)

- **Time to a settled scene:** Medford 3.4 to 10.7 s (the first cold load of Medford Square was 10.7 s; repeat loads 3.6 to 6.9 s). Cambridge 2.8 to 7.5 s.
- **Frame time while walking (rAF):** both walks hold a 16.7 ms median and 16.7 to 16.8 ms p95.
  - Medford shows single long frames of 33 ms on Vine, West Medford, Salem and the Square.
  - On phone at Vine St there was one 83 ms hitch.
  - Cambridge's max frame was 16.8 ms in every run.
  - Other critics were driving Chrome on the same machine at the same time, so treat the single spikes as indicative.
- **Tap or click on a tree:** Medford opens a tree card (crown height and spread from lidar, flight dates, "not in the City tree inventory", habit illustrated). In Cambridge my click near a tree selected the building behind it. For tree information, the second walk is better.
- **Movement:** W walks along the camera heading in both walks. Both let the camera walk into buildings (Medford onto a porch in `p6-*-A`, Cambridge into a wall in `p12-*-B`). Not a greenery defect.

## Not verified

- I checked only the Spring mist light. Other seasons or times of day may change foliage colour.
- I took no screenshots in Geometry mode.
- I did not compare Salem Street at matched views against a second Cambridge commercial street. The one Salem frame (`m-ws.png` lower) shows a few small trees and no continuous row, which agrees with the main gap.
