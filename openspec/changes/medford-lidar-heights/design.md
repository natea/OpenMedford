# Design

## Context

See `proposal.md` for why. The facts below come from the Stage 5 spike, `docs/medford/lidar-spike.md`, and its data, `data/medford/lidar-spike.csv`.

- Source: USGS 3DEP project `MA_CentralEastern_2021_B21`, work unit `MA_CentralEastern_1_2021`, QL1, classified LAZ in 1,500 m tiles, NAD83(2011) UTM 19N with NAVD88 (GEOID18) heights in metres. The spike tile `19TCG327698` was flown 2021-03-20 and 2021-03-22 (leaf-off) and holds 38,984,080 points, 17.3 per m² on average.
- Classes used: 2 ground, 6 building, 3 to 5 vegetation, 7 and 18 noise, 9 water.
- Medford MassGIS centroids fall in 18 tiles (16 `19TCG…`, 2 `19TCH…`), 2,946,645,586 bytes together. Downloads from rockyweb ran at about 119 KB/s during the spike, so a full fetch can take hours.
- On one block of 14 MassGIS structures (all dated 2011): 100 percent usable; the highest building-class return matched City `HEIGHT` to a median of 0.11 m and a 90th percentile of 0.72 m (13 matched), with one 10.00 m outlier from a tall roof feature the City value leaves out. The 90th percentile of building returns runs 0.32 m low on the median. Ground matched the City's implied ground to a median of 0.11 m.
- Failure cases seen: trees over roofs (6 of 14 outlines had a vegetation return above the roof), sheds classed as vegetation (0 of 4 City sheds had building returns), MassGIS outlines that cover two buildings (2 of 14), one large flat roof with several levels.
- **First gate, failed (2026-12-27).** Five more blocks (`docs/medford/lidar-gate.md`, `data/medford/lidar-gate.csv`): the highest building-class return against City `HEIGHT` gave an absolute median of 0.298 m and a 90th percentile of 1.112 m on 178 buildings, over the 1.0 m limit. Flat roofs read a median 0.85 m high. The best registration shift reached 1.50 m in two blocks. 24 of 231 MassGIS outlines got no height, all of them outbuildings of 14.5 to 50.1 m². Four new buildings over 100 m² had no City outline to compare with. The decisions below marked "revised" answer those findings. They were tuned on the spike block and the five first-gate blocks only (the tuning set, 245 MassGIS outlines, 191 compared with the City), then frozen and tested on five fresh blocks (the second gate).
- **Second gate, passed (2026-12-28).** Five fresh blocks under the rules frozen beforehand (`docs/medford/lidar-gate.md`, `data/medford/lidar-gate2.csv`): the published height against City `HEIGHT` gave an absolute median of 0.225 m and a 90th percentile of 0.746 m (n = 231). Pitched roofs 0.21 m and 0.59 m (n = 183). Flat roofs 0.37 m and 1.83 m (n = 33), so flat roofs alone still miss the 1.0 m limit. Shifts were 0.35 to 1.06 m. 232 of 233 outlines of 60 m² or more were usable.
- The City layers are used now but are a separate, removable set with reuse terms unconfirmed (port-to-medford decision 13).
- Medford records carry `height_ft`, `height_basis` and `height_source_date`, and missing heights stay null and draw flat (port-to-medford decision 8). The project stores coordinates and heights in US survey feet.

## Goals / Non-Goals

**Goals:**

- One LiDAR result per MassGIS Medford structure, traceable to a tile, its checksum and its flight dates.
- A height whose meaning is stated and tested against an independent source on a sample.
- A run that can be repeated and stops on any changed input or failed check.

**Non-Goals:**

- Accuracy better than the sample supports, or any claim for structure types the sample did not cover.
- Heights for outlines MassGIS does not hold.
- Correcting or replacing MassGIS outlines from the point cloud.
- Roof geometry beyond a shape class.

## Decisions

**1. The published height is the 99th percentile of building-class returns, for every roof class (revised after the first gate).**
`height_ft` for a LiDAR record is the 99th percentile of class 6 returns inside the MassGIS outline, after the outline is moved by the registration shift (decision 10) and shrunk by 0.5 m, minus the ground value, in US survey feet. The choice was made per roof class on the tuning set, against City `HEIGHT`, as absolute median and 90th percentile in metres:

