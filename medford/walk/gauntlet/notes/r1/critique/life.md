# Critique r1: street life and transit

Piece judged: signals, lamps, poles and wires, signs, parked and moving vehicles, people, buses, trains, street furniture.
First = Cambridge walk (`walk.html`). Second = Medford walk (`medford/walk/`). Served at http://127.0.0.1:8791/, taken 2026-12-27 in headless Chrome (playwright-core, Metal ANGLE) at 1400x900 and 390x844 (touch, DPR 1).
Screenshots: `/tmp/gauntlet/critique-r1/life/`. Scripts: `/tmp/gauntlet/critique-r1/scripts/` (shoot.cjs, autowalk.cjs, hunt.cjs, hunt2.cjs). A/B key: `/tmp/gauntlet/critique-r1/ab-key.json`.

## Verdicts

| Pair (A / B files) | Which was which | Verdict | Why |
| --- | --- | --- | --- |
| Commercial square, desktop, arrival (`p1-square-desk-still-A/B`) | A = Medford Square, B = Central | **FIRST WINS** | B: about 8 signal heads, street-name blades, T sign, lamps, bins, bike rack, people on both sidewalks, moving traffic. A: no signal, sign or kerbside furniture in frame. A few people far off and two cars. The junction signals are 96 ft behind the arrival heading (`hunt2-1-square-Medfordsigna.png`). |
| Commercial square, desktop, walking (`p2-square-desk-walked-A/B`, `auto-med-square-d-8s.png` vs `auto-cam-central-d-8s.png`) | A = Medford, B = Central | **FIRST WINS** | After 8 s of Walk, Riverside Ave shows one lamp and two tiny figures standing in the middle of the roadway. Central shows lamps on both sides, a T entrance, bins, newsboxes, bike racks, about 12 people on the sidewalks and traffic in lanes. |
| Commercial, desktop, turned toward the next corner (`p3-square-desk-turned-A/B`) | A = Medford Salem St, B = Central | **TIE** | A has a signal mast arm with a street blade and a dense group of people. Close up, those people are blocky near-clones (same build, same jacket colours) moving in a tight clump. B has signals, lamps, bins and people, but a passing car's hood clips through the camera and fills the lower-left third. |
| Commercial square, phone, arrival (`p4-square-phone-still-AB.png`) | left = Medford, right = Central | **FIRST WINS** | Same as desktop. Central's phone frame still shows signals, a T sign and a street blade. Medford's shows trees, a median and one person. |
| Residential, desktop, arrival (`p6-resid-desk-still-A/B`) | A = Vine St, B = Norfolk St | **SECOND WINS** | A: a creosoted utility pole with crossarm, wires and a cobra-head lamp, two cars on the street, railings at stoops. B: one lamp, no vehicles, no people. |
| Residential, desktop, Walk button (`chk-resid-walk.png`: left Vine, right Norfolk) | — | **SECOND WINS** (narrowly) | Vine has parked cars and a distant pole line. Norfolk has a lamp, fences and nothing moving. Neither street has people. |
| Residential, phone (`p8-resid-phone-still-AB.png`) | left = Vine, right = Norfolk | **SECOND WINS** | Pole, wires and a parked car against one lamp. |
| Transit (`hunt2-3-salem-Medfordsigna.png`, `hunt-2-square-MBTAbus.png`, `hunt-4-westmed-traincommute.png` vs `p2-square-desk-walked-B.png`) | — | **TIE** | Medford's bus (MBTA livery, wipers, bumper rack), bus-stop pole with a bench, and the commuter-rail consist at West Medford look good. But I found every one of them by placing the camera with script. None appears at any arrival view I took. Wellington has no Orange Line train at all. Central shows its T entrance and stop sign at arrival. |
| Feel: frame time while walking | — | **TIE** | Median 16.7 ms on both, at both sizes. Medford keyboard walking had 6–8 frames over 33 ms with spikes of 183–367 ms on desktop; Central had 0–4. The Walk button was even on both. Cold first load: Medford Square 6.1 s desktop and 7.0 s phone, Central 2.7 s and 2.8 s. Warm loads were about 2 s on both. |
| Feel: tap or click | `chk-taps.png` | **TIE** | Both open an inspector. Medford gives the structure record with snapshot and row; Cambridge gives the lot. Tapping a person or car did nothing distinct in either. |

