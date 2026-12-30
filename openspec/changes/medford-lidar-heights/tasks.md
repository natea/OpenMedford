# Tasks

## 1. Gate: five more blocks

- [x] 1.1 Ask the owner whether laspy 2.7.0 and lazrs 0.8.2 join `requirements.txt` or stay in a separate virtual environment named in the docs; verify the answer is recorded in `docs/medford/lidar-spike.md`
- [x] 1.2 Choose five gate blocks covering the Medford Square commercial core, a block of large flat roofs, a block with construction after 2011, a wooded edge and the Wellington area; verify each is named by bounding streets and coordinates in `docs/medford/lidar-gate.md`
- [x] 1.3 Extend `medford/lidar_spike.py` to take several blocks and report the highest building return, p90 and p99 against City `HEIGHT`; verify a rerun on the spike block reproduces `data/medford/lidar-spike.csv` unchanged
- [x] 1.4 Run the gate blocks and write their per-building tables and totals to `docs/medford/lidar-gate.md` and `data/medford/lidar-gate.csv`; verify the gate verdict (pass or fail against 0.5 m median and 1.0 m 90th percentile) is stated with n, and stop the change here if it fails

Result of group 1, recorded 2026-12-27: **the first gate failed** (n = 178, absolute median 0.298 m, 90th percentile 1.112 m against the 1.0 m limit). Its report and data stay as written. The owner decided to revise the method and test it again, which is group 2.

## 2. Revision after the failed first gate, and second gate

- [x] 2.1 Revise the method from the spike block and the five first-gate blocks only: published statistic per roof class, registration shift applied and recorded with a stop only for untrusted shifts, usable share reset for small outlines, and labels for buildings with no City outline; verify `design.md` and the spec carry each rule with its tuning-set numbers and `openspec validate medford-lidar-heights --strict` passes
- [x] 2.2 Implement the revised rules in `medford/lidar_spike.py` behind an option; verify a default rerun still reproduces `data/medford/lidar-spike.csv` byte for byte
- [x] 2.3 Freeze the rules before the second gate; verify `docs/medford/lidar-gate.md` has a "Frozen rules for gate 2" section with every statistic, threshold and parameter and the script's SHA-256 at that time
- [x] 2.4 Choose five fresh blocks that overlap neither the spike nor the first-gate blocks (a commercial main street, large flat roofs, construction after 2011, a tree-heavy street, another neighbourhood), check each tile against its register row and add rows for tiles not yet listed; verify the blocks are named by bounding streets and coordinates and every tile read has a register row with matching size and SHA-256
- [x] 2.5 Run the second gate and write it to `docs/medford/lidar-gate.md` and `data/medford/lidar-gate2.csv`; verify the verdict is stated with n, for each block and for each roof class, with the tuning-set numbers shown apart and labelled as tuning numbers, and stop the change here if it fails

Result of group 2 (2026-12-28): the second gate passed. Under rules frozen before the run, the five fresh blocks together gave n = 231, absolute median 0.225 m and absolute 90th percentile 0.746 m against City `HEIGHT`. Flat roofs alone gave 0.37 m and 1.83 m (n = 33) and the Mystic Avenue block alone 0.53 m and 1.62 m (n = 14), so flat roofs stay a known weakness. See `docs/medford/lidar-gate.md`. The citywide build was not started then. The owner approved it on 2026-12-27 (group 3).

## 3. Citywide build and City comparison report

The owner approved an unattended citywide run on 2026-12-27, under the second gate's frozen rules with one labelling change. Its output is for owner review. Groups 4 to 8 (the checked heights table, the City layer copy of the comparison, the atlas join) stay open until then.

- [x] 3.1 Add the flat-roof low-confidence flag, the per-roof-class citywide comparison and the rule that a stopped structure keeps a row to `design.md` and the spec; verify `openspec validate medford-lidar-heights --strict` passes
- [x] 3.2 Add register rows for the ten on-disk tiles that lack them, with size and SHA-256 computed from the files and flight dates from point GPS times; verify all 18 tiles in `sources/medford/lidar/` have a row whose size and SHA-256 match the file
- [x] 3.3 Time one full tile end to end and write wall time, peak memory and the full-run estimate into `docs/medford/lidar-heights.md` before the full run; verify the estimate is 8 hours or less, and stop if it is more
- [x] 3.4 Build `data/medford/lidar-heights.csv` for all MassGIS Medford structures with `medford/lidar_heights.py`, resumable per tile, under the frozen rules; verify it has one row per structure (17,942, no repeats), that a default `medford/lidar_spike.py` run still reproduces `data/medford/lidar-spike.csv` byte for byte, and that the gate 2 blocks' structures measured with the block's own shift give the gate 2 values
- [x] 3.5 Write the City comparison report to `docs/medford/lidar-heights.md`: n, absolute median and 90th percentile overall, by roof class and by tile, counts of stopped and `no_city_reference` structures, the 20 largest differences with ids, run time, memory and what is unverified; verify every number traces to `data/medford/lidar-heights.csv` or the run log, and that no atlas, walk or other generated output changed