| Roof class | n | Highest return | p99 (chosen) | p95 | p90 |
| --- | ---: | --- | --- | --- | --- |
| flat | 26 | 0.88, 2.03 | 0.30, 1.73 | 0.48, 3.49 | 0.41, 4.07 |
| pitched | 132 | 0.26, 0.82 | 0.16, 0.54 | 0.20, 0.58 | 0.32, 0.80 |
| unknown | 33 | 0.16, 0.81 | 0.18, 0.59 | 0.20, 0.62 | 0.21, 0.67 |
| all | 191 | 0.30, 1.15 | 0.17, 0.73 | 0.21, 0.88 | 0.31, 0.88 |

p99 has no one-sided bias (signed median -0.03 m; the highest return runs +0.18 m, and +0.84 m on flat roofs). It gave the lowest 90th percentile in every class, so the same statistic serves all three and the rule does not depend on the roof class being right. Alternatives tried on the tuning set and rejected: the highest return for pitched roofs with p99 for flat (0.25, 0.96 overall, worse than p99 for all); a parapet-aware rule that drops returns within 2 m of the outline edge (flat roofs 0.45, 1.74 at its p99, no better); the top of the highest 0.5 m height band holding 5 percent of the returns (flat roofs 0.37, 3.84); the height exceeded by a fixed roof area of 1 to 20 m² (flat roofs 0.30 to 0.69, 1.72 to 1.79). None beat p99.

Large flat roofs stay weak whatever the statistic: on the 10 flat tuning roofs of 1,000 m² or more p99 gives 0.61, 2.61, because the City value follows the tallest part of a roof with several levels and no single percentile does. Such records carry a `large_flat_roof` flag, and the stated accuracy is given by roof class so the weakness shows.

