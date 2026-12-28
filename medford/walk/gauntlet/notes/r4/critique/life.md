# Street life and transit: critique, round 4

Piece judged: signals, lamps, poles and wires, signs, parked and moving vehicles, people, buses, trains, street furniture.
First = Cambridge walk (`walk.html`). Second = Medford walk (`medford/walk/`). Both were driven in headless Chrome (playwright-core, Metal ANGLE) at 1400x900 and 390x844 on 2026-12-27. Each view was captured standing still, 3 s later, after holding W for 5 s, and after turning left for 1.3 s. Screenshots are in `/tmp/gauntlet/critique-r4/life/` (raw frames in `raw/`, A/B pairs `pair-*.png`, the key in `key.txt`).

Two caveats on the frame-time numbers. Other critics were driving Chrome on this machine at the same time. The headless renderer is also capped at 60 fps. So frame-time figures only separate the two walks when one of them shows a hitch.

## Verdicts

| Matched pair (A/B file) | Which was which | Winner for this piece | Why |
|---|---|---|---|
| Commercial square, desktop, standing (`pair-commercial-still-d.png`) | A = Cambridge, B = Medford | **FIRST WINS** | Cambridge has full signals with pedestrian heads close by, a name blade, a T sign, bike racks, bins, and people along both sidewalks. Medford's High Street opening frame has a utility pole and a bus stop pole up close, but its signals are about 400 ft off and the near street is empty asphalt. |
| Commercial square, desktop, after walking (`pair-commercial-walked-d.png`) | A = Medford, B = Cambridge | **FIRST WINS** | Cambridge traffic runs in its lanes and its people stay on the sidewalks. In Medford, two people are walking down the middle of High Street on the double yellow, mid-block (`crop-square-road-person.png`). |
| Secondary commercial corner, desktop (`pair-commercial2-d.png`) | A = Cambridge, B = Medford (Salem St) | **TIE** | Salem Street gives the second walk its best frame. It has a mast-arm signal with a "City Hall Mall" blade, a cyclist, five people on the sidewalk and a bus in the queue. That matches Cambridge's corner. |
| Residential, desktop, standing (`pair-residential-still-d.png`) | A = Medford (Vine St), B = Cambridge (Norfolk St) | **SECOND WINS** | Vine Street has wooden poles with crossarms, wires, lamps, a parked car and a person walking. Norfolk Street shows one lamp and nothing else. |
| Residential, desktop, after walking (`pair-residential-walked-d.png`) | A = Medford, B = Cambridge | **SECOND WINS** | The difference is the same and holds while walking. Cambridge's side street is empty of street life. |
| Commercial square, phone (`pair-commercial-still-p.png`) | A = Medford, B = Cambridge | **FIRST WINS** | On the phone the Cambridge signals and crosswalk are close and legible. Medford's shows a far-off cluster and a wide band of empty road. |
| Commercial, phone, after walking (`pair-commercial-walked-p.png`) | A = Cambridge, B = Medford (Salem St) | **FIRST WINS** | Cambridge shows two-way traffic in lanes. Medford's frame is an empty intersection with one person crossing near the stop line. |
| Residential, phone (`pair-residential-p.png`) | A = Cambridge, B = Medford | **SECOND WINS** | Poles, wires, lamps and parked cars against an empty street. |
| Residential, phone, after walking (`pair-residential-walked-p.png`) | A = Cambridge, B = Medford (Wellington) | **SECOND WINS** | Wellington has parked cars, a pole and lamp, and wires. Cambridge shows a fence and a sidewalk. |

**Overall: FIRST WINS, narrowly.** The second walk now wins every residential street, and wins them clearly. But the commercial square is where the owner set the bar, and there it loses: its life is thinner and plainly breaks (people walking in the travel lane, two cars merged into one). A visitor sees the square first.

