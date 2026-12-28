# Buildings and fronts: Medford Walk against the Cambridge walk (round 3)

Critic: buildings and fronts only. Pages driven in headless Chrome (playwright-core, Metal ANGLE) at 1400x900 and 390x844 on 2026-12-27.
Screenshots: `/tmp/gauntlet/critique-r3/buildings/`. Script and raw log: `buildings/_script/bshoot.cjs`, `buildings/_script/log.jsonl`.
File prefixes: `cam-` = first page (Cambridge walk), `med-` = second page (Medford Walk). `AB-*.png` are the blind side-by-side pairs.

## Verdicts

| Matched pair | Files (A / B) | Which was which | Verdict |
| --- | --- | --- | --- |
| Commercial square, opening view, desktop | `cam-central-d-0` / `med-square-d-0` | A = first, B = second | FIRST WINS |
| Shopfronts up close, desktop | `AB-desktop-shopfronts-close.png` (left / right), plus `cam-central-shops-d-1-turnR` and `med-square-shops-d-2-walk` | left = second, right = first | FIRST WINS (clearly) |
| Commercial, phone, opening and after a turn | `AB-phone-commercial-open.png`, `AB-phone-commercial-turn.png` (left / right) | left = second, right = first | FIRST WINS |
| Shop block off the square (Salem Street / Prospect St) | `med-salem-d-1-turnL`, `med-salem-d-2-turnR` / `cam-central-shops-d-1-turnR` | | FIRST WINS |
| Residential street, opening view, desktop | `cam-norfolk-d-0` / `med-vine-d-0` | A = first, B = second | TIE |
| Residential street, opening view, phone | `AB-phone-residential-open.png` (left / right) | left = first, right = second | FIRST WINS (narrowly) |
| A house front, close, phone and desktop | `AB-phone-residential-fronts.png` (left / right), `cam-norfolk-d-2-turnR` / `med-vine-d-1-turnL` | left = first, right = second | FIRST WINS |
| Feel: settle time, walking frame time, tap on a building | `_script/log.jsonl`, `AB-desktop-residential-tap.png` | | TIE on frame time and tap; first faster to settle |
| **Overall, this piece** | | | **FIRST WINS** |

What the second page does well, seen in the page: Vine Street and Wellington read as real Medford two-families. They have two-storey porches with columns and balustrades, gables, clapboard and shingle, railed stoops, and varied paint (`med-vine-d-0`, `med-vine-d-1-turnL`, `med-welling-d-1-turnL`). Upper storeys on High Street have sash windows with sills and drawn shades, and a dentil cornice (`med-square-shops-d-2-walk`). Some fronts carry lettered names (Ebisuya, Elements Massage, Islamic Cultural Center of Medford). The residential opening view on desktop is as good as Norfolk St. Where the second page loses is the commercial ground floor and the masonry blocks.

Measured feel (headless, same machine, both run the same way):
- Time to a settled first frame: first 1.2 to 1.9 s; second 1.5 to 3.6 s (Medford Square 3.6 s on a cold load, 2.1 s warm).
- Frame time walking 5 s with W held: both 16.7 ms median, 16.7 to 16.8 ms p95. One 33 ms spike in most Medford walks; one 66 ms spike in one Cambridge walk.
- Clicking a house front: both open a building panel for the structure that was clicked (`AB-desktop-residential-tap.png`). Medford also outlines the parcel. Tie.

## Biggest remaining gap

