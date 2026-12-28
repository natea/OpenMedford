Round 3 integration, same job and rules as rounds 1 and 2. The bar is still http://127.0.0.1:8791/walk.html#street=central (live: https://burhanazeem.github.io/open-cambridge/walk.html#street=central). Rules: /tmp/gauntlet/BRIEF.md.

Start a new branch natea/walk-integrate-r3 from openspec/port-to-medford (head 89c1bba, your round 2 result, already merged there). Merge the six builder branches; each merged 89c1bba before its round 3 work: natea/walk-ground, natea/walk-light, natea/walk-green, natea/walk-life, natea/walk-buildings, natea/walk-feel. The feel builder may still be committing: wait up to 20 minutes for it to go quiet, then go on with what is committed and say so.

Reports: /tmp/gauntlet/report-buildings-r3.md, /tmp/gauntlet/green-report-r3.md, /tmp/gauntlet/r3-life.md, /tmp/gauntlet/r3-feel.md, and the commit messages on each branch. Builder captures: /tmp/gauntlet/capture-buildings-r3, capture-green-r3, capture-life-r3, capture-light-r3, capture-feel-r3, ground-r3/after.

Cross-piece items the builders could not settle alone. They are yours, without redesigning anyone's piece:
- Ground says it cut lawns back from the fitted carriageway. After the merge, look at the Medford Square roadway and High Street. If any lawn or grass still lies on a travel lane, clip the drawn lawn off the carriageway. Keep the mapped polygon in the data.
- Green and buildings both say the phone opening view at Medford Square faces the side with the least to see. You own views.mjs for this round: choose a phone opening heading that shows the storefront row and at least one recorded tree, still at Medford Square, still one opening place. Invent nothing to fill the view.
- Buildings and ground both point at the larger no-height footprint slabs (the raised Vine Street slab, shared meshes and style). Leave the Geometry mode slab as it is. In Illustrated mode give it a neutral wall tone, seat it on the ground and keep the illustration label. No invented height.
- The round 2 controls critic found Walk leaving the lane at Medford Square at 1x (kerbs, lawns, parked cars through a turn). After merging feel, drive Walk through that turn yourself and say in your report whether it holds the lane.
- Life reports the Green Line and Lowell track beds overlap where they share a corridor. Draw one bed there if that is a small change, otherwise leave it and say so.
- Buildings, green, ground, life and feel each edited ui.mjs, style.mjs, walk.test.mjs, walk.e2e.cjs, README and check_project.py in marked blocks. Keep every piece's tests.
- Lamps, 500 kerbside pieces, storefront rows and lane paint all arrive together: confirm the phone frame budget still holds with all of them on.

Then: every check green (check_project.py in .venv, bare python3.13 and --viewer; check_cities.py; medford/check_pages.py; all walk tests; e2e; the builders' --check commands; the --no-city build), rebuild the bundle (never hand-merge app.js), run medford/walk/capture.cjs into /tmp/gauntlet/capture-r3/, and measure walking frame time at 1400x900 and 390x844 at Medford Square and Vine Street. Cambridge outputs stay byte-identical.

Commit locally, never push, and report with worker_done: branch and head, conflicts and resolutions, anything dropped, check results, frame times, capture folder.