Feel (what I measured):
- **Time to a settled scene:** Cambridge 2.1 to 3.0 s. Medford 1.6 to 5.2 s; Medford Square on desktop was the slowest at 5.2 s.
- **Frames while walking:** both hold a median of 16.7 ms. The worst single frame while walking was 117 ms on Vine St in Medford and 50 ms on Norfolk St in Cambridge.
- **Medford's own life stats:** they report a worst life frame of 440 to 990 ms per load. That is a near one-second hitch somewhere during start-up.
- **Click on the road in Medford:** it opens a "Ground / Parcel" panel. Clicking a car or a person does nothing in either walk.

## Biggest remaining gap

**On Medford Square's High Street, people walk in the roadway instead of on the sidewalks, and the street has too little traffic to read as a downtown.**
- In `raw/med-square-d-3walked.png` and the close-up `crop-square-road-person.png`, two pedestrians stand and walk on the double yellow line, mid-block, with no crosswalk.
- In `raw/med-square-click.png`, three pedestrians are in the parking and travel lanes at once.
- In `raw/med-square-seq5.png`, someone walks down the lane between parked cars.
- Across 24 s of frames (`seq-medsq-a.png`, `seq-medsq-b.png`), High Street usually holds zero or one moving car. Over the same span the Cambridge square (`seq-cam.png`) always has two to four cars in lanes, and its people stay on the sidewalks.

What a builder should do:
- Keep sidewalk walkers on the sidewalk polygons. Let them cross only at the painted crosswalks or at corners.
- Raise moving traffic density in the commercial blocks of the squares, so a standing view always shows cars moving in both directions.

## Further gaps, largest first

1. **Two cars occupy one spot, giving a car with doubled wheels.** On Salem St after walking, a sedan shows two front and two rear wheel pairs on one side. It looks like two car bodies merged into each other (`crop-salem-car.png`, from `raw/med-salem-d-3walked.png`). A person also stands in the road at its door. Moving cars need spacing against queued and parked cars.
2. **The Medford Square opening view puts the transit and signal furniture too far away to read.** The square's signal cluster sits at the far end of High Street (`raw/med-square-d-1still.png`, `raw/med-square-p-1still.png`). Cambridge opens standing at a signalized crosswalk with heads, a name blade and a T sign in the foreground. Medford's foreground is a pole and an empty lane. The opening view should stand at a signalized crossing of the square.
3. **Buses and trains are almost never on screen.** Life stats report 1 to 2 buses and 0 to 2 trains for the whole town at a time. I saw no bus in a single frame at Medford Square, Salem St or Wellington, and no train at West Medford or Wellington. The West Medford opening view faces a library side wall with no street life (`raw/med-west-d-1still.png`). Give the stations and the square at least one bus or train inside view range when a place opens.
4. **Load hitch and settle time.** Medford Square took 5.2 s to settle on desktop, against 3.0 s for Central. Life's own worst frame was 989 ms (Medford Square) and 442 to 693 ms elsewhere. The walk also had a 117 ms frame on Vine St. Spread the per-tile life build so no single frame stalls.

## Plainly broken or ugly in the second page (this piece)

- **Pedestrians walking in the travel lane and on the centre line** mid-block on High Street: `crop-square-road-person.png`, `raw/med-square-click.png`.
- **Overlapping cars with doubled wheels** at Salem St: `crop-salem-car.png`.
- **A parked car sits partly on the red brick kerb band** next to the crosswalk on the High Street corner after turning (`raw/med-square-d-4turned.png`, right side).
- **Wires cross the street out of the tree canopy with no visible pole** on Wellington's Third Street (`raw/med-wellington-d-1still.png`, top right). They read as wires from nowhere.
- **The vehicles are low-poly boxes up close.** This is shared with the first walk, so it does not count against the second, but the second walk brings them nearer the camera more often (`raw/med-square-click.png`, `raw/med-salem-d-3walked.png`).

Not counted as defects: the illustration labels, and the use of OpenStreetMap signals and MBTA stops as placement sources.
