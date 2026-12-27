# Buildings and fronts, round 4 (worker report)

Branch `natea/walk-buildings`. I merged `openspec/port-to-medford` at 08f50ad with a fast-forward and rebuilt the bundle; there was nothing to resolve. Commits are local and not pushed.

| Commit | What |
| --- | --- |
| e726d79 | Personal-name screen for sign names (lead ruling) |
| 70497b7 | Shop glass, displays, shop doors, painted boards, masonry, foundations, lanterns, side entries, crowns |
| 11f4049 | A shop's side windows take its window display too |
| fc502a1 | README buildings row |

## Biggest gap: the shop ground floor read as a lit box behind a black slab

Each part of that gap and what I changed:

- **No reflection in the glass.** The fix is in `walls.mjs` (`MEDFORD_GLASS`), which hooks the shared room shader without editing `viewer/`.
  - A shop window now shows the street opposite over its room. The street is a row of facades 70 ft away, with windows, a ragged roofline and the road below. The reflection moves with the view.
  - It also shows a soft slanted sheen and some sky. The reflection is weak head on and strong at a slant.
  - By day the shop room is dimmed slightly so the reflection reads.
  - A test checks that the two shader lines it rewrites still exist in `viewer/window-sky.js`.
- **Every shop showed the same bookshop.** Each shop now has a window display drawn in front of the shared room (`relief.mjs` `shopDisplay`). There are six kinds:
  - shelves only;
  - flowers or produce on stepped stands;
  - a clothes rail;
  - a cafe curtain on a rod;
  - blinds half down;
  - posters with a lit panel.

  Where a board carries an OSM name, the OSM tag steers the display: a florist or grocer gets stands, a clothes shop a rail, food a cafe curtain, a salon blinds, an office an office room. Otherwise the segment's seed picks it.
  - About 1 in 6 unnamed shops is an office room.
  - A shop's side windows take the same display.
  - Shapes and colours only. There is no lettering in any display.
- **Unnamed fascia was a black void.** An unnamed board is now a painted signboard in one of nine mid or light colours, with a raised panel, a pinstripe, end blocks and a moulded cap. Every segment gets a board; none are left off.
  - Two or more gooseneck lamps stand over each board.
  - Named boards keep their lettering.
- **No door you could pick out.** Every storefront building wide enough (most segments; the test asserts more than 80%) gets its own entry bay at one end. It has:
  - deep return jambs that set the door back from the display windows;
  - a painted door from a 7-colour palette, with a glazed upper half, a kick plate and a pull;
  - a transom up to the board, a step and a lantern.

  A narrow shop keeps the shared storefront's own recessed door.

## Items the critic called broken

- **Dark grey slab at `med-square-d-4-turnR`.** Not a building. I reproduced the shot and switched meshes off one at a time. The slab is the mesh "Medford fittings" in group "kerbside furniture -2_-1" (life.mjs): the camera walks into a kerbside fitting. That is the life piece's file, so I did not change it. It needs either collision with kerbside fittings or culling the fitting the camera stands inside.
- **Black fascia bands.** Fixed (see above).
- **West Medford opens on a side elevation.** That is the start camera or the critic's chosen hash, not buildings code. The side windows of that brick shop now vary their display instead of all showing bookshelves.

## Further gaps

1. **Masonry blocks: punched windows with no trim, same interior.**
   - Older masonry (before 1950, or no recorded year) whose assessor style reads as office or modern now uses an apartment-period bay. That brings stone sills, lintels and paired sashes in the near relief, and single-window masks with sills and lintels on far walls.
   - Masonry walls of two or more storeys get a granite base course.
   - Office bays mix in home rooms (1 in 3) so lit windows differ.
2. **House entries and foundations.**
   - Every body wall gets a foundation band standing proud of the wall from below the ground to just over the first floor: concrete, brick or fieldstone under wood houses, granite under masonry.
   - Front doors get a wall lantern.
   - 3 in 5 wood houses and three-deckers with a front get a side entry on their longest square side wall, near the front, with a hood or portico and a stoop with rails. This answers "turn and you see a long side wall with no door".
