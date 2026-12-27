# Medford Walk: buildings and fronts, round 2

Worktree walk-buildings, branch natea/walk-buildings, merged to openspec/port-to-medford b29b4ae (fast-forward). Nothing pushed.

## Commits
- 5a132f8 fronts round 2 (fronts.py site address, fronts.mjs, shell.mjs, walls.mjs, relief.mjs, style.mjs list, tests, README, bundle)
- 89eba87 picked-structure ring and address card title (buildings.mjs, ui.mjs marked block)

## Each gap
- Biggest gap, commercial frontage: every street wall (within 60 ft of a centreline) of a shop or office assessor record now gets shopfronts, not just one front wall. Its ground storey is taller (13.5 to 15 ft; upper storeys share the rest, at least 8.5 ft). The shared viewer/shop.js storefront gives piers, a bulkhead, a transom, a recessed door and awnings (now that the storey is tall enough). On top of that I added a blank painted sign board on each fascia, a blank blade sign on every other pier, a cornice over the shopfronts, and a heavier top cornice with a frieze. From afar, a new shop mask shows piers, a bulkhead, glass lit warm, a transom and a sign band in the shop colour.
- Blank ground storeys: masonry and commercial blocks now start their floor near the low side of the site. A wall standing more than 6.5 ft above its own ground gets lower storeys of windows instead of a storey-high foundation band. This fixes the Riverside tan block and the High St/Bradlee faceted wall (the "material mismatch" was a tall stucco foundation).
- Curved and many-sided outlines: runs of short walls (under 9 ft, turning under 45 degrees) share one window rhythm round the curve, painted near and far. The cornice follows the curve.
- Stoops and porches: the rail is now one sloped rail plus a level rail, with newels and pickets, so there are no floating dashes. Wood houses without a porch get a portico (columns, entablature and pediment) or a bracket hood. One-storey porches get a pediment. Porches now go on any front wall 25 ft or more from the centreline, with depth fitted to the room.
- Residential sameness: added 10 stronger paint colours, dark trim on light walls, corner boards on wood walls from afar, and two-storey box bay windows on some wood houses.
- Large buildings: blocks of 4 or more storeys get a lighter stone base storey with a belt, piers every two bays, and a heavy cornice.
- Tap: the card is titled with the rank 1 parcel's assessor site address (a record, in both modes), and the picked structure is ringed at its foot. I did not draw a minimap mark: minimap.mjs belongs to another builder.
- Brick tone seam (West Medford): this is a cast shadow from the neighbouring taller block, not a material seam. I left it unchanged.

## Shared-file edits (marked)
- medford/walk/src/ui.mjs showBuilding: the card title uses rec.address ([gauntlet buildings])
- medford/walk/src/style.mjs: illustration list entries for doors/stoops/porches/porticoes/bay windows and for shopfronts/awnings/sign boards (existing gauntlet buildings block)
- medford/walk/README.md: buildings.mjs row

## Captures
After: /tmp/gauntlet/capture-buildings-r2 (5 Medford views, Illustrated and Geometry, desktop and phone, plus Cambridge central and side street). Round 1: /tmp/gauntlet/capture-buildings-r1. I also replayed the critic's own sequences against this build: /tmp/wb/crit/raw (same names as /tmp/gauntlet/critique-r1/buildings/raw).

## Frame time
- walk.e2e 1400x900: interval median 16.7 ms (p95 16.8), work median 8.2 ms (p95 10.8)
- walk.e2e 390x844: interval median 16.7 ms (p95 16.8), work median 6.7 ms (p95 9.5)
- Critic sequences replayed: 16.7 ms median and 16.7 to 16.8 ms p95 while walking and turning, all places, desktop and phone
- Settle window while tiles load: work p95 32 to 51 ms desktop, 30 to 41 ms phone (round 1: 30 to 42). Shell triangles rose about 45% (116k against 80k over 30 tiles) and the tile shell build takes about 3 ms a tile.

## Checks (all exit 0)
.venv check_project.py; bare python3.13 check_project.py; .venv check_project.py --viewer (check_cities, check_pages, fronts --check, bundle check, walk.test 26/26, fronts.test 9/9 with 2 new tests: storeys stack with a tall commercial ground storey, and a curved run carries one window rhythm); walk.e2e passed.

## Still loses
- Shopfronts close up are shared Cambridge bays. The far mask is a repeat, so a long run of shops still repeats in rhythm. There is no lettering (by rule).
- The box bay windows are rectangular, not three-sided. There are still no shutters, chimneys, eave returns or window hoods on the shell.
- Porches, porticoes and signs are near relief only (260 ft on desktop, 150 ft on phone).
- Facets of a curved run carry painted windows only, with no relief bays close up.
- Tile builds are synchronous and heavier than round 1, so frames spike while loading.
- The minimap does not mark the picked lot (another builder's module).
