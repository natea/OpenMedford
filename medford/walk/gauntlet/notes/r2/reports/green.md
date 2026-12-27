# Trees and greenery: round 2 report

Branch `natea/walk-green` in the worktree `~/orca/workspaces/open-cambridge/walk-green`. First merged `openspec/port-to-medford` at b29b4ae (clean), then rebuilt the bundle.

## Commits (local, not pushed)
- 2d9eea9: `medford_walk/canopy.py` and `data/medford/walk/green/canopy.json.gz`. These are the tree crowns from the 2021 USGS lidar. This first commit read 16 of the 18 tiles.
- c61f0d0: the viewer draws the lidar crowns. The commit also adds tests, the README section, the check hook, and the label and credit edits. The file was rebuilt from all 18 tiles: 123,666 crowns, 4,847 of them linked to City trees, none missing.
- e4507ac: the e2e tree-tap check now accepts a City card or a lidar card.

## Biggest gap: no trees on ordinary residential streets (lead's ruling: use the LiDAR, no invented trees)

### The builder
`medford_walk/canopy.py` runs in `~/.venvs/medford-lidar` and takes about 70 s for 18 tiles with 4 processes. For each USGS tile (MA_CentralEastern_2021_B21) it does five things:
1. Ground: the mean of class 2 returns on a 2 m grid, with gaps filled from neighbouring cells.
2. Canopy height: the highest class 3 to 5 return above that ground on a 1 m grid. Cells inside MassGIS structure outlines grown by 1 m are cleared, and returns more than 45 m above ground are dropped.
3. Gap filling: the grid is closed with a 3×3 maximum and smoothed with a 3×3 mean.
4. Tops: cells at least 4 m tall that are highest within a window whose size grows with height. Crown width comes from 8 rays that stop where the canopy falls below half the top's height.
5. Linking: tops outside the Medford outline are dropped. A top with a City tree within its crown radius (at most 20 ft) is linked to that tree's OBJECTID.

### The file
- `data/medford/walk/green/canopy.json.gz`, 1.15 MB.
- It records the credit (USGS 3DEP, public domain), the source URL, and the flight dates read from the points' GPS times: 2021-03-20 and 2021-03-22 as the lead said, plus 2021-04-09 in three eastern tiles.
- It also records the season (leaf off), the method, its limits, a per-tile list (points, vegetation returns, tops, dates), and `missing` (now empty).

### In the Walk (`green.mjs`, `green-plan.mjs`)
- **What comes from the record:** a lidar crown is drawn at its recorded position, height and crown width.
- **What is illustration:** its habit, which is a broadleaf chosen by position, or a spire when the crown is much narrower than tall. Trunk, branches and leaves are illustration too.
- **City trees:** they keep their species and trunk. When a lidar crown is linked to one, the City tree takes that crown's height and width. The link is used only if the City trunk is 6 in or more, or not recorded, so a sapling never gets a neighbour's crown.
- **Crowns over a street:** the trunk is set back behind the sidewalk and leans out to the recorded crown. A crown more than 14 ft out over the street is skipped. That edge is probably where trees from both sides meet.
- **City switch:** with the City layers off, the lidar crowns are still drawn.
- **Geometry mode:** the lidar crowns show as neutral grey translucent markers. They carry `userData.record` and no illustration flag, and there are 835 of them at Vine St.
- **Credit line:** "Tree crowns: USGS 3DEP lidar, 2021". The illustration list names what is drawn.

### Result
Vine St now has 201 to 220 lidar trees within 520 ft, where there was 1. See `medford-residential-side-street-*` in the captures.

## Further gaps
1. **Leggy, sparse crowns and invisible habits.** `fit()` re-proportions every generated tree:
   - The stem is cut to a street-pruned 4.5 to 13 ft. The generator draws 15 to 19 ft.
   - The crown is stretched to the recorded height and width.
   - Leaf cards are scaled up with the crown, so a widened crown stays full.

   Habits still come from `viewer/green.js`. I made no `viewer/` edits.