**Overall: FIRST WINS.** Medford holds more kinds of street life than Central: wooden utility poles with wires, buses, commuter trains, hydrants. On residential streets it already beats Norfolk St. But at the two commercial places a visitor actually lands on (Medford Square and Salem Street), the frame is close to empty. The good pieces only turn up if you go looking for them.

## Biggest remaining gap

**Medford's commercial streets look empty where you arrive and as you walk. The life it has is spread thin or sits off-camera.**
- `p1-square-desk-still-A.png`, `p4-square-phone-still-AB.png` (left): at Medford Square arrival there is no signal, sign, bin, bench, bike rack, newsbox or meter in frame. The signalised junction is about 96 ft behind the arrival heading (`hunt2-1-square-Medfordsigna.png`).
- `auto-med-square-d-8s.png`: after 8 s of Walk along Riverside Ave there is one lamp, no kerbside furniture, no moving traffic and two people standing in the travel lane.
- Compare `auto-cam-central-d-8s.png` and `p1-square-desk-still-B.png`.
- The scene graph keeps a fixed pool of about 30 people and 14–16 moving cars at every place I probed: Square, Wellington, Vine. On a commercial street that pool is spread over the loaded tiles, so little of it is near you.

What a builder can do, judged by the frame:
1. On commercial frontage, put kerbside furniture every block or so: bins, benches, bike racks, newsboxes, parking meters, sign posts.
2. Keep a good share of the people and moving cars within about 300 ft of the camera on commercial streets, and on sidewalks.
3. Set the Medford Square arrival heading so the signalised junction and its blades are in view. That changes the framing only, not any record.

## Further gaps, largest first

1. **People are misplaced, and close up they look crude.**
   - Figures stand or walk in the roadway: `auto-med-square-d-8s.png`, centre; `hunt2-3-salem-Medfordsigna.png`, left, off the kerb.
   - One walks on lawn beside the sidewalk: `hunt-7-vine-pedStreetped.png`.
   - Close up, the people are boxy and look alike, and they move in a tight clump of about 10 (`p3-square-desk-turned-A.png`).
   - Central's people stay on sidewalks and read as varied at distance.
2. **The Walk route runs through furniture and walls at Salem Street.**
   - At 3 s the camera passes through a black box at a corner, apparently a signal post or cabinet (`chk-salem.png`, left).
   - At 8 s, half the desktop frame is a building interior (`auto-med-salem-d-8s.png`).
   - The phone run, at the same position, looked fine.
3. **Transit you can't find.**
   - Wellington loads no Orange Line train. The probe found only 1 bus and 9 stop poles, and the Wellington place lands on residential Third Street (`med-wellington-d-0still.png`).
   - The bus and train models are good, but a visitor using the places menu sees neither at Medford Square, Salem Street, West Medford or Wellington.
4. **Pole lines are sparse.** On Vine St only one pole and its wires show for the whole block (`p6-resid-desk-still-A.png`). The wires run out of frame to poles that are hard to see down the street. It is still better than Norfolk St, but it reads as one prop rather than a line.

## Plainly broken or ugly in the second page (this piece)

- **Parked car half inside a building** at the West Medford arrival view: the SUV's rear sticks out of the brick wall at left (`med-westmed-d-0still.png`).
- **Walk passes through street furniture and into a building** at Salem Street (`chk-salem.png`, `auto-med-salem-d-8s.png`).
- **People in the travel lane** on Riverside Ave and Salem St (`auto-med-square-d-8s.png`, `hunt2-3-salem-Medfordsigna.png`).
- **Frame spikes while walking on desktop:** worst single frames of 216 ms (Square), 233 ms (Salem), 250 ms (Vine) and 367 ms (Wellington), against 133 ms at Central, from `run.json`. These are felt as hitches while tiles load.
- No z-fighting or unreadable UI seen in this piece. The bus stop flag text is too small to read at any distance I tried.

For fairness, defects seen in the first page: a car hood clipped through the camera (`p3-square-desk-turned-B.png`), and one 11 s stall on phone at Central during keyboard walking (`run.json`, cam-central p). Neither changes the verdict.

## Not verified

- I did not test night lighting, so I don't know whether lamps light up.
- I did not test signal phase changes over time, or whether cars stop at red.
- I did not check whether Cambridge Central has buses or trains away from its arrival view.
- Positions found by script used the page's own `goTo` hook. One shot at Wellington (`hunt-6-wellington-MBTAbus.png`) put the camera inside a building. That was my placement, not a defect of the page.
