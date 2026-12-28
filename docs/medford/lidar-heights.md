# Citywide LiDAR heights: Medford

Task group 3 of the OpenSpec change `medford-lidar-heights`. The owner approved an unattended citywide run on 2026-12-27. It measures every MassGIS Medford structure under the rules frozen for the second accuracy gate (`docs/medford/lidar-gate.md`, "Frozen rules for gate 2"). Nothing was tuned on citywide results. Anonymous public access only. Nothing in the atlas, the walk or any generated output changed.

## Result in short

- **Every structure has a row**: 17,942 rows in `data/medford/lidar-heights.csv`, one per MassGIS Medford structure, keyed by snapshot `medford-2026-12-27` and row. 15,637 have a height. 2,305 have a stop reason and no height.
- **Compared with City `HEIGHT`** (n = 14,785 structures with a height and a matched City outline): absolute median **0.156 m**, 90th percentile **0.547 m**. 95.6 percent are within 1.0 m.
- **Flat roofs are worse, as the gates said**: n = 735, median 0.248 m, 90th percentile **1.510 m**. Pitched: n = 12,443, 0.152 m and 0.485 m. Unknown: n = 1,607, 0.164 m and 0.687 m. All 906 flat roofs carry `flat_roof_low_confidence`.
- **Nine registration units were stopped** for a shift over 2.5 m: 135 structures, 118 of them in three units around Wellington and Station Landing. They have no height.
- **852 structures with a height have no City outline** to check against.
- The citywide usable share is 13,784 of 13,954 outlines of 60 m² or more, 98.8 percent, over the 95 percent limit.
- Run time: 17.8 minutes for the timing tile, then 43.7 minutes of wall time for the other 17 tiles as two processes. Peak memory 3.5 GB in a process.

This comparison is a report. The stated accuracy of the method stays the second gate's (n = 231, 0.225 m and 0.746 m). The City's method and date are not stated, so a difference is not always a LiDAR error.

## Timing run and estimate, written before the full run

Written 2026-12-28 at 04:34 UTC, after the timing run ended (04:34:36) and before the full run was started (04:34:57).

One full tile was run end to end with `medford/lidar_heights.py --tiles 19TCG327698`. It is the tile with the most structures (3,161 of 17,942).

| Measure | Value |
| --- | ---: |
| Structures | 3,161 |
| Points read (this tile and the edges of seven neighbours) | 42,544,575 |
| Wall time | 1,070 s (17.8 minutes), of which 33 s reading tiles |
| Peak memory, resident set (`/usr/bin/time -l`) | 1.68 GB |
| Peak memory footprint (`/usr/bin/time -l`) | 3.11 GB |

The machine was busy with other work at the time (load average about 15 on 10 cores), so this is a slow-side figure.

Estimate for the full run: the other 14,781 structures at the same 0.33 s each come to about 4,900 s, plus about 33 s of reading for each of the other 17 tiles, about 560 s. That is about 5,500 s, or **1.5 hours more, 1.8 hours in all**, if run one tile after another. This is under the 8 hour limit, so the run goes ahead. It will be run as two processes on separate tiles to finish sooner, each needing about 3 GB.

## The full run

Started 2026-12-28 at 04:34:57 UTC, ended 05:18:41 UTC. Two processes ran side by side on separate tiles, 2,518 s and 2,610 s of wall time, with peak resident memory 2.39 GB and 3.10 GB and peak footprint 3.50 GB and 3.55 GB (`/usr/bin/time -l`). With the timing tile, the 18 tiles took 6,183 s of tile time in all (1.72 hours), against the estimate of 1.8 hours. Neither process failed, so the resume path was not needed in earnest. It was used once: the timing tile's part file was kept and not measured again.

