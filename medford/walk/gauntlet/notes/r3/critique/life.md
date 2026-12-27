# Critique r3: street life and transit

Critic: fresh eyes, round 3. Piece judged: signals, lamps, poles and wires, signs, parked and moving vehicles, people, buses, trains, street furniture.
Pages: first = http://127.0.0.1:8791/walk.html (Cambridge), second = http://127.0.0.1:8791/medford/walk/ (Medford).
Captured 2026-12-27 with headless Chrome (playwright-core, Metal ANGLE), 1400x900 and 390x844 (touch, DPR 1). All screenshots are mine, under `/tmp/gauntlet/critique-r3/life/`. Blind pairs are in `life/ab/` and the key is in `life/ab/key.json`.

## Verdict

**Overall: FIRST WINS** for this piece. The second page wins clearly on ordinary residential streets and has the only visible train. It loses at the commercial squares, which is where people judge street life. There the first page feels like a working intersection and the second feels like a quiet street with props.

| # | Matched pair (blind files) | A was | B was | Verdict | Why, by what is visible |
|---|---|---|---|---|---|
| 1 | Square, opening view, desktop (`ab/1-square-open-desktop-*`) | Medford | Cambridge | **FIRST WINS** | Cambridge: overhead mast-arm signals lit right above you, pedestrian heads with a walk symbol, a readable "Prospect St" blade, a T sign, bike lanes and bikes, and traffic crossing in front of you. Medford: lamps, a bus stop sign, a mailbox, a bus and a few people, but its nearest signal is ~150 ft off and tiny, and the wooden pole in the foreground has no wires. |
| 2 | Square, after 6 s walk, desktop (`ab/2-square-walked-desktop-*`) | Medford | Cambridge | **FIRST WINS** | Cambridge: cars in both lanes close by, a bike rack with bikes, bins, about ten people along the shop fronts. Medford: the near half of High Street is empty. The painted parking stalls on the left hold no cars. You see one bench, one bin and two people. |
| 3 | Square, turned 90°, desktop (`ab/3-square-turned-desktop-*`) | Cambridge | Medford | **FIRST WINS** | Medford is closer here: two people on the crosswalk, a bench, a bike hoop, a utility pole. Cambridge still has more: a signal with a ped head, bins, racks with bikes, people inside and outside the shops. |
| 4 | Medford's best commercial corner (Salem St) vs Cambridge Central (`ab/4-salem-vs-central-desktop-*`) | Cambridge | Medford | **FIRST WINS, narrowly** | Salem St is the second page's strongest frame: a mast arm across the road, a truck, an MBTA bus, a hydrant, a bench and six people. But its street blade is a blank dark slab, the mast arm runs pole to pole like a beam, and no car passes through the foreground in 14 s (`_work/sheet-s2.png`). |
| 5 | Square, opening view, phone (`ab/5-square-open-phone-*`) | Medford | Cambridge | **FIRST WINS** | Same as pair 1. On the phone, Cambridge's signals and the green bike lane read at a glance. Medford's opening frame is mostly asphalt and sky, and its signal is a few pixels. |
| 6 | Residential, opening, desktop (`ab/6-residential-open-desktop-*`) | Medford | Cambridge | **SECOND WINS** | Vine St: wooden poles with crossarms, sagging wires running down the block, a cobra-head lamp, parked and moving cars. Norfolk St: one lamp, no cars, no people. |
| 7 | Residential, after walking, desktop (`ab/7-residential-walked-desktop-*`) | Medford | Cambridge | **SECOND WINS** | Vine St has a parked car close at the kerb, a pole with a lamp arm and wires. Norfolk St has bare kerbs. Neither has people. |
| 8 | Residential, phone (`ab/8-residential-open-phone-*`) | Cambridge | Medford | **SECOND WINS** | Same reasons. The wires and poles carry well at phone width. |
| 9 | Square, blue hour, desktop (`ab/9-square-bluehour-desktop-*`) | Medford | Cambridge | **FIRST WINS** | Cambridge: two cars cross the crosswalk right in front of you with headlights and tail lights, and the signals glow. Medford: a cyclist, but the cobra-head lamps stay dark with no light pool on the road. The street looks shut. |
| 10 | Residential, blue hour, desktop (`ab/10-residential-bluehour-desktop-*`) | Medford | Cambridge | **SECOND WINS, slightly** | Neither page lights its lamps. Medford keeps poles, wires and a parked car in silhouette. Norfolk has almost nothing. |

Score: first wins 6 pairs (every commercial one), second wins 4 (every residential one).

Transit, unmatched: at West Medford (Playstead Road), a purple-banded MBTA commuter rail train runs past behind the trees within 2 s of arriving (`seq-med-westmed-1..4.png`, `_work/seq-med-westmed.png`). An MBTA bus approaches on High St in Medford Square (`crop-med-square-far.png`) and another waits on Salem St. In my captures of the first page I saw a T sign but no train or bus. On transit alone the second page is ahead.

Feel, measured (headless, same machine; both pages are capped at 60 Hz):
- Time to first frame: Medford 0.4 to 0.9 s, Cambridge 1.3 to 1.9 s. Fully built: Medford 1.5 to 3.2 s, Cambridge 1.4 to 1.9 s.
- Frame time standing: 16.7 ms median, 16.8 ms p95 on both.
- Frame time while walking with the arrow key held: both 16.7 ms median and p95. Medford has a 33 ms frame in almost every 6 to 10 s walk at every place, and Salem St on phone hit 50 ms. Cambridge had one 50 ms frame on Norfolk St and none at Central. That is one dropped frame every few seconds while walking past street furniture. It is small but you can feel it.
- A tap on the road on the phone opens a "Ground" card with the parcel ID in Medford (`tap-med-square-p.png`) and does nothing in Cambridge. Clicking a signal, truck or person on Salem St selects the building behind it (`pick-med-salem-signal.png`). In this piece, people, cars and signals can't be identified by clicking.

