# Buildings and fronts, round 3 report

Branch natea/walk-buildings, merged openspec/port-to-medford at 89c1bba (fast-forward), bundle rebuilt.

## Commits
- e1054d8 shop rows of distinct storefront buildings, OSM-named sign boards, eaves on irregular gables, sheds, ring on the ground
- 9200342 tall blocks get a base storey and an entrance canopy
- 0e13bd1 README notes

## Gaps and what changed
- **Biggest: commercial fronts are one repeated kit.** Each shop or office street wall is now a row of storefront buildings 25 to 40 ft wide (`fronts.mjs frontSegments`). Each has its own finish (brick, tan, stucco or block) and tone, shopfront colour, upper window shape, cornice (heavy cap with frieze and brackets, plain coping, or corbelled courses) and parapet step, with a pier between buildings. The shell paints the same segments far away and the relief builds them near. Sign boards are dark framed boards; a pale board appears only when lettered.
- **Sign lettering (lead's note).** `medford_walk/signs.py` builds `data/medford/walk/fronts/signs.json.gz` from the registered OSM extract (SHA checked; 401 names with shop, office, craft or storefront amenity tags). Each name goes on the nearest shop segment within 70 ft, one name per segment. It is credited to OpenStreetMap on the mesh, in the inspector card and in the style list. Unnamed boards carry no text. No assessor names are used. Interior kind follows the OSM tag.
- **Broken: selection ring in the road at 16 High St.** Cause: one ring height on sloping ground; 16 High St's front sits about 9 ft above its back. The ring now follows the ground per 5 ft step, 0.35 ft out from the wall, and is depth-tested.
- **Broken: gable ends with no eaves or rake, steep pyramid roofs.** Irregular gables now push the roof out by the 0.9 ft overhang, with fascia and rake boards on every roof edge. Irregular outlines get 0.6 of the pitch.
- **Porch roof a flat dark slab.** Now a sloped shed roof in the house's roof colour, with a soffit, fascia and end boards.
- **Window slivers on short walls.** Bays keep an end margin; a wall too short for one bay gets none.
- **Awnings like flat slabs.** Fitted sloped cloth awnings (striped or plain) with valances and cheeks, on about 40% of segments.
- **Tall commercial blocks without base, entrance or top.** Shop-class blocks of 4+ storeys share the stone base, belt and piers. Tall masonry fronts get an entrance canopy over glazed double doors. Shop rows get per-segment cornices.
- **Doors.** Sidelights on wide bays. House numbers over front doors come from the assessor site address (a record).
- **Coordinator: white slabs on Vine St lawns.** A small outbuilding (60 to 900 sq ft) with no height and no storeys is now drawn as a one-storey garage or shed with a roof. The inspector says "Height not recorded and no assessor storeys; drawn as a one-storey garage or shed as illustration". It stays a low marker in Geometry. Larger unplanned structures still use the shared slab colours (meshes.mjs and style.mjs, not mine).

## Shared-file edits (small, marked)
- `check_project.py`: one line, `medford_walk.signs --check`.
- `src/ui.mjs`: one marked branch for `rec.drawnAs`.
- `src/style.mjs`: in the marked buildings block, sign boards renamed, plus items for sign lettering and sheds.
- `medford/walk/README.md`: buildings row.

## Captures and frame times
- Captures: /tmp/gauntlet/capture-buildings-r3 (capture.cjs, 24 shots); critic-r2 sequences replayed in /tmp/gauntlet/capture-buildings-r3/raw.
- Walking 6 s, frame interval at 1400x900: median 16.7 ms, p95 16.7 to 16.8 ms (square, Salem, Vine). At 390x844: median 16.7 ms, p95 16.7 ms.
- walk.e2e: desktop median 16.7 / p95 16.7 ms, work 6.2 / 8.1 ms; phone 16.7 / 16.7 ms, work 5.2 / 7.5 ms.
- Shell build over 30 tiles: 97 ms, 138k triangles (r2 116k; sheds and eaves added).

## Checks
.venv check_project.py, bare python3.13 check_project.py, --viewer, check_cities.py, medford/check_pages.py, fronts.test.mjs (12 tests) and walk.test.mjs (31 tests), and walk.e2e all pass.

## What still loses
- The phone opening at Medford Square is mostly sky. That is the views/manifest camera, not my module.
- Larger structures with no height or storeys still read as pale slabs in Illustrated mode (shared meshes/style colours).
- Sign names exist only where OSM records one, so many boards are plain.
- No interior depth variety beyond the shared room kinds.
- At load, a few frames of illustrated settling reach about 100 ms of work at the p95 in capture.cjs. Walking stays steady.
