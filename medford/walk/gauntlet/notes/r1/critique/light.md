# Critique r1: LIGHT, SKY, ATMOSPHERE AND POST

Critic: fresh eyes. I inspected both running pages at http://127.0.0.1:8791/ in headless Chrome (playwright-core, Metal ANGLE) on 2026-12-27. Screenshots are in `/tmp/gauntlet/critique-r1/light/`. The scripts are in `/tmp/gauntlet/critique-r1/scripts-light/`.

First = Cambridge walk (`walk.html#street=central`, Norfolk St `#point=4338,-1581`, default look "Spring mist").
Second = Medford Walk (`medford/walk/`; Medford Square/Riverside Ave `#-1398.3,-325.6,90`, Salem St `#-660.1,-190,88`, Vine St `#1032.2,197.1,169`, West Medford `#-7627.1,829.6,0`; light stats report look `springAfterRain`, shadows on, post on, film on).

For each place and size I took four frames: settled still, after holding W for 5 s, after turning about 180° with the arrow key, and after dragging to look up. The blind A/B copies and the key are in `light/ab/` (`key.json` records which was which). Both pages are easy to tell apart from their UI chrome, so the blinding is weak. I judged light only.

## Verdicts

| Matched pair | Files | Verdict | Why (light only) |
| --- | --- | --- | --- |
| Commercial square, desktop: Central Sq vs Medford Square (Riverside Ave) | `ab/square-d-*` (1still A=Cambridge B=Medford, 2walked A=Medford B=Cambridge, 3turned A=Cambridge B=Medford, 4lookup A=Medford B=Cambridge) | **FIRST WINS** (narrowly) | Medford has a real sun: crisp tree shadows on asphalt and grass, and a sun glow in the sky. Cambridge's mist look has weaker cast shadows. But Cambridge holds together better: walls in shade read as shade, the avenue fades into luminous haze, and the grade is warm and even. Medford's walls are flat-lit. Its brick reads as saturated orange, and its distant blocks are pale slabs (see gap 2). |
| Commercial shops, desktop: Central vs Salem St | `ab/shops-d-*` | **FIRST WINS** (narrowly) | Salem St's best frame is the tree shadow on the long grey wall (`med-salem-d-3turned.png`), which is as good as anything in Cambridge. The red-brick tower opposite is flat and evenly lit with no falloff (`med-salem-d-1still.png`). The pedestrian beside the tree has no contact shadow. |
| Residential street, desktop: Norfolk St vs Vine St | `ab/street-d-*` (1still A=Medford B=Cambridge) | **FIRST WINS** (clearly) | On Norfolk St one side of the street is in shade, and house shadows cross the road. On Vine St, under a bright sun, the lawns and road between houses are almost entirely lit. Sun-facing and side faces of the same house differ only a little. The street looks shadowless. |
| Phone, square and street (390×844) | `phone-still-ABAB.png` (left to right: Medford Sq, Central, Norfolk, Vine), `phone-med-grid.png` | **FIRST WINS** | Same pattern as desktop. Vine St on phone is flatter and greyer down the street than Norfolk St. |
| Sky, looking up | `ab/square-d-4lookup-*`, `*-4lookup.png` | **TIE** | Both use the same cloud dome, and it reads equally well. |
| Load and hitching | `run-all.json` | **SECOND WINS** (load), **TIE** (walking) | Time to a settled scene: Medford 3.1–9.7 s; Cambridge Central 13.1–15.8 s, Norfolk 4.6–5.9 s. Walking for 5 s: both have a median of 16.7 ms a frame, and p95 is 16.8 ms or better everywhere. Worst single frames: Medford Vine walk 50 ms; West Medford turn 167 ms (desktop) and 117 ms (phone). Cambridge Central turn on phone 233 ms. Shadows did not visibly pop in a 12-frame walking burst (`burst-med-square-grid.png`). |
| **Overall** | | **FIRST WINS** | Medford's frame rate and sky match the first, and it loads faster. But on most streets its light does not shape the buildings, and its distance does not recede. |

