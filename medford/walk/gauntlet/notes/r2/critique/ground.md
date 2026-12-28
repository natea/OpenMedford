# Critique r2: ground and street section

Critic: fresh eyes, local machine, 2026-12-27. Pages tested: http://127.0.0.1:8791/walk.html (first, Cambridge) and http://127.0.0.1:8791/medford/walk/ (second, Medford). I used headless Chrome (playwright-core, `--use-angle=metal`) at 1400x900 and at 390x844 with touch. My scripts are in `/tmp/gauntlet/critique-r2/scripts/` and my screenshots are in `/tmp/gauntlet/critique-r2/ground/`.

## Verdicts

| Matched pair | Desktop | Phone | Pair verdict |
| --- | --- | --- | --- |
| Commercial square: Central Square, Mass Ave (`#street=central`) vs Medford Square, High Street (`#medford-square`) | FIRST WINS | FIRST WINS | **FIRST WINS** |
| Residential street: Norfolk St (`#point=4338,-1581`) vs Vine Street (`#1032.2,197.1,169`) | TIE at standing distance, FIRST up close | TIE | **TIE** |
| Close-up of the asphalt (looking down after a drag or swipe) | FIRST WINS (residential), SECOND slightly (commercial paint wear) | same | **FIRST WINS** narrowly |
| After walking, and at distance down the street | FIRST WINS (square), TIE (residential) | same | **FIRST WINS** |

**Overall for this piece: FIRST WINS.** The residential ground is now level with the first city. The commercial ground, which is what people see first, is clearly worse.

### A/B record

Pairs are in `ground/pairs/`. The key is in `ground/pairs/key.json`. The two pages carry different UI chrome (Atlas/Views/Race against Medford/Places), so after the first look the blinding was only nominal. I judged the road surface, not the chrome.

- `square-desktop-1still`: A = Cambridge, B = Medford. Picked **A**. A has zebra crosswalks, green bike lanes, lane dashes, stop bars, brick sidewalks and crisp dark asphalt. B's asphalt is pale and glossy, a grass patch sits in the travel lane, and the junction has no crosswalk on its near legs.
- `square-desktop-2lookdrag`: A = Cambridge, B = Medford. Close up, **B** has the better wear: cracks and chipped yellow paint. But B's left yellow line tapers to a needle point at bottom left (`crop-med-square-yellowspike.png`). Close-up texture alone goes slightly to B. Close-up overall is a tie.
- `square-desktop-4walkedfar`: A = Medford, B = Cambridge. Picked **B**. A shows a wide, washed-out grey plane with parking T-marks and a bare junction. B has a hatched median, crosswalks across every leg and a bike lane.
- `square-phone-1still`: A = Cambridge, B = Medford. Picked **A**. In B, the bottom third of the phone screen is near-white glare on the asphalt. The road edge and sidewalk barely separate from it.
- `resid-desktop-1still`: A = Medford, B = Norfolk. Even. A has jointed concrete sidewalks, a kerb, grass verges, lawns and a power-line street, and it reads well. B has cracked asphalt, a crosswalk at the far junction, tree pits and a brick strip.
- `resid-desktop-2lookdrag`: A = Medford, B = Cambridge. Picked **B**. A's asphalt is a soft, blotchy, low-detail texture. B has crisp aggregate and sealed cracks.
- `resid-desktop-4walkedfar`: A = Cambridge, B = Medford. Cambridge walked into a house from its point start, so I compared `cam-norfolk-desktop-3walked.png` instead. Even: Cambridge varies brick and concrete sidewalks and paints a crosswalk, while Medford stays consistent for a whole block.
- `resid-phone-1still`: A = Medford, B = Cambridge. Even.

### Feel (measured)

| | Cambridge Central | Medford Square | Cambridge Norfolk | Medford Vine |
| --- | --- | --- | --- | --- |
| First canvas, desktop | 0.56 s | 0.45 s | 0.56 s | 0.33 s |
| Settled, desktop | 3.2 s | **8.8 s** | 3.2 s | 4.0 s |
| Settled, phone | 3.3 s | 4.7 s | 2.7 s | 2.8 s |
| Frame time idle / walking (median, p95) | 16.7 / 16.7 ms | 16.7 / 16.7 ms | 16.7 / 16.7 ms | 16.7 / 16.7 ms |

