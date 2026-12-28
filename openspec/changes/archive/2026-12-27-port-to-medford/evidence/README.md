# Stage 2 baseline

`cambridge-baseline.sha256` holds the SHA-256 of every tracked file, plus the four ignored build intermediates (`atlas.b64`, `buildings.json`, `pilot.json`, `viewer/bundle.js`), taken at commit 8e53790 after a full rebuild.

How it was made:

1. Python 3.13.13 in `.venv` with `requirements.txt` (numpy 2.5.5, pyshp 3.2.0, shapely 2.1.2). Node 24.22.2.
2. `npm ci --prefix viewer --ignore-scripts --no-audit --no-fund`.
3. The README rebuild sequence: `build.py`, `buildings.py`, `atlas.py`, `check_streets.py`, `walk/check_meshes.py`, `envelopes.py`, `street_build.py`, `walk/check_facades.py`, `walk/check_porches.py`.
4. `shasum -a 256` over the file list above.

Result at the baseline:

- The rebuild changed no tracked file.
- Every file listed in `SHA256SUMS` matches it except `.gitignore`, which the planning commit 8e53790 edited. Files added by that commit (`openspec/`, `.claude/`, `docs/architecture.*`) are not in `SHA256SUMS`.
- `python3.13 check_project.py` and `python3.13 check_project.py --viewer` both end with "Open Cambridge checks passed."

The Stage 2 gate reruns the same sequence after each step. A file may differ from this list only if the step edited it in git.
