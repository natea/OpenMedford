# Trees and greenery, round 4 (task_153093b6a286)

Branch natea/walk-green, merged openspec/port-to-medford at 08f50ad and rebuilt the bundle. Commits on top:

- 7a1ed2f: the lidar crown card names no species, no lidar crown on the drawn roadway, far crowns made of leaf cards, pits sized to the tree.
- fae7a8c: tall crowns carried over roofs, no streaked cards, shrubs at house fronts.
- 6fbe323: README.

## The lead's rulings

**"Oak, Black" card (fact error).** The tapped tree is City record 6858, a 23 in Black Oak at -5193, 2479 on Winthrop Street. The lidar matched a 66 ft crown to it. The title was right. The body was wrong: `record()` spread the lidar row into a key called `lidar`, which overwrote the flag that marks a crown with no City record, so the City tree got the lidar-only text ("Not in the City tree inventory").

- `green-plan.mjs` now has `treeCard`. A crown with no City record is titled "Tree crown (species not recorded)". A City tree keeps the City card (species, object, trunk) and adds the lidar height and width, saying the crown was found within 20 ft of the record.
- A new test checks the oak and every card in the table.
- Captures: tap-winthrop-city-oak.png, tap-winthrop-lidar-crown.png.

**The Park Street tree in the roadway is a City record, not a lidar crown.** It is a Norway maple at 1473, -277, just north of Franklin Street (the feel critic's corner-med-36).

- It stands in a gap between two City sidewalk polygons, and the fitted carriageway (`streets.mjs` `fitRoads`, drawn by `ground.mjs`) runs over that gap.
- The same thing happens across the city. 3,081 of the 8,841 City trees fall on the fitted carriageway outside any mapped walk, for example along Dudley Street. The fit reaches the City sidewalk polygon, so the grass verge where the street trees stand is drawn as asphalt. That is the ground builder's to fix; I sent the coordinator a status note.
- A City tree keeps its recorded place. On the drawn carriageway it now stands in a planting pit (illustration) aligned with the street, not in bare asphalt. Capture: medford-park-franklin-pit-desktop.png.

**Lidar crowns on the carriageway are no longer drawn and no longer moved.** The round 2 and 3 stand-off (trunk set back behind the sidewalk) is removed.

- A lidar crown whose top falls on the fitted carriageway, outside the mapped walks, is left undrawn: 4,942 of 90,430 lidar-only crowns citywide.
- The row stays in canopy.json.gz and in the Geometry markers.
- `stats().green.offRoad` counts the dropped crowns, and `cityOnRoad` counts the City trees that stand on the drawn carriageway.
- The far crowns use the class-width roads, which are never wider than the fitted ones.
- Test: the round 4 test at Park Street and Franklin Street.

## Biggest gap: the far "ghost" domes

The far crowns are no longer icosahedron domes.

- Each recorded crown beyond the drawn trees, out to 1,500 ft (1,000 on a phone), is now an instance of a distant card crown from `viewer/green.js`. There are three templates: two broadleaf and one conifer.
- Each instance has a thin trunk and uses the near crowns' own leaf cards, leaf material, canopy light and light-builder tint. It is scaled to its recorded height and width, with a random turn and a per-tree tone.
- No shadows and no taps on far crowns.
- Captures: zoom-winthrop-far.png and zoom-square-far.png. The grey balls at the end of High Street are now leafy crowns.
- The haze itself is the light builder's.

## Further gaps

1. **Bare residential streets.** Within the rules (no invented trees):
   - A tree of 40 ft or more beside a house now keeps at least 60% of its lidar width, with its crown starting above the eaves (at most 28 ft up). In round 3 such trees were drawn as thin poles 15 ft across.
   - Shorter trees still stop at the wall.
   - Vine Street ahead is still thin. Its tall back-lot crowns sit behind the near houses, and street-overhanging crowns are now dropped under the carriageway ruling.
2. **Foundation planting.** Low shrubs (illustration, labelled) now line the street-facing walls of houses (footprints of 300 to 2,600 sq ft).
   - They sit on the planted strip, never on a driveway, walk or road.
   - A tile that arrives after the block was built rebuilds the block.
   - Capture: medford-vine-house-shrubs-desktop.png.
   - The flat lawns themselves are ground.mjs, not mine.
3. **Mulch pits.** Pits are now sized to the tree (4.5 x 3.5 ft for a young tree, 5.5 x 4 ft or 7 x 4 ft for larger ones), with a raised granite edge on four sides.
4. **Streaked cards.** Leaf cards grow at most 1.45 times (they grew up to 1.9 times before), and the card spread (up to 3.2) does the rest.

## Frame times

Walking 25 s at 1x, headless Chrome with Metal, after settle. Times in ms (p50 / p95 / p99):

| Place | Viewport | Frame | Work | Triangles |
| --- | --- | --- | --- | --- |
| Medford Square | 1400x900 | 16.7 / 16.7 / 16.8 | 6.6 / 10.2 / 14.0 | 216k |
| Vine St | 1400x900 | 16.7 / 16.7 / 16.8 | 6.0 / 8.9 / 13.4 | 252k |
| Winthrop St | 1400x900 | 16.7 / 16.8 / 16.8 | 5.9 / 9.0 / 13.5 | 264k |
| Medford Square | 390x844 | 16.7 / 16.8 / 16.8 | 5.6 / 8.5 / 11.8 | 114k |
| Vine St | 390x844 | 16.7 / 16.7 / 16.8 | 5.6 / 8.2 / 12.2 | 134k |
| Winthrop St | 390x844 | 16.7 / 16.8 / 16.8 | 5.6 / 8.4 / 13.6 | 136k |

Frames over 33 ms per run: 2, 6, 2, 0, 1 and 0. The longest single frame was 66.6 ms, on Vine on a phone.

## Checks

All pass:

- check_project.py: .venv rc 0, bare python3.13 rc 0, --viewer rc 0 (walk tests 37 of 37 with the new ones).
- check_cities.py: rc 0.
- medford/check_pages.py: rc 0.
- walk.e2e.cjs: passed.
- medford_walk.build --check: matches 293 files.
- bundle --check: matches.
- ?city=0: loads with no errors and draws lidar crowns only.

## Shared-file edits

All small and marked:

- style.mjs, in the green block: "shrubs along park edges and house fronts".
- README.md: the trees paragraphs.
- walk.test.mjs: three new tests in the green block, and one round 3 assertion changed (the strict wall cap now uses a 32 ft tree, and a 52 ft tree must carry its crown over the roof).

## Captures

/tmp/gauntlet/capture-green-r4/ holds 33 files.

- The capture.cjs set: 24 shots, the same places and cameras as before, plus index.json.
- Extra shots:
  - Winthrop desktop and phone
  - Park and Franklin, two views
  - Vine house shrubs
  - two tap cards
  - two far zooms

## What still loses

- City street trees stand on asphalt wherever the fitted carriageway covers the verge (3,081 records). They now sit in pits, but the verge belongs to the ground builder.
- Dropping crowns on the roadway removes some real street-overhanging trees whose trunks are on verges, which makes some streets barer. Vine loses 3 to 7 near the opening view.
- Far crowns are still lightened by the haze (light builder).
- Lawns stay flat (ground).
- The phone opening view still depends on views.mjs.
