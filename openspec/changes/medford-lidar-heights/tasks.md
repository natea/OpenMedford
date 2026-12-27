# Tasks

## 1. Gate: five more blocks

- [ ] 1.1 Ask the owner whether laspy 2.7.0 and lazrs 0.8.2 join `requirements.txt` or stay in a separate virtual environment named in the docs; verify the answer is recorded in `docs/medford/lidar-spike.md`
- [ ] 1.2 Choose five gate blocks covering the Medford Square commercial core, a block of large flat roofs, a block with construction after 2011, a wooded edge and the Wellington area; verify each is named by bounding streets and coordinates in `docs/medford/lidar-gate.md`
- [ ] 1.3 Extend `medford/lidar_spike.py` to take several blocks and report the highest building return, p90 and p99 against City `HEIGHT`; verify a rerun on the spike block reproduces `data/medford/lidar-spike.csv` unchanged
- [ ] 1.4 Run the gate blocks and write their per-building tables and totals to `docs/medford/lidar-gate.md` and `data/medford/lidar-gate.csv`; verify the gate verdict (pass or fail against 0.5 m median and 1.0 m 90th percentile) is stated with n, and stop the change here if it fails

## 2. Tiles and register

- [ ] 2.1 Write a fetch script that downloads the 18 Medford tiles, resumes partial files, and checks size against the TNM `sizeInBytes`; verify all 18 files exist under `sources/medford/lidar/` and `git check-ignore` covers them
- [ ] 2.2 Add one register row per tile to `data/medford/source-dates.d/lidar.csv` with flight dates read from point GPS times, publication date, size and SHA-256; verify a changed byte in a test copy makes the check fail and names the tile

## 3. Heights build

- [ ] 3.1 Build `data/medford/building-heights.csv` per tile, one record per MassGIS Medford structure keyed by snapshot and row, with the fields, status and flags in the spec; verify `--check` finds 17,942 records and no repeats
- [ ] 3.2 Add the stop rules for checksum, registration shift, usable share and free disk; verify each with a test that triggers it and leaves the previous outputs in place
- [ ] 3.3 Add the roof shape class and failure flags; verify on the spike block that roof shapes match `data/medford/lidar-spike.csv` and that `vegetation_above_roof` falls on the same outlines as the spike's `nonbuilding_return_above_roof`
- [ ] 3.4 Document the method, the stated accuracy from the gate and the spike, and the known failure cases in `docs/medford/building-heights.md`; verify every number there traces to a CSV row or a command output

## 4. City comparison

- [ ] 4.1 Write the comparison of LiDAR heights with City `HEIGHT` for matched outlines to `data/medford/city/`, labelled "reuse terms unconfirmed"; verify the City switch removes it and leaves `data/medford/building-heights.csv` byte-identical

## 5. Atlas

- [ ] 5.1 Join LiDAR heights into the Medford building table with `height_ft`, `height_basis` and `height_source_date`, null where status is not `ok`; verify null-height buildings still draw flat and Cambridge `SHA256SUMS` are unchanged
- [ ] 5.2 Show height, basis, flight dates and flags in the Medford atlas building panel; verify on desktop and phone at the same place and camera before and after

## 6. Integration

- [ ] 6.1 Run `python3 check_project.py` and `python3 check_project.py --viewer`; verify both pass and Cambridge outputs are byte-identical