Both pages hold the 60 Hz cap while walking with the arrow key in headless Chrome, so frame time does not separate them. The Medford opening square takes almost three times as long to settle on desktop. A click on the road in Medford opens a "Ground" panel with the point, its ground height and the parcel/ROW. That is useful, but it is not a surface improvement. I saw no ground pop-in in the 2-second walking bursts (`ground/burst/*-sheet.png`).

## Biggest remaining gap

**Medford's commercial streets read as a pale, glossy, unmarked slab, not a painted street.** On High Street and through Medford Square:

1. A specular sun sheen washes the asphalt to silver-grey, and to near-white in the foreground on phone. The sidewalks, the kerb and the road stop separating in tone.
2. The junctions are missing most of the paint a commercial square has: crosswalks on every leg, stop bars, lane lines, edge lines, turn arrows. The square at the end of High Street is a wide empty grey field. The double-yellow line stops dead in the middle of the junction as a short floating stub.

In the first city, every leg of the same kind of place is striped, and the dark, matte asphalt makes the paint pop.

To fix: cut the road's specular/sheen until asphalt stays darker than the concrete sidewalk under the default sun, on both desktop and phone. At signalised and commercial junctions, paint a crosswalk on every leg with a stop bar behind it, and carry lane lines up to the stop bar rather than into the box. Then re-shoot `#medford-square` on desktop and phone.

Files that show it:
- `ground/med-square-desktop-1still.png`, `ground/med-square-phone-1still.png` (glare, bare near-side legs)
- `ground/med-square-junction-glare.png` and `ground/crop-med-square-junction-stub.png` (empty square, floating yellow stub)
- `ground/burst/med-square-long-sheet.png` (16 s walk: the plane never gets its paint)
- Against `ground/cam-central-desktop-1still.png` and `ground/cam-central-desktop-4walkedfar.png`

## Further gaps, largest first

1. **Grass patches drawn on the travel lanes.** Jagged, flush lawn polygons sit on the asphalt in the middle of High Street and on Main Street, with no kerb and no raised island. Cars drive over them. Either give them a kerb and raise them as real islands, or drop them where they overlap the carriageway. Files: `ground/crop-med-square-grassblob.png`, `ground/crop-med-main-grass-in-lanes.png`, `ground/med-mystic-water-main-st.png`.
2. **The Mystic River is a flat, opaque teal floor at sidewalk height.** It has no bank, wall or railing, and no sheen or reflection. The sidewalk runs straight into it, so it reads like a flooded plaza. The water needs to sit visibly below the edge and get some sky reflection or ripple. File: `ground/med-mystic-water-main-st.png` (`#-1600,-600,0`).
3. **Close-up asphalt is soft and blotchy next to the first city's crisp aggregate and crack sealing.** Look down on Vine Street and the surface looks like a low-resolution smear. File pair: `ground/pairs/resid-desktop-2lookdrag-A.png` (Medford) and `-B.png` (Cambridge).
4. **Paint geometry glitches at joins.** A yellow line narrows to a needle where segments meet (`ground/crop-med-square-yellowspike.png`). Stray, unconnected white dashes float across the wide Oakland Street/Salem Street junction (`ground/med-salem-desktop-4walkedfar.png`).

## Plainly broken or ugly in the second page (this piece)

- Lawn polygons on the carriageway (above). These are the most visible defect after the glare.
- A raised, bright-white slab and a tilted ramp sit on a Vine Street lawn with nothing on top. They look like a foundation with its house missing: `ground/crop-med-vine-raised-slab.png` (from `ground/burst/med-vine-long-11.png`).
- A double-yellow stub floats in the middle of the Medford Square junction: `ground/crop-med-square-junction-stub.png`.
- A needle-tipped yellow line at a segment join: `ground/crop-med-square-yellowspike.png`.
- Flat water flush with the sidewalk at the Mystic.
- Medford Square takes 8.8 s to settle on desktop, against 3.2 s for the first city.

## What is now good in the second page

Residential sidewalks have jointed concrete, a visible kerb, grass verges, lawns and driveways, and they stay consistent along a whole block (`ground/burst/med-vine-long-sheet.png`, `ground/burst/med-wellington-long-sheet.png`). Wellington paints crosswalks at its junctions. The cracks and worn paint on High Street are nicer up close than the first city's clean lines. The distant ground carries on to a hazy skyline without a hard edge.

## Not verified

- I did not find a water scene in the first city at a matched place, so the water was judged on its own.
- Frame time is capped by headless vsync, so I could not measure smoothness differences beyond 60 Hz.
- The Cambridge "point" start for Norfolk St walks into a house. That is outside this piece and outside the second page.
