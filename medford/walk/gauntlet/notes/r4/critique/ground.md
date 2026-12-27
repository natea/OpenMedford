# Ground and street section: critique, round 4

Critic for one piece: road, sidewalk, kerb, driveway, crosswalk and paint, paving materials, gutters, lawns, water, and the ground out to the horizon.
Taken 2026-12-27 against http://127.0.0.1:8791/, headless Chrome (playwright-core, Metal ANGLE), 1400x900 and 390x844 touch.
Screenshots: `/tmp/gauntlet/critique-r4/ground/raw/` (eye, look-down, walking, after walking, Rooftops for each place and size). Blind pairs: `/tmp/gauntlet/critique-r4/ground/ab/` with the key in `ab/key.json`. Crops: `/tmp/gauntlet/critique-r4/ground/crop-*.png`. Script: `ground/scripts/ground-shoot.cjs`.

Places: first = Cambridge Central Square (`walk.html#street=central`) and Norfolk St (`#point=4338,-1581`); second = Medford Square High Street (`#medford-square`) and Vine Street (`#1032.2,197.1,169`), plus Salem Street and West Medford as extra checks.

## Verdicts

| Pair | Files (A / B) | A was | Winner for ground | Why |
| --- | --- | --- | --- | --- |
| Square, eye, desktop | `ab/square-eye-d-A/B` | Medford | FIRST | Cambridge's road carries crosswalks, bike lanes, lane dashes, stop lines and arrows. Medford's High Street is one wide asphalt field with a centre double yellow and a few parking L's. |
| Square, look down, desktop | `ab/square-down-d-A/B` | Cambridge | TIE | Both asphalts are good close up: grain, cracks, worn paint. Medford's worn yellow is slightly better. |
| Square, walking, desktop | `ab/square-walk-d-A/B` | Medford | FIRST | The same gap as at eye level, held for the whole walk. Medford's brick-and-concrete sidewalk band is fine. The roadway reads empty. |
| Square, Rooftops, desktop | `ab/square-roof-d-A/B` | Cambridge | FIRST | Cambridge shows plazas with planted islands, brick sidewalks, arrows and stop bars. Medford shows bare grey lots and roads with crosswalks only at the junctions. The Mystic has a glitch (see below). |
| Square, phone (eye, walk, roof) | `ab/square-*-p-A/B` | mixed | FIRST | Same reasons. On a phone Medford's ground is mostly asphalt and the yellow line. |
| Residential, eye, desktop | `ab/resid-eye-d-A/B` | Cambridge | SECOND | Vine St has a granite kerb, concrete walk with joints, grass verge, front lawns and driveway aprons, so the section has depth. Norfolk St is good but narrower in what it shows. |
| Residential, look down | `ab/resid-down-*` | Medford | TIE | Asphalt close up is equivalent. |
| Residential, walking, desktop | `ab/resid-walk-d-A/B` | Cambridge | SECOND | Vine holds the kerb, verge and lawn section all the way down the street. Norfolk's herringbone brick on one side is nice, but it is one strip. |
| Residential, Rooftops | `ab/resid-roof-*` | mixed | TIE | Medford: one flat carpet green across every yard. Roads away from the walker are bare grey bands with no kerb or walk. Cambridge is denser and paved and shows little ground. |
| Residential, phone | `ab/resid-eye-p`, `resid-walk-p` | mixed | SECOND | Verge and lawns hold up at phone size. |

**Commercial square: FIRST WINS. Residential street: SECOND WINS. Overall for this piece: FIRST WINS.** The square is the opening view and the place people compare. There, the second page's ground is visibly the poorer of the two.

Feel, measured on this machine with other critics' captures running at the same time: settled frame time was 16.7 ms median on both pages, standing and walking. Medford walking showed 0 to 2 frames over 33 ms in 4 s, against 0 for Cambridge. Ground caused no visible hitch. Medford's first cold load to a settled scene was 13.0 s, against 4.1 s for Cambridge; warm loads were 3.3 to 5.3 s.

