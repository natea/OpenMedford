# Trees and greenery: builder report (round 1)

Worktree: ~/orca/workspaces/open-cambridge/walk-green, branch natea/walk-green, on top of openspec/port-to-medford. Nothing pushed.

## Commits
- 1722327 Branched trees from viewer/green.js sized by recorded trunk diameter, crown habit by recorded species, Cambridge distance budgets, park-edge shrubs, tree inspector
- be4b961 Young trees scaled to their recorded trunk, mulch pits where a tree stands in a City sidewalk, tests, legend wording
- 01fbdf5 README: trees and greenery, and the viewer/ modules the trees import
- 0e0ecfc Shorter build slices, first block's shaders compiled off the frame, bark/leaf/shade sheets painted on separate frames

## What changed
- src/green.mjs (rewritten) and new src/green-plan.mjs (pure part, node-tested).
- Every live City tree record (8,841) near the walker is drawn with the Cambridge generator: trunk at the recorded DBH, branches, leaf cards. Unrecorded DBH draws at 11 in, as viewer/walk.js does.
- Species: Medford names ("Maple, Norway", "Pear, Callery") map onto the habits of viewer/tree-records.mjs (rounded, spire, spreading, cone, vase, plane, airy, fan, compact). Over 90% of records get a habit (tested).
- Budgets as in viewer/walk.js blockTrees: nearest 85 branched (phone 50), next 300 (150) as card crowns within 520 ft (460 ft). Rechosen after 110 ft, built 3 trees a slice (4 ms budget, 3 ms on phone), swapped whole.
- Trees under 8 in are scaled down as a whole (2 in to 0.55, about 16 ft tall). The generator otherwise draws every young tree as a crown on a 14.5 ft pole.
- Each tree is seated rigidly on the ground at its trunk, so crowns on slopes are not sheared.
- Mulch pits with a granite edge where a tree stands inside a City sidewalk polygon, long side along the nearest street.
- Shrubs along the edges of mapped parks and open space (OSM parks and the City parks, open space, cemetery and recreation layers).
- canopyLight shading and the look's foliage tint. Shadow-map trees on desktop; painted shade on phone, where the look turns shadows off.
- Tap a tree: its City record (species, object id, recorded DBH) plus a line saying what is illustration. The leaf alpha is honoured, so a tap through a gap reaches what is behind.
- Every mesh carries userData.illustration. Geometry mode draws no tree (the tree dots of the paint layer stay). City off or a --no-city build: no records, so no trees.

## Imported from viewer/ (unchanged)
green.js (generateTreeSteps, greenery) with bark-relief.mjs, tree-records.mjs (treeForm), avenue-verge.mjs (canopyLight only; autumnVerge is tree-shaken out) and slices.mjs (finishNow). Their licences are three.js only, already in the bundle header.

## Shared-file edits (each in one block marked "--- green.mjs ... --- end green.mjs ---")
- src/app.mjs W.stats: `settled` also waits for modules.green.settled(); adds `green: modules.green.stats()`.
- src/light.mjs: `ctx.on("green", () => stale = true)` refreshes the shadow map when trees swap; return adds `tintTrees: g => lighting.tintTrees(g)`.
- src/style.mjs illustrated.illustrations: "tree canopies" is replaced by "tree height, branches and leaves (the City records each tree's place, trunk diameter and species)", "tree pits", "shrubs along park edges".
- walk.test.mjs: 4 tests appended (habits, budgets, merge and seat with three, pits and shrubs).
- walk.e2e.cjs: after the illustrated settle, waits for trees, checks tree labels and taps a tree.
- README.md: green.mjs row, the imported viewer/ list, and a "Trees and greenery" section.
- Tree picking listens to ctx "pick" itself. It relies on ui.mjs ignoring hits whose userData.kind it does not know (it does today).
- meshes.mjs treeMarkers is now unused but left in place for the lead (walk.test imports it).

## Captures (matched, five Medford views x 2 modes x 2 sizes plus Cambridge central and Norfolk St)
- After: /tmp/gauntlet/capture-green/ (index.json has frame and work times)
- Before: /tmp/gauntlet/capture-foundation/
- Extra tree close-ups: /tmp/green-probe/
  - pear-desktop.png and pear-phone.png: Salem St, a 2 in red maple in its pit
  - otis-*.png: a park off Otis St
  - grove-desktop.png: dense grove off Grove St
  - well-*.png: Wellington young street trees

## Frame time (headless Chrome, this Mac, 60 Hz cap)
- Walking 30 s with Walk on through the densest trees (Grove St, 85+300 trees, and Otis St), crossing several tree rebuilds:
  - 1400x900: frame 16.7 median / 16.7 p95; work 5.8 to 5.9 median, 7.5 p95, 12.5 to 14.1 p99.
  - 390x844: frame 16.7 / 16.8; work 5.7 to 5.8 median, 7.1 to 7.7 p95, 10.5 to 12.1 p99.
- e2e walking at Medford Square: desktop 16.7/16.7, work 5.8/7.5; phone 16.7/16.8, work 5.9/7.1.
- Capture window (the frames just after load): illustrated work p95 rose from the foundation's 15 to 22 ms to 17 to 48 ms.
  - Causes, all one-time at load: the first tree block, painting the bark, leaf and shade sheets (now one sheet a frame, at most 60 to 90 ms), and the first shadow pass with trees.
  - Steady walking does not pay these costs.

## Checks
All pass:
- check_project.py in .venv: 0
- bare python3.13: 0
- check_project.py --viewer: 0 (includes bundle --check and walk.test 18/18)
- check_cities.py: 0
- medford/check_pages.py: 0
- walk.e2e.cjs: passed
- medford_walk.build --check: matches, 293 files
- --no-city build and check: pass (the walk loads with no trees), then the rebuild with City matches
- No Cambridge file changed (git diff openspec/port-to-medford..HEAD touches only medford/walk).
- To run the build, sources/medford was copied from the parent checkout into the worktree (ignored), with parcels/dl1/L3_SHP_M176_MEDFORD.zip copied up to parcels/.

## Where it still loses to the bar
1. Density is the data's. Medford's inventory has 8,841 live trees; many residential streets have few or none (Vine Street, the capture's side street, shows one distant tree). Cambridge's side streets are lined. I do not invent street trees.
2. Same generator, so tree for tree the form matches Cambridge. There is no seasonal or autumn verge, and no planted tree lawns (grass verges belong to ground.mjs).
3. Shrubs only edge parks. Front yards and hedges are not drawn, because no layer maps them.
4. On phone (no shadow map) the painted shade falls north-west of each trunk, as in Cambridge, so it is often hidden by walls. Trees there look less grounded than on desktop.
5. Load-time hitches add about 4 frames of 25 to 90 ms. A tree worker, as Cambridge has, would remove the build cost but needs a second bundle output.
6. Nothing beyond 520 ft: the fog hides it in Spring mist. A clearer look would show the cut-off.
