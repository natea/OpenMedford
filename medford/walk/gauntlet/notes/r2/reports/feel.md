# Medford Walk feel, round 2 (task_9aaf22383dd5)

Branch natea/walk-feel, fast-forwarded to openspec/port-to-medford b29b4ae, bundle rebuilt. Not pushed.

## Commits
- dbc4140: places open on chosen views; the header names the place and the street; the inspector leads with the address; taps prefer the building; phone credits fit on two lines; menus stack correctly; Display shows its open state; the cover builds faster.
- f66acce: Medford Square turns toward the shop fronts on a portrait screen.

## Gaps and what changed
- **Biggest gap: Medford Square opened on a parking lot.**
  - New `src/views.mjs` gives each place an opening view on a named OSM street. These are camera choices, not records.
  - Medford Square now opens on High Street, looking along the shop fronts into the square: heading 108, or 130 on a portrait screen.
  - I checked every Places entry. The Mystic Lakes no longer opens in the lake; it opens on Mystic Valley Parkway, looking over the water. Tufts opens on College Avenue instead of a lawn path. The Fells opens on Fellsway West instead of a lawn.
  - A test checks that each view is within 6 ft of its street and within 1,500 ft of its place.
- **Header and chip disagreed.** The header now reads "Medford Square · High Street", using the same place test as the place bar. On a phone it is shortened to "Medford Sq · High St", the back link shrinks to "←", and long values end in an ellipsis.
- **Inspector led with an ID.** The card now leads with the parcel's MassGIS site address (for example "16 High St"). Under it: assessor style, storeys, year and use, then the height, then one action. The structure ID, snapshot and row, LOC_ID, outline source and caveats sit under a closed "Record details" fold. The required "Height not recorded; drawn from N storeys as illustration" line stays visible.
- **Clicks landed on trees and ground.**
  - A structure wins if it is on the same ray within 80 ft behind a tree, prop or the ground.
  - It also wins if a ring of rays within 16 px (26 px on a phone) hits one.
  - Tree and ground cards open only when no structure is near.
  - In the four desktop test picks at the square, all four returned buildings.
- **Phone layout.**
  - Credits now take two short lines: OSM attribution, and "City of Medford GIS: reuse terms unconfirmed". Both stay visible. The full credit is still in Display under Sources.
  - The open Places menu now stacks above the Display button.
  - The place bar hides while a card is open.
  - Display shows a dark open state with the chevron turned up.
- **Load was about 1 s slower.** While the cover is up, `pace.mjs` gives builders a 40 ms slice instead of 5 ms, because nothing on screen can hitch. The address list loads 1.5 s after the cover lifts.
  - Cover gone, desktop: 1.40 to 1.90 s (was 2.65 to 2.83 s in the critique).
  - Cover gone, phone: 1.31 to 1.45 s (was 2.13 to 2.97 s).
  - Cambridge, for comparison: 1.50 to 1.91 s desktop, 1.25 to 1.44 s phone.

## Captures
Folder: /tmp/gauntlet/capture-feel-r2/
- The five Medford views (Illustrated and Geometry) and the two Cambridge views, desktop and phone, at the same cameras as before: 24 shots plus index.json.
- The new default start on desktop and phone, with the Places menu, Display menu and inspector picks (default-*).
- Side by side: compare-start-desktop.png, compare-start-phone.png and compare-inspector.png. In each, the round 1 critic's frame is on the left.
- Settle times: 0.64 to 0.84 s in Geometry (was 1.2 to 1.6 s) and 1.24 to 1.66 s in Illustrated. The capture's 95th-percentile work time includes the frames built under the cover, which use the larger slices.

## Frame time (walk.e2e.cjs, after the cover)
- 1400x900: frame interval median 16.7 ms (p95 16.8); work median 6.4 ms (p95 9.5).
- 390x844: frame interval median 16.7 ms (p95 16.8); work median 6.3 ms (p95 7.0).

## Checks (all exit 0)
- check_project.py in .venv, in bare python3.13, and with --viewer.
- check_cities.py.
- medford/check_pages.py --docs: 33 commands, 51 files.
- walk.test.mjs and fronts.test.mjs: 34 pass.
- bundle --check: eb9a8e630525.
- walk.e2e.cjs passed.

## Shared-file edits (small, marked)
- src/pace.mjs: one `[gauntlet feel]` line, a 40 ms slice while `W.covered` is set.
- walk.e2e.cjs: the inspector assertion also accepts "Record details".
- walk.test.mjs: one test for views.mjs inside the walk-feel block.
- README.md: the movement paragraph and the modules row.
- index.html (mine): the back link label.
- app.mjs and data.mjs are not edited.

## Still loses
- The Fells opening view is still weak: grass with parked cars and no forest. The Fells has no streets inside it, and the green and ground pieces draw no woodland.
- Geometry mode's thick coloured street bands belong to the streets and style pieces, not mine.
- Vehicles drive through the camera. That is the life piece, and Cambridge does it too.
- There is still no Rooftops view, light picker, bike or music, and no phone joystick.
- The ring pick means a tree in front of a building opens the building. A tree opens only where nothing stands behind it.
- The address heading appears once the address list has loaded. On the very first tap that is a few hundred ms, and until then the heading says "Structure on parcel ...".