## Biggest remaining gap

**Medford Square's roadway is bare. From the opening view and while walking High Street, the street shows one undifferentiated asphalt surface: a centre double yellow, a few parking stall ticks, and nothing else.** It has no lane or edge lines, no stop bars before the signals in view, and no crosswalk across High Street within the first block. It has no turn arrows or other road paint, and no sense of a parking lane against a travel lane. Cambridge's square ground gets its character from exactly this paint and its crossings. To act on it: give the High Street, Salem Street and Riverside approaches a full mapped paint set. That means stop bars and crosswalks at every signalised junction visible from the opening view, lane and parking-lane edge lines, and turn arrows where OSM lane tags give them. Then check the same camera again.
Shows it: `raw/med-square-d-eye.png`, `raw/med-square-d-walk.png` (= `ab/square-walk-d-A.png`) against `raw/cam-central-d-walk.png`; `raw/med-square-p-eye.png`; `raw/med-square-d-roof.png` against `raw/cam-central-d-roof.png`.

## Further gaps, largest first

1. **Off-street paved ground is plain grey with nothing on it.** From Rooftops, the lots and service areas round Medford Square and Salem Street are wide flat asphalt with stall lines and nothing else. They have no kerbed islands, planted strips, edge kerbs or change of material. Cambridge's square ground has brick plazas and planted islands. Files: `raw/med-square-d-roof.png`, `raw/med-salem-d-roof.png`, `raw/cam-central-d-roof.png`.
2. **Every yard is one lawn.** From Rooftops, the residential ground away from the street is a single uniform green carpet: one tone, no worn patches, beds, fences, patios or paths. Driveways are flat grey slabs. Roads beyond the near section lose their kerb and sidewalk and become bare grey bands, so the street section visibly stops. Files: `raw/med-vine-d-roof.png`, `crop-med-vine-roof-lawn.png`, `crop-med-vine-roof-street.png`.
3. **The water is a flat slate sheet.** The Mystic beside Medford Square is a dull uniform blue-grey plane with tree shadows lying on it. It has no ripple, sky reflection gradient or bank. Building backs and pavement meet it with a hard straight edge. Files: `crop-med-square-roof-water.png`.
4. **Medford's sidewalks lack furniture-zone texture in the square.** The brick band is a single smooth red strip with a lighter concrete strip behind it. Next to Cambridge's brick and concrete it reads flatter, and it has no tree pits or gratings in the band. Small, but you see it the whole time you walk the square. Files: `crop-med-square-walk-sidewalk.png` against `crop-cam-central-walk-sidewalk.png`.

## Plainly broken or ugly in the second page

- **Pale blue rectangles floating on the Mystic River** next to Medford Square, seen from Rooftops. There are about ten flat light-blue quads on the water surface, at different sizes, with no source. They look like misplaced reflection or glass patches. Files: `raw/med-square-d-roof.png`, `crop-med-square-roof-water.png`.
- **A grass strip lying flat on the asphalt at West Medford** (Playstead Road, the place's opening view). A bright saturated green band sits at road grade between two asphalt surfaces, with no kerb, so it looks painted on. Looking down, it is the brightest thing on screen. Files: `raw/med-westmed-d-down.png`, `/tmp/gauntlet/capture-r4/medford-west-medford-illustrated-desktop.png`.
- **Orange specks scattered on the asphalt** at West Medford and Vine Street, seen close up. They read as leaves but look like small arrow-shaped sprites in a regular scatter. Files: `raw/med-westmed-d-down.png`, `raw/med-vine-d-down.png`. Minor.
- I saw no z-fighting, flicker or pop-in of the ground section while walking in these captures.

## Not verified

- I did not capture Wellington. Water quality there and at the Mystic Lakes is unchecked.
- Frame times were taken while other critics' headless captures shared the GPU. They are a fair comparison between the two pages, not absolute numbers.
