Round 4 integration, same job and rules as rounds 1 to 3. The bar is still http://127.0.0.1:8791/walk.html#street=central (live: https://burhanazeem.github.io/open-cambridge/walk.html#street=central). Rules: /tmp/gauntlet/BRIEF.md. Do not restart or rebind the server on port 8791; the owner is using it from a phone.

Start a new branch natea/walk-integrate-r4 from openspec/port-to-medford (head 08f50ad, your round 3 result, already merged there). Merge the six builder branches; each merged 08f50ad before its round 4 work: natea/walk-ground, natea/walk-light, natea/walk-green, natea/walk-life, natea/walk-buildings, natea/walk-feel. If a builder is still committing, wait up to 20 minutes for it to go quiet, then go on with what is committed and say so.

Reports: /tmp/gauntlet/report-buildings-r4.md, /tmp/wl/r4/report.md (light), and the commit messages on each branch. Builder captures: /tmp/gauntlet/capture-buildings-r4, capture-light-r4, ground-r4/after, and whatever green, life and feel left under /tmp/gauntlet.

Cross-piece items that are yours to settle without redesigning anyone's piece:
- The sun moved (bearing 200 at 28 degrees) and the haze was pushed out. Check that the new shop glass reflections, lit signal heads, lamps and far tree crowns still read well under it, at the square and on Vine Street.
- Bold crossings and stop bars (ground) now meet signals and lamps (life) at the same junctions: no post standing in a crossing, no stop bar under a parked car.
- Feel may have added a rooftop or oblique camera. From above, check that nothing illustrated is missing a roof or a top face, and that far crowns and the skyline hold up.
- Kerbside fittings hide within 4.5 ft of the camera (life). Confirm the dark slab in front of shops that the round 3 buildings critic saw is gone.
- Keep every piece's tests. ui.mjs, style.mjs, walk.test.mjs, walk.e2e.cjs and README carry marked blocks from several builders.
- Trees reports 3,081 City inventory trees stand on drawn asphalt because the fitted carriageway covers the tree belt (example: the Norway maple on Park Street at 1473,-277). The tree position is the record. Do not move or hide the tree: where a City tree falls inside the drawn carriageway edge, pull the drawn road edge and kerb in around it if that is a contained change in the ground piece, otherwise leave it and report the count.
- Phone frame budget with everything on.

Then: every check green (check_project.py in .venv, bare python3.13 and --viewer; check_cities.py; medford/check_pages.py; all walk tests; e2e; the builders' --check commands; the --no-city build), rebuild the bundle (never hand-merge app.js), run medford/walk/capture.cjs into /tmp/gauntlet/capture-r4/, and measure walking frame time at 1400x900 and 390x844 at Medford Square and Vine Street. Cambridge outputs stay byte-identical.

Commit locally, never push, and report with worker_done: branch and head, conflicts and resolutions, anything dropped, check results, frame times, capture folder.