| Tile | Structures | Points read | Wall time (s) | Peak resident memory (GB) | Finished (UTC) |
| --- | ---: | ---: | ---: | ---: | --- |
| `19TCG322698` | 466 | 8,128,290 | 64 | 1.01 | 2026-12-28T04:36:05Z |
| `19TCG322699` | 233 | 7,957,879 | 31 | 1.01 | 2026-12-28T04:36:36Z |
| `19TCG324696` | 685 | 9,815,647 | 180 | 1.12 | 2026-12-28T04:39:36Z |
| `19TCG324698` | 2,848 | 37,403,106 | 662 | 2.39 | 2026-12-28T04:50:38Z |
| `19TCG324699` | 394 | 22,494,531 | 78 | 2.42 | 2026-12-28T04:36:19Z |
| `19TCG325695` | 585 | 9,364,546 | 276 | 2.42 | 2026-12-28T04:40:55Z |
| `19TCG325696` | 2,690 | 41,482,732 | 923 | 3.10 | 2026-12-28T04:56:18Z |
| `19TCG325698` | 2,420 | 42,617,159 | 829 | 2.39 | 2026-12-28T05:04:27Z |
| `19TCG325699` | 380 | 49,384,916 | 102 | 2.39 | 2026-12-28T05:06:09Z |
| `19TCG327695` | 286 | 4,272,085 | 87 | 3.10 | 2026-12-28T04:57:45Z |
| `19TCG327696` | 877 | 43,814,544 | 604 | 2.39 | 2026-12-28T05:16:13Z |
| `19TCG327698` | 3,161 | 42,544,575 | 1,065 | 1.68 | 2026-12-28T04:34:35Z |
| `19TCG327699` | 2,145 | 40,410,618 | 574 | 3.10 | 2026-12-28T05:07:19Z |
| `19TCG328695` | 10 | 3,623,437 | 34 | 2.39 | 2026-12-28T05:16:47Z |
| `19TCG328696` | 755 | 34,678,179 | 652 | 3.10 | 2026-12-28T05:18:11Z |
| `19TCG328698` | 4 | 481,688 | 10 | 3.10 | 2026-12-28T05:18:21Z |
| `19TCH325701` | 1 | 13,624 | 7 | 2.39 | 2026-12-28T05:16:54Z |
| `19TCH327701` | 2 | 3,165,304 | 5 | 3.10 | 2026-12-28T05:18:26Z |

The memory column is the process's peak so far when the tile finished, not the tile's own need.

Every tile read matched its register row by SHA-256. The script checks this before it measures and stops otherwise. All 18 tiles in `sources/medford/lidar/` now have a row in `data/medford/source-dates.d/lidar.csv`. Ten rows were added for this run, with size and SHA-256 computed from the files, flight dates from point GPS times, and size also equal to the TNM `sizeInBytes` and to the `Content-Length` of an anonymous HEAD request on 2026-12-28 UTC. No tile was downloaded. Every structure's outline with 15 m around it lies inside the 18 tiles, so no further tile was needed. All flight days are 2021-03-20, 2021-03-22 or 2021-04-09.

## Method

The frozen gate 2 rules, as written in `docs/medford/lidar-gate.md`, run by the same code (`medford/lidar_spike.py`, which `medford/lidar_heights.py` imports). In short: ground is the median of ground returns in a ring 1 to 5 m outside the outline; the height is the 99th percentile of building-class returns inside the outline moved by the unit's registration shift and shrunk 0.5 m, minus ground; a structure needs 20 building returns, 10 ground returns and a 90th percentile height of 2.0 m; the City match needs an overlap of 0.5.

What the citywide run does that the gates did not (design decisions 14 and 15):

1. **Registration unit.** One 500 m grid cell of a tile, named like `19TCG327698-c1r2` (column and row, from the south-west corner). A structure belongs to the cell that holds its centroid. There are 92 units with structures. The gates used street blocks, so this unit is untested by them.
2. **Ground ring neighbours.** The ring leaves out every other MassGIS outline within reach, moved by the same shift. The gates left out only outlines of the same block.
3. **Flat-roof label.** A roof classed flat (median slope of a 1 m highest-point grid under 10 degrees) gets `flat_roof_low_confidence`. No value changes.
4. **Stops become rows.** A structure the method stops on keeps its row with `stop_reason` and an empty `height_m`. For a unit with an untrusted shift the value measured at that shift is still in `height_p99_m`, so the owner can see what was withheld. It is not a published height.

Checks on the code:

- `medford/lidar_spike.py` was changed only to move three pieces of code out of a function so they can be reused. After the change the default run reproduces `data/medford/lidar-spike.csv` byte for byte (SHA-256 `95055722e90b8dd0f1af6099165f22804ddcfb55ea5359691d7ad0207a9fc71d`), and `--gate` and `--gate2` reproduce `lidar-gate.csv` and `lidar-gate2.csv` byte for byte.
- `medford/lidar_heights.py --selftest` measures the 272 gate 2 outlines with the citywide code, given each block's own shift and neighbours: 0 values differ from `lidar-gate2.csv`.
- The same 272 outlines in the citywide file, where the shift now comes from the 500 m cell: the same 254 have a height, 4 changed roof class between pitched and unknown, and the heights differ from the gate 2 values by a median of 0.01 m, a 90th percentile of 0.06 m and at most 0.84 m. Against the City they give n = 231, 0.236 m and 0.737 m (gate 2: 0.225 m and 0.746 m).

