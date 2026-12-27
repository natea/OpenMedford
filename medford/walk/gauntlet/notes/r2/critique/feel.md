# Critique r2: controls, movement and feel

Critic: fresh eyes, controls/movement/feel only. Pages driven in headless Chrome (playwright-core, GPU on, 1400x900 and 390x844 touch), 2026-12-27. Screenshots in `/tmp/gauntlet/critique-r2/feel/`, scripts in `/tmp/gauntlet/critique-r2/feel-scripts/`, raw numbers in `stage1.json`, `stage2-*.json`, `stage3.json`, `stage4.json`, `stage6.log`.

First page: Cambridge (`walk.html#street=central`, Norfolk St `#point=4338,-1581`). Second page: Medford (`medford/walk/#medford-square`, Vine St `#1032.2,197.1,169`).

## Verdicts

| Matched pair | A / B files | Which was which | Verdict |
| --- | --- | --- | --- |
| Commercial square, desktop | `ab-square-desktop-A.png` / `-B.png` | A = Cambridge, B = Medford | **FIRST WINS** |
| Residential street, desktop | `ab-resid-desktop-A.png` / `-B.png` | A = Medford, B = Cambridge | **FIRST WINS** (narrow) |
| Commercial square, phone | `ab-square-phone-A.png` / `-B.png` | A = Medford, B = Cambridge | **FIRST WINS** |
| Residential street, phone | `ab-resid-phone-A.png` / `-B.png` | A = Medford, B = Cambridge | **TIE** |
| **Overall** | | | **FIRST WINS** |

Why, pair by pair:

- **Square, desktop.** In the walk-through-a-turn sequence B stares at a lawn while A looks straight down the road. Cambridge's Walk stays in the lane and keeps the street ahead in frame through the corner. Medford's Walk swings onto kerbs, lawns and parked cars (`m-walk1x-square.png`). Cambridge is also ready in 0.65 to 0.9 s, against 2.7 to 3.4 s for Medford (3 cold runs each). Cambridge's inspector is a finished card. Medford has better search ranking and real wall collision, but at the square that does not make up the difference.
- **Residential, desktop.** Close. Medford wins on collision: Cambridge walks straight through a house into its interior (`cam-resid-desktop-9b-pushed-wall-5s.png`), while Medford slides along the wall (`med-resid-desktop-9b-pushed-wall-5s.png`). Medford also wins on search. Cambridge wins on load time (0.9 s vs 2.4 s), on the inspector, and on the Geometry-to-Illustrated switch, which is instant in Cambridge and pops in over about 0.8 s in Medford (`m-geoback.png`). The broken selection marker on the Medford house settles it (`crop-med-resid-select.png`).
- **Square, phone.** Cambridge is first to a usable view. Its opening frame shows the street, not mostly sky and asphalt. Its inspector is cleaner. Medford's phone view does put Illustrated and Geometry on the top level, where Cambridge hides them in Display.
- **Residential, phone.** Medford's phone bar is cleaner. Cambridge leaves a "Map location · City map point, no lot" toast over the scene at open (`cam-resid-phone-0-settled.png`). Medford is slower to first view (2.3 to 2.6 s vs 0.85 to 1.7 s). Touch-drag look, the hold-+ step and frame time were equal.

Equal on both pages: frame time while idle, walking, turning and touch-looking (median 16.7 ms, almost no hitches at 1x on this machine; `stage6.log`). The two control bars are laid out almost identically, and the Turn menu has the same structure. Both hold up at 4x walking, with about 11 to 13 frames over 50 ms in 18 s on each page (`stage4.json`).

## Biggest remaining gap

**Walk does not hold the street at Medford Square.** Press Walk at the opening view and choose a turn (the Brooks Lane left offered by Turn). At normal 1x pace the view swerves off the travelled line. By 9 s it heads into a parked car at the kerb. From 15 to 18 s it looks along a curving kerb and sidewalk instead of down the road. From 24 to 27 s it faces a lawn. At 33 s it is pointed at another parked car. Logged at 4x, the camera position zig-zags about 45 to 50 ft sideways within a few seconds, with a heading jink of about 50° and back. The camera does look where it moves, so the route itself bends that way.

Over the same test, Cambridge keeps the walker in the lane with the road ahead centred, and the corner reads as a turn.

What to do: Walk's path at junctions and on short connector streets around the square should follow a smoothed centreline of the carriageway. Keep the camera heading on the street ahead, not on the raw OSM polyline's kinks. Never let the path cross a kerb or a lawn.