3. **Commercial rooflines alike.**
   - Each shop-row segment may now carry a crown: a raised centre panel with its own cap, or end blocks (`fronts.mjs` crown, drawn in `shell.mjs`).
   - Single-building shop walls can now step their parapet too (0, 1.5 or 2.5 ft).
4. **Settle time.**

   | Case | Settled first frame |
   | --- | --- |
   | Critic's capture | 1.5 to 3.6 s |
   | Mine, warm cache, same machine | 0.9 to 2.5 s |

## Lead ruling: personal names on signs

- `medford_walk/signs.py` `personal()` drops a recorded name that:
  - carries a personal title or credential (Dr, DMD, DDS, MD, Esq, Atty, PhD, CPA and the like);
  - or is only a given name and surname, with an optional middle name or initial;
  - or is only a practitioner's two or three capitalised words on a doctor, dentist or lawyer tag.
- A name with a trade word stays: "Bob's Italian Foods", "Maria Fabiano Realty", "Edwin Ginn Library", "James Joseph Salon".
- One record was dropped: "Dr. Isabelle Jaillet, DMD". 400 names remain. Its board stays plain (now a painted signboard).
- The file's "about" text records the count.
- `--check` fails if any kept name trips the screen. `medford_walk/test_signs.py` has 3 tests.

## Checks

All green:

- `.venv` `check_project.py`
- bare `python3.13 check_project.py`
- `check_project.py --viewer`
- `check_cities.py`
- `medford/check_pages.py`
- `fronts.test.mjs`: 13 pass
- `walk.test.mjs`: pass
- `walk.e2e.cjs`: desktop 16.7/16.8 ms (main thread 6.8/9.7 ms), phone 16.7/16.8 ms (6.5/9.4 ms)

Geometry mode shows no fronts (`med-square-geo-d-1-turnR.png`).

## Frame times

From the critic's replay script against my build:

| Case | Median | p95 |
| --- | --- | --- |
| Walking, 1400x900 | 16.7 ms | 16.7 to 16.8 ms |
| Walking, 390x844 | 16.7 ms | 16.8 ms |
| Standing still, both sizes | 16.7 ms | 16.7 to 16.8 ms |

One 33 ms frame appears in some walks, as in round 3.

## Captures

`/tmp/gauntlet/capture-buildings-r4/` holds 15 runs with the critic's names and actions, plus `log.jsonl`.

- Opening view and close-up: `med-square-d-*` and `med-square-shops-d-*`.
- Square-on shop view: `med-square-face-d-*`.
- Places: `med-salem-d-*`, `med-salemfar-d-*`, `med-vine-d-*`, `med-westmed-d-*`, `med-welling-d-*`.
- Phone: `med-square-p-*`, `med-vine-p-*`, `med-westmed-p-*`, `med-welling-p-*`, `med-square-walk-p-*`.
- Geometry mode: `med-square-geo-d-*`.

## Shared-file edits

- `medford/walk/src/style.mjs`, the marked `[gauntlet buildings]` block: the illustration list now names glass reflections, side entries, lanterns, foundations, shop doors, window displays and board lamps.
- `medford/walk/README.md`, buildings row.
- No other shared file. `app.mjs` was patched only locally to debug and restored before any commit.

## What still loses

- **The kerbside-fitting slab** (life.mjs) when the walker walks into a fitting.
- **The glass reflection is a stand-in.** It is an illustrated street opposite, not the real scene, so it does not show actual neighbours or parked cars.
- **The shared shop room still has shelves** behind most displays. The displays sit in front of it.
- **Masonry depth.** Windows on masonry far beyond the relief range are still the painted mask, with no real reveal depth.
- **Massing.** Medford's commercial massing stays lower and plainer than Central Square. That follows the records.
- **The dirt strip at house bases** comes from the ground piece. The new foundation band stands above it.