## The file

`data/medford/lidar-heights.csv`, 17,942 rows, SHA-256 `19521aad258b6ebd837de13b751240cbe2437f149a2194b7f252bcd80e4d81f7`. `medford/lidar_heights.py --check` passes: one row per structure, no repeats, each row has either a height or a stop reason, and the flat flag follows the roof class.

| Column | Meaning |
| --- | --- |
| `snapshot`, `source_row`, `struct_id` | The structure, as in `data/medford/footprints.csv` |
| `tile`, `unit`, `source_tiles` | Tile and registration unit of the centroid; every tile the outline and its 10 m ring touch |
| `height_m`, `height_ft`, `height_statistic` | Published height above ground in metres and US survey feet, and `p99`. Empty when stopped |
| `roof_class`, `roof_slope_median_deg`, `flat_roof_low_confidence` | flat, pitched or unknown; the slope behind it; yes for flat |
| `shift_dx_m`, `shift_dy_m`, `shift_trusted` | Registration shift applied (east, north) and whether it is 2.5 m or less |
| `in_usable_share`, `unit_outlines_60m2`, `unit_ok_60m2`, `unit_usable_share` | Whether the outline is 60 m² or more, and the unit's count and share of such outlines with status `ok` |
| `status`, `stop_reason` | Measurement status; the reason there is no height, or empty |
| `no_city_reference`, `flags` | yes when no City outline matched; all flags |
| `sourcedate`, `area_m2`, `lon`, `lat` | MassGIS outline date, area and centroid |
| `ground_navd88_m`, `ground_points`, `building_points`, `height_p99_m`, `height_p90_m`, `height_building_max_m`, `height_max_m` | Measured values, kept also for stopped rows where they exist |
| `city_fid`, `city_type`, `city_iou`, `city_height_m`, `diff_vs_city_m` | The matched City outline and the published height minus its `HEIGHT` |

The City columns are there for the comparison only. Reuse terms for the City layers are unconfirmed, so they should be dropped before any publication of this file.

## City comparison

Structures with a published height and a matched City outline with a positive `HEIGHT`. Differences are LiDAR minus City, in metres.

### Overall and by roof class

| Roof class | n compared | Absolute median (m) | Absolute 90th percentile (m) | Absolute max (m) | Signed median (m) | Within 0.5 m | Within 1.0 m |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **All** | 14,785 | 0.156 | 0.547 | 24.10 | -0.093 | 13,142 (88.9%) | 14,137 (95.6%) |
| flat | 735 | 0.248 | 1.510 | 24.10 | +0.075 | 503 (68.4%) | 597 (81.2%) |
| pitched | 12,443 | 0.152 | 0.485 | 20.37 | -0.100 | 11,266 (90.5%) | 12,034 (96.7%) |
| unknown | 1,607 | 0.164 | 0.687 | 9.95 | -0.074 | 1,373 (85.4%) | 1,506 (93.7%) |

Flat roofs miss 1.0 m at the 90th percentile citywide (1.510 m), as in gate 2 (1.83 m, n = 33) and the tuning set. Flat roofs of 1,000 m² or more are worst: n = 109, median 0.843 m, 90th percentile 2.210 m, and only 56 percent within 1.0 m. Outlines of 60 m² or more that are not flat give n = 12,473, 0.150 m and 0.513 m. Outlines under 60 m² that got a height give n = 1,673, 0.174 m and 0.455 m.

The differences have a long tail: 648 structures differ by more than 1 m, 206 by more than 2 m, 55 by more than 5 m and 9 by more than 10 m.

| Roof class | Structures | With a height | Compared | With a height, no City reference |
| --- | ---: | ---: | ---: | ---: |
| flat | 906 | 860 | 735 | 125 |
| pitched | 13,029 | 12,971 | 12,443 | 528 |
| unknown | 4,007 | 1,806 | 1,607 | 199 |

Of the 4,007 unknown roofs, 2,201 are structures with no measurement at all (their class cannot be worked out).

### By tile

