# Critique r3: trees and greenery

Critic: fresh eyes, round 3. Piece judged: tree form, leaves, trunks, scale, variety, density along the street, grass, planting.
First page: http://127.0.0.1:8791/walk.html (Cambridge). Second page: http://127.0.0.1:8791/medford/walk/ (Medford).
Taken 2026-12-27, headless Chrome (Metal), 1400x900 and 390x844 (touch, DPR 1). Scripts: /tmp/gauntlet/critique-r3/scripts/ (cap.cjs, cap2.cjs, probe.cjs). Screenshots: /tmp/gauntlet/critique-r3/green/ (raw frames in raw/, blind pairs pairN-*-A/B.png, key in ab-key.txt, zoom crops zoom-*.png).

## Verdict

**Overall: FIRST WINS, narrowly.** Both pages use the same tree generator, so a single near tree looks about the same in each. On a street the second page has good tree-lined stretches and can match or beat the first. The first still wins on two counts. Its ordinary streets read as planted, and its middle distance is free of artefacts. The second shows pale, untextured "ghost" crowns in the middle distance on every street I walked, and on the matched ordinary residential street it is plainly barer.

| Pair (blind A/B, then unmasked) | Picked | Which page | Why |
|---|---|---|---|
| 1 commercial, desktop, standing (pair1-commercial-desktop) | B | FIRST | B has a continuous double row of full street trees down both kerbs, receding cleanly into haze. A has two small trees and a few far crowns. A's square reads as treeless. |
| 2 commercial, desktop, after 9 s of Walk (pair2-commercial-walked) | A | FIRST | A has tree rows on both sides at every depth. B has one staked young tree and, at the end of the street, a cluster of pale grey balls on stalks (zoom-square-far-ghosts.png). |
| 3 commercial, phone (pair3-commercial-phone) | A | FIRST | Same as pair 1 at phone size. B's distance shows a grey blob band behind the signals. |
| 4 residential, desktop, standing: Norfolk St against Vine St (pair4-residential-desktop) | B | FIRST | B has mature street trees overhanging the kerb, with real trunks, branch structure and a canopy over the sidewalk. A (Vine) has three or four small trees set back on lawns, and the street itself is bare. |
| 5 residential, desktop, after Walk (pair5-residential-walked) | B | SECOND | A (Norfolk, after walking) is mostly walls with a few trees at the far end. B (Vine) has small trees on both sides and lawns. Neither is good. B is greener. |
| 6 residential, phone (pair6-residential-phone) | A | FIRST | A has a full canopy over the right sidewalk and a tree row to the vanishing point. B's trees are thumbnail-sized and few. |
| 7 tree-rich street, desktop: Norfolk St against Winthrop St (pair7-treed-residential-desktop) | B | SECOND | B (Winthrop) has a deep, varied, layered canopy: large near crowns, mid trees, shrubs on lawn edges. It is better than anything on Norfolk. Its far end, though, shows grey dome crowns (pair9). |
| 8 tree-rich street, phone (pair8-treed-residential-phone) | B | SECOND | B has more and larger trees and lawn. Far crowns are again pale domes, less visible at phone size. |
| 9 distance crop (pair9-distance-crop) | A | FIRST | B's far trees are smooth, pale green-grey domes with no leaf texture and no trunks. They stand right behind detailed houses, as big as the near trees, and read as hills or fog balloons. A's distance fades without artefacts. |

By pair: FIRST 5, SECOND 3. Commercial: FIRST WINS. Matched ordinary residential street: FIRST WINS (2 of 3). Tree-rich Medford streets against Norfolk: SECOND WINS. Distance: FIRST WINS.

Feel (Medford against Cambridge, desktop and phone): settle time about 3.0 to 4.4 s against 3.0 to 4.0 s. While walking, median frame is 16.7 ms on both, p95 16.8 ms on both. On Winthrop the second page had one 83 ms frame on desktop during a 9 s walk, and Vine phone and Grove phone had 50 ms frames. The first page had none over 33 ms. I saw no visible pop-in of near trees while walking at 1x. A tap on a tree crown opens a tree card (raw/tap-tree_-5304_9_2527_8_134.png).

## Biggest remaining gap