Files that show it:
- `m-walk1x-square.png`: Medford 1x on the top two rows, Cambridge on the bottom two.
- `walk1x-med-square-09s.png`, `-15s.png`, `-18s.png`, `-24s.png`, `-27s.png`.
- `m-corner2-med-detail.png`: 4x. The hydrant dead ahead, a lawn, an off-axis curve.
- `m-corner2-square.png`.
- `stage5-med-track.json`: the logged camera track.

## Further gaps, in order of size

1. **Slow first view.** Medford's cover stays up 2.7 to 3.4 s on desktop at the square, against 0.65 to 0.9 s for Cambridge. On the phone it is 2.3 to 2.6 s, against 0.85 to 1.7 s (`stage3.json`, `m-first-seconds.png`). On the phone the cover is only the title and a link, with no line saying what is happening (`t10-med-resid-phone-01200ms.png`). Cut the time to first frame to Cambridge's, for example by showing the near tiles first and building the rest behind the view, and show a status line on the phone cover.
2. **Inspector selection and card.** A tapped structure is marked by a bundle of loose orange lines. They float across the façade at sill height and slant through the lawn and windows, so they read as a glitch, not a ring at the foot (`crop-med-resid-select.png`, `m-4-right-half.png`). The card's heading mixes in the raw structure ID ("16 HIGH ST · structure 232051_907592"). Its second line is a raw assessor string in capitals ("IMPUTED - Small Retail ..."). Height is the only labelled row (`crop-med-square-inspect.png`). Cambridge's card has a clean address title, one primary action and a labelled table (`m-4-inspect-right-desktop.png`). Draw the selection as one clean outline on the ground at the foot of the walls, or as a façade tint. Put the ID under Record details, and give the assessor text plain wording and labels.
3. **Duplicate Turn option at Medford Square.** The Turn menu offers "↑ Ahead · High Street" twice, on desktop and phone (`med-square-desktop-7-turnmenu.png`, `m-7-turn-desktop.png`, `m-phone-square-a.png`). The user cannot tell the two apart.
4. **Mode switch and Display.** Going back from Geometry to Illustrated shows blank, windowless grey walls for about 0.1 to 0.4 s, which then fill in (`geoback-med-resid-100ms.png`, `m-geoback.png`, `med-square-desktop-5c-back-150ms.png`). In the square, faded geometry stripes still lie on the road at 150 ms. Cambridge switches in one frame. The Display panel puts Light in an unstyled native select. It also ends with a developer readout ("1,393 of 17,942 structures in view range · 16.7 ms a frame") (`m-2-display-desktop.png`). The Places menu has no mark for the current place, unlike Cambridge's Views check (`m-1-menu-desktop.png`).

Where Medford is ahead, and should keep it:
- Search ranks streets first and labels each result's kind (`m-3-search-desktop.png`). Cambridge lists bare map-lot codes.
- Keyboard walking stops at and slides along walls. Cambridge walks through façades into interiors (`m-89-square-desktop.png`, `m-89-resid-desktop.png`).

## Plainly broken or ugly in the second page (this piece)

- Selection marker: stray orange lines through walls and lawn (`crop-med-resid-select.png`).
- Turn menu: two identical "Ahead · High Street" rows (`med-square-desktop-7-turnmenu.png`).
- Walk path: swerves over kerbs and onto lawns and parked cars at Medford Square (`walk1x-med-square-24s.png`, `corner2-med-square-045ds.png`).
- Geometry-to-Illustrated pop-in: blank grey walls, then windows (`geoback-med-resid-100ms.png`).
- Collision: walking into a shopfront stops with the camera flush against a blank sign board, so the whole screen is one grey plane (`med-square-desktop-9b-pushed-wall-5s.png`). Stop a little further back.
- Display panel: debug frame-time readout and a native select (`m-2-display-desktop.png`).
- The URL hash does not follow the walker. After walking, `location.hash` still holds the start position (`stage5-med-track.json`: the hash stays `#-1717.8,-224.4,108` the whole time), so a copied link drops you back at the start. Cambridge does the same, so this is parity, not a regression.

## Not verified

- Real phone hardware and real GPUs. All timing is headless Chrome on this Mac with vsync at 60 Hz, so a frame-time tie here may not hold on a weak phone.
- Blind A/B: I had already seen the frames before I made the A/B files, so the pairs were named at random but not judged blind.
- Minimap tap on the phone: neither page moved at the point I tapped, so I made no call on it.
