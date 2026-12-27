# Medford Walk: controls, movement and feel (task_8fb4c2d94cac)

Branch natea/walk-feel, worktree ~/orca/workspaces/open-cambridge/walk-feel. Not pushed.

## Commits (on top of 1b339bd)
- 51e65b7 Cambridge-style controls: floating search, Places, Illustrated and Geometry, Display, round minimap, walk bar, Turn menu, cover
- f69a20b Hold − or + to walk on, live distance to a chosen turn, wall-sliding and search tests
- 1d22d9f Place bar with the nearest place and the next one on a tour
- 32530c7 README: moving, search, minimap, cover; movement and UI interfaces; medford_walk.feel

## What changed
- src/movement.mjs (rewritten): street rail with Walk that follows the street and turns at a chosen junction; roam with WASD/arrows, Q/E, Shift x3; drag look, pinch and wheel roam; tap to inspect; pointer lock option; wall sliding against structures; eased heading and tilt; ?pace speeds (1x 10 ft/s up to 4x).
- src/ui.mjs (rewritten): search showing the current street, Places menu, Display menu with switches (City, stroll, capture, added switches), walk bar (Walk, − and + tap or hold, reverse, centre, Faster), Turn menu with live distance, place bar, notice, inspector (building, ground, address, station, generic record), credits, legend, cover that hides the half-loaded frame.
- New: src/minimap.mjs (round minimap with parcels, structures, roads, town line, places, heading arrow; click to go), src/search.mjs (street index and address search, lazy gzip load).
- New builder medford_walk/feel.py with --check: data/medford/walk/feel/addresses.json.gz, 12,915 addresses, 4 fields each (label, x, y, loc_id), source sha256 recorded. No owner names or other personal data.
- index.html and walk.css rewritten to the Cambridge card layout.

## Imported from viewer/ (unchanged)
viewer/navigation.mjs (createNavigator), viewer/walking.mjs (faster, followTurn, walkRate, turnLabel), viewer/roam.mjs (createWalls, bearing, rejoin). No hand-authored Cambridge content copied.

## Captures
- Before: /tmp/gauntlet/capture-foundation
- After: /tmp/gauntlet/capture-feel-r1 (24 shots + index.json, retaken after the last commit: five Medford views illustrated and geometry, desktop and phone, plus the two Cambridge views)
- Side by side: /tmp/wf/cmp-desktop.png, /tmp/wf/cmp-phone.png
- Settle 1.0 to 1.8 s on every Medford view.

## Frame time (walk.e2e.cjs)
- 1400x900: frame median 16.7 ms (p95 16.8), work 5.8 ms (p95 7.4)
- 390x844: frame median 16.7 ms (p95 16.7), work 6.0 ms (p95 7.2)
- My modules cost about 0.15 ms (movement) and 0.07 ms (ui) per frame.

## Checks (all exit 0)
- .venv python check_project.py
- bare python3.13 check_project.py
- .venv python check_project.py --viewer
- python3 check_cities.py ("No city values in 32 shared scripts")
- python3.13 medford/check_pages.py --docs (33 commands rerun, counts match, 40 files linked)
- node --test medford/walk/walk.test.mjs: 17 pass, 0 fail
- node medford/walk/bundle.mjs --check: app.js matches a rebuild (de648f20845a)
- medford_walk.build --check: matches a rebuild, 293 files
- medford_walk.feel --check, medford_walk.check: pass
- walk.e2e.cjs: pass

## Shared-file edits (each in a "# --- gauntlet pieces (walk-feel)" block)
- medford_walk/build.py: write() and --check ignore subfolders other than tiles/ (so piece data under data/medford/walk/<piece>/ survives).
- medford_walk/check.py: on_disk ignores subfolders other than tiles/.
- check_project.py: runs medford_walk.feel --check after medford_walk.build --check.
- medford/walk/walk.e2e.cjs: clicks #art; opens #display and #views menus before using them; West Medford asserted within 300 ft of the place point.
- medford/walk/walk.test.mjs: 3 appended tests (wall sliding, search, address file fields).
- medford/walk/README.md: movement, ui, minimap and search rows; feel paragraph.
- src/app.mjs and src/data.mjs not edited. Cambridge files untouched.

## Rules
- Geometry mode: #illustration banner hidden in Geometry, shown in Illustrated; the inspector shows "Height not recorded; drawn from N storeys as illustration." when the buildings piece sets rec.storeys.
- OSM and "City of Medford GIS: reuse terms unconfirmed" stay in the footer credits on desktop and phone; City switch kept.
- No third-party request at view time; no new CDN or service.

## Where it still loses to the bar
- No Rooftops view, light picker, bike or music.
- The default Medford Square start (Riverside Ave crosswalk) is a weaker first view than Central.
- Phone has no joystick; pinch and hold − or + instead.
- Renders every frame rather than on demand.
- The storeys text depends on the buildings piece setting rec.storeys.
- Walk follows centrelines, as Cambridge does.
