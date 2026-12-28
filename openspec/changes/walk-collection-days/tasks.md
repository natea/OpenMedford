# Tasks

## 1. Built (uncommitted on natea/detailed-trucks)

- [x] 1.1 Calendar in `medford/walk/src/waste.mjs` from the booklet, with holiday delays and the booklet's end. Verify: `node --test medford/walk/walk.test.mjs` collection days test.
- [x] 1.2 Sample street days: 25 whole-street rows of list F, with source and dates in the file header.
- [x] 1.3 Refuse truck model `tour/traffic/garbage75.glb` with copyright line; row in `tour/traffic/README.md`. Verify: truck test.
- [x] 1.4 Refuse truck in the sim: listed street only on its day, one at a time, stop and go. Verify: headless Chrome on Fourth Street for 25, 26, 27, 28, 29 December 2026 and 2 August 2027.
- [x] 1.5 Trash and recycling carts with the City's lid colour, compost bins, leaf bags.
- [x] 1.6 Legend line, `medford/walk/README.md` Collection days section, `?day=` override.
- [x] 1.7 Rebuild the bundle; run `python3 check_project.py` and `python3 check_project.py --viewer`. Verify: all pass, `bundle.mjs --check` matches.

## 2. Full street list

- [x] 2.1 Owner supplies the City's current collection street list: `recycling-by-street.html` and `.pdf` in `sources/medford/recycling/`, saved 2026-12-28. The lists are sixteen images inside the page.
- [x] 2.2 Check the 25-street sample against the saved page. Result: all 25 rows match.
- [x] 2.2a Review gate: owner approves the bulk import of the other fifteen lists (approved 2026-12-28).
- [x] 2.3 Import all sixteen lists as printed into `medford/walk/src/waste-streets.mjs`, with source and date. Two independent reads agreed on every code. Verify: 680 rows, 633 streets with one day, 607 of the Walk's 743 street names matched; the 26 unmatched listed names are in the README.
- [ ] 2.4 Split streets (23 names): match house-number ranges and stretches to the address layer, or keep them unresolved.
- [ ] 2.5 Owner looks over the 26 listed names with no street in the Walk and the five doubtful spellings (Lakeview, Earl Terrace, Fells Terrace, Turrell Ave, White St).

## 3. Viewing

- [ ] 3.1 View a recycling Green week, a yard and leaves week and a delayed Saturday in the scene, not only in tests.
- [ ] 3.2 Compare the same place and camera before and after on desktop and phone width; record frame time.
- [ ] 3.3 Confirm the compost bin's colour and look from a source, or keep it marked as assumed.

## 4. Finish

- [x] 4.1 Owner approves the commit (70aa1751 and the street list import, both approved 2026-12-28).
- [ ] 4.2 Add the next booklet's calendar when the City publishes it (after 30 June 2027).
