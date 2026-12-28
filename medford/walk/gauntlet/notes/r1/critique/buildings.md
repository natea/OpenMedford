# Critique r1: Buildings and fronts

Critic: buildings. Pages: first = `http://127.0.0.1:8791/walk.html` (Cambridge), second = `http://127.0.0.1:8791/medford/walk/` (Medford). Both in Illustrated mode. Captured 2026-12-27 (local) in headless Chrome (Metal, GPU on) with `buildings/tools/bshoot.cjs`. All screenshots are under `/tmp/gauntlet/critique-r1/buildings/` (pairs at the top level, every raw frame in `raw/`, per-run numbers in `runs.jsonl`).

## Verdict

**Overall: FIRST WINS.**

Medford's houses are now good. Its gable and hip roofs, clapboard and shingle, trimmed sash windows, interiors seen through the glass, doors and stoops hold up close to Cambridge on a residential street. Its commercial places are well behind. Medford Square and High Street do not read as a main street. Ground floors are blank wall bands or thin dark strips. There are no sign bands, awnings or cornices, and the same brick box with the same white-trimmed windows repeats. Cambridge's Central Square has a continuous, layered street wall of shopfronts.

| Pair | Files (A / B) | Which was which | Verdict | Why |
| --- | --- | --- | --- | --- |
| p1 commercial, mid-block | `p1-commercial-midblock-A/B.png` | A = first, B = second | **FIRST WINS** | A: shopfronts with sign bands, gooseneck lamps, deep mullioned glazing with reflections, piers and cornice lines. B: High St brick two-storey blocks; the shop glazing is a low strip with no sign band, awning or cornice, and every block has the same brick and white window trim. |
| p2 commercial, place start view | `p2-commercial-start-view-A/B.png` | A = second, B = first | **FIRST WINS** | A (Medford Square start) faces a parking-lot corner. The main buildings are a curved brick end wall with no windows and a long tan block whose ground storey is a blank band. B is an enclosed avenue lined with ground-floor shops. |
| p3 commercial, after walking | `p3-commercial-walking-A/B.png` | A = first, B = second | **FIRST WINS** | A: both sides lined with shopfronts and signs as far as you can see. B: a grey office corner with a blank ground storey, and on the far side a shop row that reads as one dark stripe. |
| p4 residential street | `p4-residential-street-A/B.png` | A = first, B = second | **TIE** | B has cleaner, more consistent pitched roofs and good window trim. A has more variety (brick triple-deckers with bays, clapboard, colours) and better stoops. Each wins some things. |
| p5 residential, front door close | `p5-residential-front-door-A/B.png` | A = first, B = second | **FIRST WINS** | A: pedimented porch on columns, baluster railings, house number, bay windows. B: a good door, hood and window trim, but the stoop handrails are disconnected dashes floating off two posts, and there is no porch. |
| p6 phone, commercial | `p6-phone-commercial-A/B.png` | A = second, B = first | **FIRST WINS** | B fills the phone frame with a shop front, sign and upper storeys. In A the High St shop row is a distant brick band with a dark base, and the shopfronts are unreadable at 390 px. |
| p7 phone, residential | `p7-phone-residential-A/B.png` | A = first, B = second | **FIRST WINS (narrow)** | A shows bays, stoops and brick texture on the near houses. In B the houses are pushed to the edges and read as small, uniform beige gables. |

Feel (measured, not judged by eye): the two pages are level. Time to the settled first view was 3.0 to 3.6 s for both under the same load (the other critics were running headless Chrome at the same time). While standing and walking with the arrow keys, both held a 16.7 ms median frame and a 16.8 ms 95th percentile, desktop and phone. The single worst frame was Cambridge's, at 50 ms on Norfolk St. Near detail on Medford did not visibly pop in across an 8-frame walk along High St (`raw/med-highwalk-desktop-seq1..8.png`). Feel is not where this piece loses.

## The single biggest gap

**Medford's commercial frontage does not look commercial.** Stand at Medford Square or on High Street and look along the street. Ground floors are either a blank, untextured storey-high band with a darker base, or a low dark glazing strip flush with the brick. Above them sit identical brick or plaster boxes with a thin coping and the same white-trimmed sash windows. There is no sign band, awning, cornice, pier rhythm, recessed entrance, storefront bulkhead or transom, so a run of shops reads as one stripe from 50 ft away and vanishes on a phone.

What to do, so it is visible: on every structure the builder already classes as shop, office or mixed-use along a street-facing wall, give the ground storey a real storefront:

- a recessed entrance
- a bulkhead below the glass and a transom above it
- piers between bays
- a projecting sign band (it may be blank or generic, since lettering would claim a record)
- a cornice or parapet cap at the top
- awnings on some bays

