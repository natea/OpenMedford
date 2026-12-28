# Design

## Context

See `proposal.md` for why. The facts below come from the Stage 5 spike, `docs/medford/lidar-spike.md`, and its data, `data/medford/lidar-spike.csv`.

- Source: USGS 3DEP project `MA_CentralEastern_2021_B21`, work unit `MA_CentralEastern_1_2021`, QL1, classified LAZ in 1,500 m tiles, NAD83(2011) UTM 19N with NAVD88 (GEOID18) heights in metres. The spike tile `19TCG327698` was flown 2021-03-20 and 2021-03-22 (leaf-off) and holds 38,984,080 points, 17.3 per m² on average.
- Classes used: 2 ground, 6 building, 3 to 5 vegetation, 7 and 18 noise, 9 water.
- Medford MassGIS centroids fall in 18 tiles (16 `19TCG…`, 2 `19TCH…`), 2,946,645,586 bytes together. Downloads from rockyweb ran at about 119 KB/s during the spike, so a full fetch can take hours.
- On one block of 14 MassGIS structures (all dated 2011): 100 percent usable; the highest building-class return matched City `HEIGHT` to a median of 0.11 m and a 90th percentile of 0.72 m (13 matched), with one 10.00 m outlier from a tall roof feature the City value leaves out. The 90th percentile of building returns runs 0.32 m low on the median. Ground matched the City's implied ground to a median of 0.11 m.
- Failure cases seen: trees over roofs (6 of 14 outlines had a vegetation return above the roof), sheds classed as vegetation (0 of 4 City sheds had building returns), MassGIS outlines that cover two buildings (2 of 14), one large flat roof with several levels.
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

**1. The published height is the highest building-class return.**
`height_ft` for a LiDAR record is the highest class 6 return inside the MassGIS outline, minus the ground value, in US survey feet. It matched the City `HEIGHT` best in the spike, and it means the same thing as Cambridge's `TOP_GL` (highest mapped point), so shared viewer code reads it the same way. The 90th percentile of class 6 returns inside the outline shrunk by 0.5 m is kept as a second field, `roof_p90_ft`, because it resists single stray returns. Alternatives: the 90th percentile as the main value (0.32 m low on houses and 2.20 m low on the school, so it describes neither the eaves nor the top); the highest return of any class (wrong on 6 of 14 spike buildings because of trees); the 99th percentile (not measured in the spike; the gate blocks may test it, and switching would need this decision revised).

**2. `height_basis` values name the measurement and the source.**
LiDAR records use `height_basis = lidar-2021-highest-building-return` and `height_source_date` = the flight date range of the tile that holds the outline's centroid. City values, where shown, use `height_basis = city-axisgis-height`, with no source date because the City states none. A structure's main `height_ft` comes from LiDAR only. The City value lives only in the City layer set and in the comparison report, never in the LiDAR table, and is never averaged with or used to fill a LiDAR value. Alternative considered: filling LiDAR gaps from the City field. Rejected because it would mix bases in one column and break when the City switch removes the City layers.

**3. Ground is local, from the point cloud.**
Ground is the median of class 2 returns in a ring 1 to 5 m outside the outline, minus anything within 0.5 m of another structure, widened to 10 m if fewer than 10 returns. Alternative: the 3DEP bare-earth raster. Rejected for this use because the point cloud is already in hand and the ring avoids raster cells under the building.

**4. Run per tile, assign each structure to one tile.**
Each structure belongs to the tile that holds its centroid. Points within 15 m of the structure are read from that tile and its neighbours where the outline or ground ring crosses a tile edge. Each tile is decoded once. Alternative: one point cloud for the whole city in memory. Rejected: about 1 to 1.5 GB per tile decoded.