## The single biggest gap

**Medford's commercial intersections have no traffic or signal life where you stand.** At the Medford Square opening and on Salem St, nothing moves through the foreground. No car crosses in front of you or stops at a light. The near intersection has no signal or pedestrian head overhead. Cars, the bus and the lit signals sit 100 to 300 ft away. In 14 s standing at the signalized Salem St corner, no vehicle crossed the near half of the frame. In 5 s at Cambridge Central, cars cross the crosswalk right in front of you with lit heads above, and at blue hour you see their headlights and tail lights.

What to build:
1. Put signal heads (vehicle and pedestrian) on mast arms or posts at the intersection nearest each commercial opening view, where OSM tags a signal there.
2. Route moving cars through those intersections so they cross the near crosswalk and stop on red.
3. Fill the painted parking stalls along High St with parked cars.

Files: `ab/1-square-open-desktop-A.png` (Medford) vs `-B.png`, `ab/2-square-walked-desktop-A.png` (Medford) vs `-B.png`, `_work/sheet-s2.png` (12 Salem St frames, 14 s, no foreground traffic), `_work/seq-cam-central.png` (Cambridge, a car crosses in front within 4 s), `night-med-square.png` vs `night-cam-central.png`.

## Further gaps, in order of size

1. **Lamps never light.** At "Blue hour" and every other dusk setting, Medford's cobra-head and post lamps stay unlit grey heads. They cast no light pool on road or sidewalk, so the square reads closed. Shop windows glow but the street furniture does not. Files: `night-med-square.png`, `night-med-salem.png`, `night-med-vine.png`. (Cambridge's lamps are weak too, but its signals and vehicle lights carry the scene.)
2. **Signs you can't read up close.** The street blade on the Salem St mast arm is a blank dark slab (`crop-med-salem-mastarm.png`). The near Medford Square intersection has no readable street blade at eye level. Cambridge puts a green, legible "Prospect St" blade and a T sign right at the corner (`crop-cam-central-signals.png`). The fix: show the OSM street name on a readable green blade at each signalized corner.
3. **The square has poles without wires.** On Vine St the wooden poles carry wires, but in Medford Square the tall wooden pole in the opening frame (left foreground) has a crossarm stub and no wires (`med-square-d-0still.png`, `_work/sheet-med-square-p.png` frame 3). It looks like a pole someone forgot to finish. Either string the wires as on Vine St or use a plain lamp standard there.
4. **Sidewalk furniture and people thin out a block from the opening.** Walk 6 s down High St or turn onto Brooks Lane and the furniture drops to one bench and one bin, and people to two or three (`med-square-d-2walked.png`, `med-square-d-4walked2.png`). On Brooks Lane there is nothing at all apart from one hydrant. Cambridge keeps bike racks, bins and pedestrians every few storefronts. Residential Medford streets show no people at all (`med-vine-d-*`). That matches Cambridge, but it gives Medford no lead there.

## Plainly broken or ugly in the second page (this piece only)

- **The Salem St mast arm spans pole to pole.** The left pole's arm runs the full width of the road and into the far pole, like a beam or a span wire drawn as a pipe. Its only sign is a blank black blade near the left pole. The signal head on the left pole shows its back to the approach (`crop-med-salem-mastarm.png`, `med-salem-d-0still.png`).
- **The Salem St overhead line on the phone.** At 390 px a thick black line runs across the top of the opening frame, low over the street, and reads as a UI bar rather than a wire (`_work/sheet-med-salem-p.png` frame 1).
- **Unlit lamps at dusk.** See gap 1. It is a visible defect in a mode the page offers by name.
- **A box truck half on the sidewalk.** At West Medford the parked box truck's rear sits on the sidewalk in front of the bank (`seq-med-westmed-3.png`, right of centre).
- **You can't pick street life.** Clicking a signal, the truck or a person selects the building behind it, so there is no way to learn what these objects are or that they are illustration (`pick-med-salem-signal.png`).
- **Walking hitch.** A dropped frame (33 ms) every few seconds while walking at every Medford place, and a 50 ms one on phone at Salem St (`run-*.json`).
- **The West Medford place point faces a wall.** The capture script's West Medford hash (`#-7627.1,829.6,0`) opens facing a brick wall, and walking keeps you against it on phone (`_work/sheet-med-westmed-p.png`). Picking West Medford from the Places menu opens properly on Playstead Road (`seq-med-westmed-*.png`). Only the scripted link is affected.

No z-fighting or pop-in of street objects was visible in my frames. Parked cars, people and the train stayed put between frames apart from intended motion.

## Method notes

- Scripts: `life/_work/cap.cjs` (still, 2 s still, 6 s walk, 90° turn, 10 s walk, with frame timing), `night.cjs` (5×1 s sequences, then Blue hour from Display), `seq2.cjs` (Salem St, 12 frames over 14 s, then clicks), `tap.cjs` (phone tap), `ui.cjs` (menus). Raw timings are in `life/run-*.json`.
- Places: Cambridge `walk.html#street=central` and `#point=4338,-1581` (Norfolk St). Medford `#medford-square`, `#-660.1,-190,88` (Salem St), `#1032.2,197.1,169` (Vine St), and West Medford via the Places menu.
- Not verified: real GPU and phone hardware frame times (headless only), Wellington, and audio.
- I first wrote `cap.cjs` into the shared `/tmp/gauntlet/critique-r3/scripts/`, which already held other critics' files. A copy is now in `life/_work/`.