2. **No far canopy.** Added one instanced draw of low crowns at recorded positions and sizes, from the edge of the drawn trees out to 1,500 ft (1,000 ft on a phone). That is about 1,900 crowns on desktop and 750 on a phone, labelled illustration.
3. **Saplings look like sticks.** Trees under 8 in keep the recorded trunk but get a fuller crown (width scaled by √s instead of s) and a low crown base. City trees of 4 in or less get two stakes and a tie, labelled illustration.
4. **Bare lawns: not done.** No record maps hedges or beds, and the lead's ruling is not to scatter invented greenery. The existing park-edge shrubs stay.

**Broken item, thin trunks hard to tap:** the wood mesh also answers a ray passing within 1.5 ft of a near trunk, from the ground to the crown base. Five taps 1.1 ft beside trunks all opened the tree's card.

## Captures
`/tmp/gauntlet/capture-green-r2/`: 24 screenshots from `medford/walk/capture.cjs`, the same views and sizes as round 1 (Medford ×5 views × illustrated and geometry, Cambridge ×2, desktop and phone).

## Frame times
Walking 30 s, frame interval and work per frame, each given as p50 / p95 / p99:

| Place | Size | Frame (ms) | Work (ms) |
| --- | --- | --- | --- |
| Vine St | 1400×900 | 16.7 / 16.8 / 16.8 | 6.1 / 8.8 / 12.2 |
| Vine St | 390×844 | 16.7 / 16.7 / 16.8 | 5.2 / 7.6 / 9.6 |
| Grove St grove | 1400×900 | 16.7 / 16.8 / 16.8 | 5.9 / 8.7 / 11.8 |
| Grove St grove | 390×844 | 16.7 / 16.8 / 16.8 | 5.2 / 7.4 / 9.1 |

- e2e (4 s walk at Medford Square): desktop frame 16.7 ms median, 16.7 ms p95, work 8.4 ms p95; phone 16.7 / 16.8 ms, work 8.1 ms p95.
- Load window: work p95 is still 38 to 52 ms in the capture tool. This is one-time texture painting and the first block, the same as round 1.

## Checks, all passing
- `check_project.py` passes in `.venv`, with bare python3.13, and with `--viewer` (walk tests 29/29). It now also runs `medford_walk.canopy --check`.
- `check_cities.py` and `medford/check_pages.py` pass.
- `walk.e2e.cjs` passes.
- `medford_walk.build --check` matches 293 files.
- `--no-city` build and check passed, then the City rebuild matched.
- `canopy --check` passed.

## Shared-file edits, each small and marked
- `check_project.py`: one line runs `medford_walk.canopy --check`.
- `medford/walk/src/ui.mjs` `credits()`: one span, "Tree crowns: USGS 3DEP lidar, 2021", in a marked block.
- `medford/walk/src/style.mjs`: the marked green block of the illustration list now names what is drawn.
- `medford/walk/walk.test.mjs`: 3 tests added in the marked green block (canopy file and join, fit to height and width, far canopy).
- `medford/walk/walk.e2e.cjs`: the marked green block accepts a City or a lidar card.
- `medford/walk/README.md`: the green row and the "Trees and greenery" section.
- `app.js` and `index.html` were rebuilt with `bundle.mjs`.

My own files: `src/green.mjs`, `src/green-plan.mjs`, `medford_walk/canopy.py`, `data/medford/walk/green/`.

## What still loses
- **Detection limits:** leaf-off returns undercount small and thin crowns, so young street trees not in the inventory are missed. Neighbouring crowns can merge or split, and a crown top is not its trunk.
- **Habits on lidar trees** are a broadleaf guess. Conifers and broadleaf trees are not told apart, and no species is known.
- **Crown overlap:** some crowns overlap roofs. They are measured outside the outlines grown by 1 m, but the crown is drawn round.
- **Load spike:** the load-window spike (one-time texture painting) is unchanged from round 1.
- **Not done:** no hedges, beds or front-yard shrubs (no record).
- **Geometry markers** are ellipsoids from half the height to the top. That is a representation of the recorded top and width, not a crown shape.
