# Critique r1: controls, movement and feel

Judged 2026-12-27 from the running pages at http://127.0.0.1:8791/. I drove them in headless Chrome (playwright-core, Metal ANGLE) at 1400x900, and at 390x844 with touch and mobile emulation. All screenshots are in `/tmp/gauntlet/critique-r1/feel/`. The blind A/B pairs are in `feel/ab/`, and `feel/ab/key.json` records which side was which. Scripts are in `/tmp/gauntlet/critique-r1/scripts/`.

- First page: Cambridge, `walk.html#street=central` (commercial) and `walk.html#point=4338,-1581` (Norfolk St, residential).
- Second page: Medford, `medford/walk/#-1398.3,-325.6,90` (Medford Square, commercial) and `#1032.2,197.1,169` (Vine Street, residential).

## Verdicts

| Matched pair | Verdict | Deciding evidence |
| --- | --- | --- |
| Commercial square, desktop | **FIRST WINS** | First ten seconds. Cambridge opens on a crosswalk looking down a lit avenue with signals, a named stop chip and an obvious next action. Medford Square opens on a parking lot and a curb island under the header "Riverside Avenue", while the chip beside it says "Medford Square". Clicking near the scene picked a tree ("Pear, Callery") rather than a building. (`ab/square-desk-01-start.png`: A = Cambridge, B = Medford; `ab/square-desk-10-inspect.png`: A = Cambridge, B = Medford) |
| Residential street, desktop | **SECOND WINS** (narrowly) | Turning at corners. With Turn queued and Walk running at 4×, Medford took Vine → Franklin → Park Street over 36 s, turned cleanly at each junction and kept walking. Cambridge turned once, hit "End of this route", and parked facing a clapboard wall for the remaining 25 s (`turnseq-medres-strip.png` vs `turnseq-camres-strip.png`). Search for a street also lands better in Medford: "Salem" + Enter puts you centred on Salem Street, looking down it. "Norfolk" + Enter in Cambridge drops you in a back lot pitched up at the sky (`ab/square-desk-13-search-enter-3s.png`: A = Cambridge, B = Medford). Medford loses on the inspector (see gap 2). |
| Commercial square, phone | **FIRST WINS** | Medford gives up about 50 px at the bottom to a permanent three-line credit block, with orange "reuse terms unconfirmed" text. The street title is clipped ("Riverside Avenu"), and the Places menu has the Display button drawn over its first row. (`ab/square-phone-01-start.png`: A = Cambridge, B = Medford; `ab/resid-phone-14-places-menu.png`: A = Cambridge, B = Medford) |
| Residential street, phone | **TIE** | Walking, swipe-to-look and tap-to-step behave the same, and the views are comparable. Medford's credit block and menu overlap cost it what its cleaner Display panel earns (`ab/resid-phone-01-start.png`: A = Medford, B = Cambridge; `ab/resid-phone-15-display.png`: A = Cambridge, B = Medford). |
| **Overall** | **FIRST WINS** (narrowly) | Frame pacing and controls match. Medford is better at walking through junctions and at search landings. It loses the first impression at its flagship place, the inspector, and phone layout polish. |

## Measurements

| | Cambridge | Medford |
| --- | --- | --- |
| Cover gone, desktop (2 runs, sequential, localhost) | 1.50–1.91 s | 2.65–2.83 s |
| Cover gone, phone | 1.25–1.44 s | 2.13–2.97 s |
| Settled after cover | +40–60 ms | +10–15 ms (no visible pop-in after the cover lifts) |
| Bytes transferred | 25.1 MB | 8.2 MB |
| Frame time standing still | 16.7 ms median and p95 | 16.7 ms median and p95 |
| Frame time while walking (6 s) | 16.7 / 16.8 ms; one or two hitches of 233–250 ms | 16.7 / 16.8 ms; one to three hitches of 217 ms |
| Arrow-key walking | 16.7 ms, no frame over 33 ms | same |
| Search Enter to settled view | about 3.8–4.3 s | about 3.1 s |
| Illustrated → Geometry switch | about 3.1–3.3 s | about 3.0–3.4 s |