No neighbourhood layer is held for Medford, so the split is by lidar tile (1,500 m squares; the name gives the south-west corner in kilometres, UTM 19N).

| Tile | Structures | With a height | n compared | Absolute median (m) | Absolute 90th percentile (m) | Absolute max (m) | Signed median (m) | Within 0.5 m | Within 1.0 m |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `19TCG322698` | 466 | 398 | 378 | 0.143 | 0.524 | 14.68 | -0.083 | 337 (89.2%) | 359 (95.0%) |
| `19TCG322699` | 233 | 204 | 199 | 0.141 | 0.647 | 10.49 | -0.066 | 176 (88.4%) | 191 (96.0%) |
| `19TCG324696` | 685 | 622 | 595 | 0.144 | 0.500 | 24.10 | -0.062 | 536 (90.1%) | 568 (95.5%) |
| `19TCG324698` | 2,848 | 2,418 | 2,313 | 0.148 | 0.492 | 9.75 | -0.096 | 2,084 (90.1%) | 2,223 (96.1%) |
| `19TCG324699` | 394 | 344 | 329 | 0.181 | 0.564 | 3.31 | -0.099 | 289 (87.8%) | 317 (96.4%) |
| `19TCG325695` | 585 | 550 | 529 | 0.164 | 0.515 | 13.92 | -0.068 | 474 (89.6%) | 508 (96.0%) |
| `19TCG325696` | 2,690 | 2,416 | 2,237 | 0.148 | 0.412 | 16.36 | -0.091 | 2,059 (92.0%) | 2,153 (96.2%) |
| `19TCG325698` | 2,420 | 2,079 | 1,969 | 0.166 | 0.573 | 15.24 | -0.089 | 1,741 (88.4%) | 1,872 (95.1%) |
| `19TCG325699` | 380 | 330 | 319 | 0.178 | 0.617 | 7.02 | -0.006 | 271 (85.0%) | 309 (96.9%) |
| `19TCG327695` | 286 | 268 | 259 | 0.203 | 0.632 | 4.75 | -0.087 | 216 (83.4%) | 247 (95.4%) |
| `19TCG327696` | 877 | 767 | 691 | 0.143 | 0.491 | 10.15 | -0.093 | 625 (90.4%) | 653 (94.5%) |
| `19TCG327698` | 3,161 | 2,810 | 2,715 | 0.131 | 0.415 | 9.95 | -0.087 | 2,505 (92.3%) | 2,630 (96.9%) |
| `19TCG327699` | 2,145 | 1,859 | 1,808 | 0.216 | 0.855 | 9.83 | -0.126 | 1,428 (79.0%) | 1,686 (93.3%) |
| `19TCG328695` | 10 | 0 | 0 |  |  |  |  |  |  |
| `19TCG328696` | 755 | 566 | 438 | 0.179 | 0.490 | 20.37 | -0.137 | 395 (90.2%) | 415 (94.7%) |
| `19TCG328698` | 4 | 4 | 4 | 0.199 | 0.392 | 0.42 | -0.068 | 4 (100.0%) | 4 (100.0%) |
| `19TCH325701` | 1 | 0 | 0 |  |  |  |  |  |  |
| `19TCH327701` | 2 | 2 | 2 | 0.225 | 0.282 | 0.30 | +0.070 | 2 (100.0%) | 2 (100.0%) |

Tile `19TCG327699` (north-east, toward the Fells) is the weakest of the large tiles: 90th percentile 0.855 m and 79 percent within 0.5 m. The cause was not looked into. The two tiles with no height at all hold 11 structures, all stopped (below).

## Structures with no height

| Stop reason | Structures | Of 60 m² or more | Under 60 m² |
| --- | ---: | ---: | ---: |
| none (height published) | 15,637 | 13,784 | 1,853 |
| `few_building_points` | 2,170 | 65 | 2,105 |
| `registration_untrusted` | 135 | 105 | 30 |

- **`few_building_points`, 2,170.** 2,105 are outlines under 60 m², the garages and sheds the gates already showed the vendor did not class as building. 65 are 60 m² or more. Of those 65, 63 hold no building-class return at all, and 29 are dated after the flight (2023 or 2025), so the building was not there in March 2021. 31 are dated 2011: those were not looked at one by one and may be demolitions or outline errors.
- **`registration_untrusted`, 135.** Next section.
- No unit failed the 90 percent usable-share rule on its own, so `unit_usable_share_under_90pct` does not occur.
- No structure lacked a tile, and none lacked ground.

