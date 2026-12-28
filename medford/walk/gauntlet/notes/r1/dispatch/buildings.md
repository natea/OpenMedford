You are a builder in a gauntlet loop. Read /tmp/gauntlet/BRIEF.md in full first: it holds the goal, the bar, a map of how the Cambridge walk gets its look, and rules that do not bend.

Setup. You are in a new git worktree created from main. Run `git merge --ff-only openspec/port-to-medford`. Read medford/walk/README.md (section Modules: the interface every piece plugs into), medford/walk/src/, medford_walk/ and AGENTS.md. Ignored inputs live in the parent checkout ~/orca/open-cambridge under sources/ (read-only; copy what you need). Make your own .venv with python3.13 and requirements.txt and run `npm ci --prefix viewer --ignore-scripts --no-audit --no-fund`. The foundation round's matched captures are in /tmp/gauntlet/capture-foundation/ and medford/walk/capture.cjs retakes them.

YOUR PIECE: BUILDINGS AND FRONTS.
Massing, roofs, wall materials, windows with glass and rooms, trim, doors, stoops, shopfronts where a use record supports one, varied rooflines, and structures with no recorded height raised from assessor storeys as labelled illustration. Compare against the fronts on the Cambridge side street and at Central Square. Assessor style, stories, year and use per parcel are available to join.
Look at the bar and at the current Medford walk side by side before you write anything, decide for yourself what matters most, and take your piece as far as you can toward winning that comparison. The route is yours.

Ownership. You own src/buildings.mjs, plus new files you add for your piece: new src modules, a new builder file under medford_walk/ and new data files under data/medford/walk/<your piece>/. Five other builders are working at the same time on: src/ground.mjs and src/streets.mjs, src/light.mjs, src/green.mjs, src/life.mjs, src/ui.mjs and src/movement.mjs. Do not edit their modules. If you need something from the shell (src/app.mjs), src/data.mjs, the existing builder or another piece, make the smallest additive change you can, in one clearly marked block, and list it in your report so the lead can merge six branches. medford/walk/app.js is a build output: rebuild it, and expect the lead to rebuild it again after merging.

Report with worker_done: commits; what you changed and what you imported from viewer/; your own matched before and after captures (folder path) at the five Medford views against the two Cambridge views; frame time at 1400x900 and 390x844; every check result; shared-file edits; and, honestly, where your piece still loses to the bar.

Placement: this machine (local), the user named it.