Headless Chrome was capped at 60 Hz, so both pages hit the cap. Over a real network Medford's smaller download would probably make up its roughly 1 s slower start; on localhost it is slower to first frame.

## The biggest remaining gap

**Medford's flagship place does not open on a place.** In the first ten seconds Medford Square shows asphalt, a parking lot and a brick island; nothing says "square". The header names a different street ("Riverside Avenue") from the chip next to it ("Medford Square"), so a newcomer can't tell where they are. Cambridge opens on a framed avenue with signals, storefronts and a stop name that all agree.

What to change: choose the opening pose and heading at Medford Square so the first frame looks along the main commercial frontage from the sidewalk or crosswalk. Make the header and the place chip agree, or show both as "Medford Square · Riverside Avenue". Do the same check for every entry in the Places menu.

Screenshots: `ab/square-desk-01-start.png` (A = Cambridge, B = Medford), `first10-med-6000ms.png`, `ab/square-phone-01-start.png` (A = Cambridge, B = Medford).

## Further gaps, largest first

1. **The inspector headlines an ID, not an address.** Clicking a house on Vine Street opens "Structure 232863_907741", then a snapshot and row line, outline provenance and paragraphs of caveats, with no street address on top, though its own assessor line names the parcel. Cambridge's card leads with "375-381 Norfolk St", then a short key/value table and one action. Fix: lead with the address from the assessor parcel, then type, storeys and year. Move snapshot, row, outline source and caveats into a fold. (`ab/resid-desk-inspect-building.png`: A = Medford, B = Cambridge)
2. **The phone layout loses space and stacks badly.** Three lines of credits, one in orange warning text, take the bottom of every phone frame. The title is clipped. The open Places menu sits under the Display button, which shows on top of "Medford Square". Fix: fold the credits into the Display panel or a single "Sources" link on phone, keep menus above the other bar buttons, and let the title shrink or wrap. (`ab/resid-phone-14-places-menu.png`: B = Medford; `ab/square-phone-01-start.png`: B = Medford)
3. **Clicks land on trees and ground before buildings.** In the square, a click at the right of the view opened a tree record. On phone, a tap opened a "Ground" card with coordinates and a parcel LOC_ID. Each is a valid record, but in the first minute a click should return the building the user is looking at. Fix: give structures priority within a small radius around the pointer, and open tree or ground cards only on a direct hit with no structure nearby. (`ab/square-desk-10-inspect.png`: B = Medford; `ab/resid-phone-10-inspect.png`: A = Medford)
4. **Load is about 1 s slower to first frame** on localhost (2.1–3.0 s against 1.3–1.9 s), even though Medford downloads a third of the bytes. The blank cream cover with "Opening Medford Square…" is all the user sees for that second. (`first10-med-1500ms.png` vs `first10-cam-1500ms.png`)

## Plainly broken or ugly in the second page (this piece)

- Phone: the Display button draws over the first row of the open Places menu (`resid-phone-14-places-menu.png`, B; the same in `square-phone-14-places-menu.png`, B).
- Phone: the street title is cut off mid-word ("Riverside Avenu") in `square-phone-01-start.png`, B.
- Desktop: the Display summary does not show an open state (no dark fill, chevron still down) while its panel is open; Cambridge does show it (`ab/square-desk-15-display.png`, B = Medford).
- The header street name and the place chip disagree at Medford Square ("Riverside Avenue" / "Medford Square").
- While walking at 4×, buses, vans and trucks drive straight through the camera (`turnseq-medres-strip.png`, frames in row 3 and row 4). Cambridge does the same (a car head-on in `square-desk-05-turn-after4s.png`, B), so this does not count against Medford here. It is still visible.
- Geometry mode in Medford paints thick orange, purple and teal street bands across the ground plane. They read as a diagram rather than the street and dominate the lower half (`ab/square-desk-17-geometry-2.5s.png`, A = Medford). I note it as a feel issue, not a verdict driver.

## Not verified

- Real devices: frame rates were capped at 60 Hz in headless Chrome, and touch was emulated through CDP. Pinch and two-finger gestures were not tested.
- Clicking the minimap: I clicked its centre (your own position) in both pages and nothing happened in either; I did not test jumping to another point.
- Network load times: I measured on localhost only.