## Biggest remaining gap

**Under a bright sun, residential streets look shadowless and flat-lit.** On Vine St the houses barely darken on their faces turned away from the sun. Their shadows hardly reach the lawns, side yards or road. The gaps between houses are lit edge to edge, so the scene has noon brightness with no noon shade. On Norfolk St the same kind of street has a shaded side, shadows across the road and a clear lit/unlit split on every house, and that is what gives it depth. A builder can see this by standing on Vine St and turning through the four headings: in every direction, lawns beside houses stay fully lit.

To act on it: lower the sun or move its azimuth so houses throw shadows that reach across yards and into the street. Make the shadow side of a wall visibly darker than the sun side (more contrast between direct sun and fill). Check the result on Vine St at several headings, not only on Riverside Ave, where trees supply the shadows.

Screenshots: `gap1-vine-vs-norfolk.png` (top Vine, bottom Norfolk), `med-vine-d-headings-grid.png`, `med-vine-d-3turned.png`, `ab/street-d-1still-A.png` (Vine) vs `ab/street-d-1still-B.png` (Norfolk).

## Further gaps, largest first

1. **The distant skyline is pale cardboard.** Beyond the square, tall buildings stand as near-white, untextured slabs with hard edges against the sky. Sun and shade faces are the same brightness, and the slabs are brighter than the horizon sky, so they read as cut-outs, not as buildings in haze. In Cambridge, distant blocks keep their colour (brick red, stone) and fade gradually into a blue-white mist at the end of the avenue. Files: `crop-distance-compare.png` (top Medford, bottom Cambridge), `med-square-d-2walked.png` right side, `ab/square-d-1still-B.png` right side.
2. **The grade does not unify materials.** Medford brick (Riverside Ave rotunda, Salem St tower, West Medford library) and lawns come out saturated and uniform: orange-red brick and bright green grass at full strength. Cambridge's brick and greens sit in one warm, slightly muted grade. Files: `med-square-d-3turned.png`, `med-salem-d-1still.png`, `med-westmedford-d-1still.png` vs `cam-central-d-3turned.png`.
3. **Small objects lack contact shading, so they float.** Pedestrians stand on pavement with no dark footprint (`med-salem-d-3turned.png`, `med-salem-d-1still.png`). Raised white slabs on the Vine St lawns are as bright as the sky, with no shadow at their edges (`med-vine-d-3turned.png`, `med-vine-d-heading90.png`). Wall bases on houses are acceptable (`crop-contact-compare.png`, top Medford, bottom Cambridge).
4. **There is only one light.** Cambridge offers a light menu ("Spring mist" and others) that changes sun, sky and haze. Medford has one fixed look. This is not a defect, but it is a felt difference in what the page offers, and Medford's one look should at least match the Cambridge default's haze and grade.

## Plainly broken or ugly in the second page (this piece)

- The bright white raised slabs on Vine St lawns: unlit-looking, no shadow, brighter than everything around them (`med-vine-d-3turned.png` centre right; `med-vine-d-heading90.png` left). If they are meant to be ground, they read as floating sheets.
- The distant pale slab buildings behind Medford Square (gap 1 of the further gaps) are the one thing that looks unfinished at first glance.
- I suspected a hard vertical light/dark split on the West Medford library wall (`crop-westmedford-wall-seam.png`). I moved and turned the camera (`seam-grid.png`, `crop-seam-turns.png`), and the split stays fixed to the wall, so it is a cast shadow from a neighbour, not a shadow-map edge. It is not a defect. It has no penumbra, so it can look like a seam.
- Outside my piece, noted only because it shows in my frames: a delivery truck on Vine St renders as an open red frame with no cab walls (`med-vine-d-heading0.png` left).

## Unverified

- I did not test other times of day, because Medford exposes none.
- Frame times are from headless Chrome on this Mac, while other critics were running at the same time, so the worst single frames may include contention.