**The Medford shop ground floor reads as a lit box behind a black slab, not a shopfront.** On High Street, Salem Street and in West Medford:
- The glass has no reflection at all. You see straight into a flat-lit room. On the first page the same kind of window shows sky and street in the glass over the interior, with ceiling panels and lights (`AB-desktop-shopfronts-close.png`, right half).
- Every shop interior I reached is the same bookshop: shelves of coloured book spines and pendant lamps. That covers three High Street views, Salem Street and the side windows in West Medford (`med-square-d-1-turnL`, `med-square-d-3-settle-walk`, `med-salem-d-1-turnL`, `med-westmed-d-0`). The first page varies its window contents: florist buckets, a counter, shelving (`cam-central-shops-d-1-turnR`).
- Where a shop has no recorded name, the fascia is a plain solid near-black or navy band running the width of the shop (`med-square-shops-d-2-walk`, `med-salem-d-1-turnL`). It reads as a hole in the building.
- The glazing runs as one continuous mullioned strip. Along a whole block you cannot pick out a shop door, a recessed entry or a change of bay (`med-square-shops-d-2-walk`). Cambridge shows doors, sign lamps on goosenecks over each fascia, a stone bulkhead under the glass and a different treatment per shop.

What to do, described by the result: standing on a Medford sidewalk, the glass should show some sky and street over the interior. Neighbouring shops should not show the same interior. Each shop needs a door you can see. An unnamed shop's fascia should look like a painted or panelled sign board with a cap and trim, not a black void. Add nothing presented as a name that no record gives.

## Further gaps, largest first

1. **Masonry blocks have punched windows with no depth or trim, and the same interior in every lit window.** On the three-storey brick building on Salem Street (`med-salem-d-2-turnR`), the brick school or office block on Vine Street (`med-vine-d-3-walk`, right) and the West Medford brick blocks (`med-westmed-d-2-turnR`), windows are dark frames flush with the wall: no stone sill, no lintel, no visible reveal. There is no base course or cornice line, and almost every lit window shows the same pendant lamp over the same desk. The first page's brick buildings have deep reveals, sills and lintels, and a cornice (`cam-central-d-1-turnL`, `cam-central-d-3-settle-walk`, `cam-norfolk-d-0`).
2. **House entries and foundations are thin.** Medford houses sit straight on the lawn with a brown dirt strip at the base and no foundation band (`med-vine-d-1-turnL`, `AB-phone-residential-fronts.png`, right). Front doors are flat panels in the wall. The Norfolk St house front has pedimented window heads, an entry hood on columns, a house number, a wall lantern, a five-step stoop with rails, a brick foundation and a fence (`cam-norfolk-d-2-turnR`). Turn to face Medford houses and you often get a long side wall with no door (`med-vine-d-2-turnR`, `med-welling-d-2-turnR`).
3. **Commercial rooflines are flat and alike.** On High Street and Salem Street every block ends in the same thin flat cap at the same few heights, apart from the one dentil cornice (`med-square-d-0`, `med-square-d-4-turnR`, `med-salemfar-d-1-walk`). The first page's square mixes cornices, parapets, gables and a spire (`cam-central-d-0`, `cam-central-d-1-turnL`). Medford's real massing is lower, and that is allowed. The gap is that the cornices and parapets have no variety.
4. **Slower to settle.** Medford took 1.5 to 3.6 s to settle against Cambridge's 1.2 to 1.9 s. Frame time while walking is level with the first page.

## Plainly broken or ugly in the second page (this piece)

- After walking forward into a High Street shopfront on Bradlee Road and turning right, a flat dark grey slab with no texture fills the lower right quarter of the screen. It is the bulkhead or wall seen edge-on from inside its own face (`med-square-d-4-turnR`). The first page also lets you walk up against a wall (`cam-central-d-3-settle-walk`), but its wall keeps its brick texture.
- The black fascia bands described above (`med-square-shops-d-2-walk`).
- West Medford opens facing the windowed side wall of a brick shop, with the shop's front cut off at the left edge (`med-westmed-d-0`). The first view of the place is a side elevation.
- Not seen in any capture: z-fighting, floating buildings, or buildings popping in while walking. No page errors in any run.

## Left unverified

I checked the Illustrated mode only. I did not judge Geometry mode, night or weather, or any Medford place beyond the five listed plus Vine Street. Frame times come from headless Chrome on this Mac, not a real phone.
