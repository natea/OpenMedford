# Trees and greenery: round 3 report

Branch `natea/walk-green` in the worktree `~/orca/workspaces/open-cambridge/walk-green`. First merged `openspec/port-to-medford` at 89c1bba, then rebuilt the bundle; the rebuild matched with no diff.

## Commits (local, not pushed)
- f3478eb: drop wire tops, keep crowns out of walls, upright trunks, crown taps.
- The e2e commit after it: the e2e test taps a tree the camera can actually see.

## Biggest gap: Medford Square looks treeless. The lead asked me to check the records first.

### What the records hold
- **City inventory:** 13 live trees within 300 ft of the square, mostly young, with trunks of 1 to 14 in (Callery pears, a ginkgo, red maples, honeylocusts). Along High Street ahead of the opening view, heading 108°, the first 200 ft hold a 2 in ginkgo, a vacant site and a 6 in red maple. The mature pears are behind the opening camera or on Salem Street about 400 ft ahead.
- **Lidar:** about a dozen real crowns besides those.
- **Nothing was dropped by my code.** No City tree there was lost to a distance or phone budget, the 4 m threshold, or the building mask. Every one is drawn.
- **So the square really has few trees.** The README now says so.

### What was wrong instead
The round 2 lidar file held a row of 17 to 18 ft "crowns" on the High Street centre line and kerb lines. Raw returns show they were overhead wires and signal arms: each had 2 to 16 vegetation returns more than 2 m up within 2 m. The real pears had 40 to 330.
- These were the trunkless and hard-leaning trees in the critic's square screenshots.
- `canopy.py` now drops any top with fewer than 30 such returns. That removed 28,617 tops city-wide; 95,049 crowns remain.
- The square is now drawn with the trees it actually has.
- The green build at the square now takes 384 ms, down from 2,402 ms.

### Not mine to change
- The phone opening view (portrait heading 130 in `views.mjs`, the feel builder's file) faces the shop side, which has no recorded tree. Heading about 100 would include the recorded ginkgo and maple.
- The critic asked for illustrative planters on top of the record. I did not add any, under the rule against invented trees.

## Broken items
- **Lawn on the road:** not my file. The lawn is the OpenStreetMap area `leisure=park, name=Medford Square` (4 vertices, centre about -1493,-339 ft). `streets.mjs` puts it into the lawns, and `ground.mjs` (the ground builder) lays it over the asphalt. I sent a note to the coordinator.
- **Trunks leaning 30 to 45 degrees:** fixed. The wire "trees" are gone. A real crown over a street keeps its trunk set back behind the sidewalk, upright up to the crown base. Only the crown reaches toward the recorded top, by at most a third of its width.
- **Branches through house walls:** fixed. The builder now writes each lidar top's and each City tree's distance to the nearest structure outline. A crown is drawn at most 2 × that distance + 3 ft wide, and never under 7 ft.
- **A crown with no visible trunk at the square:** fixed. It was one of the wire tops.
- **A click on a crown opens the house:** fixed with a marked edit in `ui.mjs` `structureNear`. When the first hit is a tree's leaves or wood, the tree wins. Leaf gaps already let the ray through to whatever is behind. Five crown taps at Wellington all opened the tree's card, where they had opened the structure.

## Further gaps
1. **Every tree looks alike:** each tree now gets its own leaf tone by position (brightness and warmth, as illustration). Sizes already vary by the lidar and the City trunk. I did not change trunk thickness beyond the recorded trunk diameter, or 0.45 × the crown width for lidar trees.
2. **No ground detail at the foot of trees:** every near tree outside a pit now gets a soft dark foot, labelled illustration. It is a mulch ring (2.6 ft) at a City tree and a contact shade at a lidar tree.
3. **Young trees reading from 100 ft:** unchanged. They are drawn at their recorded size, which is small.

## Captures
`/tmp/gauntlet/capture-green-r3/`: 24 screenshots from `medford/walk/capture.cjs`, the same views and sizes as before.

## Frame times
Walking 25 s, frame interval and work per frame, each given as p50 / p95 / p99:

| Place | Size | Frame (ms) | Work (ms) |
| --- | --- | --- | --- |
| Medford Square | 1400×900 | 16.7 / 16.7 / 16.8 | 6.6 / 10.0 / 14.1 |
| Medford Square | 390×844 | 16.7 / 16.7 / 16.8 | 5.6 / 8.6 / 11.5 |
| Vine St | 1400×900 | 16.7 / 16.7 / 16.8 | 6.1 / 10.1 / 16.7 |
| Vine St | 390×844 | 16.7 / 16.7 / 16.8 | 5.9 / 9.5 / 11.7 |

e2e: desktop frame 16.7 ms median, 16.8 ms p95; phone 16.7 / 16.7 ms.

## Checks, all passing
- `check_project.py` passes in `.venv`, with bare python3.13, and with `--viewer` (walk tests 32/32).
- `check_cities.py` and `check_pages.py` pass.
- `walk.e2e.cjs` passes.
- `medford_walk.build --check` matches 293 files.
- `--no-city` build and check passed, then the City rebuild matched.
- `canopy --check` passes.

## Shared-file edits, each small and marked
- `ui.mjs` `structureNear`: a tree hit wins (3 lines).
- `style.mjs`: the green illustration list adds "mulch rings and contact shade at tree feet".
- `walk.test.mjs`: one test added in the green block (wire tops dropped, clearance cap).
- `walk.e2e.cjs`: the green block taps a tree the camera can see.
- `README.md`: the trees section, including the truth about Medford Square.

My own files: `canopy.py`, `canopy.json.gz`, `green.mjs`, `green-plan.mjs`.

## What still loses
- Medford Square has few, mostly young trees, so it cannot match Central Square's corridor.
- The phone opening view shows none.
- The lawn on the road waits on the ground builder.
- Lidar trees carry a guessed broadleaf habit.
- The clearance cap can make a tree that stands next to a house narrower than it really is.
- Load-window frame spikes are unchanged.
