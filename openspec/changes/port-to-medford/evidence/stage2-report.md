# Stage 2 report: city profile

Branch `natea/medford-stage2-profile`, based on 8e53790. Checked 2026-12-27 UTC with Python 3.13.13 (`.venv`, `requirements.txt`) and Node 24.22.2. Nothing was pushed.

## Gate

After every step the README rebuild sequence ran again, plus `streets.py --out <tmp>` (compared with `walk/streets.json.gz` and `walk/street-sources.json`), `addresses.py`, `baseline.py` and `check_project.py`. Every one of the 1,588 files in [cambridge-baseline.sha256](cambridge-baseline.sha256) was hashed again. Only files the step edited in git may differ.

Final result: no generated output differs from the baseline. The files that differ are the edited scripts, the new `cities/` files, `check_cities.py`, `test_cities.py`, `AGENTS.md` and this folder. `SHA256SUMS` itself is unchanged. Its entries that no longer match are those edited files and `.gitignore`, which the planning commit changed.

For `layers/` three more comparisons ran after each step, against runs taken before any `layers/` edit:

- `python3 -m layers.scene --out <tmp>` and `--all`: 776 files byte-identical.
- The shapes, bus, history, underground and storefront builders run on the unit-test fixtures (zip timestamps fixed): JSON output byte-identical to the 8e53790 code.
- `layers/terrain.py --check`, `layers/check.py` and the `layers` unit tests pass. `test_terrain` compares the shipped request URL with `request_url()`.

## Tasks

| Task | Verification | Result |
| --- | --- | --- |
| 2.1 | Rebuild, hash, compare with `SHA256SUMS`, run both checks | Rebuild changed no tracked file. All `SHA256SUMS` entries match except `.gitignore`. Both checks passed. |
| 2.2 | Gate after `build.py` | Pass |
| 2.3 | Gate after each of `buildings.py`, `atlas.py`, `streets.py`, `street_build.py`, `addresses.py`, `baseline.py` | Pass after each |
| 2.4 | Gate plus the `layers/` comparisons; `walk/make_meshes.py` constants compared by value and type | Pass |
| 2.5 | `python3 -m unittest test_cities`: every command with `--city nowhere` stops with the city list and changes no file; named `--city cambridge` checks pass | OK |
| 2.6 | `python3 check_cities.py` passes. A URL planted in `streets.py` fails with 3 findings. `test_cities` plants each kind of value | Pass, then fail on the plant, as intended |
| 2.7 | The commands in `cities/README.md` ran as written | All ran; `--city medford` stops with "Unknown city 'medford'. Available cities: cambridge." |

## Not verified by a rebuild

The inputs for these builders are not in the repository: the MBTA GTFS zip, the boundary GeoJSON, the MassGIS rapid transit zip, the USGS raster, the permit downloads, the street grid snapshots and the 3D OBJ tiles. For `layers/shapes.py`, `bus.py`, `history.py`, `underground.py`, `mbta.py`, `storefronts.py`, `terrain.py`, `street_grid.py` and `walk/make_meshes.py` the evidence is the fixture comparison, the unit tests and value-and-type equality of every moved constant. `data/service-shapes.json` writes its origin as floats and the others as integers. Both forms are kept.

## Left as they were

- Field names inside each layer stay in the scripts. They are Cambridge's schemas, and a Medford field map should be written from Medford's layers.
- Output directories (`data/`, `walk/`) are fixed. A second city needs its own output paths in its profile before its first build.
- Cambridge-only source modules keep their source tables: `envelopes.py`, `walk/check_meshes.py`, `walk/check_facades.py`, `walk/check_porches.py`, `layers/storefronts.py` (dataset ids, portal, OpenStreetMap area), `layers/street_grid.py` (layer list and service URLs), `layers/fetch_grid_streets.py`, `layers/fetch_grid_water.py` and `layers/grid_water.py`. They take `--city cambridge` only, except `grid_water.py`, which is a library.
- Text written into outputs that names Cambridge, such as the transit meaning lines, is unchanged so the outputs stay identical.
- `check_project.py` accepts `--city cambridge` only, because its list of checks is Cambridge's.