Make the ground storey visibly taller than the upper storeys. Also stop drawing a windowless ground storey on any non-house street wall.

Screenshots that show it:
- `raw/med-square-desktop-0start.png`, `raw/med-square-desktop-4other.png` (Riverside Ave: long tan block, blank ground storey, blank curved end)
- `raw/med-sq-a-desktop-R.png` and `raw/med-highwalk-desktop-seq3.png` (High St shop row: a dark stripe with no signs or cornices; the grey office corner has a blank ground storey)
- `raw/med-high-phone-R.png` (the same row on a phone: the shops can't be read)
- For the bar: `raw/cam-central-desktop-1turnR.png`, `raw/cam-central-desktop-3close.png`

## Further gaps, largest first

1. **Curved and many-sided outlines get no windows.** The curved brick end at Riverside Ave and Ashland St, and the rounded end of the tan block, are blank walls right at the Square. Put windows on a curved run, or at least carry the storey belts and window rhythm round it. See `raw/med-square-desktop-0start.png`, `raw/med-square-desktop-2turnL.png` and `raw/med-sq-c-desktop-L.png`.
2. **Stoops and porches are thin.** Handrails are drawn as a bare post with floating dash segments. There are no balusters, no porch columns or pediments, and almost no front porches on Vine St two-families (Wellington has some porch rails). This is the single thing that most separates a Medford front door from a Cambridge one. Compare `raw/med-vine-desktop-2side.png` and `raw/med-vine-desktop-0start.png` (left house) with `raw/cam-norfolk-desktop-2side.png`.
3. **Residential sameness.** A narrow palette of beige, grey and grey-blue, one trim colour, one shingle colour, no bay windows, no eave returns or corner boards, no window hoods, and the same massing repeated. It shows down the street at distance. See `raw/med-vine-desktop-1walked.png` and `raw/med-wellington-desktop-0start.png`, against `raw/cam-norfolk-desktop-4other.png` (cornice, corner boards, hoods, fence).
4. **Large buildings are wallpapered boxes.** The 7 to 8-storey brick block on Salem St is a uniform window grid with no base, no top and no change in rhythm. See `raw/med-salem-desktop-0start.png` and `raw/med-salem-desktop-2side.png`. The Cambridge towers have piers, spandrels, a ground-floor base and a top.

## Plainly broken or ugly in the second page (this piece)

- **Material mismatch on a curved wall** at High St and Bradlee Rd. The faceted wall is flat untextured beige panels with a band of brick only along the top, and the two finishes meet in a hard, jagged line. See `raw/med-sq-a-desktop-L.png`.
- **Floating handrail dashes** on stoops: short dark segments hang in the air beside the posts and are not joined to anything. See `raw/med-vine-desktop-2side.png` and `raw/med-vine-desktop-0start.png`.
- **Brick tone seam** halfway along a wall: the brick abruptly changes tone at a vertical line. See `raw/med-west-desktop-0start.png` (at about x = 770).
- **Blank storey-high ground band** on the long tan block facing the Square, with a darker base strip and no door anywhere along it. See `raw/med-square-desktop-4other.png`.
- Minor, tap: clicking a house opens a clear record card, but nothing in the scene or minimap marks which building was picked, and the card's title is a structure ID instead of the parcel address the page already has. Cambridge titles the card with the address and marks the lot on the minimap. See `raw/med-vine-click-desktop-tap.png` and `raw/cam-norfolk-click-desktop-tap.png`.

No z-fighting, flicker or pop-in was seen on buildings in any frame taken.

## Method notes

- The matched places:
  - Commercial: Cambridge `#street=central` against Medford Square (`#-1398.3,-325.6,90`) and High St at Bradlee Rd (`#-1750,-180,90`).
  - Residential: Norfolk St (`#point=4338,-1581`) against Vine St (`#1032.2,197.1,169`).
  - West Medford, Salem St and Wellington were also checked.
- Each place was shot at 1400x900, and the matched pairs also at 390x844 (touch, DPR 1). Shots were taken at the start view, after 4 s of walking (Arrow Up), after turning to face the buildings, close to a facade, and turned back.
- Some of my hash positions (`med-sq-b`, `med-sq-d`) landed inside a building, because a `#east,north` hash places you exactly there. Those frames are not counted as defects.
- An A/B key is in `buildings/ab-key.json`.
- Caveat: other critics' scripts shared this machine and GPU. While I was setting up, a broad `pkill -f shoot.cjs` I ran may have stopped another critic's run that used the shared `scripts/shoot.cjs` name.
