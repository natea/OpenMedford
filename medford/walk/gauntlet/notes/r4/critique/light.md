# Light, sky, atmosphere and post: round 4 critique

Critic: light piece only. Pages driven live at http://127.0.0.1:8791/ on 2026-12-27 in headless Chrome (playwright-core, Metal ANGLE), 1400x900 and 390x844. First = Cambridge walk (`walk.html`), second = Medford Walk (`medford/walk/`). Both open on the "Spring mist" look by default. All screenshots are under `/tmp/gauntlet/critique-r4/light/`:

- `raw/` round 1: standing, mid-walk, after 6 s walking, turned, turned again, at desktop and phone, five places.
- `raw2/` round 2 (desktop): start, 20 s walk, Golden hour and Blue hour looks, West Medford and Wellington.
- `pairs/` blinded A/B sheets (scene cropped to hide the place label), with `pairs/key.txt` recording which was which. I judged each sheet before reading the key.

## Verdicts by matched pair

| Pair (sheet) | What it is | Key | Verdict | Why (light only) |
| --- | --- | --- | --- | --- |
| `pairs/comm-sq-0still-d.png` | Central Square vs Medford Square, opening view | A Cambridge, B Medford | SECOND WINS | Medford has real building and pole shadows on the road and a sunlit/shaded split on the facades. Cambridge's opening frame shows almost no cast shadow, so the street looks evenly lit. Cambridge's haze down the avenue is nicer. |
| `pairs/comm-salem-0still-d.png` | Central Square vs Salem Street shops | A Medford, B Cambridge | FIRST WINS | Medford's foreground road is a dark charcoal slab with no readable shadow edge (road mean brightness 64/255 vs 136 in Central). It reads as underexposed, not as shade. Cambridge's ground is clean and even. |
| `pairs/comm-sq-2walked-d.png` | After walking 6 s | A Medford, B Cambridge | TIE | Medford: crisp facade shade and shadows across the road. Cambridge: richer sunlit tree canopies and a hazy tower skyline at the street end. Different strengths of equal weight. |
| `pairs/comm-sq-4turned2-d.png` | Turned back, looking across the square | A Cambridge, B Medford | SECOND WINS | Pole and awning shadows land on the Medford wall, and the far blocks fade into a pale haze skyline. Cambridge's view is pleasant but flatter. |
| `pairs/comm-sq-0still-p.png` | Phone, commercial | A Medford, B Cambridge | TIE | Medford's phone view keeps soft shade on the road and good haze. Cambridge is clean and bright. Neither is broken. |
| `pairs/res-0still-d.png` | Norfolk St vs Vine St, standing | A Medford, B Cambridge | SECOND WINS | Medford has house shadows across the road and sidewalks, cool shaded clapboard and warm lit faces, and a deep sky. Cambridge has the better haze at the street end but flatter wall light. |
| `pairs/res-4turned2-d.png` | Residential, turned back | A Medford, B Cambridge | SECOND WINS | A tree throws dappled shade onto the Medford house and the house shades its own porch. Cambridge's light is even and flat, though its distance haze is better. |
| `pairs/res-2walked-p.png`, `pairs/res-3turned-d.png` | Residential, after walking or turning | n/a | NO CONTEST | In at least one page of each sheet the walker ended up against or inside a wall. These sheets say nothing about light, so I left them out. |
| `pairs/comm-e-golden.png` | Golden hour, after a 20 s walk | A Medford, B Cambridge | SECOND WINS | Medford: long soft shadows across the road and warm grazing light on the kerbs. Cambridge: warm sky but a flat road. |
| `pairs/comm-f-bluehour.png` | Blue hour, commercial | A Cambridge, B Medford | FIRST WINS | Cambridge: towers glow as pale silhouettes against a warm sky. Medford: the distance is a murky band, and the lamp light on the road breaks into visible diagonal bands (`zoom-med-bluehour-road-banding.png`). |
| `pairs/res-f-bluehour.png` | Blue hour, residential | A Medford, B Cambridge | FIRST WINS by default | Cambridge's frame is inside a building and can't be judged. Medford's frame is plainly broken: see the biggest gap below. |

**Overall: SECOND WINS, narrowly, in the default daylight look.** Medford's sun, cast shadows and wall shading now beat Cambridge at the matched places, and its sky is at least as good. In the evening looks the second page is clearly worse, and at the busy shop block the daylight ground is too dark. Those two problems are what is left.