**The middle-distance tree crowns are untextured pale domes ("ghost trees"), and they start too close.** Past the near trees, every view on the second page shows smooth grey-green spheres and lollipops. They have no leaf breakup, no visible trunk, and the haze tint makes them lighter than the sky-lit houses in front of them. Some sit only a block away, directly behind fully detailed houses. They are as large as or larger than the near trees, so they read as hills, fog balls or placeholder geometry, not as trees further down the street. The first page never shows this: its trees fade into haze with the same leafy texture.

- Seen in: zoom-winthrop-far.png, zoom-winthrop-farright.png (a big pale dome right behind a house on Winthrop St), zoom-square-far-ghosts.png (grey balls on stalks at the end of High Street, Medford Square), raw/w-med-square-p-0start.png (phone), raw/w-med-winthrop-d-1walking.png (right edge), pair9-distance-crop-B.png.
- What would close it: the far crowns need the same leaf-card look (texture, darker underside, broken silhouette) and the same light as the near crowns, plus a visible trunk. Or the textured crown band needs to reach far enough that the simple crowns appear only where they are a few pixels tall. Their haze should match the house walls at the same distance, not run lighter.

## Further gaps, in order of size

1. **The ordinary residential street (Vine St) and Medford Square read as nearly treeless.** The matched pairs (pair4, pair6, pair1, pair3) lose on density along the kerb. On Vine the visible trees are small, set back on lawns, and spaced so the street reads as bare grass and asphalt. The README says the square's sparseness is the record, and I accept that no tree should be invented as a record. But Vine has 85 near trees loaded (green stats) and almost none read from the street. Most are back-lot lidar crowns hidden behind houses. What would help, within the rules: make the back-lot canopy visible above and between roofs, as it is in life (crowns over the roofline, gaps between houses), so the street does not look clear-cut. Files: pair4-residential-desktop-A.png, raw/w-med-vine-d-1walking.png, raw/w-med-vine-p-0start.png.
2. **Lawns are one flat dark-green carpet.** Front yards on Vine and Winthrop are uniform mid-dark green from the sidewalk to the house, with no edging and no foundation shrubs at the houses (Vine reports shrubs: 0). The grass texture is invisible beyond about 30 ft. It reads as a painted mat, especially in raw/med-vine-d-2right.png, where a large flat green field runs under the house. The first page shows less lawn, but its small grass strips and planted pits look tended. Add tonal variation, mown edges along walks and drives, and foundation planting against houses on residential lots.
3. **Mulch pits read as large brown slabs.** The pit under the staked young tree on Vine St is a long, flat, dark-brown rectangle cut across the grass strip, much longer than the tree needs (zoom-vine-mulch-pit.png, raw/w-med-vine-d-2stopped.png). It looks like a hole or a dirt bed. Size the pit to the tree (about 4x6 ft for a young street tree) and give it an edge.
4. **Stretched near crowns show smeared leaf cards at the edges.** Where `fit` stretches a generated crown to the lidar height and width, the outer leaf cards elongate into streaks (zoom-winthrop-near.png, the right edge of the large near crown). The first page's crowns keep crisp, round leaf clusters at the same distance. Rescale the leaf cards uniformly, or add cards rather than stretch them.

## Plainly broken or ugly in the second page (this piece)

- **The tree card contradicts itself.** A tap on a lidar crown on Winthrop St opened a card titled "Oak, Black", whose body says "Not in the City tree inventory. Illustration: the species is unknown". The title presents a species as if recorded while the text says none is. Either the title comes from the wrong tree or a lidar tree has picked up a species label. Screenshot: raw/tap-tree_-5304_9_2527_8_134.png (tap at 470,280 on #-5304.9,2527.8,134).
- Ghost far crowns (above): the most visible ugliness, on every street.
- One 83 ms frame while walking Winthrop at 1x on desktop (log2 output). Not visible as a stall in the frames I took, but the first page had none.

## Not verified

- No real GPU phone; phone numbers are headless Chrome at 390x844 on this Mac.
- Headless frame timing is vsync-capped at 60 Hz, so equal medians say little about headroom.
- I did not check species correctness against the City inventory, or whether Vine's back-lot crowns are correctly hidden by houses.