Result of group 3 (2026-12-28): 17,942 rows written, 15,637 with a height. Against City `HEIGHT`, n = 14,785, absolute median 0.156 m and 90th percentile 0.547 m; flat roofs n = 735, 0.248 m and 1.510 m; pitched n = 12,443, 0.152 m and 0.485 m; unknown n = 1,607, 0.164 m and 0.687 m. Nine registration units (135 structures, most around Wellington) were stopped for a shift over 2.5 m. 852 structures with a height have no City reference. See `docs/medford/lidar-heights.md`. Nothing was joined into the atlas.

## 4. Tiles and register

- [ ] 4.1 Write a fetch script that downloads the 18 Medford tiles, resumes partial files, and checks size against the TNM `sizeInBytes`; verify all 18 files exist under `sources/medford/lidar/` and `git check-ignore` covers them
- [ ] 4.2 Add one register row per tile to `data/medford/source-dates.d/lidar.csv` with flight dates read from point GPS times, publication date, size and SHA-256; verify a changed byte in a test copy makes the check fail and names the tile

## 5. Heights build

- [ ] 5.1 Build `data/medford/building-heights.csv` per tile, one record per MassGIS Medford structure keyed by snapshot and row, measured under the frozen rules of the second gate, with the fields, status and flags in the spec; verify `--check` finds 17,942 records and no repeats
- [ ] 5.2 Add the stop rules for checksum, untrusted registration shift (over 2.5 m), usable share of outlines of 60 m² or more and free disk; verify each with a test that triggers it and leaves the previous outputs in place
- [ ] 5.3 Add the roof shape class and failure flags; verify on the spike block that roof shapes match `data/medford/lidar-spike.csv` and that `vegetation_above_roof` falls on the same outlines as the spike's `nonbuilding_return_above_roof`
- [ ] 5.4 Document the method, the stated accuracy from the second gate (overall and by roof class, with the count of structures that have no City reference), and the known failure cases in `docs/medford/building-heights.md`; verify every number there traces to a CSV row or a command output

## 6. City comparison

- [ ] 6.1 Write the comparison of LiDAR heights with City `HEIGHT` for matched outlines to `data/medford/city/`, labelled "reuse terms unconfirmed"; verify the City switch removes it and leaves `data/medford/building-heights.csv` byte-identical

## 7. Atlas

- [ ] 7.1 Join LiDAR heights into the Medford building table with `height_ft`, `height_basis` and `height_source_date`, null where status is not `ok`; verify null-height buildings still draw flat and Cambridge `SHA256SUMS` are unchanged
- [ ] 7.2 Show height, basis, flight dates and flags in the Medford atlas building panel; verify on desktop and phone at the same place and camera before and after

## 8. Integration

- [ ] 8.1 Run `python3 check_project.py` and `python3 check_project.py --viewer`; verify both pass and Cambridge outputs are byte-identical

## 9. Lidar tree trunks at front doors

Independent of groups 4 to 8. Walk placement only; no data file changes.

- [ ] 9.1 Expose the illustrated door bay and stoop footprint of a structure from `medford/walk/src/fronts.mjs` as a plan-space polygon; verify with a test in `medford/walk/walk.test.mjs` that the footprint of a fixture outline contains the door centre and lies outside the outline
- [ ] 9.2 Move a `lidarOnly` trunk that falls in a footprint along the wall to the nearest clear point within half the recorded crown width; verify with a test that crown row 51807 (29 Medford St) is drawn outside the footprint and within 6.4 ft of its crown top, and that every tree with a City record keeps its position
- [ ] 9.3 Leave the tree out when no clear point exists, with a door reason from `dropReason`; verify with a test on a fixture where footprint, outline and roadway cover the whole reach
- [ ] 9.4 Say on the tree card that a moved trunk is a guess moved off an illustrated door; verify the card still shows the recorded crown height and width
- [ ] 9.5 Count citywide how many lidar-only trunks were moved and how many trees were left out, and write both to `docs/medford/lidar-trees.md` with the command that produced them; verify each number traces to that command's output
- [ ] 9.6 Rebuild with `node medford/walk/bundle.mjs`; verify `node medford/walk/bundle.mjs --check` matches, `data/medford/walk/green/canopy.json.gz` has the same SHA-256 as before, screenshots at `#-401.9,-6652.8,251` on desktop and phone show the door clear, median frame time at the capture cameras is not worse, and `python3 check_project.py` and `python3 check_project.py --viewer` pass
