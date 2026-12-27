# Medford Walk: buildings and fronts (round 1)

Worktree: walk-buildings, branch natea/walk-buildings. Nothing pushed.

## Commits
- c5990b7 fronts builder (medford_walk/fronts.py) and data/medford/walk/fronts/fronts.json.gz (assessor style, storeys, year, use per structure through its rank 1 parcel; 17,942 structures, 13,642 parcels)
- 334c7e2 shell (walls with finishes and painted windows, gable/hip roofs with eaves/fascia/rakes fitted inside the recorded height, flat membranes, cornices), near relief (bays with glass and rooms, belts, corner boards, doors, stoops, shopfronts on retail/mixed-use records only), inspector line, illustration list, tests
- 5774518 stacked front porches on wood houses and three-deckers with room to the street; README modules

## New files
medford_walk/fronts.py; data/medford/walk/fronts/fronts.json.gz; medford/walk/src/{fronts,walls,shell,relief}.mjs; medford/walk/fronts.test.mjs. Rewrote medford/walk/src/buildings.mjs (owned). Rebuilt app.js/index.html with bundle.mjs.

## Imported from viewer/
details.js (detailBay, belt), shop.js (storefront), depth.js (deepBay, depthLimits), rooms.js (instanceRooms, HOME/SHOP/OFFICE), window-sky.js (reflectSky), finishes.js (boards, brick, tan, shingle, glass), residential-finish.mjs (cedarShingles, flatCover), architecture.js (shadeArchitecture, art). Window mask copied from window-mask.mjs (not exported). No Cambridge hand-authored content.

## Fact vs illustration
Geometry mode uses the unchanged foundation buildingMeshes. Every illustrated mesh carries userData.illustration (test proves it, and that Geometry has none). A structure with null height stays a slab in Geometry; Illustrated raises main structures from assessor storeys and the inspector says "Height not recorded; drawn from N storeys as illustration (MassGIS assessor, parcel LOC)". Display list updated.

## Shared-file edits (each one marked [gauntlet buildings])
- medford/walk/src/ui.mjs showBuilding: drawn-height line, Assessor row, Illustration row (additive)
- medford/walk/src/style.mjs: illustrations list entries for roofs, eaves, finishes, windows, doors, shopfronts, drawn height
- check_project.py: `medford_walk.fronts --check`; under --viewer `node --test medford/walk/fronts.test.mjs`
- medford_walk/check.py: manifest on_disk limited to tiles/ so fronts/ does not trip it
- medford/walk/README.md: buildings.mjs module row, fronts imports

## Captures
After: /tmp/gauntlet/capture-buildings-r1 (5 Medford views x geometry/illustrated x desktop/phone, plus Cambridge central and side street, index.json, no page errors). Before: /tmp/gauntlet/capture-foundation.

## Frame time (walk.e2e, walking)
- 1400x900: interval median 16.7 ms (p95 16.7), main-thread work median 6.8 ms (p95 9.1); 2095 structures, 22 tiles
- 390x844: interval median 16.7 ms (p95 16.8), work median 6.1 ms (p95 7.5); 978 structures, 12 tiles
- Capture settle windows (load): illustrated work p95 30-42 ms desktop, 25-37 ms phone (tile shell builds 10-20 ms each, synchronous); geometry 7.5-19 ms. Frame median 16.7 throughout.

## Checks (all exit 0)
- .venv/bin/python check_project.py
- python3.13 check_project.py (bare)
- .venv/bin/python check_project.py --viewer (includes check_cities.py, medford/check_pages.py, medford_walk.check, build --check, fronts --check, bundle check, walk.test.mjs 14/14, fronts.test.mjs 7/7)
- walk.e2e.cjs against the local server: passed

## Where it still loses to the bar
- No bay windows, shutters, chimneys or ridge caps; Cambridge has richer per-building detail.
- Porches, doors, stoops and shopfronts are near relief only (about 260 ft, 150 on phone), so they pop in.
- Irregular outlines get clipped gable planes without eaves.
- Tile shell builds run synchronously and spike load frames (30-42 ms p95 while settling).
- Door and shopfront placement depends on OSM street facing; some fronts face the wrong way.
- Painted far windows do not exactly line up with relief bays at the swap; a few flat cornice artefacts.
- Fronts fetch can race the first tiles (they fall back to plain boxes until the next rebuild).
