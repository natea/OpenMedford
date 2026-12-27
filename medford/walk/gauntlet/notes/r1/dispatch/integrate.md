You are the integrator for round 1 of a gauntlet loop. Read /tmp/gauntlet/BRIEF.md first (goal, bar, rules).

Six builders each improved one piece of the Medford Walk in their own branch, all starting from openspec/port-to-medford (commit 1b339bd): natea/walk-buildings, natea/walk-ground, natea/walk-green, natea/walk-life, natea/walk-feel, and natea/walk-light (the light builder is finishing; if its branch has no new commit when you reach it, wait a few minutes and check again, up to 20 minutes, then go on without it and say so). Their reports: /tmp/gauntlet/report-buildings-r1.md, /tmp/gauntlet/report-walk-feel.md, /tmp/gauntlet/green-report.md, and the commit messages of the others.

Setup: you are in a new worktree from main. Run `git merge --ff-only openspec/port-to-medford`, make a .venv (python3.13, requirements.txt), run `npm ci --prefix viewer --ignore-scripts --no-audit --no-fund`, and copy the ignored inputs you need from ~/orca/open-cambridge/sources/ (read-only).

Your job, and only this:
1. Merge the six branches into your branch. Shared files will conflict (src/style.mjs, src/app.mjs, src/ui.mjs, walk.test.mjs, walk.e2e.cjs, README.md, check_project.py, medford_walk/build.py and check.py, index.html). Keep every builder's work. Never hand-merge medford/walk/app.js: rebuild it with the bundle script.
2. Make the pieces feel like one thing: fix conflicts between them (for example two pieces lighting or shading the same surface, duplicate lamps or signal posts, tree pits drawn twice, UI overlapping, the inspector handling every pickable kind, one shared frame budget so block builds do not hitch). Do not redesign any piece.
3. Every check green on the merged result: check_project.py in .venv, bare python3.13 and --viewer; check_cities.py; medford/check_pages.py; all walk tests and the e2e; the --no-city build if the inputs allow.
4. Run medford/walk/capture.cjs on the merged result into /tmp/gauntlet/capture-r1/ and measure frame time at 1400x900 and 390x844 while walking at Medford Square and on the residential side street.
Commit locally (messages ending "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"), never push, do not edit tasks.md. Report with worker_done: your branch and head commit, what conflicted and how you resolved it, anything from a builder you had to drop or change, check results, frame times, and the capture folder.

Placement: this machine (local), the user named it.