The highest building-class return inside the unshrunk outline is kept as `roof_max_ft` (it means the same thing as Cambridge's `TOP_GL`), and the 90th percentile as `roof_p90_ft`. The highest return of any class is not used (wrong on 6 of 14 spike buildings because of trees).

**2. `height_basis` values name the measurement and the source.**
LiDAR records use `height_basis = lidar-2021-p99-building-return` and `height_source_date` = the flight date range of the tile that holds the outline's centroid. City values, where shown, use `height_basis = city-axisgis-height`, with no source date because the City states none. A structure's main `height_ft` comes from LiDAR only. The City value lives only in the City layer set and in the comparison report, never in the LiDAR table, and is never averaged with or used to fill a LiDAR value. Alternative considered: filling LiDAR gaps from the City field. Rejected because it would mix bases in one column and break when the City switch removes the City layers.

**3. Ground is local, from the point cloud.**
Ground is the median of class 2 returns in a ring 1 to 5 m outside the outline, minus anything within 0.5 m of another structure, widened to 10 m if fewer than 10 returns. Alternative: the 3DEP bare-earth raster. Rejected for this use because the point cloud is already in hand and the ring avoids raster cells under the building.

**4. Run per tile, assign each structure to one tile.**
Each structure belongs to the tile that holds its centroid. Points within 15 m of the structure are read from that tile and its neighbours where the outline or ground ring crosses a tile edge. Each tile is decoded once. Alternative: one point cloud for the whole city in memory. Rejected: about 1 to 1.5 GB per tile decoded.

**5. Failure flags are kept, not hidden.**
Each record carries `status` (`ok`, `no_ground`, `few_building_points`, `below_2m`, `no_tile`) and flags: `vegetation_above_roof`, `tall_feature` (highest building return more than 3 m above `roof_p90_ft`; on the spike block only outline 233000_907912 would carry it), `merged_outline` (outline overlaps two or more OpenStreetMap or City buildings at 0.5 overlap or more), `outline_mismatch` (fewer than 70 percent of class 6 returns within 1 m of the outline fall inside it, or building-class coverage of the outline under 50 percent), `ground_ring_10m`. Flagged records keep their values; the viewer can show the flag.

Added after the first gate: `registration_untrusted` as a status (decision 10), and the flags `no_city_reference` (decision 12), `outline_after_2011` (MassGIS `SOURCEDATE` later than 2011), `outline_after_flight` (`SOURCEDATE` later than the last flight day, so the outline may show a building the lidar never saw), `small_outline` (under 60 m², decision 11) and `large_flat_roof` (flat and 1,000 m² or more, decision 1). Added after the second gate: `flat_roof_low_confidence` on every flat roof (decision 14).

**6. Roof shape uses the spike's slope test.**
Median slope of a 1 m highest-point grid of class 6 returns: flat below 10°, pitched at 20° or more, otherwise unknown. Unknown is a valid answer. Alternative: plane fitting into gable, hip and mansard classes. Deferred: the spike had no reference to test finer classes against.

**7. Accuracy is stated from the sample, and the City comparison is a report.**
The build writes the comparison with the City `HEIGHT` for every matched structure (overlap 0.5 or more) to `data/medford/city/`, with median and 90th percentile absolute differences. The stated accuracy of the LiDAR height is the one measured on the second gate's blocks, quoted with its n, overall and by roof class. The tuning-set numbers are quoted only as tuning numbers, because the rules were fitted to them. The citywide City comparison is reported, overall and by roof class (decision 15), but does not become a claimed accuracy, because the City's method and date are unknown.

**8. Libraries.**
laspy 2.7.0 with lazrs 0.8.2 read LAZ. Whether they go into `requirements.txt` or stay in a separate environment named in the docs is for the owner at task 1.1; the spike kept them outside the repository. No paid service is used.

**9. Stop rules (revised after the first gate).**
The run stops before replacing any output, and keeps the previous outputs, when:

- a tile's size or SHA-256 differs from its register row, a tile read has no register row, or a tile listed in the register cannot be fetched;
- any registration unit's best shift is longer than 2.5 m (decision 10);
- fewer than 90 percent of the outlines of 60 m² or more in a registration unit holding at least 10 such outlines get status `ok`, or fewer than 95 percent citywide (decision 11);
- the second gate has not passed: on its five blocks taken together, the published height differs from the matched City `HEIGHT` by an absolute median over 0.5 m or a 90th percentile over 1.0 m (decision 13);
- free disk space is under twice the size of the tiles still to fetch.

The first version of these rules (a 1.0 m registration stop, 85 and 90 percent usable shares over all outlines, and a gate on the highest return) was set from one block. The first gate showed the first two would stop a sound run and the third failed.

**10. Registration: estimate the shift, apply it, record it (new).**
The 2011 outlines and the 2021 points do not line up everywhere. The first gate found best shifts of 0.35 to 1.58 m by block. So the build does not stop at 1.0 m any more. For each registration unit it counts the class 6 returns that fall inside all the unit's MassGIS outlines at shifts of up to 3.0 m east or west and north or south in 0.25 m steps, takes the shift with the highest count, moves every outline in the unit by it before measuring, and writes the shift on each record (`shift_dx_m`, `shift_dy_m`). The outline as mapped is still what the atlas draws and what is matched to City and OpenStreetMap outlines. A registration unit is one gate block in the gates. In the citywide build it is one 500 m grid cell of a tile, so each unit is about the size of the larger gate blocks.

A best shift longer than 2.5 m is not trusted: every record in the unit gets status `registration_untrusted` and no height, and the run stops (decision 9). Why 2.5 m: the largest shift in the tuning set is 1.58 m, 2.5 m leaves about a metre above that, and it is far enough inside the 3.0 m search that a trusted shift is a real peak and not the edge of the search. A longer shift more likely means the outlines and the buildings are different things (demolition, new construction, a bad tile) than a mapping offset.

On the tuning set the shift changed heights little (p99 against City: 0.18, 0.86 at no shift on the first-gate blocks, 0.18, 0.77 with it), and it moved one outline in the Square core from `few_building_points` to `ok`. Its main use is to keep the outline on its own roof.

Alternative considered: a shift per outline. Rejected for now because a single outline among close neighbours can lock onto the wrong roof.

**11. Usable share counts outlines of 60 m² or more (new).**
MassGIS holds small garages and sheds whose returns the vendor did not class as building. In the tuning set all 23 outlines without a height are under 60 m² (14.5 to 50.1 m²), and all 203 outlines of 60 m² or more got status `ok`. Of the 42 under 60 m², 19 got a height. So the usable share is counted over outlines of 60 m² or more, and outlines under 60 m² are reported separately with their own count. They keep whatever result they get, carry the `small_outline` flag, and stay null and flat when they have none. 60 m² is the smallest round threshold above every failure seen. The limits are 90 percent per registration unit and 95 percent citywide, below the 100 percent seen so that a few odd buildings do not stop a run.

**12. Buildings with no City outline (new).**
The City layer dates from 2011 and splits rows that MassGIS merges, so some MassGIS outlines match no City outline at an overlap of 0.5: 31 of the 222 usable tuning-set outlines, among them all four post-2011 buildings over 100 m². Such a record keeps its LiDAR height, because the measurement does not depend on the City. It carries the `no_city_reference` flag, and `outline_after_2011` or `outline_after_flight` where the MassGIS date says so. It is left out of every accuracy figure, and the documentation gives the count of such records beside each figure and says the stated accuracy was not checked for them. No City value is ever used to fill or adjust them (decision 2).

**13. Two gates (new).**
The first gate is recorded as failed and its files stay as they are. The revised rules were written down, with every statistic, threshold and parameter, under "Frozen rules for gate 2" in `docs/medford/lidar-gate.md` before any second-gate block was measured, and are not changed after. The second gate uses five fresh blocks that overlap neither the spike block nor the first-gate blocks, with the same limits (0.5 m median, 1.0 m 90th percentile, all five together). If it fails, the change stops again.

**14. Flat roofs carry a low-confidence flag (new, after the second gate).**
The second gate passed on the five blocks together, but flat roofs on their own did not meet the 1.0 m limit: n = 33, absolute median 0.37 m, 90th percentile 1.83 m. The tuning set showed the same (n = 26, 0.30 m and 1.73 m). So every record whose roof class is `flat` carries the flag `flat_roof_low_confidence`. A roof is classed as flat by the same rule the gates used (decision 6): the median slope of a 1 m highest-point grid of the building-class returns inside the shifted, shrunk outline is under 10 degrees, from at least 20 returns and at least 10 grid slopes. The flag is a label only. A flagged height is published as measured, with the flag. It is not dropped, not adjusted and not replaced by another statistic, because nothing tried on the tuning set did better for flat roofs (decision 1) and choosing a correction from citywide results would be tuning on the data being reported. `large_flat_roof` (flat and 1,000 m² or more) stays as a second, narrower flag. A viewer or a later tool can use the flag to show flat-roof heights as less certain. Roofs classed `unknown` carry no such flag. Their gate 2 numbers (n = 15, 0.35 m and 1.04 m) are reported beside the others.

**15. The citywide run and its City comparison report (new).**
The citywide run measures every MassGIS Medford structure under the rules frozen for the second gate, unchanged. Nothing is tuned on citywide results. The only addition is the label in decision 14.

- Unit of work: one tile at a time, each structure in the tile that holds its centroid, finished tiles kept so a crash loses only the tile in hand (decision 4).
- Registration unit: one 500 m grid cell of a tile (decision 10). The shift search counts returns inside the outlines whose centroid is in the cell. This unit was not tested by either gate, which used street blocks, so the report states the shifts found and how many units failed.
- Ground ring: the ring leaves out a 0.5 m margin around every other MassGIS outline nearby, each moved by the same unit shift, whether or not its centroid is in the cell. The gates left out only outlines of the same block.
- Stops become rows. The owner asked for an unattended run that keeps going. So a stop rule that would have ended the run (decision 9) instead marks the structures it covers: each gets a row with `stop_reason` and no published height, and the run goes on. `registration_untrusted` covers every structure of a unit whose best shift is longer than 2.5 m. `unit_usable_share_under_90pct` covers every structure of a unit that holds at least 10 outlines of 60 m² or more and where fewer than 90 percent of them got status `ok`. The measured value is kept in its own column (`height_p99_m`) so the owner can see what was withheld. A structure with status other than `ok` has that status as its stop reason. The citywide 95 percent rule cannot be put on single rows. It is reported as met or not met.
- A tile whose SHA-256 differs from its register row, or that has no row, still stops the whole run (decision 9).
- The comparison with City `HEIGHT` is written to `docs/medford/lidar-heights.md`: n compared, absolute median and 90th percentile overall, **by roof class** (flat, pitched, unknown) and by tile, the count of structures stopped by each reason and of usable structures with no City reference, and the 20 largest differences by outline id. It is a report, not a claimed accuracy (decision 7). The stated accuracy stays the second gate's.
- The run writes `data/medford/lidar-heights.csv` and nothing else in `data/`. Joining heights into the building table, the atlas or the walk is a later step after the owner has read the report.

**16. A lidar-only trunk is moved off the illustrated door, or the tree is left out.**
The lidar gives a crown, not a trunk. For a crown with no City record the Walk guesses the trunk under the crown top (`joinCanopy` in `medford/walk/src/green-plan.mjs`). The front door and stoop are also illustration, placed by `fronts.mjs` from the outline and the street, so the two guesses can collide. Seen at 29 Medford St: crown row 51807 (25.6 ft tall, 12.8 ft wide, 5.8 ft from the structure outline) is drawn in front of the door. Of 90,430 crowns with no City record, 2,969 are within 6 ft of a structure outline. How many of those meet a door is not known until task 9.5 counts it.

The rule is the page's own illustration rule, not a measurement:

- Kept-clear footprint: the door bay and stoop that `fronts.mjs` already draws for the structure, grown by the trunk radius. No new dimension is introduced for it.
- Move: along the wall line, to the nearest point outside the footprint. The trunk goes no further from the crown top than half the recorded crown width, so it stays under the crown the lidar saw.
- No room: if no point in that reach is clear of the footprint, of every structure outline and of the roadway, the tree is not drawn and `dropReason` names the door.
- Only trees with `lidarOnly` are touched. A City-recorded tree keeps its recorded position even in front of a door, because that position is a record.
- The crown file is not rewritten. The move happens when the Walk places trees, so `canopy.json.gz` stays byte-identical and the City switch behaves as before.
- The tree card of a moved tree says the trunk position is a guess moved off an illustrated door.

Alternatives considered: moving the door instead (the door bay repeats by a fixed rule in `doorBay`, and one tree should not change a house front); dropping every lidar-only crown within a set distance of a wall (loses most yard trees beside houses, which the crown narrowing in `fit` already handles).

This rule does not depend on the heights table and can ship before groups 4 to 8.

## Risks / Trade-offs

- [The spike block is mostly houses, so commercial and large flat roofs are untested] → The gate blocks must include them, and the stop rule on the gate applies before any citywide run.
- [2011 outlines may miss buildings built or demolished since] → `outline_mismatch` flags outlines whose point coverage disagrees; such records keep their values but say so. Missing new buildings stay missing until MassGIS updates.
- [Tall features such as towers or chimneys make the highest return exceed the main roof] → `tall_feature` flag, and `roof_p90_ft` kept alongside.
- [Sheds and small outbuildings are classed as vegetation] → They get no LiDAR height. MassGIS mostly lacks them anyway.
- [A leaf-on or evergreen canopy hides roofs] → The 2021 flight was leaf-off. `few_building_points` and `vegetation_above_roof` show where it still failed.
- [Slow downloads] → Fetch is resumable per tile and checked by size and checksum; the run can work tile by tile.
- [The City `HEIGHT` comparison depends on layers whose reuse is unconfirmed] → It lives in the City layer set and goes when the switch removes them. The LiDAR table does not depend on it.
- [A datum shift between NAD83 (MassGIS) and NAD83(2011) (lidar)] → The registration stop rule catches a shift over 1 m.
- [A moved trunk is no more correct than the first guess] → Both are illustration. The card says so, and the recorded crown height and width are unchanged.
- [The door check runs for every near tree] → It runs only for `lidarOnly` trees whose clearance to a structure is under the stoop depth plus half the crown width, and frame time is compared before and after in task 9.6.

## Migration Plan

1. Gate blocks and their report land first. The first gate failed. The method was revised and a second gate run on fresh blocks. If the second gate fails, the change stops with the report as its result.
2. Register every tile. Run the citywide build to `data/medford/lidar-heights.csv` with its City comparison report (decision 15) for the owner to review. After review, build `data/medford/building-heights.csv` with `--check`.
3. Join LiDAR heights to the Medford building table and the atlas behind the existing Medford build. Cambridge outputs unchanged.
4. Rollback: drop the heights table; Medford buildings draw flat again as before.

## Open Questions

- Answered by the first gate: the 99th percentile serves better than the highest building return (decision 1).
- A height for large flat roofs with several levels. No single statistic matched the City there. A height per roof part is out of scope for this change.
- An independent reference for buildings the City layer lacks (decision 12).
- The best way to show `tall_feature` and `vegetation_above_roof` in the atlas. Presentation only.