Feel, measured (frame time with the page's own rAF, headless, so capped at 60 fps):

- **Standing:** median 16.7 ms on both pages everywhere.
- **Walking 20 s:**
  - Cambridge Central: one 83 ms frame. Norfolk: none over 50 ms.
  - Medford Square, West Medford, Wellington: none over 50 ms.
  - Vine St: two 67 ms frames.
- **First steps:** one frame of 180 to 200 ms at the start of walking on all three Medford desktop places, against one of three (100 ms, 200 ms, none) on the Cambridge runs.
- **Time to settled scene:** Medford 1.8 to 4.5 s, Cambridge 1.7 to 2.9 s.

Hitching is effectively a tie. Medford still pauses once on the first step and takes a little longer to settle. Raw numbers are in `raw/runs.json` and `raw2/runs2.json`.

## Biggest remaining gap

**At Blue hour (and wherever street lamps light the ground), the lamp light turns the asphalt into a flat orange-tan carpet broken into a visible checkerboard of squares and diagonal stripes.**

- **On Vine Street** the road, sidewalks and lawns all go the same sandy orange. The road stops reading as dark asphalt, and a square grid shows across the whole foreground (`med-vine-f-bluehour.png`, zoomed in `zoom-med-vine-bluehour-ground-grid.png`).
- **In Medford Square** the same light shows as stepped diagonal bands fanning across the road from the left (`raw2/med-square-f-bluehour.png`, zoomed in `zoom-med-bluehour-road-banding.png`).
- **Cambridge at the same look** keeps a dark road with soft pools of light and no banding (`cam-central-f-bluehour.png`).

Target for the builder:

- Lamp pools should be local, soft-edged and smooth. No grid, no bands.
- Asphalt should stay darker than the sidewalks between lamps.
- The sum of the lamps should never wash the whole street to one colour.
- Check Vine St and Medford Square at Blue hour, from the opening camera, at both sizes.

## Further gaps, in order of size

1. **The daylight foreground at the shop blocks is too dark and muddy.**
   - On Salem Street the near road is a uniform charcoal with no shadow edge (`pairs/comm-salem-0still-d.png`, `raw/med-salem-d-0still.png`).
   - Measured road brightness: Medford 64 to 98 of 255 at Salem St, Vine St and the Square, against 93 to 136 on the Cambridge streets. Overall frame contrast is also higher in Medford (std 66 to 72 vs 55 to 65).
   - Fix: sunlit asphalt should be clearly lighter than shaded asphalt, and shade should have an edge you can see. That way a dark road reads as shade, not as underexposure.
2. **The distance and skyline are weaker in the evening and in some daylight corridors.**
   - Cambridge's avenues end in a luminous haze with pale towers. Medford's street ends often stop at a crisp low roofline or, at Blue hour, a murky dark band (`pairs/comm-f-bluehour.png`, `pairs/comm-sq-2walked-d.png`).
   - The far layer needs to pick up the sky colour at the horizon, at every look.
3. **Some facades are lit flat in open light.**
   - Away from a cast shadow, clapboard and brick faces (Vine St right-hand houses, `contact-sheet-left-cambridge-right-medford.png` top right; West Medford brick, `pairs/med-west-wellington.png`) are one even tone from eave to foundation.
   - Cambridge's brick falls off slightly toward the base and under the eave.
   - Medford's wall-foot contact band is present and good. Its eave shade and vertical falloff are weak.
4. **The first step hitches.**
   - Every Medford desktop run had one 180 to 200 ms frame at the start of walking (`raw/runs.json`, "walk.max").
   - Startup is also about 1 s slower to settle than Cambridge.
   - It is small, but you feel it as a stutter on the first key press.

## Plainly broken or ugly in the second page (this piece)

- **Blue hour ground grid and banding** (above). `zoom-med-vine-bluehour-ground-grid.png`, `zoom-med-bluehour-road-banding.png`.
- **Nothing else broken in light, sky or post** at the default look on either size:
  - no shadow acne
  - no shadow pop seen while walking 20 s
  - no sky seams
  - no z-fighting in the light layer
- **Outside my piece, for whoever owns movement:** in both pages, walking straight ahead for 6 to 20 s puts the walker against or inside building walls (`raw/cam-norfolk-p-2walked.png`, `raw/med-vine-d-3turned.png`, `raw2/med-west-d-after20s.png`, `raw2/cam-norfolk-d-after20s.png`).

## Not verified

- **Looking straight up at the sky:** the drag gestures I sent did not tilt the camera up in either page.
- **Real phone GPU timing:** the phone runs were desktop Chrome emulating the phone viewport.
- **Morning, Daylight, Autumn sun and After rain looks:** not checked.