Usable share citywide: 13,784 of the 13,954 outlines of 60 m² or more have status `ok`, 98.8 percent. The 95 percent rule is met. This counts the 105 such outlines in untrusted units as not usable. Of the 3,988 outlines under 60 m², 1,853 have a height.

## Registration shifts

92 units. The best shift is 0.25 m or more in every one. Median length 0.85 m. 78 of the 83 trusted units are at or under 1.58 m, the largest shift seen in the tuning set. Nine units are over 2.5 m and were stopped.

| Unit | Structures | Shift east, north (m) | Length (m) | Outlines ≥ 60 m² | Of them `ok` | Share | Unit result |
| --- | ---: | --- | ---: | ---: | ---: | ---: | --- |
| `19TCG322699-c1r0` | 2 | -2.25, -0.75 | 2.37 | 1 | 1 | 100.0% | measured |
| `19TCG324696-c2r1` | 56 | -1.50, -0.50 | 1.58 | 43 | 43 | 100.0% | measured |
| `19TCG324699-c2r0` | 3 | -2.75, -0.25 | 2.76 | 2 | 0 | 0.0% | registration untrusted |
| `19TCG324699-c2r1` | 1 | -3.00, -3.00 | 4.24 | 1 | 0 | 0.0% | registration untrusted |
| `19TCG325696-c0r0` | 60 | +1.75, -0.25 | 1.77 | 53 | 53 | 100.0% | measured |
| `19TCG325696-c0r1` | 87 | +2.00, -0.50 | 2.06 | 70 | 69 | 98.6% | measured |
| `19TCG325696-c0r2` | 546 | +1.50, -0.25 | 1.52 | 403 | 402 | 99.8% | measured |
| `19TCG327696-c1r0` | 2 | -3.00, +0.75 | 3.09 | 2 | 0 | 0.0% | registration untrusted |
| `19TCG328695-c0r2` | 8 | +3.00, -1.00 | 3.16 | 5 | 0 | 0.0% | registration untrusted |
| `19TCG328695-c1r2` | 2 | +2.75, -0.75 | 2.85 | 2 | 0 | 0.0% | registration untrusted |
| `19TCG328696-c0r0` | 46 | +3.00, -0.50 | 3.04 | 34 | 0 | 0.0% | registration untrusted |
| `19TCG328696-c1r0` | 14 | +2.50, -0.50 | 2.55 | 11 | 0 | 0.0% | registration untrusted |
| `19TCG328696-c1r1` | 58 | +2.75, -0.75 | 2.85 | 48 | 0 | 0.0% | registration untrusted |
| `19TCG328696-c1r2` | 16 | +2.50, +0.00 | 2.50 | 15 | 15 | 100.0% | measured |
| `19TCH325701-c0r0` | 1 | -3.00, -3.00 | 4.24 | 0 | 0 |  | registration untrusted |

What this shows:

- **Wellington and Station Landing.** Five stopped units lie there (`19TCG328696-c0r0`, `-c1r0`, `-c1r1` and both `19TCG328695` units), 128 structures. Their best shifts are 2.50 to 3.16 m east, at or near the edge of the 3.0 m search, while the two cells just north of them shift 0.75 and 1.25 m the other way. These cells hold a few very large buildings (up to 17,257 m²) that carry most of the returns, and the gain from the shift is small (for example 726,716 returns inside the outlines at no shift and 755,551 at the best). So the shift is probably being set by a few large outlines that do not fit their roofs, not by a real 3 m offset. That was not confirmed. The 46 structures of `-c0r0` include 7 that the first gate measured (gate 1's Wellington block, shift then -1.50, -0.50 m by block). Where a value was measured at the untrusted shift and a City outline matched (65 structures), it differs from the City by a median of 0.30 m and a 90th percentile of 2.04 m. The frozen rule withholds them, so they are withheld.
- `19TCG328696-c1r2` was measured at a shift of exactly 2.50 m, which the rule allows. Its 16 heights sit beside stopped units and deserve the same doubt.
- **Units with one to three structures.** 18 units hold fewer than 10 structures (68 structures in all), at city edges. A shift from so few outlines is weak evidence. Six of them were stopped. Two of those (`19TCG324699-c2r1` and `19TCH325701-c0r0`, one structure each) have no building return near them at all, so every shift ties at zero and the rule's first-in-order shift (-3.00, -3.00) is what stopped them. They would have had no height anyway.
- `19TCG324699-c2r0` is one 22,732 m² outline and two small ones.

The 500 m cell is a weaker registration unit than a street block where a cell is dominated by a few large buildings or holds almost nothing. Fixing that would be a method change and needs its own test. It was not done here.

## Structures with no City reference

1,178 structures match no City outline at an overlap of 0.5. 852 of them have a height: 528 pitched, 125 flat, 199 unknown. Those heights are published with `no_city_reference` and are in none of the figures above. Nothing here checks them.

## Flags

| Flag | Structures | With a height |
| --- | ---: | ---: |
| `nonbuilding_return_above_roof` | 5,287 | 5,235 |
| `small_outline` | 3,988 | 1,853 |
| `nonbuilding_returns_over_20pct` | 3,179 | 981 |
| `no_city_reference` | 1,178 | 852 |
| `outline_after_2011` | 1,069 | 767 |
| `flat_roof_low_confidence` | 906 | 860 |
| `outline_after_flight` | 221 | 169 |
| `large_flat_roof` | 163 | 135 |
| `ground_ring_10m` | 1 | 0 |

`outline_after_2011`: 1,069 outlines are dated after 2011 (646 of them May 2016). 469 with a height were compared: median 0.194 m, 90th percentile 1.004 m. `outline_after_flight`: 221 outlines are dated 2023 or 2025, after the flight. 169 have a height, measured from 2021 points on a later outline. 93 of those match a 2011 City outline (median 0.211 m, 90th percentile 0.922 m). The other 76 cannot be checked, and where a building was replaced after March 2021 the height is of the old building. 55 outlines dated April 2021 are not flagged, because the frozen rule compares with 2021-04-09 and MassGIS writes the date as `20210400`.

## The 20 largest differences

| Row | Outline id | Tile and unit | Area m² | Roof class | Outline date | LiDAR height (m) | City FID (type) | City HEIGHT (m) | Difference (m) | Flags |
| ---: | --- | --- | ---: | --- | --- | ---: | --- | ---: | ---: | --- |
| 6476 | 231102_906440 | `19TCG324696-c2r1` | 4563 | flat | 2011 | 27.09 | 22864 (building) | 2.99 | +24.10 | nonbuilding_return_above_roof; large_flat_roof; flat_roof_low_confidence |
| 17922 | 234503_906620 | `19TCG328696-c0r1` | 43 | pitched | 2023 | 23.38 | 2208 (out building) | 3.01 | +20.37 | nonbuilding_returns_over_20pct; outline_after_2011; outline_after_flight; small_outline |
| 15051 | 231324_906359 | `19TCG325696-c0r1` | 523 | pitched | 2011 | 12.90 | 22280 (building) | 29.27 | -16.36 | nonbuilding_return_above_roof |
| 9806 | 231744_907717 | `19TCG325698-c1r1` | 1074 | pitched | 2011 | 26.14 | 8145 (building) | 41.38 | -15.24 |  |
| 13353 | 229507_908101 | `19TCG322698-c2r1` | 53 | pitched | 2011 | 19.04 | 10881 (out building) | 4.36 | +14.68 | nonbuilding_returns_over_20pct; small_outline |
| 2285 | 234497_906628 | `19TCG328696-c0r1` | 37 | pitched | 2011 | 18.42 | 2209 (out building) | 3.99 | +14.43 | small_outline |
| 17741 | 232513_905350 | `19TCG325695-c2r2` | 2947 | flat | 2021 | 20.21 | 28707 (building) | 6.29 | +13.92 | outline_after_2011; large_flat_roof; flat_roof_low_confidence |
| 12824 | 229321_908873 | `19TCG322699-c2r0` | 212 | pitched | 2011 | 16.68 | 33929 (building) | 6.19 | +10.49 | nonbuilding_return_above_roof |
| 7972 | 233429_907232 | `19TCG327696-c1r2` | 37 | pitched | 2011 | 14.11 | 4548 (out building) | 3.96 | +10.15 | nonbuilding_returns_over_20pct; small_outline |
| 5458 | 234000_907623 | `19TCG327698-c2r0` | 206 | unknown | 2011 | 14.02 | 7539 (building) | 4.07 | +9.95 |  |
| 7651 | 233102_909481 | `19TCG327699-c0r1` | 22 | unknown | 2011 | 12.14 | 37736 (out building) | 2.31 | +9.83 | nonbuilding_returns_over_20pct; small_outline |
| 4196 | 233783_910100 | `19TCG327699-c2r2` | 175 | unknown | 2011 | 15.19 | 37306 (building) | 5.39 | +9.80 | nonbuilding_returns_over_20pct; nonbuilding_return_above_roof |
| 14087 | 233287_907908 | `19TCG327698-c1r1` | 123 | pitched | 2011 | 11.21 | 9521 (building) | 1.43 | +9.79 | nonbuilding_return_above_roof |
| 3844 | 229806_907468 | `19TCG324698-c0r0` | 73 | pitched | 2011 | 19.26 | 6432 (building) | 9.51 | +9.75 | nonbuilding_returns_over_20pct; nonbuilding_return_above_roof |
| 3536 | 229422_908265 | `19TCG322698-c2r2` | 282 | pitched | 2011 | 19.11 | 12318 (building) | 9.45 | +9.66 | nonbuilding_return_above_roof |
| 11504 | 233026_909479 | `19TCG327699-c0r1` | 61 | pitched | 2011 | 17.73 | 35709 (building) | 8.64 | +9.10 | nonbuilding_return_above_roof |
| 15318 | 233000_907912 | `19TCG327698-c0r1` | 282 | pitched | 2011 | 20.50 | 9679 (building) | 11.55 | +8.96 |  |
| 426 | 231061_906586 | `19TCG324696-c2r1` | 2469 | pitched | 2011 | 17.55 | 2084 (building) | 26.38 | -8.83 |  |
| 12975 | 233163_909212 | `19TCG327699-c1r0` | 110 | pitched | 2011 | 14.69 | 35139 (building) | 6.26 | +8.44 | nonbuilding_return_above_roof |
| 11996 | 233112_909485 | `19TCG327699-c0r1` | 110 | unknown | 2011 | 16.35 | 36103 (building) | 7.98 | +8.37 | nonbuilding_return_above_roof |

None of these was examined against imagery. What the table itself shows: the largest (row 6476) is a 4,563 m² flat roof where the City `HEIGHT` is 2.99 m, which looks like a City value for a low part or an error. Rows 15051, 9806 and 426 read 9 to 16 m lower than the City on large or tall buildings, the tall-part case the gates found: the City follows the tallest part and the 99th percentile does not. Five are outlines under 60 m² reading 12 to 23 m, where the matched City outbuildings are 2 to 4 m: these are likely tree or neighbouring-building returns classed as building inside a small outline, and their heights are probably wrong. Row 15318 is the spike block's known tall-feature outlier. The frozen rules have no check that would stop any of these.

## What stays unverified

- The 500 m registration unit was not tested by a gate. Nine units were stopped and one sits exactly on the limit. Whether the stopped Wellington units have a real offset or a large-building artefact is not established.
- Heights for the 852 structures with no City outline, and for the 76 after-flight outlines with no City match, have no reference.
- The City `HEIGHT` has no stated method or date. Large differences were not checked against imagery or any third source, so which side is wrong in the worst cases is not known.
- Small outlines with implausible heights (sheds reading over 10 m) are published as measured. No rule flags them. A count was not made beyond the worst 20.
- Why tile `19TCG327699` is weaker than the others.
- The 31 outlines of 60 m² or more dated 2011 with no building returns.
- `data/medford/source-dates.csv` was not rebuilt from `source-dates.d/lidar.csv`, because this task may not run `medford/merge_sources.py`. `python3 medford/merge_sources.py --check` will report it out of date until the owner runs the merge.
- The file was not joined into the building table, the atlas or the walk, and `height_basis` and `height_source_date` are not in it yet. Those belong to task groups 5 to 8 after owner review.
- The part files and logs of the run are under `sources/medford/lidar/heights-parts/` (git-ignored), so the per-tile times above cannot be re-read from the repository.

## Reproduce

```sh
~/.venvs/medford-lidar/bin/python -I medford/lidar_heights.py --selftest   # gate 2 blocks, must print 0 values differ
~/.venvs/medford-lidar/bin/python -I medford/lidar_heights.py             # all tiles, resumes from part files
~/.venvs/medford-lidar/bin/python -I medford/lidar_heights.py --force     # measure everything again
~/.venvs/medford-lidar/bin/python -I medford/lidar_heights.py --check     # check the final file
```