**5. Failure flags are kept, not hidden.**
Each record carries `status` (`ok`, `no_ground`, `few_building_points`, `below_2m`, `no_tile`) and flags: `vegetation_above_roof`, `tall_feature` (highest building return more than 3 m above `roof_p90_ft`; on the spike block only outline 233000_907912 would carry it), `merged_outline` (outline overlaps two or more OpenStreetMap or City buildings at 0.5 overlap or more), `outline_mismatch` (fewer than 70 percent of class 6 returns within 1 m of the outline fall inside it, or building-class coverage of the outline under 50 percent), `ground_ring_10m`. Flagged records keep their values; the viewer can show the flag.

**6. Roof shape uses the spike's slope test.**
Median slope of a 1 m highest-point grid of class 6 returns: flat below 10°, pitched at 20° or more, otherwise unknown. Unknown is a valid answer. Alternative: plane fitting into gable, hip and mansard classes. Deferred: the spike had no reference to test finer classes against.

**7. Accuracy is stated from the sample, and the City comparison is a report.**
The build writes the comparison with the City `HEIGHT` for every matched structure (overlap 0.5 or more) to `data/medford/city/`, with median and 90th percentile absolute differences. The stated accuracy of the LiDAR height is the one measured on the spike and gate blocks, quoted with its n. The citywide City comparison is reported but does not become a claimed accuracy, because the City's method and date are unknown.

**8. Libraries.**
laspy 2.7.0 with lazrs 0.8.2 read LAZ. Whether they go into `requirements.txt` or stay in a separate environment named in the docs is for the owner at task 1.1; the spike kept them outside the repository. No paid service is used.

**9. Stop rules.**
The run stops before replacing any output, and keeps the previous outputs, when:

- a tile's size or SHA-256 differs from its register row, or a tile listed in the register cannot be fetched;
- the registration search (building-class returns inside outlines at shifts up to 2 m) finds a best shift over 1.0 m for any tile;
- fewer than 85 percent of a tile's structures (with at least 50 structures) get status `ok`, or fewer than 90 percent citywide;
- on the gate blocks taken together, the highest building return differs from the matched City `HEIGHT` by an absolute median over 0.5 m or a 90th percentile over 1.0 m;
- free disk space is under twice the size of the tiles still to fetch.

These thresholds are set from one block. The gate exists to test them before the citywide run.

## Risks / Trade-offs

- [The spike block is mostly houses, so commercial and large flat roofs are untested] → The gate blocks must include them, and the stop rule on the gate applies before any citywide run.
- [2011 outlines may miss buildings built or demolished since] → `outline_mismatch` flags outlines whose point coverage disagrees; such records keep their values but say so. Missing new buildings stay missing until MassGIS updates.
- [Tall features such as towers or chimneys make the highest return exceed the main roof] → `tall_feature` flag, and `roof_p90_ft` kept alongside.
- [Sheds and small outbuildings are classed as vegetation] → They get no LiDAR height. MassGIS mostly lacks them anyway.
- [A leaf-on or evergreen canopy hides roofs] → The 2021 flight was leaf-off. `few_building_points` and `vegetation_above_roof` show where it still failed.
- [Slow downloads] → Fetch is resumable per tile and checked by size and checksum; the run can work tile by tile.
- [The City `HEIGHT` comparison depends on layers whose reuse is unconfirmed] → It lives in the City layer set and goes when the switch removes them. The LiDAR table does not depend on it.
- [A datum shift between NAD83 (MassGIS) and NAD83(2011) (lidar)] → The registration stop rule catches a shift over 1 m.

## Migration Plan

1. Gate blocks and their report land first. If the gate fails, the change stops here with the report as its result.
2. Fetch and register tiles. Build `data/medford/building-heights.csv` with `--check`.
3. Join LiDAR heights to the Medford building table and the atlas behind the existing Medford build. Cambridge outputs unchanged.
4. Rollback: drop the heights table; Medford buildings draw flat again as before.

## Open Questions

- Whether the 99th percentile serves better than the highest building return. The gate blocks can measure it; the field layout does not change either way.
- The best way to show `tall_feature` and `vegetation_above_roof` in the atlas. Presentation only.
