# LiDAR heights gates: Medford blocks

Tasks 1.2 to 1.4 of the OpenSpec change `medford-lidar-heights`. The Stage 5 spike (`docs/medford/lidar-spike.md`) measured one block. This gate repeats the measurement on five more blocks and tests it against the limits in the change's design decision 9. Run on 2026-12-27 (UTC). Anonymous public access only. Nothing in the atlas changed.

## Verdict

**The gate fails.**

Over the five gate blocks together, for MassGIS outlines with status `ok` and a matched City outline with a positive `HEIGHT` (**n = 178**), the highest building-class return differs from City `HEIGHT` by:

| Measure | Result | Limit | Met |
| --- | ---: | ---: | --- |
| Absolute median | 0.298 m | 0.5 m | yes |
| Absolute 90th percentile | 1.112 m | 1.0 m | **no** |

The 90th percentile is over the limit, so the gate fails. Under task 1.4 and the spec requirement "A failed gate stops the citywide run", the change stops here. Task group 2 was not started.

Later note, 2026-12-28: the owner decided to revise the method and test it again. The revision, the frozen rules and the second gate are in the sections "Revision after the first gate", "Frozen rules for gate 2" and "Gate 2" below. This first gate stays recorded as failed. The task group called 2 here (tiles and register) is now group 3 in `tasks.md`. **Gate 2 passed on 2026-12-28: n = 231, absolute median 0.225 m, absolute 90th percentile 0.746 m.** Flat roofs alone still miss the 90th percentile limit (1.83 m, n = 33).

Each block on its own (same statistic):

| Block | Test | MassGIS outlines | Status `ok` | n compared | Absolute median | Absolute 90th percentile | Absolute max | Signed median | Within 0.5 m | Within 1.0 m |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `medford-square-core` | commercial core | 12 | 11 | 9 | 0.88 | 1.82 | 2.54 | +0.88 | 4 | 5 |
| `riverside-commercial-hall-blake` | large flat roofs | 12 | 12 | 10 | 0.74 | 1.56 | 2.25 | +0.74 | 4 | 6 |
| `locust-riverside-freedom` | built after 2011 | 86 | 78 | 55 | 0.27 | 0.86 | 3.38 | +0.24 | 38 | 51 |
| `fulton-fellsview-wagner` | wooded edge | 52 | 47 | 46 | 0.40 | 1.02 | 1.28 | +0.15 | 27 | 41 |
| `wellington-fellsway-middlesex` | Wellington | 69 | 59 | 58 | 0.23 | 0.85 | 8.26 | +0.10 | 44 | 55 |
| **All five** | | **231** | **207** | **178** | **0.30** | **1.11** | **8.26** | **+0.15** | **117** | **158** |

Signed values are LiDAR minus City. Two blocks (Locust and Wellington) would meet both limits alone. Three would not: the Square core and the flat-roof block miss both the median and the 90th percentile, and the wooded block misses the 90th percentile by 0.02 m.

The blocks were chosen and written into the script before the gate was run, and none was changed afterwards.

## The blocks and why

A block is one or more OpenStreetMap street faces. The script rebuilds each face on every run by polygonizing OpenStreetMap street centrelines (`highway` primary to residential) and keeping the face that holds a seed point, as the spike did. Bounds are west, south, east, north in WGS84. A MassGIS structure belongs to a block when its centroid lies inside.

| Block id | Bounding streets | Seed points (lon, lat) | Bounds | Area m² | Tile |
| --- | --- | --- | --- | ---: | --- |
| `medford-square-core` | Four faces. Three run between Salem Street (north) and Riverside Avenue (south) from the Square east to Clippership Drive, split by River Street and City Hall Mall. The fourth lies north of High Street and west of Forest Street, closed by Bradlee Road, Brooks Lane and Hall Avenue | -71.10861, 42.41820; -71.10720, 42.41804; -71.10588, 42.41797; -71.10943, 42.41988 | -71.11048, 42.41692, -71.10527, 42.42139 | 73,610 | `19TCG325698` |
| `riverside-commercial-hall-blake` | Riverside Avenue, Commercial Street, Hall Street, Blake Street | -71.08914, 42.40973 | -71.09012, 42.40829, -71.08815, 42.41109 | 37,827 | `19TCG327696` |
| `locust-riverside-freedom` | Locust Street, Riverside Avenue, Freedom Way, Light Guard Drive, Foster Court | -71.09482, 42.40969 | -71.09769, 42.40631, -71.09214, 42.41325 | 169,003 | `19TCG327696` |
| `fulton-fellsview-wagner` | Fulton Street, Fulton Spring Road, Fellsview Avenue, Wagner Road, Carberry Street, Beech Street | -71.09968, 42.43034 | -71.10133, 42.42896, -71.09825, 42.43168 | 41,785 | `19TCG327699` |
| `wellington-fellsway-middlesex` | Fellsway, Riverside Avenue, Middlesex Avenue, Wellington Road, and one way with no name tag | -71.08119, 42.40744 | -71.08215, 42.40577, -71.08016, 42.40905 | 29,423 | `19TCG328696` |

Why each was chosen:

- **Medford Square commercial core.** The spike block was 600 m from the Square. These faces front Salem Street, Riverside Avenue, High Street and Forest Street at the Square itself and include City Hall. One face was not enough: MassGIS draws a whole commercial row as one outline, so the three faces between Salem Street and Riverside Avenue hold 1, 2 and 2 MassGIS structures. With the High Street face (7) the block has 12 structures, 6 of them over 1,000 m², and 11 of 12 read as flat roofs.
- **Large flat roofs.** The Riverside, Commercial, Hall and Blake face is an industrial and warehouse block. It had the most outlines over 1,000 m² (5 of 12) of any face small enough to treat as one block. 9 of 12 roofs read as flat.
- **Construction after 2011.** See the evidence below. This face had the clearest dated new construction of any face in the city: two five-storey apartment buildings recorded as built in 2013 and 2019. It also holds 80 outlines from 2011, mostly houses.
- **Wooded edge.** The Fulton, Fellsview and Wagner face is in Fulton Heights at the edge of the Middlesex Fells. Of the faces with 10 or more structures, it had the largest share of its area (17 percent) inside OpenStreetMap wood, forest or nature reserve polygons. In the lidar, 31 percent of the points in the block box are vegetation classes (3, 4 and 5), against 14 percent in the spike block.
- **Wellington.** A residential face on Wellington Road between Fellsway and Middlesex Avenue, with 69 structures, the largest count of the Wellington faces looked at. It sits in a tile the spike did not touch. The Station Landing face nearby was looked at and not chosen because it holds only 3 MassGIS structures. So tall buildings (over about 40 m) remain untested.

The candidate ranking came from a one-off look at all 660 street faces (structure counts, outline sizes, outline dates, assessor years and distance to wood polygons). That ranking script is not in the repository. The choice rests on the reasons above, which the gate CSV and the cited rows can confirm.

### Evidence that the Locust block has construction after 2011

Two public MassGIS sources, both already in the project. Neither is a permit or occupancy date.

| Evidence | Source | Value |
| --- | --- | --- |
| 61 Locust Street, apartments with more than eight units, 5 storeys | `data/medford/assessor.csv` `source_row` 92 (`medford-2026-12-27`), from the MassGIS Level 3 parcel package for Medford, fiscal year 2026 (`massgis-l3-m176-package` in `data/medford/source-dates.d/parcels.csv`) | `year_built` 2019 |
| 3780 Mystic Valley Parkway, apartments, 5 storeys | same file, `source_row` 97 | `year_built` 2013 |
| 6 and 8 Rockwell Avenue, condominium rows | same file, `source_row` 14820 to 14822 | `year_built` 2016 |
| MassGIS structure `233429_906497` (11,873 m², holds the 61 Locust Street assessor point) | MassGIS Building Structures, Medford extract, `SOURCEDATE` (date of the imagery the outline was drawn from) | 2021-04 |
| MassGIS structure `233347_906364` (4,451 m², holds the 3780 Mystic Valley Parkway assessor point) | same | 2016-05-11 |
| MassGIS structures `233506_906638` (817 m²) and `233460_906806` (149 m²) | same | 2016-05-11 and 2017-04 |
| MassGIS structures `233502_906677` and `233358_906538` (27 and 18 m²) | same | 2016-05-11 |

The assessor's `year_built` is the assessor's record of the year built. `SOURCEDATE` is an imagery date, so it says the outline was drawn or redrawn from that imagery, not when the building went up. The two agree for the two apartment buildings: built 2013 with an outline from 2016 imagery, and built 2019 with an outline from 2021 imagery. For the Rockwell Avenue condominiums the nearest outlines are dated 2011 and the use code says "conversion", so 2016 may be a conversion year. That stays unresolved. The Wellington block also holds five outlines dated 2013 and 2016, all under 75 m².

## Result for construction after 2011

The gate could not test the new buildings against the City, and that is a finding about the reference, not a pass.

- All four post-2011 outlines over 100 m² in the Locust block got a usable LiDAR result (status `ok`): 21.03 m for 61 Locust Street, 21.45 m for 3780 Mystic Valley Parkway, 11.30 m and 10.62 m for the other two.
- **None of the four has a matching City outline**, so none is among the 178 compared buildings. The City layer's feature class dates from 2011 (`docs/medford/city-gis.md`), and here it does not hold these buildings at an overlap of 0.5 or more.
- Of the 11 post-2011 outlines in all five blocks, 3 were compared with the City, all under 75 m² and matched to City `OUT BUILDING` outlines. One of them is the worst result of the gate (8.26 m, below).
- 61 Locust Street has assessor year 2019 and the lidar was flown in March 2021, so the building stood at the flight. The LiDAR height of 21.03 m for a 5-storey building is plausible at about 4.2 m per storey, but no independent height was found for it. It is unverified.

What would settle it: a dated height for these buildings from a permit set, an elevation certificate or a survey, or a City statement of how and when `HEIGHT` is updated.

## Sources

| Source | Path | Identity |
| --- | --- | --- |
| USGS lidar tiles, project `MA_CentralEastern_2021_B21`, work unit `MA_CentralEastern_1_2021` | `sources/medford/lidar/USGS_LPC_MA_CentralEastern_2021_B21_<tile>.laz` (git-ignored) | Table below. One register row per tile in `data/medford/source-dates.d/lidar.csv` |
| MassGIS Building Structures, Medford extract | `sources/medford/buildings/extract/structures_poly_176.shp` (read only) | As `docs/medford/audit/buildings.md` |
| OpenStreetMap extract | `sources/medford/streets/medford-osm-raw.json` | As `data/medford/source-dates.d/streets.csv` |
| City structure outlines, AxisGIS layer 5 snapshot | `sources/medford/city-gis/data/structures.geojson` | SHA-256 `78fe2201f7a9587c16a64d15fc3a11664bb9982e1068e5fabbf9c59dc8df4090`, the same file the spike used. Reuse terms unconfirmed (port-to-medford decision 13). No City service was queried for the gate |

### Tiles

The gate needs four tiles beyond the spike's `19TCG327698`. **None was downloaded for this task.** All four were already on disk: an earlier run in this checkout fetched all 18 Medford tiles from rockyweb on 2026-12-27 and logged each finished file in `sources/medford/lidar/fetch18.log`. For the gate each file's size was checked against the TNM Access API `sizeInBytes` saved in `sources/medford/lidar/tnm_products_medford.json`, and its SHA-256 was computed.

| Tile | Bytes (equal to TNM `sizeInBytes`) | Points | Flown (point GPS times, UTC days) | Download finished (fetch log) | SHA-256 |
| --- | ---: | ---: | --- | --- | --- |
| `19TCG325698` | 158,692,853 | 38,422,254 | 2021-03-20 | 2026-12-27T06:38:48Z | `63b5b8ae0094f06a9dc353c98a2988334dc71c532a67be9b6e7f19dd3d887057` |
| `19TCG327696` | 137,865,531 | 36,095,282 | 2021-03-20, 2021-03-22 | 2026-12-27T07:16:38Z | `5db9cd7843c7fcc673cbad2a58da44ea08705e34a23c1ac9ec07bc966c3f2f6b` |
| `19TCG327699` | 190,106,727 | 43,702,459 | 2021-03-20, 2021-03-22 | 2026-12-27T07:37:52Z | `55733d75d49cea0c30f251c64b3efb2b9ea0e135369e55ee9dc56b56fddf6c5e` |
| `19TCG328696` | 172,789,651 | 46,542,793 | 2021-03-20, 2021-03-22, 2021-04-09 | 2026-12-27T08:02:00Z | `f1a84a56ffac5097d3651da658877c403a24ac65ec7eccc445fc13872cbe278e` |

The four total 659,454,762 bytes. All four headers give LAS 1.4, point format 6 and CRS "NAD83(2011) / UTM zone 19N + NAVD88 height - Geoid18 (m)". TNM `publicationDate` is 2022-10-13 for each.

Limits of what is known about the downloads:

- The fetch log records when each file finished and that its size matched, not how long each took. The log's first entry is at 2026-12-27T05:32:57Z and its last at 08:33:32Z, about 3 hours for 17 tiles (2,788,705,152 bytes), with one size mismatch on the first try that the next try cleared.
- A HEAD request on 2026-12-27 confirmed the HTTP `Content-Length` for `19TCG325698`, `19TCG327696` and `19TCG328696`. For `19TCG327699` the server answered HTTP 429 twice, so its size rests on the TNM value alone and its server date comes from the saved directory listing.
- `19TCG328696` has 2,769,014 points flown on 2021-04-09, 18 days after the rest. Which of them fall in the Wellington block was not checked.

## Method

Script: `medford/lidar_spike.py`, extended from the spike. Run:

```sh
~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py          # spike block, writes data/medford/lidar-spike.csv
~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py --gate   # five gate blocks, writes data/medford/lidar-gate.csv
```

The environment is the one in `docs/medford/lidar-spike.md` (owner decision of 2026-12-27: laspy and lazrs stay out of `requirements.txt`).

The measurement is the spike's, steps 1 to 10 of its Method section, unchanged. What the script gained:

- Named blocks, each a list of seed points, and a `--gate` run over the five gate blocks.
- Tile choice by extent: it reads the header of every local tile and uses those that meet the block box plus 15 m. Each gate block fell inside one tile.
- `height_p99_m`: the 99th percentile of building-class returns inside the outline shrunk by 0.5 m, minus ground, and `diff_p99_vs_city_m`. These and a `tiles` column are in the gate CSV only.
- A gate line: pass only if the absolute median is 0.5 m or less and the absolute 90th percentile 1.0 m or less.
- Two speed changes that do not alter results: a point-in-polygon test looks only at points inside the polygon's box, and the registration search looks only at building points within 3 m of an outline.

**The spike still reproduces.** A rerun on the spike block wrote `data/medford/lidar-spike.csv` byte for byte as before:

```
$ ~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py
...
wrote data/medford/lidar-spike.csv 21 rows
$ shasum -a 256 data/medford/lidar-spike.csv
95055722e90b8dd0f1af6099165f22804ddcfb55ea5359691d7ad0207a9fc71d  data/medford/lidar-spike.csv
$ cmp data/medford/lidar-spike.csv /tmp/lidar-spike.before.csv && echo IDENTICAL
IDENTICAL
```

The gate statistic, as the spike computed it: MassGIS outlines with status `ok`, matched to the City outline of best overlap at an intersection over union of 0.5 or more, where that City outline has a positive `HEIGHT`. City `HEIGHT` is read as US survey feet. The matched City outline may be of any `TYPE`. In the gate 159 are `BUILDING` and 19 are `OUT BUILDING`. Percentiles are numpy linear-interpolation percentiles of the absolute differences.

Output: `data/medford/lidar-gate.csv`, 348 rows (231 MassGIS outlines and 117 City-only outlines), 44 columns, SHA-256 `4e5d9853fc3d63ed0e90efefa66e791f608dd7bb73c5bb663358ecba6e2e85a8`.

Time and memory for the gate run (2026-12-27T23:13:51Z to 23:15:12Z): 80.4 s in the script, 81.6 s wall, peak memory 562 MB. Per block the tile read took 2.1 to 3.3 s and the per-outline work 3.2 to 28.1 s.

## Totals

MassGIS outlines of all five blocks with status `ok` and a matched comparison value. Signed values are LiDAR minus City.

| Comparison with City | n | Absolute median | Absolute 90th percentile | Absolute max | Signed median | Signed mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Highest building return vs `HEIGHT`** (the gate) | 178 | 0.30 | 1.11 | 8.26 | +0.15 | +0.33 |
| p99 vs `HEIGHT` | 178 | 0.18 | 0.86 | 8.07 | -0.04 | -0.02 |
| p95 vs `HEIGHT` | 178 | 0.23 | 0.88 | 12.94 | -0.19 | -0.28 |
| p90 vs `HEIGHT` | 178 | 0.32 | 0.98 | 13.63 | -0.29 | -0.44 |
| Ground vs `ELEV` − `HEIGHT` | 179 | 0.12 | 0.48 | 1.21 | -0.04 | -0.04 |

Per block, absolute median and absolute 90th percentile in metres:

| Block | n | Highest return | p99 | p95 | p90 | Ground (n) |
| --- | ---: | --- | --- | --- | --- | --- |
| `medford-square-core` | 9 | 0.88, 1.82 | 0.92, 2.48 | 1.07, 5.71 | 1.09, 6.07 | 0.29, 0.73 (9) |
| `riverside-commercial-hall-blake` | 10 | 0.74, 1.56 | 0.21, 1.25 | 0.32, 1.43 | 0.24, 1.55 | 0.04, 0.23 (10) |
| `locust-riverside-freedom` | 55 | 0.27, 0.86 | 0.14, 0.46 | 0.19, 0.41 | 0.22, 0.63 | 0.08, 0.16 (56) |
| `fulton-fellsview-wagner` | 46 | 0.40, 1.02 | 0.23, 0.88 | 0.27, 0.95 | 0.39, 1.07 | 0.26, 0.81 (46) |
| `wellington-fellsway-middlesex` | 58 | 0.23, 0.85 | 0.16, 0.41 | 0.24, 0.55 | 0.39, 0.84 | 0.15, 0.37 (58) |

The same gate statistic over other groupings of the 178, for reading only. None of these changes the verdict.

| Grouping | n | Absolute median | Absolute 90th percentile | Signed median |
| --- | ---: | ---: | ---: | ---: |
| Matched City outline is `BUILDING` | 159 | 0.34 | 1.11 | +0.23 |
| Roof read as flat | 24 | 0.89 | 2.10 | +0.85 |
| Roof read as pitched or unknown | 154 | 0.25 | 0.82 | +0.11 |
| Outline 1,000 m² or more | 11 | 0.83 | 2.25 | +0.79 |
| Outline under 1,000 m² | 167 | 0.28 | 0.93 | +0.13 |
| Outline dated 2011 | 175 | 0.30 | 1.11 | +0.15 |
| Outline dated after 2011 | 3 | 0.32 | 6.67 | +0.07 |
| Gate blocks plus the spike block | 191 | 0.27 | 1.11 | +0.13 |

Status, roof shape, matches and registration per block:

| Block | MassGIS outlines | `ok` | Few building points | Flat, pitched, unknown | Matched to a City outline | `ok` with no City match | Return above roof flag | Best registration shift (east, north) | Building points inside outlines: no shift, best shift |
| --- | ---: | ---: | ---: | --- | ---: | ---: | ---: | --- | --- |
| `medford-square-core` | 12 | 11 (92%) | 1 | 11, 0, 1 | 9 | 2 | 5 | +1.50, 0.00 m | 210,058, 215,029 |
| `riverside-commercial-hall-blake` | 12 | 12 (100%) | 0 | 9, 2, 1 | 10 | 2 | 3 | -0.75, -0.75 m | 284,191, 291,834 |
| `locust-riverside-freedom` | 86 | 78 (91%) | 8 | 11, 53, 22 | 63 | 22 | 26 | -0.50, -0.50 m | 363,055, 367,065 |
| `fulton-fellsview-wagner` | 52 | 47 (90%) | 5 | 0, 37, 15 | 50 | 1 | 12 | +0.25, -0.25 m | 49,511, 50,359 |
| `wellington-fellsway-middlesex` | 69 | 59 (86%) | 10 | 1, 53, 15 | 68 | 1 | 13 | -1.50, -0.50 m | 151,356, 165,766 |
| **All five** | **231** | **207 (89.6%)** | **24** | 32, 145, 54 | 200 | 28 | 59 | | |

City-only outlines (City `BUILDING` or `OUT BUILDING` with a centroid in the block and no MassGIS match, measured on the City outline): 117 in all, 66 with status `ok` and 51 with few building points. They are not part of the gate.

## What the numbers say

- **Houses hold up. Commercial and flat roofs do not.** On roofs read as pitched or unknown the highest return matches the City to a median of 0.25 m and a 90th percentile of 0.82 m (n = 154), close to the spike. On flat roofs it is 0.89 m and 2.10 m (n = 24), and the difference is one-sided: the LiDAR highest return sits a median of 0.85 m above the City value. That fits parapets, stair and lift housings and rooftop plant that a highest return catches and the City value leaves out. It is the risk the design named for the spike block. No imagery was checked, so the cause is not confirmed for any single roof.
- **The Square core has too few comparisons to say much.** Only 9 of its 12 outlines could be compared. The two largest outlines (5,235 and 2,718 m²) match no City outline, because MassGIS draws a row of buildings as one outline and the City splits it. The 16 City-only outlines in this block show the cost: measured on the City's own outlines, the highest return differs from City `HEIGHT` by a median of 3.81 m (n = 10).
- **The wooded edge is close, with noisier ground.** 47 of 52 outlines were usable and the highest return matched to 0.40 m median and 1.02 m at the 90th percentile. LiDAR ground and the City's implied ground differ by 0.81 m at the 90th percentile here, against 0.16 to 0.37 m in the Locust and Wellington blocks. The block is on a slope, so a ground value from a ring around the building and one from the City's method can differ. Three of its five largest differences are negative (LiDAR below the City by 1.11 to 1.27 m). Trees over roofs were common (12 flags) but the building-class returns kept them out, as in the spike.
- **The 99th percentile fits the City better than the highest return.** Over the same 178 buildings p99 gives a median of 0.18 m and a 90th percentile of 0.86 m, with no one-sided bias (signed median -0.04 m). By those figures p99 would meet both limits on the five blocks together. By block it still misses 1.0 m at the 90th percentile in the Square core (2.48 m, n = 9) and the flat-roof block (1.25 m, n = 10). The gate is defined on the highest building return (design decision 1), so this does not change the verdict. It answers the design's open question in part: p99 is the better match to City `HEIGHT`, and large flat roofs stay hard either way.
- **Small outbuildings in MassGIS get no height.** All 24 outlines without a result are 14.5 to 50.1 m². 23 have no building-class return at all and one has 18. Of the 21 with a City match, the City calls 20 `OUT BUILDING` and one `BUILDING`. They are garages and sheds whose points the vendor classed as vegetation or left unclassified. In the spike block MassGIS held no such outlines, so the spike's 100 percent usable share does not carry over: here it is 89.6 percent.
- **The worst single result** is outline `234484_906475` in the Wellington block: a 30 m² outline dated 2016, matched to City `OUT BUILDING` 1645 (`HEIGHT` 3.69 m), with a LiDAR highest building return of 11.95 m. Its median building return is 3.43 m, so most of its roof agrees with the City and a minority of building-class points sits near 10 to 12 m. A neighbouring roof overhanging the outline, or an outline drawn a metre or so off, would do that. Not checked against imagery, so unresolved.

## Where the results disagree with the design

These are reported, not edited into `design.md` or the spec.

1. **The gate limit (decision 9, fourth stop rule) is not met.** 1.11 m against 1.0 m at the 90th percentile, n = 178.
2. **The City layer cannot check post-2011 buildings.** The four new buildings over 100 m² have no City outline. The gate as written (LiDAR against matched City `HEIGHT`) says nothing about them. A citywide accuracy claim that covers new construction needs another reference.
3. **The registration stop rule (decision 9, second rule: best shift over 1.0 m) would trip.** The best shift is 1.50 m east in the Square core and 1.50 m west, 0.50 m south in the Wellington block. The rule is written per tile and these are per block, so this is a warning, not a tested failure. In Wellington the best shift captures 9.5 percent more building points than no shift, which is more than counting noise. Whether the 2011 outlines there sit 1.5 m off, or roof overhangs explain it, was not checked.
4. **The usable-share stop rules (decision 9, third rule) are at the edge.** 89.6 percent of the gate's MassGIS outlines got status `ok`, under the 90 percent citywide limit, and the Wellington block is at 86 percent against the 85 percent per-tile limit. The cause is small outbuildings that MassGIS holds, not failed houses. The rule may need to count them apart.
5. **Decision 1 says the highest return matched the City best.** On the spike's 13 buildings it did. On 178 it does not: p99 is closer and unbiased. Decision 1 already says a switch would need the decision revised.
6. **The spec scenario "Tree over a roof" held.** 59 of 231 outlines had a non-building return more than 1 m above the highest building return, and their building-class heights were not pulled up by it, with the one exception above still open.

## What stays unverified

- Why flat roofs read high: parapets and rooftop plant are the likely cause, not a checked one.
- Heights of the post-2011 buildings, with no independent reference.
- What City `HEIGHT` measures by rule and when it was captured. Still an observation, now on 191 buildings.
- The 1.5 m registration shifts in the Square core and Wellington.
- Tall buildings. Nothing over about 42 m is in the sample, and Station Landing was not sampled.
- Roof shapes, with no reference, as in the spike.
- Outline `234484_906475`, and the Rockwell Avenue condominium year.
- Download time per tile, which the earlier fetch did not log.
- `data/medford/source-dates.csv` was not rebuilt (`medford/merge_sources.py` was not run, by instruction), so `python3 medford/merge_sources.py --check` reports it out of date until the four new lidar rows are merged.

## Revision after the first gate

The owner decided on 2026-12-27 not to abandon the change. The method was revised from the first gate's findings, and the revised method is tested on five fresh blocks (gate 2, below). The first gate stays recorded above as failed. Nothing in its sections, its CSV or its tables was changed.

The revision used only the spike block and the five first-gate blocks: 245 MassGIS outlines, 191 of them compared with the City. This is the **tuning set**. Every number in this section is a tuning number. The rules were fitted to these blocks, so the numbers show what the rules were chosen from and are not evidence that the rules work. The rules are in `openspec/changes/medford-lidar-heights/design.md` (decisions 1 and 9 to 13) and the spec.

**1. Published statistic, by roof class.** The 99th percentile of building-class returns, for flat, pitched and unknown roofs alike. Against City `HEIGHT` on the tuning set, absolute median and 90th percentile in metres:

| Roof class | n | Highest return | p99 (chosen) | p95 | p90 |
| --- | ---: | --- | --- | --- | --- |
| flat | 26 | 0.88, 2.03 | 0.30, 1.73 | 0.48, 3.49 | 0.41, 4.07 |
| pitched | 132 | 0.26, 0.82 | 0.16, 0.54 | 0.20, 0.58 | 0.32, 0.80 |
| unknown | 33 | 0.16, 0.81 | 0.18, 0.59 | 0.20, 0.62 | 0.21, 0.67 |
| all | 191 | 0.30, 1.15 | 0.17, 0.73 | 0.21, 0.88 | 0.31, 0.88 |

A different statistic per class was looked for and not found. For flat roofs these were tried and none beat p99 (0.30, 1.73): a parapet-aware p99 that drops returns within 2 m of the outline edge (0.45, 1.74); the top of the highest 0.5 m height band holding 5 percent of the returns (0.37, 3.84); the height exceeded by a fixed roof area of 1 to 20 m² (0.30 to 0.69, 1.72 to 1.79); p98 (0.27, 1.71, with a worse largest error of 12.29 m against 6.36 m). For pitched roofs the highest return (0.26, 0.82) is worse than p99 (0.16, 0.54). So one statistic is used for every class, which also means a wrong roof class cannot change a height. Flat roofs of 1,000 m² or more stay weak under every statistic tried (p99: 0.61, 2.61, n = 10), because the City value follows the tallest part of a roof with several levels. They are flagged, not fixed.

**2. Registration.** The 1.0 m stop is replaced by a correction. For each block the shift of up to 3.0 m that puts the most building-class returns inside the block's MassGIS outlines is found, every outline is moved by it before measuring, and the shift is written on each record. A shift longer than 2.5 m is not trusted and stops the run. The largest tuning shift is 1.58 m long.

| Block | Shift east, north (m) | Length (m) |
| --- | --- | ---: |
| `salem-court-tainter-park` | +0.25, -0.25 | 0.35 |
| `medford-square-core` | +1.50, 0.00 | 1.50 |
| `riverside-commercial-hall-blake` | -0.75, -0.75 | 1.06 |
| `locust-riverside-freedom` | -0.50, -0.50 | 0.71 |
| `fulton-fellsview-wagner` | +0.25, -0.25 | 0.35 |
| `wellington-fellsway-middlesex` | -1.50, -0.50 | 1.58 |

The shift changed heights little. On the five first-gate blocks p99 against the City is 0.18, 0.86 with no shift and 0.18, 0.77 with it (n = 178), and one Square core outline went from "few building points" to usable.

**3. Usable share.** Counted over outlines of 60 m² or more. In the tuning set all 23 outlines without a height are under 60 m² (14.5 to 50.1 m²), and all 203 outlines of 60 m² or more are usable (100 percent). Of the 42 outlines under 60 m², 19 are usable. Small outlines are reported in their own count and keep whatever result they get. Limits: 90 percent per block, 95 percent citywide.

**4. Buildings with no City outline.** They keep their LiDAR height and carry a `no_city_reference` flag, plus `outline_after_2011` or `outline_after_flight` where the MassGIS date says so. They are left out of every accuracy figure and counted beside it. In the tuning set 31 of 222 usable outlines have no City reference, among them the four post-2011 buildings over 100 m².

**Tuning set under the revised rules** (`medford/lidar_spike.py --revised`, run 2026-12-28 UTC). Tuning numbers, not evidence:

| Block | n compared | Absolute median | Absolute 90th percentile | Absolute max | Usable of outlines ≥ 60 m² | Usable of smaller outlines | Usable with no City reference |
| --- | ---: | ---: | ---: | ---: | --- | --- | ---: |
| `salem-court-tainter-park` (spike) | 13 | 0.11 | 0.26 | 8.96 | 13 of 13 | 1 of 1 | 1 |
| `medford-square-core` | 9 | 0.92 | 2.52 | 6.36 | 11 of 11 | 1 of 1 | 3 |
| `riverside-commercial-hall-blake` | 10 | 0.20 | 1.26 | 2.19 | 11 of 11 | 1 of 1 | 2 |
| `locust-riverside-freedom` | 55 | 0.13 | 0.46 | 1.91 | 74 of 74 | 4 of 12 | 23 |
| `fulton-fellsview-wagner` | 46 | 0.24 | 0.83 | 1.62 | 46 of 46 | 1 of 6 | 1 |
| `wellington-fellsway-middlesex` | 58 | 0.16 | 0.39 | 7.95 | 48 of 48 | 11 of 21 | 1 |
| **Tuning set** | **191** | **0.172** | **0.732** | **8.96** | **203 of 203** | **19 of 42** | **31** |

The tuning set meets the limits under the revised rules, as it must, since the rules were chosen on it. The Square core and the flat-roof block still miss 1.0 m at the 90th percentile on their own.

## Frozen rules for gate 2

Written on 2026-12-28 at 01:42 UTC, before any gate 2 block was measured. At that time `data/medford/lidar-gate2.csv` did not exist and `medford/lidar_spike.py` had SHA-256 `a9f91691531816987a8428ffbc5a560d0f031496d3093ff8fb0dac57dc311daa`. The gate 2 blocks had been looked at only for their street names, bounds, MassGIS outline counts, outline dates and tile names. These rules are not changed after the gate 2 results are seen.

**Measurement** (`medford/lidar_spike.py --gate2`):

1. Points, classes, ground, shrink, status and roof class as in the spike, unchanged: ground is the median of class 2 returns in a ring 1 to 5 m outside the outline, less anything within 0.5 m of another outline, widened to 10 m if under 10 returns; roof returns are class 6 returns inside the outline shrunk by 0.5 m (not shrunk if under 4 m² after shrinking); status is `ok` with a ground value, at least 20 roof returns and a 90th percentile height of at least 2.0 m; roof class is flat under 10°, pitched at 20° or more, else unknown, from the median slope of a 1 m highest-point grid.
2. **Registration.** Per block. Search shifts from -3.0 to +3.0 m east and north in 0.25 m steps. Take the shift that puts the most class 6 returns inside the union of the block's MassGIS outlines (the first such shift in search order on a tie). Move every MassGIS outline in the block by it before step 1. Record it on each record as `shift_dx_m`, `shift_dy_m`. If the shift is longer than **2.5 m**, the block is not trusted: its records get status `registration_untrusted`, no height, and the gate fails for that block.
3. **Published height.** `height_published_m` = the **99th percentile** (numpy linear interpolation) of the roof returns' elevation, minus ground, for flat, pitched and unknown roofs alike, where status is `ok`. Otherwise empty.
4. **City comparison.** A MassGIS outline as mapped (not shifted) is matched to the City outline of highest intersection over union, if that is 0.5 or more. City `HEIGHT` is read as US survey feet. The outline has a City reference if the matched City outline has `HEIGHT` above 0, whatever its `TYPE`. Otherwise it is flagged `no_city_reference`, keeps its height and is left out of the comparison.
5. **Flags.** `no_city_reference`; `outline_after_2011` (MassGIS `SOURCEDATE` not in 2011); `outline_after_flight` (`SOURCEDATE` after 2021-04-09, the last flight day in the tiles read so far); `small_outline` (under 60 m²); `large_flat_roof` (flat and 1,000 m² or more). Flags change no value.
6. **Tiles.** Every tile read must have a row in `data/medford/source-dates.d/lidar.csv` whose SHA-256 equals the file's, or the run stops.

**Gate statistic and limits:**

- Population: MassGIS outlines of the five gate 2 blocks with status `ok` and a City reference. All sizes, all roof classes, all City types.
- Statistic: absolute value of `height_published_m` minus City `HEIGHT` in metres.
- **Pass only if the median is 0.5 m or less and the 90th percentile (numpy linear interpolation) is 1.0 m or less, over the five blocks together.** n is reported.
- Also reported, without their own pass limits: the same two numbers for each block and for each roof class.

**Other stop rules checked on gate 2 and reported:**

- Usable share: in each block, at least **90 percent** of the outlines of **60 m² or more** have status `ok`. Outlines under 60 m² are counted apart.
- Registration shift of 2.5 m or less in each block.

**Gate 2 blocks**, fixed before measuring (seed points in the script's `BLOCKS`):

| Block id | Test | Bounding streets | Seed points (lon, lat) | Bounds | Area m² | MassGIS outlines | Tiles |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| `west-medford-square` | commercial main street | Two faces on High Street at West Medford Square: High Street, Harvard Avenue and Boston Avenue; and High Street, Playstead Road, Irving Street and Warren Street | -71.13504, 42.42092; -71.13214, 42.42164 | -71.13695, 42.41974, -71.13136, 42.42227 | 47,500 | 47 | `19TCG324698` |
| `mystic-avenue-parkway` | large flat roofs | Mystic Avenue, Mystic Valley Parkway, Mystic Valley Parkway Connector, and one way with no name tag | -71.10434, 42.40977 | -71.10696, 42.40637, -71.10131, 42.41358 | 94,625 | 18 | `19TCG325696`, `19TCG327696` |
| `fulton-fellsway-west-navarro` | built after 2011 | Fulton Street, Fellsway West, Fulton Spring Road, Fern Road, Earl Avenue, Rosina Street, Mammola Way | -71.09848, 42.42656 | -71.10118, 42.42530, -71.09624, 42.42841 | 72,364 | 83 | `19TCG327698` |
| `grove-norwich-terrier` | tree-heavy streets | Three faces off Grove Street in West Medford: Grove Street, Alan Dale Road, Terrier Road, Norwich Circle and Josephine Road | -71.14307, 42.43346; -71.14347, 42.43433; -71.14359, 42.43502 | -71.14447, 42.43266, -71.14204, 42.43543 | 42,458 | 48 | `19TCG322699` |
| `south-medford-main-marion` | another neighbourhood (South Medford) | Main Street, Marion Street, Wareham Street, Winchester Street | -71.10957, 42.40308 | -71.11198, 42.40185, -71.10723, 42.40433 | 36,997 | 76 | `19TCG325696` |

None of the five overlaps the spike block or a first-gate block (intersection area 0.0 m² for each). Why each:

- **West Medford Square.** A second commercial centre, 2 km west of Medford Square, with shops along High Street and houses behind. 3 of its 47 outlines are 1,000 m² or more.
- **Mystic Avenue.** A commercial and industrial strip. 6 of its 18 outlines are 1,000 m² or more, the most of any face not used before. It also crosses a tile edge, which the first gate never did.
- **Fulton Street and Fellsway West, with Navarro Circle.** `data/medford/assessor.csv` records three single-family houses built in 2013 at 14, 18 and 21 Navarro Circle (the Level 3 parcel package, fiscal year 2026), and the face holds MassGIS outlines dated 2013, 2016, 2019 and 2023. Unlike the first gate's apartment blocks these are houses on a new street.
- **Grove Street, West Medford.** These faces lie 6 to 7 m from an OpenStreetMap wood polygon, on the other side of the city from the first gate's wooded block. Their outlines carry six different dates, 2011 to 2025.
- **South Medford.** A dense block of two- and three-family houses off Main Street, in a neighbourhood and a tile not sampled before.

Three of the five blocks hold outlines dated after the March 2021 flight (2023 and 2025). The frozen rules flag them and do not treat them differently.

Tiles for gate 2, checked before the run. `19TCG327696` and `19TCG327698` already had register rows. Three tiles got new rows. None was downloaded for this task. All were on disk from the earlier fetch.

| Tile | Bytes (equal to TNM `sizeInBytes` and to the HTTP `Content-Length` of a HEAD request on 2026-12-28 UTC) | Points | Flown | Download finished (fetch log) | SHA-256 |
| --- | ---: | ---: | --- | --- | --- |
| `19TCG322699` | 108,736,152 | 25,052,339 | 2021-03-20 | 2026-12-27T05:34:11Z | `1b2b6d8278bf25e14e6b3f7b8f927c81f508f515af22b63258341ac7726fabe1` |
| `19TCG324698` | 143,121,108 | 34,183,029 | 2021-03-20 | 2026-12-27T05:55:47Z | `6fdbf25f0ebc5c79e00d691492c0c62caef355c8775e55e2a69e59074923b61d` |
| `19TCG325696` | 144,109,632 | 36,675,722 | 2021-03-20 | 2026-12-27T06:36:24Z | `fa4ec63d71862cd1f35e462039347196cecb8337b83ebf7fff6d40217506a3c4` |

## Gate 2

Task 2.5 of the change. Run on 2026-12-28 at 01:44 UTC with `medford/lidar_spike.py --gate2`, after the frozen rules above were written. The script was not edited between the freeze and the run (same SHA-256, `a9f91691531816987a8428ffbc5a560d0f031496d3093ff8fb0dac57dc311daa`). It was run once. Output: `data/medford/lidar-gate2.csv`, 372 rows (272 MassGIS outlines and 100 City-only outlines), SHA-256 `0267770e2d7c1808e3c4e35546611ac9e2a7e30cccab157a22244bed75f14c4a`.

### Verdict

**Gate 2 passes.**

Over the five gate 2 blocks together, for MassGIS outlines with status `ok` and a City reference (**n = 231**), the published height (99th percentile of building-class returns, after the registration shift) differs from City `HEIGHT` by:

| Measure | Result | Limit | Met |
| --- | ---: | ---: | --- |
| Absolute median | 0.225 m | 0.5 m | yes |
| Absolute 90th percentile | 0.746 m | 1.0 m | yes |

The largest difference is 2.87 m. 17 of the 231 differ by more than 1.0 m (8 flat, 6 pitched, 3 unknown).

Each block on its own (no pass limit of its own under the frozen rules):

| Block | Test | MassGIS outlines | Status `ok` | n compared | Absolute median | Absolute 90th percentile | Absolute max | Signed median | Within 0.5 m | Within 1.0 m |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `west-medford-square` | commercial main street | 47 | 44 | 41 | 0.23 | 0.93 | 2.87 | -0.19 | 33 | 37 |
| `mystic-avenue-parkway` | large flat roofs | 18 | 17 | 14 | 0.53 | 1.62 | 2.17 | +0.34 | 7 | 9 |
| `fulton-fellsway-west-navarro` | built after 2011 | 83 | 79 | 70 | 0.27 | 0.73 | 2.48 | -0.13 | 52 | 66 |
| `grove-norwich-terrier` | tree-heavy streets | 48 | 47 | 45 | 0.12 | 0.41 | 0.96 | -0.05 | 42 | 45 |
| `south-medford-main-marion` | South Medford | 76 | 67 | 61 | 0.25 | 0.58 | 2.38 | -0.17 | 53 | 57 |
| **All five** |  | **272** | **254** | **231** | **0.23** | **0.75** | **2.87** | **-0.11** | **187** | **214** |

Signed values are LiDAR minus City. Four blocks meet both limits alone. **The Mystic Avenue flat-roof block does not**: its median is 0.53 m and its 90th percentile 1.62 m (n = 14).

By roof class, all five blocks together:

| Roof class | MassGIS outlines | Status `ok` | n compared | Absolute median | Absolute 90th percentile | Absolute max | Signed median | Within 0.5 m | Within 1.0 m |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| flat | 37 | 37 | 33 | 0.37 | 1.83 | 2.48 | +0.22 | 19 | 25 |
| pitched | 194 | 194 | 183 | 0.21 | 0.59 | 2.87 | -0.14 | 158 | 177 |
| unknown | 41 | 23 | 15 | 0.35 | 1.04 | 1.21 | +0.26 | 10 | 12 |

**Flat roofs do not meet the 90th percentile limit on their own** (1.83 m, n = 33), and the unknown class is just over it (1.04 m, n = 15). The combined pass rests on pitched roofs, which are 183 of the 231 compared outlines. This is the same pattern as in the tuning set (flat 0.30 and 1.73 there). The revision did not fix flat roofs. It only keeps them from sinking the whole. Flat roofs read high against the City (signed median +0.22 m) and pitched roofs a little low (-0.14 m).

Flat roofs of 1,000 m² or more: 6 usable, 5 compared, absolute differences 0.01, 0.02, 0.37, 1.29 and 1.64 m.

### Other stop rules

| Block | Shift east, north (m) | Shift length (m), limit 2.5 | Usable of outlines ≥ 60 m², limit 90 percent | Usable of smaller outlines | Usable with no City reference |
| --- | --- | ---: | --- | --- | ---: |
| `west-medford-square` | -0.25, -0.25 | 0.35 | 40 of 40 (100 percent) | 4 of 7 | 3 of 44 |
| `mystic-avenue-parkway` | -0.25, -0.75 | 0.79 | 17 of 18 (94.4 percent) | 0 of 0 | 3 of 17 |
| `fulton-fellsway-west-navarro` | 0.00, -0.75 | 0.75 | 72 of 72 (100 percent) | 7 of 11 | 9 of 79 |
| `grove-norwich-terrier` | +0.75, -0.75 | 1.06 | 47 of 47 (100 percent) | 0 of 1 | 2 of 47 |
| `south-medford-main-marion` | +0.75, 0.00 | 0.75 | 56 of 56 (100 percent) | 11 of 20 | 6 of 67 |
| **All five** | | largest 1.06 | **232 of 233 (99.6 percent)** | **22 of 39** | **23 of 254** |

Both rules are met in every block. The one outline of 60 m² or more with no height is `232543_906729` on Mystic Avenue (1,753 m², MassGIS date April 2025). It holds no building-class return and nothing higher than 2.74 m, so the building was not there when the area was flown in March 2021. The rules flag it `outline_after_flight` and give it no height, which is right, but they still count it against the usable share.

Every tile read matched its register row by SHA-256 (the script checks this and stops otherwise): `19TCG324698`, `19TCG325696`, `19TCG327696`, `19TCG327698`, `19TCG322699`. The Mystic Avenue block was read from two tiles.

Flag counts over the 272 MassGIS outlines (usable ones in brackets): `no_city_reference` 25 (23), `outline_after_2011` 40 (32), `outline_after_flight` 6 (5), `small_outline` 39 (22), `large_flat_roof` 6 (6).

### Result for buildings with no City outline

23 usable outlines have no City reference. They have a height and nothing to check it against. None is in the accuracy figures above.

- **Navarro Circle.** The assessor table (`data/medford/assessor.csv`, MassGIS Level 3 parcel package, fiscal year 2026) gives year built 2013 for three single-family houses of two storeys: 21 Navarro Circle (source row 5132), 18 Navarro Circle (5133) and 14 Navarro Circle (5134). The block holds five MassGIS outlines dated April 2013, of 131.7 to 157.3 m². All five are usable, none has a City match, and their published heights are 8.90, 9.71, 10.05, 10.96 and 11.51 m. The assessor addresses were not tied to single outlines, so which three of the five outlines are those houses is not established.
- **Other outlines dated after 2011 with no City match:** in the same block 117.4 m² (2016, 9.69 m), 73.1 m² (2016, 4.48 m) and 360.0 m² (2019, 7.55 m); at West Medford Square a flat roof of 1,007 m² (2016, 12.74 m) and one of 187.6 m² (2016, 9.67 m); on Mystic Avenue three dated April 2021 of 688.9, 313.1 and 371.1 m² (7.23, 7.80 and 7.84 m); off Grove Street 149.0 m² (2019, 9.60 m) and 161.1 m² (2025, 7.07 m); in South Medford 231.9 m² (April 2021, 9.90 m) and 80.7 m² (2016, 2.87 m).
- **Outlines dated after the flight.** Six, dated 2023 or 2025. One has no height (above). Four match a 2011 City outline, so a building stood there in 2011, and they differ from it by 1.21, 0.19, -0.19 and -0.05 m. They are in the accuracy figures because the frozen rules do not treat them differently. One (off Grove Street, 161.1 m², dated 2025) has no City match and a height of 7.07 m measured from 2021 points. If the house was rebuilt after March 2021 that height is of the old house.
- Outlines dated April 2021 are not flagged `outline_after_flight`, because the rule compares with 2021-04-09 and MassGIS writes the date as `20210400`. The tiles for these blocks were flown on 2021-03-20, so April 2021 imagery is after the flight. The 5 such outlines here all have building-class returns and a height.

### What the numbers say

- The frozen rules pass on blocks they were not fitted to, with numbers close to the tuning set (tuning 0.172 and 0.732 m, n = 191; gate 2 0.225 and 0.746 m, n = 231).
- Houses are measured well. Pitched roofs: median 0.21 m, 90th percentile 0.59 m, n = 183. The tree-heavy block is the best of the five (0.12 and 0.41 m).
- Flat and commercial roofs are not measured to 1.0 m at the 90th percentile, in either gate or the tuning set. A citywide file would carry that weakness wherever flat roofs are common. The 8 flat outlines over 1.0 m are 6 too high (1.00 to 2.12 m) and 2 too low (-2.17 to -2.48 m), so no single offset would fix them.
- The registration shifts were all under 1.1 m and changed direction from block to block, as in the tuning set.

### What stays unverified

- Buildings with no City outline (23 usable here) have no reference. Their heights are plausible for two-storey houses but unchecked.
- The City `HEIGHT` itself is a 2011 value of unstated method. A difference is not always a LiDAR error. Buildings altered since 2011 cannot be told apart from measurement error here.
- Why flat roofs differ (parapets, rooftop plant, several roof levels, or the City method) was not established. No imagery was examined.
- The registration shift was estimated per block. The design proposes a 500 m grid cell as the citywide unit. That unit was not tested.
- The usable-share rule was met with one planned failure (the 2025 outline). How often outlines dated after the flight occur citywide was not counted.
- `data/medford/source-dates.csv` was not rebuilt from `source-dates.d/lidar.csv`, because this task may not run `medford/merge_sources.py`. `python3 medford/merge_sources.py --check` will report it out of date until the owner runs the merge.
- Five of the 18 Medford tiles were read in gate 2 and eight in all so far. The other ten are on disk but have no register row and were not checked.
- The citywide build was not started.

### Reproduce

```sh
~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py            # spike, original method, rewrites lidar-spike.csv unchanged
~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py --gate     # first gate, original method
~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py --revised  # tuning set under the revised rules, prints only
~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py --gate2    # second gate, revised rules
```

## Per-building tables: gate 1

Heights in metres above LiDAR ground. Ground in metres NAVD88. "City" is the matched City outline's `HEIGHT` in metres. Differences are LiDAR minus City. Outline date is the MassGIS `SOURCEDATE`. The CSV holds more columns: point counts, building share, p50 and p95, non-ground p90, OpenStreetMap matches, match overlaps, the raw City feet values and the tile.

#### medford-square-core: MassGIS outlines (12)

| Outline | Outline date | Area m² | Building points | Ground | p90 | p99 | Building max | Any class max | Roof | City FID (type, HEIGHT) | Building max − City | p99 − City | p90 − City | Ground − City | Status and flags |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| 232093_907788 | 2011 | 22.0 | 18 | 12.18 |  |  | 3.40 | 3.43 | unknown | no match |  |  |  |  | few building points; non-building returns over 20 percent |
| 232168_907828 | 2011 | 5234.8 | 49898 | 6.36 | 18.32 | 20.16 | 25.19 | 25.19 | flat | no match |  |  |  |  | ok |
| 232237_907577 | 2011 | 2718.0 | 20989 | 3.95 | 10.34 | 10.76 | 11.73 | 12.45 | flat | no match |  |  |  |  | ok |
| 232348_907603 | 2011 | 1967.5 | 32114 | 3.51 | 11.59 | 14.17 | 14.32 | 16.58 | flat | 7226 (building, 12.68) | 1.64 | 1.49 | -1.09 | -0.29 | ok; return above roof |
| 232443_907593 | 2011 | 1386.1 | 24403 | 4.04 | 13.44 | 20.62 | 26.69 | 28.00 | flat | 7227 (building, 27.07) | -0.38 | -6.45 | -13.63 | -0.07 | ok; return above roof |
| 232343_907546 | 2011 | 2056.3 | 33385 | 2.97 | 11.55 | 14.61 | 15.96 | 17.11 | flat | 7225 (building, 15.73) | 0.23 | -1.12 | -4.18 | -0.09 | ok; return above roof |
| 232101_907726 | 2011 | 445.7 | 4393 | 9.76 | 14.16 | 14.43 | 14.99 | 16.81 | flat | 8197 (building, 14.54) | 0.45 | -0.11 | -0.38 | -0.19 | ok; return above roof |
| 232138_907697 | 2011 | 1100.0 | 11915 | 5.63 | 9.99 | 11.20 | 11.35 | 11.67 | flat | 8186 (building, 11.51) | -0.16 | -0.31 | -1.53 | -0.03 | ok |
| 232103_907780 | 2011 | 891.1 | 9516 | 10.94 | 15.77 | 17.31 | 18.25 | 18.85 | flat | 8686 (building, 17.37) | 0.88 | -0.06 | -1.60 | 1.21 | ok |
| 232083_907687 | 2011 | 295.5 | 2608 | 8.44 | 9.37 | 9.92 | 12.17 | 12.91 | flat | 7711 (building, 9.63) | 2.54 | 0.29 | -0.25 | -0.61 | ok |
| 232406_907497 | 2011 | 226.6 | 2752 | 3.05 | 9.08 | 9.55 | 9.66 | 9.66 | flat | 6709 (building, 8.22) | 1.44 | 1.33 | 0.86 | -0.31 | ok |
| 232104_907626 | 2011 | 853.3 | 7559 | 3.69 | 9.33 | 9.72 | 10.28 | 12.35 | flat | 7710 (building, 8.80) | 1.48 | 0.92 | 0.53 | -0.51 | ok; return above roof |

#### medford-square-core: City-only outlines (16)

| City FID (type) | Area m² | Building points | Ground | p90 | p99 | Building max | Any class max | Roof | City HEIGHT | Building max − City | p99 − City | Ground − City | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | ---: | --- |
| 7223 (building) | 398.0 | 2723 | 3.47 | 3.27 | 3.72 | 7.09 | 7.09 | flat | 2.96 | 4.13 | 0.77 | -0.28 | ok |
| 7224 (building) | 80.6 | 0 | 3.13 |  |  |  | 14.37 | unknown | 5.21 |  |  | 0.03 | few building points; non-building returns over 20 percent |
| 7228 (out building) | 1.6 | 0 | 4.21 |  |  |  | 8.31 | unknown | 1.62 |  |  | -0.10 | few building points; not shrunk; non-building returns over 20 percent |
| 7229 (out building) | 2.5 | 0 | 4.16 |  |  |  | 8.02 | unknown | 1.43 |  |  | -0.08 | few building points; not shrunk; non-building returns over 20 percent |
| 7709 (building) | 1233.5 | 0 | 4.30 |  |  |  | 21.07 | unknown | 3.73 |  |  | -0.28 | few building points; non-building returns over 20 percent |
| 8212 (out building) | 7.2 | 0 | 6.02 |  |  |  | 2.24 | unknown | 2.14 |  |  | -0.04 | few building points; not shrunk; non-building returns over 20 percent |
| 8685 (out building) | 15.7 | 0 | 10.88 |  |  |  | 3.34 | unknown | 3.51 |  |  | -0.07 | few building points; non-building returns over 20 percent |
| 29222 (building) | 865.1 | 5881 | 3.31 | 6.80 | 8.03 | 11.55 | 13.09 | flat | 10.73 | 0.82 | -2.70 | -0.41 | ok; return above roof |
| 29223 (building) | 287.2 | 2439 | 4.29 | 4.90 | 5.40 | 5.63 | 5.63 | flat | 10.73 | -5.10 | -5.33 | 0.57 | ok |
| 29224 (building) | 284.9 | 2390 | 3.74 | 10.78 | 11.85 | 11.94 | 12.51 | flat | 10.73 | 1.21 | 1.12 | 0.02 | ok |
| 29225 (building) | 280.6 | 2710 | 4.40 | 4.71 | 5.95 | 6.00 | 6.00 | flat | 10.73 | -4.73 | -4.78 | 0.68 | ok |
| 29340 (building) | 1889.8 | 20043 | 6.36 | 19.14 | 24.75 | 25.19 | 25.19 | unknown | 24.83 | 0.36 | -0.09 | -0.21 | ok |
| 29341 (building) | 1490.9 | 10204 | 6.44 | 15.92 | 16.59 | 17.17 | 17.32 | flat | 24.83 | -7.66 | -8.24 | -0.13 | ok |
| 29342 (building) | 1382.6 | 14306 | 5.88 | 18.45 | 18.50 | 21.73 | 21.73 | flat | 24.83 | -3.10 | -6.33 | -0.69 | ok |
| 29343 (building) | 838.5 | 7669 | 6.17 | 16.73 | 17.48 | 17.73 | 18.75 | flat | 24.83 | -7.10 | -7.35 | -0.40 | ok; return above roof |
| 29441 (building) | 430.4 | 2891 | 4.25 | 4.49 | 5.76 | 7.25 | 7.27 | flat | 10.73 | -3.48 | -4.97 | 0.53 | ok |

#### riverside-commercial-hall-blake: MassGIS outlines (12)

| Outline | Outline date | Area m² | Building points | Ground | p90 | p99 | Building max | Any class max | Roof | City FID (type, HEIGHT) | Building max − City | p99 − City | p90 − City | Ground − City | Status and flags |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| 233782_906670 | 2011 | 1448.5 | 5137 | 3.37 | 5.76 | 7.82 | 7.90 | 7.90 | flat | 2303 (building, 5.65) | 2.25 | 2.17 | 0.11 | -0.07 | ok |
| 233798_906760 | 2011 | 2090.4 | 24609 | 3.61 | 6.32 | 6.46 | 9.49 | 9.49 | flat | no match |  |  |  |  | ok |
| 233840_906674 | 2011 | 2548.4 | 61956 | 3.08 | 6.48 | 6.56 | 7.56 | 8.08 | flat | 28917 (building, 6.73) | 0.83 | -0.17 | -0.25 | 0.02 | ok |
| 233839_906602 | 2011 | 309.6 | 7839 | 3.09 | 9.04 | 9.09 | 9.21 | 9.21 | flat | 2326 (building, 9.52) | -0.31 | -0.43 | -0.48 | -0.04 | ok |
| 233780_906579 | 2011 | 4788.3 | 86368 | 3.27 | 7.56 | 7.69 | 9.01 | 9.01 | flat | 2325 (building, 7.52) | 1.49 | 0.17 | 0.04 | 0.05 | ok |
| 233840_906629 | 2011 | 595.6 | 3481 | 3.13 | 4.83 | 5.23 | 5.71 | 5.79 | flat | 2327 (building, 5.05) | 0.66 | 0.18 | -0.22 | -0.02 | ok |
| 233877_906763 | 2011 | 142.8 | 975 | 3.21 | 6.28 | 6.37 | 6.40 | 6.40 | pitched | 2728 (building, 6.13) | 0.27 | 0.24 | 0.15 | -0.01 | ok; non-building returns over 20 percent |
| 233850_906750 | 2011 | 20.5 | 323 | 3.64 | 2.83 | 2.85 | 2.94 | 7.08 | unknown | no match |  |  |  |  | ok; return above roof |
| 233853_906737 | 2011 | 519.4 | 13137 | 3.38 | 6.15 | 7.73 | 7.85 | 7.85 | flat | 2304 (building, 6.58) | 1.26 | 1.15 | -0.43 | 0.47 | ok |
| 233830_906777 | 2011 | 693.7 | 15997 | 3.51 | 6.33 | 6.40 | 7.66 | 11.02 | flat | 2773 (building, 6.56) | 1.10 | -0.16 | -0.23 | 0.21 | ok; return above roof |
| 233829_906551 | 2011 | 1995.4 | 47193 | 3.12 | 14.72 | 18.40 | 18.61 | 18.61 | flat | 1900 (building, 18.54) | 0.07 | -0.14 | -3.82 | 0.11 | ok |
| 233852_906784 | 2011 | 274.0 | 5802 | 3.22 | 10.16 | 10.60 | 11.38 | 12.41 | pitched | 2774 (building, 11.46) | -0.08 | -0.86 | -1.30 | 0.03 | ok; return above roof |

#### riverside-commercial-hall-blake: City-only outlines (7)

| City FID (type) | Area m² | Building points | Ground | p90 | p99 | Building max | Any class max | Roof | City HEIGHT | Building max − City | p99 − City | Ground − City | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | ---: | --- |
| 2328 (out building) | 4.1 | 0 | 3.57 |  |  |  | 7.45 | unknown | 2.46 |  |  | 0.07 | few building points; not shrunk; non-building returns over 20 percent |
| 2329 (out building) | 12.2 | 0 | 3.38 |  |  |  | 10.64 | unknown | 2.94 |  |  | -0.05 | few building points; non-building returns over 20 percent |
| 2775 (out building) | 14.0 | 0 | 3.63 |  |  |  | 8.77 | unknown | 2.68 |  |  | 0.02 | few building points; non-building returns over 20 percent |
| 28918 (building) | 915.9 | 21195 | 3.09 | 6.30 | 6.82 | 7.51 | 8.07 | flat | 6.73 | 0.78 | 0.09 | 0.03 | ok |
| 28965 (building) | 935.9 | 3704 | 3.57 | 6.39 | 6.54 | 6.94 | 7.57 | flat | 6.79 | 0.14 | -0.26 | -0.01 | ok |
| 28966 (building) | 524.7 | 8354 | 3.64 | 6.35 | 6.49 | 7.42 | 7.46 | flat | 6.79 | 0.62 | -0.30 | 0.06 | ok |
| 29442 (building) | 635.8 | 10393 | 3.61 | 4.55 | 5.68 | 9.49 | 9.49 | flat | 6.79 | 2.69 | -1.11 | 0.03 | ok |

#### locust-riverside-freedom: MassGIS outlines (86)

| Outline | Outline date | Area m² | Building points | Ground | p90 | p99 | Building max | Any class max | Roof | City FID (type, HEIGHT) | Building max − City | p99 − City | p90 − City | Ground − City | Status and flags |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| 233323_906811 | 2011 | 269.8 | 2391 | 3.60 | 8.33 | 8.50 | 8.55 | 9.10 | pitched | no match |  |  |  |  | ok |
| 233494_906715 | 2011 | 105.1 | 645 | 4.09 | 7.64 | 7.73 | 8.31 | 8.45 | flat | 2364 (building, 7.41) | 0.90 | 0.32 | 0.22 | -0.04 | ok |
| 233479_906817 | 2011 | 69.8 | 511 | 5.58 | 10.11 | 10.45 | 10.70 | 11.47 | pitched | 2810 (building, 10.62) | 0.08 | -0.17 | -0.51 | 0.11 | ok |
| 233509_906743 | 2011 | 143.5 | 1142 | 4.66 | 8.05 | 8.20 | 8.75 | 12.44 | pitched | 2366 (building, 8.12) | 0.63 | 0.07 | -0.07 | 0.01 | ok; return above roof |
| 233216_906778 | 2011 | 192.9 | 1707 | 3.44 | 8.31 | 8.48 | 8.53 | 9.05 | pitched | no match |  |  |  |  | ok |
| 233440_906712 | 2011 | 17.1 | 32 | 2.92 | 2.95 | 2.96 | 2.96 | 2.96 | unknown | 2349 (out building, 2.94) | 0.02 | 0.02 | 0.01 | -0.05 | ok; non-building returns over 20 percent |
| 233263_906659 | 2011 | 1595.3 | 15085 | 4.19 | 31.79 | 33.74 | 37.12 | 37.12 | flat | no match |  |  |  |  | ok |
| 233491_906699 | 2011 | 105.8 | 745 | 3.90 | 7.94 | 8.05 | 8.08 | 8.08 | unknown | 2363 (building, 7.56) | 0.52 | 0.48 | 0.37 | 0.01 | ok |
| 233267_906791 | 2011 | 264.3 | 2360 | 3.32 | 8.36 | 8.53 | 8.57 | 9.10 | pitched | no match |  |  |  |  | ok |
| 233418_906679 | 2011 | 45.2 | 0 | 2.77 |  |  |  | 8.83 | unknown | 2352 (out building, 3.47) |  |  |  | -0.00 | few building points; non-building returns over 20 percent |
| 233467_906726 | 2011 | 136.8 | 1174 | 3.71 | 6.35 | 6.48 | 6.51 | 7.16 | unknown | 2357 (building, 6.44) | 0.07 | 0.05 | -0.09 | -0.11 | ok |
| 233447_906778 | 2011 | 128.6 | 1021 | 4.26 | 7.05 | 7.37 | 7.44 | 7.44 | pitched | 2815 (building, 7.80) | -0.36 | -0.43 | -0.75 | 0.05 | ok |
| 233180_906771 | 2011 | 254.9 | 2264 | 3.42 | 8.34 | 8.49 | 8.53 | 12.46 | pitched | no match |  |  |  |  | ok; return above roof |
| 233343_906838 | 2011 | 188.1 | 1678 | 3.58 | 8.34 | 8.51 | 8.55 | 13.78 | pitched | no match |  |  |  |  | ok; return above roof |
| 233165_906704 | 2011 | 191.6 | 1750 | 3.35 | 8.42 | 8.60 | 8.66 | 13.57 | pitched | 2374 (building, 8.73) | -0.07 | -0.13 | -0.31 | 0.04 | ok; return above roof |
| 233418_906695 | 2011 | 138.4 | 1192 | 2.74 | 6.36 | 6.64 | 6.68 | 8.22 | pitched | 2350 (building, 6.56) | 0.12 | 0.08 | -0.20 | -0.14 | ok; return above roof |
| 233477_906761 | 2011 | 110.9 | 899 | 4.82 | 8.51 | 8.64 | 8.99 | 15.03 | unknown | 2813 (building, 8.72) | 0.27 | -0.08 | -0.21 | 0.09 | ok; return above roof |
| 233458_906760 | 2011 | 58.1 | 450 | 4.32 | 3.90 | 4.18 | 4.28 | 13.74 | pitched | 2814 (out building, 4.60) | -0.32 | -0.42 | -0.70 | 0.14 | ok; non-building returns over 20 percent; return above roof |
| 233472_906743 | 2011 | 115.7 | 885 | 4.22 | 9.44 | 9.81 | 9.83 | 9.83 | pitched | 2343 (building, 9.33) | 0.50 | 0.48 | 0.11 | 0.08 | ok |
| 233166_906990 | 2011 | 134.5 | 1210 | 4.68 | 9.41 | 9.68 | 10.56 | 10.56 | pitched | 3317 (building, 9.82) | 0.73 | -0.14 | -0.41 | 0.11 | ok |
| 233547_906725 | 2011 | 424.3 | 3779 | 4.53 | 8.75 | 8.82 | 9.44 | 9.44 | flat | 2368 (building, 8.96) | 0.47 | -0.14 | -0.21 | -0.08 | ok |
| 233436_906750 | 2011 | 76.7 | 547 | 3.73 | 8.32 | 8.55 | 8.59 | 13.74 | pitched | 2819 (building, 8.52) | 0.07 | 0.04 | -0.20 | -0.03 | ok; return above roof |
| 233318_906693 | 2011 | 1099.4 | 7272 | 4.08 | 38.08 | 40.21 | 40.33 | 44.40 | flat | 2378 (building, 42.07) | -1.74 | -1.86 | -3.99 | -0.80 | ok; non-building returns over 20 percent; return above roof |
| 233515_906714 | 2011 | 24.7 | 0 | 4.23 |  |  |  | 3.11 | unknown | 2369 (out building, 3.09) |  |  |  | -0.02 | few building points; non-building returns over 20 percent |
| 233541_906782 | 2011 | 48.9 | 365 | 4.88 | 3.97 | 4.05 | 4.14 | 4.14 | unknown | 2825 (out building, 4.12) | 0.02 | -0.07 | -0.15 | -0.11 | ok |
| 233356_906742 | 2011 | 269.5 | 2408 | 3.37 | 8.30 | 8.47 | 8.51 | 15.76 | pitched | no match |  |  |  |  | ok; return above roof |
| 233388_906746 | 2011 | 196.0 | 1759 | 3.35 | 8.31 | 8.47 | 8.50 | 16.00 | pitched | no match |  |  |  |  | ok; return above roof |
| 233554_906761 | 2011 | 367.3 | 1435 | 4.79 | 4.30 | 4.88 | 5.31 | 5.49 | flat | 2827 (building, 4.16) | 1.15 | 0.72 | 0.14 | -0.15 | ok |
| 233441_906765 | 2011 | 76.4 | 587 | 3.91 | 9.19 | 9.43 | 9.80 | 9.80 | pitched | 2818 (building, 9.11) | 0.69 | 0.31 | 0.08 | -0.05 | ok |
| 233453_906793 | 2011 | 93.3 | 738 | 4.35 | 8.54 | 8.71 | 8.84 | 9.73 | pitched | 2817 (building, 8.84) | 0.00 | -0.13 | -0.30 | -0.01 | ok |
| 233167_906970 | 2011 | 101.6 | 852 | 4.46 | 9.36 | 9.65 | 9.69 | 11.10 | pitched | 3316 (building, 9.75) | -0.06 | -0.10 | -0.39 | 0.04 | ok; return above roof |
| 233538_906793 | 2011 | 91.9 | 693 | 4.97 | 7.53 | 7.67 | 8.58 | 8.94 | pitched | 2824 (building, 7.77) | 0.81 | -0.09 | -0.24 | -0.00 | ok |
| 233144_907006 | 2011 | 123.1 | 1022 | 3.35 | 8.18 | 8.37 | 8.43 | 9.90 | pitched | 3799 (building, 8.58) | -0.15 | -0.21 | -0.40 | 0.12 | ok; return above roof |
| 233391_906859 | 2011 | 82.3 | 641 | 3.83 | 8.11 | 8.24 | 8.35 | 8.35 | pitched | 2803 (building, 8.08) | 0.27 | 0.16 | 0.03 | -0.07 | ok |
| 233541_906665 | 2011 | 551.2 | 4660 | 3.64 | 15.65 | 16.50 | 16.70 | 17.58 | pitched | 2372 (building, 15.50) | 1.20 | 1.00 | 0.15 | -0.31 | ok |
| 233403_906845 | 2011 | 151.5 | 1326 | 3.77 | 10.97 | 11.23 | 12.09 | 12.20 | pitched | 2804 (building, 11.31) | 0.78 | -0.08 | -0.33 | 0.01 | ok |
| 233482_906593 | 2011 | 329.9 | 2933 | 3.18 | 8.78 | 9.37 | 9.44 | 9.44 | pitched | 1904 (building, 9.45) | -0.01 | -0.08 | -0.67 | -0.02 | ok |
| 233396_906771 | 2011 | 189.6 | 1652 | 3.36 | 8.30 | 8.48 | 8.50 | 9.08 | pitched | no match |  |  |  |  | ok |
| 233142_906677 | 2011 | 435.2 | 4053 | 2.77 | 4.94 | 5.13 | 5.17 | 13.65 | pitched | 2376 (building, 5.33) | -0.16 | -0.20 | -0.39 | -0.01 | ok; return above roof |
| 233427_906808 | 2011 | 65.9 | 536 | 3.73 | 7.80 | 7.94 | 8.67 | 11.94 | pitched | 2807 (building, 7.98) | 0.69 | -0.04 | -0.17 | -0.10 | ok; return above roof |
| 233537_906701 | 2011 | 450.4 | 2298 | 4.07 | 4.63 | 4.82 | 4.91 | 5.72 | flat | 28925 (building, 4.57) | 0.34 | 0.25 | 0.06 | 0.05 | ok |
| 233290_906814 | 2011 | 262.7 | 2306 | 3.59 | 8.35 | 8.52 | 8.56 | 9.22 | pitched | no match |  |  |  |  | ok |
| 233430_906734 | 2011 | 147.5 | 815 | 3.35 | 9.69 | 9.98 | 10.05 | 11.14 | pitched | 2345 (building, 10.03) | 0.02 | -0.05 | -0.34 | 0.02 | ok; return above roof |
| 233347_906364 | 2016-05-11 | 4451.2 | 35870 | 3.49 | 18.22 | 20.29 | 21.45 | 21.45 | flat | no match |  |  |  |  | ok |
| 233515_906773 | 2011 | 169.1 | 1454 | 5.28 | 8.92 | 9.23 | 10.18 | 10.22 | pitched | 2822 (building, 9.22) | 0.96 | 0.01 | -0.30 | -0.07 | ok |
| 233345_906598 | 2011 | 1596.9 | 13591 | 3.53 | 26.45 | 28.46 | 32.26 | 32.26 | flat | no match |  |  |  |  | ok |
| 233467_906815 | 2011 | 21.3 | 0 | 5.36 |  |  |  | 4.76 | unknown | 2809 (out building, 3.29) |  |  |  | 0.24 | few building points; non-building returns over 20 percent |
| 233146_906986 | 2011 | 14.5 | 0 | 3.18 |  |  |  | 3.46 | unknown | 3319 (out building, 3.42) |  |  |  | 0.05 | few building points; non-building returns over 20 percent |
| 233449_906664 | 2011 | 93.4 | 755 | 3.15 | 7.28 | 7.39 | 7.42 | 7.96 | unknown | 2353 (building, 7.40) | 0.02 | -0.01 | -0.12 | -0.01 | ok |
| 233370_906405 | 2011 | 3231.6 | 32765 | 3.58 | 12.50 | 13.19 | 13.30 | 18.06 | unknown | 28884 (building, 12.51) | 0.79 | 0.68 | -0.01 | -0.15 | ok; return above roof |
| 233504_906730 | 2011 | 100.7 | 817 | 4.38 | 7.01 | 7.27 | 7.83 | 7.95 | pitched | 2365 (building, 7.30) | 0.53 | -0.03 | -0.28 | -0.08 | ok |
| 233425_906721 | 2011 | 121.9 | 1014 | 2.85 | 7.22 | 7.55 | 7.61 | 7.61 | pitched | 2346 (building, 7.37) | 0.24 | 0.18 | -0.14 | -0.15 | ok |
| 233523_906799 | 2011 | 112.2 | 937 | 5.29 | 9.01 | 9.19 | 9.66 | 9.66 | pitched | 2823 (building, 9.18) | 0.48 | 0.01 | -0.17 | -0.11 | ok |
| 233373_906793 | 2011 | 231.5 | 2038 | 3.48 | 4.92 | 5.02 | 5.04 | 5.04 | pitched | 12707 (foundation, 0) |  |  |  | -0.04 | ok |
| 233461_906824 | 2011 | 85.7 | 671 | 4.99 | 8.35 | 8.67 | 9.31 | 9.98 | pitched | 2808 (building, 8.52) | 0.79 | 0.15 | -0.17 | -0.13 | ok |
| 233460_906694 | 2011 | 111.3 | 903 | 3.35 | 6.83 | 6.96 | 6.99 | 6.99 | unknown | 2355 (building, 6.93) | 0.06 | 0.03 | -0.10 | -0.06 | ok |
| 233184_906723 | 2011 | 203.7 | 1855 | 3.44 | 8.38 | 8.58 | 8.63 | 9.15 | pitched | no match |  |  |  |  | ok |
| 233510_906761 | 2011 | 114.7 | 911 | 5.06 | 7.14 | 7.22 | 7.25 | 12.33 | pitched | 2821 (building, 7.21) | 0.04 | 0.01 | -0.07 | -0.14 | ok; return above roof |
| 233505_906695 | 2011 | 82.8 | 388 | 3.88 | 2.82 | 2.89 | 2.90 | 2.92 | unknown | 2371 (out building, 3.06) | -0.16 | -0.17 | -0.24 | 0.18 | ok; non-building returns over 20 percent |
| 233409_906795 | 2011 | 265.4 | 2379 | 3.38 | 8.31 | 8.45 | 8.49 | 15.83 | pitched | no match |  |  |  |  | ok; return above roof |
| 233158_906934 | 2011 | 108.3 | 858 | 3.40 | 8.94 | 9.13 | 9.23 | 16.07 | pitched | 3314 (building, 9.23) | -0.00 | -0.10 | -0.29 | -0.00 | ok; return above roof |
| 233145_906798 | 2011 | 118.2 | 1005 | 3.00 | 5.29 | 5.45 | 5.48 | 5.48 | pitched | 2834 (building, 5.52) | -0.04 | -0.07 | -0.23 | -0.04 | ok |
| 233452_906680 | 2011 | 122.5 | 1041 | 2.90 | 7.77 | 8.00 | 8.64 | 8.80 | unknown | 2354 (building, 7.83) | 0.81 | 0.17 | -0.06 | -0.10 | ok |
| 233136_907012 | 2011 | 140.8 | 1230 | 3.35 | 9.69 | 10.14 | 10.88 | 10.96 | pitched | 3800 (building, 10.45) | 0.42 | -0.31 | -0.77 | 0.11 | ok |
| 233485_906686 | 2011 | 67.5 | 521 | 3.76 | 6.70 | 6.85 | 7.41 | 7.41 | unknown | 2362 (building, 7.00) | 0.41 | -0.16 | -0.30 | 0.07 | ok |
| 233212_906673 | 2011 | 2577.0 | 26093 | 3.16 | 11.54 | 15.89 | 19.43 | 19.43 | flat | 2375 (building, 16.05) | 3.38 | -0.16 | -4.51 | -0.01 | ok |
| 233384_906719 | 2011 | 273.3 | 2456 | 3.32 | 8.35 | 8.52 | 8.56 | 15.55 | pitched | no match |  |  |  |  | ok; return above roof |
| 233259_906822 | 2011 | 183.6 | 1606 | 3.42 | 8.35 | 8.51 | 8.55 | 9.11 | pitched | no match |  |  |  |  | ok |
| 233146_906829 | 2011 | 269.8 | 2308 | 3.72 | 8.34 | 8.51 | 8.54 | 10.52 | pitched | no match |  |  |  |  | ok; return above roof |
| 233433_906831 | 2011 | 163.8 | 1361 | 4.41 | 10.80 | 11.30 | 11.53 | 12.55 | pitched | 2805 (building, 11.28) | 0.25 | 0.02 | -0.48 | -0.02 | ok; return above roof |
| 233563_906788 | 2011 | 160.8 | 670 | 4.72 | 8.03 | 8.12 | 8.19 | 8.51 | unknown | 2826 (building, 7.82) | 0.37 | 0.30 | 0.21 | -0.27 | ok |
| 233486_906784 | 2011 | 209.9 | 1830 | 5.53 | 8.23 | 8.47 | 8.50 | 8.50 | pitched | 2812 (building, 8.63) | -0.13 | -0.16 | -0.40 | 0.10 | ok |
| 233490_906807 | 2011 | 161.9 | 1433 | 5.69 | 8.38 | 8.53 | 9.01 | 9.01 | pitched | 2811 (building, 8.60) | 0.41 | -0.07 | -0.22 | 0.00 | ok |
| 233406_906815 | 2011 | 50.1 | 0 | 3.39 |  |  |  | 18.94 | unknown | 2832 (out building, 2.87) |  |  |  | 0.07 | few building points; non-building returns over 20 percent |
| 233434_906711 | 2011 | 27.6 | 176 | 2.99 | 2.97 | 2.99 | 2.99 | 2.99 | unknown | 2347 (out building, 2.75) | 0.23 | 0.23 | 0.21 | -0.09 | ok |
| 233164_906954 | 2011 | 124.6 | 1038 | 3.46 | 9.27 | 9.58 | 9.65 | 15.70 | pitched | 3315 (building, 9.83) | -0.18 | -0.25 | -0.56 | 0.23 | ok; return above roof |
| 233172_906747 | 2011 | 199.1 | 1816 | 3.42 | 8.40 | 8.58 | 8.62 | 10.83 | pitched | 28933 (building, 8.61) | 0.01 | -0.03 | -0.21 | 0.05 | ok; return above roof |
| 233391_906819 | 2011 | 25.7 | 0 | 3.24 |  |  |  | 18.41 | unknown | 2831 (out building, 4.31) |  |  |  | 0.01 | few building points; non-building returns over 20 percent |
| 233366_906861 | 2011 | 266.8 | 2331 | 3.71 | 8.34 | 8.50 | 8.56 | 9.22 | pitched | no match |  |  |  |  | ok |
| 233247_906770 | 2011 | 271.2 | 2464 | 3.32 | 8.34 | 8.51 | 8.56 | 10.35 | pitched | no match |  |  |  |  | ok; return above roof |
| 233461_906710 | 2011 | 161.8 | 1449 | 3.43 | 6.69 | 6.86 | 6.91 | 7.74 | pitched | 2356 (building, 6.67) | 0.24 | 0.19 | 0.03 | -0.20 | ok |
| 233502_906677 | 2016-05-11 | 27.3 | 0 | 3.41 |  |  |  | 6.16 | unknown | no match |  |  |  |  | few building points; non-building returns over 20 percent |
| 233358_906538 | 2016-05-11 | 18.3 | 0 | 2.97 |  |  |  | 2.44 | unknown | 1906 (out building, 3.82) |  |  |  | -0.01 | few building points; non-building returns over 20 percent |
| 233506_906638 | 2016-05-11 | 816.8 | 5772 | 3.74 | 9.73 | 10.15 | 11.30 | 11.30 | flat | no match |  |  |  |  | ok |
| 233460_906806 | 2017-04 | 148.6 | 876 | 4.87 | 10.51 | 10.60 | 10.62 | 10.62 | unknown | no match |  |  |  |  | ok |
| 233429_906497 | 2021-04 | 11872.9 | 104005 | 3.02 | 18.72 | 19.62 | 21.03 | 21.32 | flat | no match |  |  |  |  | ok |

#### locust-riverside-freedom: City-only outlines (71)

| City FID (type) | Area m² | Building points | Ground | p90 | p99 | Building max | Any class max | Roof | City HEIGHT | Building max − City | p99 − City | Ground − City | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | ---: | --- |
| 1905 (building) | 5826.2 | 39544 | 2.95 | 18.80 | 19.69 | 20.06 | 21.39 | flat | 11.68 | 8.38 | 8.01 | 0.33 | ok; return above roof |
| 1908 (building) | 6.7 | 0 | 2.33 |  |  |  | -0.02 | unknown | 3.07 |  |  | 0.04 | few building points; not shrunk |
| 2315 (building) | 174.0 | 1236 | 3.56 | 5.29 | 5.59 | 5.65 | 6.04 | pitched | 5.68 | -0.03 | -0.09 | -0.03 | ok |
| 2316 (building) | 218.3 | 0 | 3.41 |  |  |  | 3.33 | unknown | 3.19 |  |  | 0.01 | few building points; non-building returns over 20 percent |
| 2344 (out building) | 4.4 | 0 | 3.89 |  |  |  | 13.21 | unknown | 2.70 |  |  | -0.12 | few building points; not shrunk; non-building returns over 20 percent |
| 2348 (out building) | 11.3 | 0 | 2.72 |  |  |  | 2.15 | unknown | 1.69 |  |  | -0.17 | few building points; non-building returns over 20 percent |
| 2351 (out building) | 15.9 | 0 | 2.67 |  |  |  | 11.25 | unknown | 2.33 |  |  | -0.12 | few building points; non-building returns over 20 percent |
| 2358 (out building) | 37.0 | 0 | 3.75 |  |  |  | 0.06 | unknown | 3.11 |  |  | -0.14 | few building points; non-building returns over 20 percent |
| 2359 (out building) | 8.4 | 0 | 3.56 |  |  |  | 2.08 | unknown | 2.14 |  |  | 0.03 | few building points; not shrunk; non-building returns over 20 percent |
| 2360 (building) | 106.3 | 0 | 3.54 |  |  |  | 0.64 | unknown | 7.08 |  |  | -0.12 | few building points; non-building returns over 20 percent |
| 2361 (building) | 74.8 | 634 | 3.67 | 7.24 | 7.35 | 8.02 | 8.04 | unknown | 7.17 | 0.85 | 0.18 | -0.07 | ok |
| 2367 (out building) | 14.4 | 0 | 4.63 |  |  |  | 18.98 | unknown | 1.72 |  |  | -0.06 | few building points; non-building returns over 20 percent |
| 2370 (out building) | 6.7 | 0 | 4.28 |  |  |  | 2.75 | unknown | 2.45 |  |  | -0.14 | few building points; not shrunk; non-building returns over 20 percent |
| 2373 (out building) | 35.0 | 0 | 3.39 |  |  |  | 3.11 | unknown | 3.00 |  |  | 0.10 | few building points; non-building returns over 20 percent |
| 2377 (out building) | 8.5 | 0 | 2.77 |  |  |  | 3.63 | unknown | 4.15 |  |  | -0.04 | few building points; not shrunk; non-building returns over 20 percent |
| 2380 (out building) | 2.5 | 0 | 3.97 |  |  |  | 13.88 | unknown | 2.15 |  |  | -0.03 | few building points; not shrunk; non-building returns over 20 percent |
| 2806 (out building) | 5.6 | 0 | 4.15 |  |  |  | 1.82 | unknown | 1.67 |  |  | -0.15 | few building points; not shrunk; non-building returns over 20 percent |
| 2816 (out building) | 7.4 | 0 | 4.12 |  |  |  | 2.50 | unknown | 2.42 |  |  | -0.01 | few building points; not shrunk; non-building returns over 20 percent |
| 2820 (building) | 77.3 | 346 | 4.31 | 10.98 | 11.14 | 11.18 | 11.18 | unknown | 9.15 | 2.03 | 1.98 | -0.31 | ok; non-building returns over 20 percent |
| 2829 (out building) | 14.9 | 0 | 3.15 |  |  |  | 10.55 | unknown | 2.99 |  |  | -0.02 | few building points; non-building returns over 20 percent |
| 2835 (building) | 32.0 | 0 | 3.78 |  |  |  | 0.26 | unknown | 4.40 |  |  | -0.17 | few building points |
| 2836 (building) | 89.2 | 0 | 3.73 |  |  |  | 12.13 | unknown | 6.63 |  |  | 0.06 | few building points; non-building returns over 20 percent |
| 3312 (out building) | 11.2 | 0 | 3.41 |  |  |  | 13.45 | unknown | 3.07 |  |  | -0.08 | few building points; non-building returns over 20 percent |
| 3313 (building) | 93.5 | 0 | 3.62 |  |  |  | 22.47 | unknown | 8.24 |  |  | -0.10 | few building points; non-building returns over 20 percent |
| 3318 (out building) | 18.5 | 0 | 3.34 |  |  |  | 3.27 | unknown | 2.63 |  |  | 0.12 | few building points; non-building returns over 20 percent |
| 3320 (out building) | 1.6 | 0 | 2.79 |  |  |  | 2.32 | unknown | 1.34 |  |  | -0.07 | few building points; not shrunk; non-building returns over 20 percent |
| 3321 (out building) | 1.4 | 0 | 2.14 |  |  |  | 11.46 | unknown | 1.58 |  |  | 0.12 | few building points; not shrunk; non-building returns over 20 percent |
| 3801 (out building) | 6.4 | 0 | 2.80 |  |  |  | 0.27 | unknown | 2.51 |  |  | 0.01 | few building points; not shrunk |
| 28885 (building) | 747.4 | 6981 | 3.62 | 3.77 | 4.85 | 6.65 | 7.33 | flat | 12.51 | -5.86 | -7.66 | -0.11 | ok |
| 28886 (building) | 1376.2 | 13659 | 3.82 | 17.69 | 18.56 | 18.68 | 20.02 | flat | 8.32 | 10.36 | 10.24 | -0.04 | ok; return above roof |
| 28887 (building) | 507.0 | 5112 | 4.23 | 17.39 | 18.90 | 20.33 | 20.33 | flat | 8.32 | 12.01 | 10.58 | 0.36 | ok |
| 28926 (building) | 76.4 | 399 | 4.06 | 3.85 | 4.88 | 4.92 | 4.92 | flat | 4.57 | 0.35 | 0.31 | 0.04 | ok |
| 28927 (building) | 293.7 | 2490 | 3.51 | 7.35 | 7.51 | 10.27 | 10.27 | flat | 7.22 | 3.05 | 0.29 | -0.08 | ok |
| 28928 (building) | 262.3 | 1197 | 4.04 | 4.74 | 5.86 | 6.10 | 7.80 | flat | 7.22 | -1.12 | -1.36 | 0.45 | ok; return above roof |
| 28929 (building) | 137.0 | 1190 | 3.27 | 8.40 | 8.57 | 8.60 | 14.26 | pitched | 8.73 | -0.14 | -0.17 | 0.01 | ok; return above roof |
| 28930 (building) | 133.1 | 1110 | 3.33 | 8.34 | 8.51 | 8.54 | 16.08 | pitched | 8.73 | -0.20 | -0.23 | 0.07 | ok; return above roof |
| 28931 (building) | 99.3 | 836 | 3.33 | 8.32 | 8.49 | 8.52 | 14.36 | pitched | 8.49 | 0.03 | -0.00 | 0.05 | ok; return above roof |
| 28932 (building) | 91.3 | 763 | 3.39 | 8.29 | 8.44 | 8.46 | 15.96 | pitched | 8.49 | -0.03 | -0.05 | 0.11 | ok; return above roof |
| 28934 (building) | 98.5 | 840 | 3.32 | 8.43 | 8.66 | 8.70 | 9.25 | pitched | 8.61 | 0.09 | 0.05 | -0.05 | ok |
| 28935 (building) | 99.9 | 849 | 3.44 | 8.38 | 8.58 | 8.63 | 9.14 | pitched | 8.56 | 0.07 | 0.02 | 0.04 | ok |
| 28936 (building) | 99.2 | 850 | 3.44 | 8.39 | 8.57 | 8.61 | 9.15 | pitched | 8.56 | 0.05 | 0.01 | 0.04 | ok |
| 28937 (building) | 913.8 | 9757 | 4.26 | 31.80 | 36.79 | 37.68 | 37.68 | flat | 31.49 | 6.19 | 5.30 | -0.16 | ok |
| 28938 (building) | 856.8 | 8484 | 3.66 | 27.17 | 27.86 | 32.40 | 32.40 | flat | 31.49 | 0.91 | -3.63 | -0.76 | ok |
| 28939 (building) | 818.0 | 7108 | 3.65 | 26.37 | 31.53 | 32.40 | 32.40 | flat | 31.70 | 0.70 | -0.17 | -0.05 | ok |
| 28940 (building) | 793.1 | 7400 | 3.53 | 21.32 | 21.82 | 26.52 | 26.52 | flat | 31.70 | -5.18 | -9.88 | -0.17 | ok |
| 28973 (building) | 136.2 | 1263 | 3.67 | 8.35 | 8.54 | 8.57 | 12.78 | pitched | 8.78 | -0.21 | -0.24 | 0.14 | ok; return above roof |
| 28974 (building) | 133.9 | 1215 | 3.74 | 8.30 | 8.48 | 8.53 | 12.33 | pitched | 8.78 | -0.25 | -0.30 | 0.21 | ok; return above roof |
| 28975 (building) | 140.0 | 1202 | 3.37 | 8.30 | 8.46 | 8.50 | 15.84 | pitched | 8.59 | -0.09 | -0.13 | 0.06 | ok; return above roof |
| 28976 (building) | 130.8 | 1161 | 3.38 | 8.32 | 8.45 | 8.49 | 15.84 | pitched | 8.59 | -0.10 | -0.14 | 0.07 | ok; return above roof |
| 28977 (building) | 136.7 | 1245 | 3.34 | 8.33 | 8.50 | 8.53 | 15.79 | pitched | 8.73 | -0.20 | -0.23 | 0.04 | ok; return above roof |
| 28978 (building) | 131.0 | 1146 | 3.40 | 8.26 | 8.45 | 8.48 | 14.11 | pitched | 8.73 | -0.25 | -0.29 | 0.10 | ok; return above roof |
| 28979 (building) | 97.1 | 777 | 3.34 | 8.31 | 8.49 | 8.52 | 9.08 | pitched | 8.62 | -0.10 | -0.13 | 0.03 | ok |
| 28980 (building) | 96.7 | 820 | 3.37 | 8.27 | 8.47 | 8.49 | 9.07 | pitched | 8.62 | -0.13 | -0.15 | 0.06 | ok |
| 28981 (building) | 99.4 | 884 | 3.60 | 8.30 | 8.48 | 8.51 | 14.30 | pitched | 8.80 | -0.29 | -0.32 | 0.15 | ok; return above roof |
| 28982 (building) | 92.7 | 818 | 3.56 | 8.35 | 8.54 | 8.57 | 13.98 | pitched | 8.80 | -0.23 | -0.26 | 0.11 | ok; return above roof |
| 28983 (building) | 136.8 | 1234 | 3.61 | 8.31 | 8.49 | 8.54 | 9.09 | pitched | 8.58 | -0.04 | -0.09 | 0.01 | ok |
| 28984 (building) | 134.5 | 1253 | 3.59 | 8.33 | 8.51 | 8.54 | 9.04 | pitched | 8.58 | -0.04 | -0.07 | -0.01 | ok |
| 28985 (building) | 137.3 | 1190 | 3.58 | 8.34 | 8.53 | 8.57 | 9.03 | pitched | 8.52 | 0.05 | 0.01 | -0.01 | ok |
| 28986 (building) | 136.5 | 1171 | 3.61 | 8.31 | 8.50 | 8.53 | 9.20 | pitched | 8.52 | 0.01 | -0.02 | 0.02 | ok |
| 28987 (building) | 98.5 | 843 | 3.45 | 8.29 | 8.48 | 8.52 | 9.07 | pitched | 8.55 | -0.03 | -0.07 | 0.06 | ok |
| 28988 (building) | 93.3 | 814 | 3.35 | 8.40 | 8.58 | 8.61 | 10.01 | pitched | 8.55 | 0.06 | 0.03 | -0.04 | ok; return above roof |
| 28989 (building) | 138.1 | 1212 | 3.34 | 8.33 | 8.51 | 8.54 | 9.08 | pitched | 8.43 | 0.11 | 0.08 | 0.00 | ok |
| 28990 (building) | 136.0 | 1183 | 3.33 | 8.34 | 8.51 | 8.56 | 9.06 | pitched | 8.43 | 0.13 | 0.08 | -0.01 | ok |
| 28995 (building) | 137.3 | 1226 | 3.32 | 8.34 | 8.51 | 8.56 | 9.12 | pitched | 8.53 | 0.03 | -0.02 | 0.00 | ok |
| 28996 (building) | 135.6 | 1180 | 3.34 | 8.32 | 8.49 | 8.53 | 9.00 | pitched | 8.53 | -0.00 | -0.04 | 0.02 | ok |
| 28997 (building) | 102.1 | 879 | 3.44 | 8.30 | 8.48 | 8.54 | 10.86 | pitched | 8.46 | 0.08 | 0.02 | 0.06 | ok; return above roof |
| 28998 (building) | 89.9 | 782 | 3.46 | 8.29 | 8.46 | 8.49 | 9.03 | pitched | 8.46 | 0.03 | -0.00 | 0.08 | ok |
| 29001 (building) | 139.6 | 1222 | 3.43 | 8.31 | 8.48 | 8.52 | 13.20 | pitched | 8.60 | -0.08 | -0.12 | 0.10 | ok; return above roof |
| 29002 (building) | 131.1 | 1182 | 3.37 | 8.38 | 8.54 | 8.56 | 12.94 | pitched | 8.60 | -0.04 | -0.06 | 0.04 | ok; return above roof |
| 29011 (building) | 133.5 | 1105 | 3.76 | 8.30 | 8.48 | 8.50 | 10.23 | pitched | 8.70 | -0.20 | -0.22 | 0.15 | ok; return above roof |
| 29012 (building) | 133.3 | 1088 | 3.69 | 8.36 | 8.54 | 8.57 | 9.10 | pitched | 8.70 | -0.13 | -0.16 | 0.08 | ok |

#### fulton-fellsview-wagner: MassGIS outlines (52)

| Outline | Outline date | Area m² | Building points | Ground | p90 | p99 | Building max | Any class max | Roof | City FID (type, HEIGHT) | Building max − City | p99 − City | p90 − City | Ground − City | Status and flags |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| 232852_908922 | 2011 | 81.8 | 609 | 37.41 | 6.61 | 6.73 | 7.43 | 7.43 | pitched | 34121 (building, 6.98) | 0.45 | -0.25 | -0.37 | 0.15 | ok |
| 232923_909016 | 2011 | 133.9 | 1124 | 49.48 | 6.40 | 6.54 | 7.05 | 14.22 | pitched | 34728 (building, 6.84) | 0.21 | -0.30 | -0.44 | 0.12 | ok; return above roof |
| 232865_908963 | 2011 | 94.2 | 745 | 38.63 | 8.59 | 9.04 | 9.12 | 9.12 | pitched | 34174 (building, 9.05) | 0.07 | -0.01 | -0.46 | -0.18 | ok |
| 232877_909063 | 2011 | 27.5 | 0 | 44.51 |  |  |  | 5.98 | unknown | 34614 (out building, 2.90) |  |  |  | 0.09 | few building points; non-building returns over 20 percent |
| 232867_908918 | 2011 | 78.1 | 641 | 37.59 | 7.59 | 7.75 | 8.52 | 8.69 | pitched | 34122 (building, 7.96) | 0.56 | -0.21 | -0.37 | 0.05 | ok |
| 232957_908855 | 2011 | 128.8 | 1081 | 34.43 | 5.63 | 5.79 | 5.83 | 6.23 | pitched | 33592 (building, 5.67) | 0.15 | 0.12 | -0.04 | -0.26 | ok |
| 232869_908997 | 2011 | 83.1 | 687 | 40.03 | 9.20 | 9.28 | 9.30 | 10.64 | unknown | 34732 (building, 10.42) | -1.12 | -1.14 | -1.22 | 1.00 | ok; return above roof |
| 233023_908988 | 2011 | 84.8 | 721 | 49.27 | 8.02 | 8.53 | 9.18 | 9.18 | pitched | 34179 (building, 8.54) | 0.64 | -0.01 | -0.52 | -0.08 | ok |
| 232839_908958 | 2011 | 93.4 | 785 | 36.24 | 8.18 | 8.37 | 8.67 | 8.67 | pitched | 34117 (building, 8.12) | 0.55 | 0.25 | 0.06 | -0.40 | ok |
| 232931_908976 | 2011 | 80.3 | 693 | 51.17 | 6.42 | 6.52 | 6.54 | 6.54 | unknown | 34177 (building, 6.67) | -0.14 | -0.15 | -0.26 | -0.04 | ok |
| 233035_908985 | 2011 | 21.1 | 109 | 49.23 | 3.24 | 3.26 | 3.31 | 3.31 | unknown | no match |  |  |  |  | ok |
| 232893_909033 | 2011 | 72.3 | 573 | 47.98 | 8.40 | 8.52 | 8.54 | 8.54 | unknown | 34617 (building, 8.96) | -0.41 | -0.44 | -0.55 | -0.15 | ok |
| 232915_908901 | 2011 | 106.0 | 911 | 37.67 | 4.82 | 4.96 | 4.98 | 19.17 | pitched | 34125 (building, 5.39) | -0.41 | -0.44 | -0.57 | 0.33 | ok; non-building returns over 20 percent; return above roof |
| 233047_908971 | 2011 | 77.4 | 660 | 47.03 | 9.42 | 9.65 | 10.31 | 10.43 | pitched | 34132 (building, 9.74) | 0.57 | -0.09 | -0.32 | -0.09 | ok |
| 233043_908985 | 2011 | 67.1 | 550 | 48.31 | 9.11 | 9.23 | 9.26 | 9.26 | pitched | 34133 (building, 8.53) | 0.73 | 0.70 | 0.58 | -0.85 | ok |
| 233018_908848 | 2011 | 87.1 | 810 | 38.82 | 9.09 | 9.31 | 9.75 | 10.13 | pitched | 33599 (building, 9.07) | 0.68 | 0.24 | 0.02 | -0.35 | ok |
| 232854_909045 | 2011 | 115.6 | 814 | 40.47 | 5.65 | 5.80 | 5.84 | 17.07 | pitched | 34611 (building, 6.49) | -0.65 | -0.69 | -0.84 | 0.55 | ok; non-building returns over 20 percent; return above roof |
| 233010_908817 | 2011 | 87.2 | 746 | 34.05 | 8.85 | 9.03 | 9.59 | 9.59 | pitched | 33597 (building, 8.89) | 0.70 | 0.14 | -0.04 | -0.22 | ok |
| 233025_908876 | 2011 | 93.0 | 864 | 39.78 | 8.74 | 8.98 | 9.10 | 9.10 | pitched | 34127 (building, 9.06) | 0.04 | -0.07 | -0.31 | -0.09 | ok |
| 232902_909052 | 2011 | 64.1 | 518 | 47.84 | 8.25 | 8.35 | 9.29 | 14.36 | pitched | 34616 (building, 8.02) | 1.27 | 0.32 | 0.23 | -0.26 | ok; return above roof |
| 232976_909002 | 2011 | 104.3 | 872 | 53.45 | 5.42 | 5.55 | 6.03 | 6.03 | unknown | 34724 (building, 6.10) | -0.07 | -0.55 | -0.68 | 0.37 | ok |
| 232831_908943 | 2011 | 129.9 | 1059 | 35.71 | 5.53 | 6.02 | 6.08 | 6.32 | pitched | 34119 (building, 6.24) | -0.16 | -0.21 | -0.71 | 0.08 | ok |
| 232946_908998 | 2011 | 298.4 | 2832 | 52.62 | 9.83 | 10.52 | 10.76 | 10.76 | pitched | 34722 (building, 12.03) | -1.27 | -1.51 | -2.20 | 1.14 | ok |
| 233020_908862 | 2011 | 112.2 | 1026 | 40.20 | 8.01 | 8.27 | 8.94 | 8.94 | pitched | 33600 (building, 8.70) | 0.24 | -0.43 | -0.69 | 0.34 | ok |
| 232844_908971 | 2011 | 105.0 | 870 | 36.39 | 9.71 | 10.03 | 10.14 | 10.14 | pitched | 34118 (building, 10.18) | -0.04 | -0.15 | -0.47 | 0.00 | ok |
| 232849_908950 | 2011 | 43.7 | 0 | 36.78 |  |  |  | 4.11 | unknown | 34173 (out building, 3.88) |  |  |  | -0.29 | few building points; non-building returns over 20 percent |
| 232854_909029 | 2011 | 103.9 | 785 | 40.08 | 6.81 | 7.07 | 7.13 | 16.13 | pitched | 34610 (building, 8.24) | -1.11 | -1.17 | -1.43 | 0.79 | ok; non-building returns over 20 percent; return above roof |
| 232896_908907 | 2011 | 108.0 | 712 | 37.65 | 5.76 | 5.98 | 6.87 | 18.16 | pitched | 34124 (building, 6.94) | -0.07 | -0.96 | -1.18 | 0.84 | ok; non-building returns over 20 percent; return above roof |
| 232889_909018 | 2011 | 67.6 | 572 | 48.28 | 8.30 | 8.44 | 8.46 | 8.46 | pitched | 34730 (building, 8.59) | -0.13 | -0.15 | -0.29 | -0.02 | ok |
| 232883_909029 | 2011 | 18.9 | 0 | 47.46 |  |  |  | 6.65 | unknown | no match |  |  |  |  | few building points; non-building returns over 20 percent |
| 232886_909052 | 2011 | 139.9 | 1177 | 47.02 | 5.95 | 6.18 | 6.49 | 9.06 | pitched | 34615 (building, 6.36) | 0.13 | -0.18 | -0.41 | -0.12 | ok; return above roof |
| 232944_908871 | 2011 | 108.9 | 907 | 35.19 | 5.09 | 5.22 | 6.13 | 6.13 | pitched | 33591 (building, 5.40) | 0.73 | -0.18 | -0.31 | 0.02 | ok |
| 232881_908951 | 2011 | 167.5 | 955 | 39.48 | 9.78 | 9.96 | 9.99 | 9.99 | pitched | 34175 (building, 9.17) | 0.82 | 0.79 | 0.60 | -0.90 | ok; non-building returns over 20 percent |
| 233010_908988 | 2011 | 154.5 | 1209 | 49.96 | 5.26 | 5.61 | 6.19 | 6.44 | pitched | 34727 (building, 5.38) | 0.81 | 0.23 | -0.12 | -0.32 | ok |
| 232999_908994 | 2011 | 86.3 | 748 | 51.48 | 9.36 | 9.54 | 9.62 | 9.62 | unknown | 34726 (building, 9.32) | 0.30 | 0.22 | 0.04 | -0.39 | ok |
| 232903_908947 | 2011 | 101.6 | 818 | 40.69 | 10.78 | 10.94 | 10.97 | 10.97 | pitched | 34176 (building, 10.88) | 0.10 | 0.06 | -0.10 | -0.36 | ok |
| 233044_908945 | 2011 | 92.1 | 825 | 44.48 | 7.47 | 7.70 | 7.73 | 14.95 | pitched | 34130 (building, 8.36) | -0.63 | -0.66 | -0.89 | 0.51 | ok; return above roof |
| 233030_908890 | 2011 | 87.9 | 822 | 40.29 | 8.88 | 9.10 | 9.82 | 9.82 | pitched | 34128 (building, 9.33) | 0.49 | -0.24 | -0.46 | 0.05 | ok |
| 232974_908839 | 2011 | 94.3 | 790 | 34.47 | 5.61 | 5.72 | 5.78 | 5.99 | unknown | 33595 (building, 5.49) | 0.29 | 0.23 | 0.12 | -0.32 | ok |
| 232850_909005 | 2011 | 129.1 | 1048 | 37.94 | 7.26 | 7.47 | 7.50 | 7.87 | pitched | 34608 (building, 7.49) | 0.01 | -0.02 | -0.23 | -0.20 | ok |
| 233013_908828 | 2011 | 99.3 | 810 | 34.69 | 7.68 | 7.77 | 8.14 | 8.15 | unknown | 33598 (building, 7.21) | 0.93 | 0.56 | 0.47 | -0.70 | ok |
| 232986_908999 | 2011 | 98.4 | 877 | 52.28 | 8.17 | 8.69 | 9.71 | 9.83 | pitched | 34725 (out building, 8.43) | 1.28 | 0.26 | -0.26 | -0.47 | ok |
| 232856_908996 | 2011 | 33.6 | 0 | 37.39 |  |  |  | 5.44 | unknown | 34733 (building, 3.36) |  |  |  | -0.48 | few building points; non-building returns over 20 percent |
| 232914_908988 | 2011 | 125.8 | 1107 | 48.71 | 6.04 | 6.33 | 6.42 | 12.13 | pitched | 34202 (building, 6.57) | -0.15 | -0.24 | -0.53 | 0.01 | ok; return above roof |
| 232855_909060 | 2011 | 80.8 | 637 | 40.82 | 9.24 | 9.41 | 9.90 | 9.90 | pitched | 34612 (building, 10.29) | -0.39 | -0.88 | -1.05 | 0.48 | ok |
| 232881_908912 | 2011 | 84.6 | 705 | 37.16 | 6.11 | 6.25 | 7.19 | 7.19 | pitched | 34123 (building, 6.43) | 0.76 | -0.18 | -0.33 | -0.03 | ok |
| 232859_909071 | 2011 | 119.9 | 974 | 41.13 | 6.17 | 6.47 | 6.51 | 6.51 | pitched | 34613 (building, 6.36) | 0.15 | 0.11 | -0.19 | -0.15 | ok |
| 233047_908957 | 2011 | 76.6 | 671 | 45.67 | 7.97 | 8.20 | 9.11 | 9.24 | pitched | 34131 (building, 9.07) | 0.03 | -0.88 | -1.10 | 0.75 | ok |
| 232829_908930 | 2011 | 87.8 | 720 | 35.77 | 7.79 | 7.88 | 7.92 | 7.92 | unknown | 34120 (building, 7.77) | 0.15 | 0.11 | 0.02 | -0.36 | ok |
| 233002_908876 | 2011 | 14.6 | 0 | 44.97 |  |  |  | 3.35 | unknown | 33636 (out building, 3.37) |  |  |  | -0.08 | few building points; non-building returns over 20 percent |
| 232930_908886 | 2011 | 103.4 | 871 | 35.77 | 5.66 | 5.81 | 5.84 | 12.99 | pitched | 34126 (building, 5.67) | 0.17 | 0.14 | -0.01 | -0.25 | ok; return above roof |
| 233034_908904 | 2011 | 97.9 | 849 | 40.73 | 7.29 | 7.46 | 7.49 | 22.55 | unknown | 34129 (building, 7.47) | 0.02 | -0.00 | -0.18 | -0.15 | ok; return above roof |

#### fulton-fellsview-wagner: City-only outlines (15)

| City FID (type) | Area m² | Building points | Ground | p90 | p99 | Building max | Any class max | Roof | City HEIGHT | Building max − City | p99 − City | Ground − City | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | ---: | --- |
| 33593 (out building) | 10.1 | 0 | 35.37 |  |  |  | 12.61 | unknown | 2.19 |  |  | 0.00 | few building points; non-building returns over 20 percent |
| 33594 (out building) | 10.5 | 0 | 35.18 |  |  |  | 0.00 | unknown | 2.15 |  |  | 0.43 | few building points; non-building returns over 20 percent |
| 33596 (out building) | 10.1 | 0 | 34.06 |  |  |  | 16.32 | unknown | 2.79 |  |  | 0.10 | few building points; non-building returns over 20 percent |
| 33635 (out building) | 10.3 | 0 | 43.90 |  |  |  | 7.01 | unknown | 2.77 |  |  | -0.52 | few building points; non-building returns over 20 percent |
| 34172 (out building) | 11.3 | 0 | 38.46 |  |  |  | 2.66 | unknown | 2.83 |  |  | -0.01 | few building points; non-building returns over 20 percent |
| 34178 (out building) | 7.9 | 0 | 54.37 |  |  |  | 2.59 | unknown | 2.44 |  |  | -0.28 | few building points; not shrunk; non-building returns over 20 percent |
| 34182 (out building) | 5.7 | 0 | 38.37 |  |  |  | 14.48 | unknown | 2.56 |  |  | 0.45 | few building points; not shrunk; non-building returns over 20 percent |
| 34203 (out building) | 8.2 | 0 | 51.99 |  |  |  | 21.52 | unknown | 2.53 |  |  | 0.28 | few building points; not shrunk; non-building returns over 20 percent |
| 34204 (out building) | 6.0 | 0 | 52.71 |  |  |  | 2.64 | unknown | 2.70 |  |  | 0.03 | few building points; not shrunk; non-building returns over 20 percent |
| 34609 (out building) | 13.7 | 47 | 38.34 | 2.46 | 8.25 | 8.83 | 14.96 | unknown | 2.59 | 6.24 | 5.66 | 0.07 | ok; non-building returns over 20 percent; return above roof |
| 34631 (out building) | 2.6 | 0 | 42.59 |  |  |  | 2.30 | unknown | 2.66 |  |  | 0.95 | few building points; not shrunk; non-building returns over 20 percent |
| 34633 (out building) | 29.0 | 0 | 47.31 |  |  |  | 9.89 | unknown | 3.49 |  |  | -0.18 | few building points; non-building returns over 20 percent |
| 34723 (out building) | 14.6 | 0 | 53.85 |  |  |  | 3.13 | unknown | 3.22 |  |  | -0.12 | few building points; non-building returns over 20 percent |
| 34729 (out building) | 8.3 | 0 | 50.13 |  |  |  | 4.05 | unknown | 2.81 |  |  | 0.17 | few building points; not shrunk; non-building returns over 20 percent |
| 34731 (out building) | 9.6 | 0 | 47.49 |  |  |  | 9.29 | unknown | 2.76 |  |  | -0.24 | few building points; non-building returns over 20 percent |

#### wellington-fellsway-middlesex: MassGIS outlines (69)

| Outline | Outline date | Area m² | Building points | Ground | p90 | p99 | Building max | Any class max | Roof | City FID (type, HEIGHT) | Building max − City | p99 − City | p90 − City | Ground − City | Status and flags |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| 234521_906558 | 2011 | 146.2 | 2447 | 8.94 | 9.04 | 9.13 | 9.19 | 9.19 | pitched | 1573 (building, 9.11) | 0.08 | 0.02 | -0.07 | -0.08 | ok |
| 234469_906364 | 2011 | 37.0 | 0 | 7.98 |  |  |  | 2.70 | unknown | 1661 (out building, 2.77) |  |  |  | 0.21 | few building points; non-building returns over 20 percent |
| 234504_906489 | 2011 | 201.9 | 3704 | 9.46 | 10.62 | 10.78 | 12.17 | 12.17 | pitched | 1643 (building, 9.67) | 2.50 | 1.11 | 0.95 | -1.21 | ok |
| 234536_906540 | 2011 | 165.8 | 2653 | 8.75 | 8.68 | 8.80 | 8.83 | 8.83 | pitched | 1639 (building, 8.60) | 0.23 | 0.20 | 0.08 | -0.36 | ok |
| 234440_906372 | 2011 | 168.5 | 3178 | 7.17 | 10.24 | 10.34 | 10.38 | 10.38 | pitched | 1621 (building, 10.60) | -0.22 | -0.26 | -0.36 | 0.13 | ok |
| 234482_906523 | 2011 | 155.5 | 2672 | 9.71 | 9.95 | 10.04 | 10.68 | 10.68 | pitched | 1582 (building, 10.23) | 0.45 | -0.19 | -0.28 | -0.05 | ok |
| 234503_906431 | 2011 | 133.1 | 2379 | 9.40 | 10.05 | 10.34 | 10.37 | 10.81 | pitched | 1671 (building, 10.43) | -0.06 | -0.09 | -0.38 | 0.03 | ok |
| 234496_906406 | 2011 | 151.9 | 2732 | 9.71 | 9.94 | 10.26 | 10.31 | 11.04 | pitched | 1667 (building, 10.38) | -0.07 | -0.12 | -0.45 | 0.02 | ok |
| 234475_906497 | 2011 | 164.4 | 3074 | 9.74 | 10.47 | 10.52 | 10.59 | 10.59 | unknown | 1633 (building, 9.90) | 0.69 | 0.62 | 0.57 | -0.29 | ok |
| 234461_906446 | 2011 | 148.2 | 2456 | 10.54 | 10.67 | 10.88 | 11.21 | 11.21 | pitched | 1629 (building, 10.87) | 0.34 | 0.01 | -0.20 | -0.14 | ok |
| 234469_906293 | 2011 | 134.0 | 2424 | 5.15 | 6.01 | 6.33 | 7.25 | 7.41 | pitched | 1651 (building, 6.36) | 0.89 | -0.03 | -0.35 | -0.10 | ok |
| 234471_906307 | 2011 | 141.9 | 2723 | 5.53 | 10.39 | 10.64 | 10.68 | 11.95 | pitched | 1652 (building, 10.50) | 0.18 | 0.14 | -0.11 | -0.24 | ok; return above roof |
| 234451_906409 | 2011 | 150.4 | 2687 | 10.52 | 9.67 | 10.01 | 10.42 | 10.50 | pitched | 1626 (building, 10.32) | 0.10 | -0.31 | -0.65 | 0.23 | ok |
| 234462_906259 | 2011 | 155.4 | 2584 | 3.80 | 11.50 | 11.68 | 11.78 | 11.78 | pitched | 28850 (building, 11.68) | 0.10 | 0.01 | -0.17 | -0.10 | ok |
| 234459_906382 | 2011 | 47.5 | 736 | 8.66 | 4.00 | 4.30 | 4.38 | 4.38 | pitched | 1623 (out building, 4.33) | 0.05 | -0.04 | -0.33 | -0.18 | ok |
| 234503_906550 | 2013-04 | 38.4 | 588 | 9.49 | 3.38 | 3.62 | 3.66 | 3.66 | pitched | 1571 (out building, 3.98) | -0.32 | -0.36 | -0.60 | 0.18 | ok |
| 234464_906401 | 2011 | 40.3 | 0 | 10.17 |  |  |  | 5.65 | unknown | 1650 (out building, 4.76) |  |  |  | 0.10 | few building points; non-building returns over 20 percent |
| 234474_906439 | 2011 | 35.9 | 552 | 9.87 | 3.83 | 4.09 | 4.15 | 4.15 | unknown | 1648 (out building, 4.02) | 0.13 | 0.07 | -0.19 | -0.29 | ok |
| 234439_906295 | 2011 | 146.0 | 2632 | 4.94 | 9.45 | 9.74 | 9.79 | 10.72 | pitched | 1612 (building, 10.13) | -0.34 | -0.39 | -0.68 | 0.27 | ok |
| 234443_906385 | 2011 | 167.2 | 2922 | 7.73 | 9.82 | 10.09 | 10.27 | 17.25 | pitched | 1622 (building, 9.90) | 0.37 | 0.19 | -0.08 | -0.31 | ok; return above roof |
| 234511_906459 | 2011 | 119.8 | 2180 | 9.03 | 9.20 | 9.77 | 10.73 | 16.82 | pitched | 1674 (building, 9.81) | 0.92 | -0.04 | -0.61 | -0.10 | ok; return above roof |
| 234487_906368 | 2011 | 155.2 | 2789 | 8.36 | 10.28 | 10.58 | 10.62 | 10.62 | pitched | 1664 (building, 10.29) | 0.33 | 0.29 | -0.01 | -0.42 | ok |
| 234464_906338 | 2011 | 46.9 | 0 | 6.12 |  |  |  | 8.58 | unknown | 1656 (out building, 3.44) |  |  |  | -0.05 | few building points; non-building returns over 20 percent |
| 234455_906434 | 2011 | 131.4 | 2437 | 10.78 | 9.25 | 9.78 | 9.87 | 9.87 | pitched | 1628 (building, 9.76) | 0.11 | 0.02 | -0.51 | -0.15 | ok |
| 234496_906566 | 2011 | 335.1 | 5499 | 8.30 | 4.56 | 4.94 | 5.58 | 5.86 | flat | 1572 (building, 5.00) | 0.58 | -0.06 | -0.44 | -0.10 | ok |
| 234444_906282 | 2011 | 183.3 | 3437 | 4.46 | 10.15 | 10.51 | 10.62 | 10.75 | pitched | 1611 (building, 10.68) | -0.06 | -0.17 | -0.53 | 0.02 | ok |
| 234452_906421 | 2011 | 123.6 | 2239 | 10.81 | 10.31 | 11.17 | 11.23 | 11.23 | pitched | 1627 (building, 11.20) | 0.03 | -0.04 | -0.89 | -0.11 | ok |
| 234492_906508 | 2011 | 47.9 | 66 | 9.69 | 3.67 | 3.75 | 3.75 | 10.07 | unknown | 1638 (out building, 4.30) | -0.55 | -0.55 | -0.63 | 0.02 | ok; non-building returns over 20 percent; return above roof |
| 234482_906344 | 2011 | 140.5 | 2378 | 6.65 | 10.38 | 10.68 | 10.75 | 11.97 | pitched | 1659 (building, 10.33) | 0.42 | 0.35 | 0.05 | -0.50 | ok; return above roof |
| 234431_906347 | 2011 | 124.9 | 2391 | 5.83 | 9.06 | 9.64 | 9.71 | 9.71 | pitched | 1618 (building, 9.59) | 0.12 | 0.05 | -0.53 | -0.21 | ok |
| 234467_906471 | 2011 | 134.4 | 2609 | 9.90 | 10.38 | 11.19 | 11.27 | 11.27 | pitched | 1631 (building, 11.17) | 0.10 | 0.02 | -0.79 | -0.22 | ok |
| 234518_906507 | 2011 | 159.6 | 2941 | 9.19 | 9.80 | 10.01 | 10.39 | 10.39 | pitched | 1642 (building, 9.77) | 0.62 | 0.24 | 0.03 | -0.36 | ok |
| 234471_906484 | 2011 | 156.6 | 2763 | 9.82 | 10.13 | 10.34 | 10.40 | 13.72 | pitched | 1632 (building, 10.44) | -0.04 | -0.10 | -0.31 | -0.05 | ok; return above roof |
| 234492_906381 | 2011 | 117.8 | 2185 | 8.80 | 9.58 | 10.12 | 10.90 | 11.20 | pitched | 1665 (building, 9.71) | 1.19 | 0.41 | -0.13 | -0.57 | ok |
| 234486_906536 | 2011 | 154.6 | 2789 | 9.66 | 9.49 | 9.65 | 10.14 | 10.17 | pitched | 1569 (building, 9.79) | 0.34 | -0.14 | -0.30 | 0.01 | ok |
| 234515_906473 | 2011 | 164.6 | 2874 | 9.11 | 9.31 | 9.44 | 9.54 | 15.78 | pitched | 1675 (building, 9.48) | 0.06 | -0.04 | -0.17 | -0.04 | ok; return above roof |
| 234477_906331 | 2011 | 128.6 | 2357 | 6.02 | 9.61 | 9.95 | 10.65 | 10.65 | pitched | 1658 (building, 9.78) | 0.87 | 0.17 | -0.17 | -0.31 | ok |
| 234450_906352 | 2011 | 27.7 | 0 | 6.51 |  |  |  | 2.97 | unknown | 1620 (out building, 2.77) |  |  |  | -0.26 | few building points; non-building returns over 20 percent |
| 234465_906348 | 2011 | 70.0 | 1235 | 6.82 | 4.17 | 4.46 | 4.50 | 4.50 | pitched | 1657 (out building, 4.80) | -0.30 | -0.34 | -0.64 | 0.19 | ok |
| 234445_906397 | 2011 | 127.9 | 2354 | 9.58 | 9.30 | 9.82 | 9.90 | 9.90 | pitched | 1625 (building, 10.74) | -0.84 | -0.92 | -1.44 | 0.71 | ok |
| 234461_906389 | 2011 | 43.9 | 725 | 9.65 | 3.66 | 3.93 | 3.99 | 7.11 | pitched | 1624 (out building, 4.16) | -0.17 | -0.23 | -0.50 | 0.01 | ok; return above roof |
| 234484_906356 | 2011 | 132.6 | 2373 | 7.62 | 9.81 | 10.14 | 10.20 | 11.35 | pitched | 1660 (building, 10.10) | 0.10 | 0.04 | -0.29 | -0.15 | ok; return above roof |
| 234437_906360 | 2011 | 152.6 | 2858 | 6.44 | 10.04 | 10.84 | 10.94 | 10.94 | pitched | 1619 (building, 10.92) | 0.02 | -0.08 | -0.88 | -0.14 | ok |
| 234467_906273 | 2011 | 36.2 | 592 | 4.25 | 5.64 | 5.76 | 5.78 | 5.78 | pitched | no match |  |  |  |  | ok |
| 234486_906432 | 2011 | 40.9 | 0 | 9.76 |  |  |  | 4.01 | unknown | 1670 (out building, 4.14) |  |  |  | 0.05 | few building points; non-building returns over 20 percent |
| 234506_906443 | 2011 | 140.9 | 2482 | 9.17 | 10.09 | 10.41 | 10.46 | 10.46 | pitched | 1672 (building, 10.26) | 0.20 | 0.15 | -0.17 | -0.21 | ok |
| 234499_906419 | 2011 | 160.3 | 2902 | 9.51 | 9.83 | 10.19 | 10.24 | 10.24 | pitched | 1669 (building, 10.34) | -0.10 | -0.15 | -0.51 | 0.04 | ok |
| 234471_906374 | 2011 | 36.5 | 0 | 8.68 |  |  |  | 5.04 | unknown | 1662 (out building, 5.34) |  |  |  | 0.16 | few building points; non-building returns over 20 percent |
| 234450_906269 | 2011 | 140.1 | 2515 | 3.95 | 11.61 | 11.79 | 11.84 | 12.08 | pitched | 1609 (building, 11.73) | 0.11 | 0.06 | -0.12 | -0.20 | ok |
| 234492_906394 | 2011 | 168.8 | 3125 | 9.68 | 9.84 | 10.13 | 10.21 | 10.21 | pitched | 1666 (building, 10.11) | 0.10 | 0.02 | -0.27 | -0.09 | ok |
| 234475_906385 | 2011 | 40.5 | 0 | 9.45 |  |  |  | 3.71 | unknown | 1663 (out building, 3.78) |  |  |  | -0.01 | few building points; non-building returns over 20 percent |
| 234434_906306 | 2011 | 109.6 | 2012 | 5.18 | 9.70 | 10.62 | 10.76 | 10.76 | pitched | 1613 (building, 11.01) | -0.25 | -0.39 | -1.31 | 0.07 | ok |
| 234500_906535 | 2011 | 39.7 | 630 | 9.68 | 4.51 | 4.87 | 4.91 | 4.91 | pitched | 1570 (out building, 4.87) | 0.04 | -0.00 | -0.36 | 0.02 | ok |
| 234445_906333 | 2011 | 46.2 | 749 | 5.85 | 3.49 | 3.77 | 3.84 | 3.84 | pitched | 1617 (out building, 4.08) | -0.24 | -0.31 | -0.59 | 0.15 | ok |
| 234474_906319 | 2011 | 160.9 | 2890 | 5.72 | 9.78 | 10.10 | 10.92 | 11.33 | pitched | 1653 (building, 10.23) | 0.69 | -0.13 | -0.45 | 0.00 | ok |
| 234479_906510 | 2011 | 150.3 | 2818 | 9.71 | 9.88 | 10.06 | 10.15 | 10.93 | pitched | 1634 (building, 10.38) | -0.23 | -0.33 | -0.51 | 0.11 | ok |
| 234487_906550 | 2011 | 134.7 | 2365 | 9.48 | 9.02 | 9.65 | 10.66 | 10.66 | pitched | 1568 (building, 9.84) | 0.82 | -0.19 | -0.82 | 0.12 | ok |
| 234521_906520 | 2011 | 161.2 | 2904 | 9.17 | 9.76 | 10.01 | 10.47 | 11.15 | pitched | 1641 (building, 9.76) | 0.71 | 0.25 | -0.00 | -0.40 | ok |
| 234459_906325 | 2011 | 47.8 | 792 | 5.84 | 3.34 | 3.61 | 3.71 | 3.71 | pitched | 1654 (out building, 3.85) | -0.14 | -0.24 | -0.51 | 0.05 | ok |
| 234465_906458 | 2011 | 155.9 | 2847 | 10.09 | 11.38 | 11.67 | 11.73 | 12.32 | pitched | 1630 (building, 11.45) | 0.28 | 0.22 | -0.07 | -0.29 | ok |
| 234430_906334 | 2011 | 154.7 | 2974 | 5.05 | 10.97 | 11.16 | 11.21 | 11.78 | pitched | 1616 (building, 11.16) | 0.05 | -0.00 | -0.19 | -0.16 | ok |
| 234461_906277 | 2011 | 28.5 | 182 | 4.74 | 2.81 | 2.89 | 3.01 | 10.29 | unknown | 1610 (out building, 3.31) | -0.30 | -0.42 | -0.50 | 0.30 | ok; non-building returns over 20 percent; return above roof |
| 234432_906320 | 2011 | 132.4 | 2428 | 5.08 | 11.08 | 11.24 | 11.31 | 12.06 | pitched | 1614 (building, 11.58) | -0.27 | -0.34 | -0.50 | 0.19 | ok |
| 234493_906465 | 2011 | 60.4 | 993 | 9.38 | 4.39 | 4.74 | 4.80 | 12.00 | pitched | 1647 (out building, 4.78) | 0.02 | -0.04 | -0.39 | -0.08 | ok; return above roof |
| 234491_906450 | 2011 | 44.1 | 0 | 9.42 |  |  |  | 4.96 | unknown | 1673 (out building, 5.14) |  |  |  | 0.08 | few building points; non-building returns over 20 percent |
| 234497_906521 | 2016-05-11 | 35.7 | 0 | 9.69 |  |  |  | 4.24 | unknown | 1636 (out building, 4.35) |  |  |  | 0.05 | few building points; non-building returns over 20 percent |
| 234482_906469 | 2016-05-11 | 73.0 | 1231 | 9.54 | 3.97 | 4.10 | 4.12 | 13.17 | unknown | 1646 (out building, 4.05) | 0.07 | 0.05 | -0.08 | -0.19 | ok; return above roof |
| 234484_906475 | 2016-05-11 | 30.3 | 565 | 9.76 | 10.37 | 11.76 | 11.95 | 15.87 | pitched | 1645 (out building, 3.69) | 8.26 | 8.07 | 6.68 | -0.04 | ok; non-building returns over 20 percent; return above roof |
| 234502_906515 | 2016-05-11 | 39.3 | 0 | 9.57 |  |  |  | 9.12 | unknown | 1637 (out building, 3.85) |  |  |  | 0.08 | few building points; non-building returns over 20 percent |

#### wellington-fellsway-middlesex: City-only outlines (8)

| City FID (type) | Area m² | Building points | Ground | p90 | p99 | Building max | Any class max | Roof | City HEIGHT | Building max − City | p99 − City | Ground − City | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | ---: | --- |
| 1615 (out building) | 1.6 | 28 | 5.27 | 6.75 | 6.79 | 6.80 | 6.80 | unknown | 1.39 | 5.41 | 5.40 | 0.03 | ok; not shrunk |
| 1635 (out building) | 44.9 | 0 | 9.60 |  |  |  | 3.58 | unknown | 3.85 |  |  | 0.06 | few building points; non-building returns over 20 percent |
| 1640 (out building) | 8.5 | 0 | 9.29 |  |  |  | 2.12 | unknown | 2.85 |  |  | 0.11 | few building points; not shrunk; non-building returns over 20 percent |
| 1644 (out building) | 41.4 | 619 | 9.72 | 3.64 | 3.86 | 7.01 | 7.01 | unknown | 3.96 | 3.06 | -0.10 | -0.06 | ok |
| 1649 (out building) | 2.7 | 0 | 10.39 |  |  |  | 6.02 | unknown | 3.18 |  |  | 0.10 | few building points; not shrunk; non-building returns over 20 percent |
| 1655 (out building) | 4.6 | 0 | 6.00 |  |  |  | 2.39 | unknown | 2.56 |  |  | 0.05 | few building points; not shrunk; non-building returns over 20 percent |
| 1668 (out building) | 2.6 | 35 | 9.74 | 7.41 | 7.55 | 7.57 | 7.57 | unknown | 2.05 | 5.52 | 5.50 | 0.03 | ok; not shrunk; non-building returns over 20 percent |
| 28851 (building) | 70.9 | 1240 | 4.31 | 6.17 | 6.28 | 6.83 | 10.97 | pitched | 11.68 | -4.84 | -5.39 | 0.41 | ok; return above roof |

## Per-building tables: gate 2

From `data/medford/lidar-gate2.csv`. Heights in metres above ground. The published height is the 99th percentile of building-class returns after the block's registration shift. City `HEIGHT` is converted from US survey feet. Differences are LiDAR minus City.

#### west-medford-square: MassGIS outlines (47)

| Outline | Outline date | Area m² | Building points | Ground | Published height (p99) | p90 | Building max | Roof | City FID (type, HEIGHT) | Published − City | Ground − City | Status and flags |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | --- |
| 230316_907943 | 2011 | 146.4 | 1347 | 5.49 | 12.63 | 12.18 | 12.69 | pitched | 9326 (building, 12.66) | -0.03 | -0.15 | ok |
| 230216_907983 | 2011 | 115.1 | 1821 | 6.27 | 10.96 | 10.31 | 11.17 | unknown | 9848 (building, 10.47) | 0.49 | -0.12 | ok |
| 230249_907997 | 2011 | 120.3 | 1773 | 6.29 | 8.13 | 8.03 | 8.21 | pitched | 9851 (building, 8.35) | -0.21 | 0.01 | ok |
| 229997_907853 | 2011 | 141.0 | 2034 | 6.99 | 11.30 | 10.62 | 11.39 | pitched | 8832 (building, 11.52) | -0.21 | -0.09 | ok |
| 230238_907995 | 2011 | 127.9 | 1995 | 6.20 | 11.32 | 11.17 | 11.43 | pitched | 9852 (building, 11.41) | -0.09 | -0.09 | ok |
| 230260_908004 | 2011 | 146.2 | 2485 | 5.90 | 11.38 | 11.17 | 11.45 | pitched | 9849 (building, 11.38) | 0.00 | -0.18 | ok |
| 230025_907832 | 2011 | 251.0 | 4297 | 6.94 | 11.21 | 10.35 | 11.44 | pitched | 8834 (building, 11.60) | -0.39 | -0.04 | ok; return above roof |
| 230287_908012 | 2011 | 114.9 | 1853 | 5.36 | 10.89 | 10.47 | 11.88 | pitched | 10373 (building, 10.96) | -0.07 | -0.07 | ok |
| 229980_907939 | 2011 | 175.0 | 2038 | 8.54 | 11.58 | 9.96 | 12.74 | pitched | 9324 (building, 11.57) | 0.01 | -0.18 | ok |
| 230085_907909 | 2011 | 1944.1 | 35027 | 7.59 | 14.94 | 11.85 | 17.97 | pitched | 29334 (building, 15.56) | -0.62 | -0.11 | ok; return above roof |
| 229946_907890 | 2011 | 172.4 | 2462 | 7.38 | 11.30 | 10.53 | 11.54 | pitched | 9314 (building, 11.67) | -0.36 | -0.21 | ok |
| 229962_907945 | 2011 | 133.0 | 1616 | 8.51 | 10.22 | 9.30 | 11.18 | pitched | 9322 (building, 11.62) | -1.40 | -0.16 | ok |
| 229951_907911 | 2011 | 37.7 | 0 | 8.22 |  |  |  | unknown | 9299 (out building, 4.93) |  | 0.03 | few building points; non-building returns over 20 percent; small outline |
| 229984_907861 | 2011 | 132.7 | 1602 | 7.13 | 11.62 | 11.32 | 11.80 | pitched | 8833 (building, 12.09) | -0.47 | 0.13 | ok; return above roof |
| 230083_907806 | 2011 | 139.5 | 1608 | 6.67 | 11.21 | 10.81 | 11.67 | pitched | 8383 (building, 11.44) | -0.23 | -0.03 | ok; return above roof |
| 229964_907922 | 2011 | 105.2 | 1185 | 8.74 | 8.14 | 7.57 | 8.72 | pitched | 9321 (building, 11.01) | -2.87 | 0.10 | ok; return above roof |
| 230056_907824 | 2011 | 453.5 | 1700 | 6.81 | 10.19 | 10.09 | 10.28 | flat | 29307 (building, 10.27) | -0.08 | -0.03 | ok; return above roof |
| 230307_907965 | 2011 | 155.1 | 2015 | 5.50 | 10.23 | 10.01 | 10.52 | pitched | 9845 (building, 10.28) | -0.05 | -0.11 | ok |
| 229981_907914 | 2011 | 97.9 | 1101 | 8.54 | 8.40 | 8.08 | 8.50 | pitched | 9304 (out building, 8.67) | -0.27 | 0.04 | ok; return above roof |
| 230274_908008 | 2011 | 154.6 | 2700 | 5.56 | 11.56 | 11.36 | 12.24 | pitched | 10372 (building, 11.63) | -0.07 | -0.19 | ok |
| 229910_907918 | 2011 | 116.9 | 1127 | 8.11 | 10.56 | 9.55 | 11.67 | pitched | 9318 (building, 11.05) | -0.48 | -0.14 | ok |
| 230156_907903 | 2011 | 113.0 | 872 | 7.05 | 5.08 | 4.00 | 5.16 | flat | 9313 (building, 5.01) | 0.07 | -0.18 | ok; non-building returns over 20 percent; return above roof |
| 229926_907942 | 2011 | 129.9 | 1616 | 8.68 | 8.75 | 8.57 | 8.82 | pitched | 9320 (building, 8.77) | -0.02 | -0.21 | ok; return above roof |
| 229972_907870 | 2011 | 144.5 | 2332 | 7.07 | 11.03 | 10.30 | 11.12 | pitched | 8835 (building, 11.23) | -0.21 | -0.15 | ok |
| 230074_907792 | 2011 | 219.3 | 2882 | 6.66 | 11.33 | 10.45 | 11.54 | pitched | 8384 (building, 11.62) | -0.29 | -0.13 | ok |
| 230113_907850 | 2011 | 881.7 | 5233 | 6.83 | 11.68 | 10.96 | 12.21 | flat | 8829 (building, 12.61) | -0.93 | -0.08 | ok |
| 229914_907936 | 2011 | 168.0 | 1817 | 8.71 | 11.15 | 10.66 | 11.30 | pitched | 9319 (building, 11.18) | -0.03 | -0.24 | ok |
| 230013_907913 | 2011 | 956.6 | 9775 | 8.40 | 13.40 | 10.88 | 14.24 | flat | 9330 (building, 12.61) | 0.79 | -0.10 | ok |
| 230298_907976 | 2011 | 126.3 | 1652 | 5.63 | 10.49 | 9.95 | 10.77 | pitched | 9846 (building, 10.76) | -0.26 | -0.04 | ok; return above roof |
| 229921_907906 | 2011 | 123.0 | 1448 | 7.63 | 10.70 | 10.12 | 11.84 | pitched | 9316 (building, 10.86) | -0.16 | -0.18 | ok |
| 230093_907820 | 2011 | 131.2 | 1849 | 6.82 | 11.34 | 10.92 | 11.42 | pitched | 8382 (building, 11.44) | -0.10 | -0.12 | ok |
| 229979_907895 | 2011 | 48.3 | 663 | 7.92 | 3.76 | 3.65 | 3.87 | pitched | 9302 (out building, 3.94) | -0.18 | -0.07 | ok; return above roof; small outline |
| 229960_907880 | 2011 | 138.5 | 2198 | 7.28 | 11.39 | 10.43 | 11.62 | pitched | 8836 (building, 11.66) | -0.27 | -0.15 | ok |
| 230285_907984 | 2011 | 33.7 | 0 | 5.83 |  |  |  | unknown | 9820 (out building, 3.88) |  | -0.02 | few building points; non-building returns over 20 percent; small outline |
| 230296_907995 | 2011 | 126.3 | 1799 | 5.32 | 9.41 | 8.75 | 9.75 | pitched | 9847 (building, 9.75) | -0.34 | -0.03 | ok |
| 230274_907968 | 2011 | 266.0 | 4016 | 6.29 | 7.36 | 6.56 | 7.44 | flat | 9844 (building, 7.55) | -0.19 | -0.01 | ok |
| 230047_907903 | 2011 | 1158.3 | 4914 | 7.86 | 12.39 | 11.05 | 14.59 | flat | 29329 (building, 11.10) | 1.29 | -0.14 | ok; large flat roof |
| 230227_907990 | 2011 | 122.4 | 1977 | 6.33 | 12.93 | 12.62 | 13.54 | pitched | 9853 (building, 12.87) | 0.06 | -0.19 | ok |
| 229935_907899 | 2011 | 166.9 | 2584 | 7.52 | 11.37 | 10.61 | 11.64 | pitched | 9315 (building, 11.85) | -0.48 | -0.09 | ok |
| 230079_907821 | 2016-05-11 | 22.3 | 183 | 6.78 | 3.04 | 2.98 | 3.08 | unknown | no match |  |  | ok; non-building returns over 20 percent; return above roof; no City reference; outline after 2011; small outline |
| 229945_907945 | 2016-05-11 | 239.2 | 3758 | 8.58 | 10.47 | 9.85 | 12.17 | pitched | 9834 (building, 10.60) | -0.13 | -0.16 | ok; non-building returns over 20 percent; return above roof; outline after 2011 |
| 229948_907926 | 2016-05-11 | 21.3 | 0 | 8.66 |  |  |  | unknown | 9301 (out building, 4.46) |  | -0.01 | few building points; non-building returns over 20 percent; outline after 2011; small outline |
| 230260_907938 | 2016-05-11 | 599.3 | 5648 | 6.39 | 17.07 | 16.29 | 18.08 | pitched | 9325 (building, 17.81) | -0.74 | -0.15 | ok; outline after 2011 |
| 230290_907934 | 2016-05-11 | 1007.2 | 8992 | 5.80 | 12.74 | 10.74 | 13.20 | flat | no match |  |  | ok; return above roof; no City reference; outline after 2011; large flat roof |
| 230222_907975 | 2016-05-11 | 38.7 | 174 | 6.28 | 5.58 | 4.25 | 5.91 | unknown | 9818 (out building, 4.52) | 1.06 | -0.15 | ok; non-building returns over 20 percent; outline after 2011; small outline |
| 230066_907807 | 2016-05-11 | 47.6 | 587 | 6.71 | 3.80 | 3.73 | 3.88 | pitched | 8386 (out building, 4.17) | -0.37 | 0.09 | ok; non-building returns over 20 percent; return above roof; outline after 2011; small outline |
| 230236_907964 | 2016-05-11 | 187.6 | 2352 | 6.57 | 9.66 | 6.48 | 10.47 | pitched | no match |  |  | ok; return above roof; no City reference; outline after 2011 |

#### west-medford-square: City-only outlines (19)

| City FID (type) | Area m² | Building points | Ground | p99 | p90 | Building max | Roof | City HEIGHT | p99 − City | Ground − City | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | --- |
| 8365 (out building) | 21.3 | 0 | 7.02 |  |  |  | unknown | 2.96 |  | 0.03 | few building points; non-building returns over 20 percent |
| 8366 (out building) | 18.3 | 168 | 6.82 | 3.00 | 2.95 | 3.04 | unknown | 3.26 | -0.26 | 0.01 | ok; return above roof |
| 8367 (out building) | 20.1 | 215 | 6.73 | 2.73 | 2.69 | 2.76 | unknown | 2.77 | -0.04 | -0.11 | ok; non-building returns over 20 percent; return above roof |
| 8830 (out building) | 9.1 | 0 | 7.16 |  |  |  | unknown | 3.23 |  | -0.48 | few building points; not shrunk; non-building returns over 20 percent |
| 8831 (out building) | 7.2 | 0 | 7.54 |  |  |  | unknown | 3.56 |  | -0.07 | few building points; not shrunk; non-building returns over 20 percent |
| 9300 (out building) | 3.3 | 0 | 7.67 |  |  |  | unknown | 2.19 |  | -0.14 | few building points; not shrunk; non-building returns over 20 percent |
| 9303 (out building) | 2.8 | 0 | 8.11 |  |  |  | unknown | 0.84 |  | -0.07 | few building points; not shrunk; non-building returns over 20 percent |
| 9317 (out building) | 6.1 | 0 | 8.11 |  |  |  | unknown | 2.73 |  | 0.16 | few building points; not shrunk; non-building returns over 20 percent |
| 9328 (out building) | 53.8 | 651 | 8.69 | 4.17 | 3.85 | 4.27 | pitched | 3.37 | 0.80 | -0.04 | ok; return above roof |
| 9329 (out building) | 13.3 | 0 | 8.58 |  |  |  | unknown | 3.41 |  | -0.02 | few building points; non-building returns over 20 percent |
| 9819 (out building) | 5.7 | 0 | 5.72 |  |  |  | unknown | 2.44 |  | -0.08 | few building points; not shrunk; non-building returns over 20 percent |
| 9843 (building) | 231.3 | 598 | 6.53 | 5.94 | 5.85 | 6.01 | pitched | 4.44 | 1.50 | 0.02 | ok; non-building returns over 20 percent; return above roof |
| 9850 (out building) | 4.6 | 0 | 5.63 |  |  |  | unknown | 2.57 |  | -0.17 | few building points; not shrunk; non-building returns over 20 percent |
| 29308 (building) | 157.4 | 754 | 6.75 | 10.26 | 10.19 | 10.34 | flat | 10.27 | -0.01 | -0.09 | ok |
| 29330 (building) | 403.7 | 1883 | 7.82 | 11.05 | 7.96 | 11.15 | flat | 11.10 | -0.05 | -0.17 | ok |
| 29331 (building) | 173.6 | 831 | 7.92 | 8.34 | 7.82 | 11.05 | flat | 11.10 | -2.76 | -0.07 | ok |
| 29332 (building) | 539.1 | 4626 | 5.68 | 5.09 | 4.37 | 11.34 | flat | 13.12 | -8.03 | -0.44 | ok |
| 29333 (building) | 508.8 | 4180 | 6.16 | 12.57 | 10.60 | 12.84 | flat | 13.12 | -0.55 | 0.04 | ok; return above roof |
| 29335 (building) | 938.0 | 16394 | 7.57 | 16.93 | 10.52 | 17.99 | pitched | 15.56 | 1.37 | -0.13 | ok; return above roof |

#### mystic-avenue-parkway: MassGIS outlines (18)

| Outline | Outline date | Area m² | Building points | Ground | Published height (p99) | p90 | Building max | Roof | City FID (type, HEIGHT) | Published − City | Ground − City | Status and flags |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | --- |
| 232421_906863 | 2011 | 851.7 | 6282 | 3.23 | 6.88 | 5.89 | 7.04 | flat | 24049 (building, 6.05) | 0.83 | -0.09 | ok |
| 232623_906517 | 2011 | 587.9 | 10375 | 2.79 | 6.36 | 6.20 | 6.78 | flat | 22951 (building, 6.51) | -0.15 | 0.09 | ok |
| 232713_906392 | 2011 | 420.7 | 1166 | 2.76 | 5.64 | 5.54 | 5.69 | flat | 22452 (building, 5.42) | 0.22 | -0.23 | ok; return above roof |
| 232652_906480 | 2011 | 1371.5 | 11422 | 2.80 | 5.73 | 5.49 | 6.61 | flat | 23028 (building, 5.36) | 0.37 | -0.02 | ok; large flat roof |
| 232529_906688 | 2011 | 1227.1 | 5111 | 2.61 | 7.84 | 6.16 | 9.69 | flat | 23541 (building, 6.21) | 1.64 | 0.08 | ok; large flat roof |
| 232677_906433 | 2011 | 211.9 | 1550 | 3.53 | 6.73 | 5.81 | 6.79 | flat | 22454 (building, 5.14) | 1.59 | -0.26 | ok |
| 232471_906763 | 2011 | 1768.2 | 31331 | 3.16 | 8.16 | 7.25 | 9.06 | unknown | 23527 (building, 7.15) | 1.01 | 0.00 | ok; return above roof |
| 232439_906804 | 2011 | 2715.3 | 48021 | 3.32 | 7.06 | 6.32 | 7.67 | flat | 24048 (building, 7.04) | 0.02 | 0.01 | ok; large flat roof |
| 232609_906548 | 2011 | 556.6 | 2293 | 2.90 | 6.48 | 5.90 | 6.60 | flat | 22950 (building, 5.48) | 1.00 | 0.04 | ok |
| 232700_906409 | 2011 | 501.4 | 5547 | 2.92 | 8.18 | 6.76 | 8.61 | flat | 22453 (building, 10.36) | -2.17 | -0.14 | ok |
| 232550_906661 | 2011 | 1814.2 | 12547 | 2.66 | 8.63 | 8.38 | 9.73 | flat | 23543 (building, 8.62) | 0.01 | 0.18 | ok; large flat roof |
| 232602_906656 | 2011 | 161.6 | 2737 | 2.78 | 10.77 | 10.49 | 10.83 | pitched | 23544 (building, 10.94) | -0.17 | 0.02 | ok |
| 232728_906369 | 2011 | 572.0 | 5557 | 2.68 | 4.81 | 4.15 | 5.69 | flat | 22451 (building, 4.12) | 0.69 | 0.03 | ok; return above roof |
| 232577_906573 | 2011 | 322.8 | 4164 | 2.91 | 6.32 | 6.19 | 6.39 | flat | 22949 (building, 6.00) | 0.32 | -0.02 | ok |
| 232483_906882 | 2021-04 | 688.9 | 11534 | 3.25 | 7.23 | 7.07 | 7.37 | flat | no match |  |  | ok; no City reference; outline after 2011 |
| 232446_906929 | 2021-04 | 313.1 | 5358 | 3.09 | 7.80 | 7.61 | 7.83 | unknown | no match |  |  | ok; no City reference; outline after 2011 |
| 232459_906940 | 2021-04 | 371.1 | 6434 | 3.06 | 7.84 | 7.66 | 7.88 | unknown | no match |  |  | ok; no City reference; outline after 2011 |
| 232543_906729 | 2025-04 | 1753.4 | 0 | 3.31 |  |  |  | unknown | no match |  |  | few building points; non-building returns over 20 percent; no City reference; outline after 2011; outline after flight |

#### mystic-avenue-parkway: City-only outlines (12)

| City FID (type) | Area m² | Building points | Ground | p99 | p90 | Building max | Roof | City HEIGHT | p99 − City | Ground − City | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | --- |
| 22455 (out building) | 2.9 | 1 | 2.63 |  |  | 2.23 | unknown | 1.62 |  | -0.09 | few building points; not shrunk; non-building returns over 20 percent |
| 23026 (out building) | 8.2 | 81 | 2.81 | 3.24 | 3.22 | 3.25 | unknown | 3.28 | -0.04 | -0.07 | ok; not shrunk |
| 23027 (out building) | 10.4 | 78 | 2.89 | 2.20 | 2.18 | 2.30 | unknown | 2.26 | -0.05 | -0.05 | ok |
| 23029 (out building) | 3.8 | 0 | 2.79 |  |  |  | unknown | 1.25 |  | -0.03 | few building points; not shrunk; non-building returns over 20 percent |
| 23030 (out building) | 3.8 | 0 | 2.76 |  |  |  | unknown | 1.67 |  | -0.02 | few building points; not shrunk; non-building returns over 20 percent |
| 23538 (building) | 699.5 | 8051 | 3.24 | 4.88 | 4.77 | 5.38 | flat | 4.70 | 0.18 | -0.00 | ok; return above roof |
| 23539 (out building) | 62.4 | 0 | 3.35 |  |  |  | unknown | 3.80 |  | 0.12 | few building points; non-building returns over 20 percent |
| 23540 (out building) | 131.2 | 0 | 3.09 |  |  |  | unknown | 4.28 |  | 0.07 | few building points; non-building returns over 20 percent |
| 23542 (out building) | 103.5 | 0 | 3.50 |  |  |  | unknown | 3.83 |  | 0.18 | few building points; non-building returns over 20 percent |
| 24050 (out building) | 10.4 | 0 | 3.08 |  |  |  | unknown | 2.63 |  | -0.11 | few building points; non-building returns over 20 percent |
| 24054 (out building) | 13.9 | 0 | 3.17 |  |  |  | unknown | 2.58 |  | -0.15 | few building points; non-building returns over 20 percent |
| 24055 (out building) | 9.5 | 0 | 2.97 |  |  |  | unknown | 2.63 |  | -0.02 | few building points; non-building returns over 20 percent |

#### fulton-fellsway-west-navarro: MassGIS outlines (83)

| Outline | Outline date | Area m² | Building points | Ground | Published height (p99) | p90 | Building max | Roof | City FID (type, HEIGHT) | Published − City | Ground − City | Status and flags |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | --- |
| 233189_908646 | 2011 | 33.7 | 246 | 33.38 | 4.58 | 4.49 | 4.59 | pitched | 32633 (out building, 4.62) | -0.05 | -0.14 | ok; return above roof; small outline |
| 232915_908449 | 2011 | 100.4 | 835 | 9.86 | 4.78 | 4.66 | 5.32 | pitched | 31739 (building, 5.24) | -0.46 | 0.34 | ok; return above roof |
| 232955_908543 | 2011 | 355.8 | 3023 | 23.61 | 5.53 | 4.84 | 5.61 | unknown | no match |  |  | ok; return above roof; no City reference |
| 233169_908653 | 2011 | 153.8 | 1369 | 32.39 | 7.27 | 6.87 | 7.40 | pitched | 32636 (building, 8.02) | -0.75 | 0.61 | ok |
| 233154_908620 | 2011 | 161.3 | 1468 | 31.39 | 8.09 | 7.85 | 8.44 | pitched | 32638 (building, 8.36) | -0.27 | 0.12 | ok |
| 232890_908457 | 2011 | 150.6 | 1316 | 10.73 | 8.66 | 8.32 | 8.71 | pitched | 31736 (building, 8.86) | -0.20 | 0.07 | ok; return above roof |
| 232940_908528 | 2013-04 | 152.8 | 1118 | 18.83 | 10.96 | 10.50 | 11.00 | pitched | no match |  |  | ok; no City reference; outline after 2011 |
| 233095_908655 | 2011 | 139.4 | 1266 | 32.81 | 9.62 | 8.98 | 9.70 | pitched | 32646 (building, 9.74) | -0.12 | -0.10 | ok |
| 232912_908574 | 2011 | 136.4 | 1172 | 21.58 | 10.14 | 9.98 | 10.37 | pitched | 32233 (building, 9.76) | 0.38 | -0.57 | ok |
| 233009_908566 | 2011 | 133.2 | 1159 | 30.05 | 7.62 | 7.43 | 8.10 | pitched | 32135 (building, 7.54) | 0.09 | -0.31 | ok; return above roof |
| 232942_908447 | 2011 | 175.1 | 1597 | 8.91 | 9.69 | 9.39 | 9.76 | pitched | 31741 (building, 10.08) | -0.39 | 0.33 | ok |
| 232966_908518 | 2013-04 | 138.3 | 976 | 19.60 | 10.05 | 9.85 | 10.08 | pitched | no match |  |  | ok; return above roof; no City reference; outline after 2011 |
| 233136_908425 | 2011 | 104.9 | 844 | 6.47 | 4.12 | 4.09 | 4.92 | flat | 31177 (building, 4.21) | -0.09 | -0.08 | ok; return above roof |
| 233117_908648 | 2011 | 143.4 | 1269 | 32.00 | 8.72 | 8.58 | 8.78 | pitched | 32645 (building, 8.95) | -0.23 | 0.10 | ok |
| 232962_908461 | 2011 | 32.3 | 0 | 7.90 |  |  |  | unknown | 31727 (out building, 3.53) |  | -0.53 | few building points; non-building returns over 20 percent; small outline |
| 232903_908451 | 2011 | 115.2 | 1044 | 10.31 | 7.80 | 7.58 | 7.83 | pitched | 31738 (building, 8.10) | -0.30 | 0.12 | ok; return above roof |
| 232933_908563 | 2011 | 39.6 | 284 | 22.87 | 3.80 | 3.49 | 3.85 | pitched | 32238 (out building, 4.08) | -0.27 | -0.05 | ok; return above roof; small outline |
| 232958_908490 | 2013-04 | 131.7 | 1161 | 14.72 | 11.51 | 11.19 | 11.58 | pitched | no match |  |  | ok; no City reference; outline after 2011 |
| 233133_908565 | 2011 | 185.9 | 1711 | 29.57 | 8.58 | 7.98 | 8.65 | pitched | 32145 (building, 9.63) | -1.05 | 0.80 | ok |
| 233141_908451 | 2011 | 100.5 | 807 | 11.19 | 8.42 | 8.06 | 9.14 | unknown | 31678 (building, 7.97) | 0.45 | -0.60 | ok; return above roof |
| 233112_908506 | 2011 | 75.7 | 673 | 30.52 | 4.02 | 3.77 | 4.14 | flat | 31655 (building, 6.50) | -2.48 | 2.79 | ok |
| 233014_908514 | 2011 | 127.2 | 1077 | 30.13 | 7.99 | 7.74 | 8.07 | pitched | 31646 (building, 8.74) | -0.75 | 0.55 | ok |
| 233102_908581 | 2011 | 122.9 | 1076 | 30.26 | 5.74 | 5.60 | 5.81 | pitched | 32146 (building, 5.55) | 0.19 | -0.34 | ok |
| 233020_908430 | 2013-04 | 155.8 | 973 | 5.56 | 8.90 | 8.69 | 8.94 | unknown | no match |  |  | ok; no City reference; outline after 2011 |
| 233117_908622 | 2011 | 98.8 | 869 | 31.22 | 7.88 | 7.75 | 8.44 | pitched | 32643 (building, 8.05) | -0.17 | -0.02 | ok |
| 233164_908507 | 2011 | 79.3 | 678 | 19.72 | 7.83 | 7.65 | 8.69 | pitched | 31681 (building, 8.06) | -0.23 | -0.01 | ok |
| 233155_908636 | 2011 | 81.6 | 680 | 31.74 | 7.95 | 7.86 | 8.03 | pitched | 32637 (building, 8.02) | -0.07 | -0.04 | ok |
| 232944_908466 | 2011 | 50.1 | 0 | 10.27 |  |  |  | unknown | 31728 (out building, 4.68) |  | -0.06 | few building points; non-building returns over 20 percent; small outline |
| 232942_908593 | 2011 | 125.4 | 1106 | 23.63 | 8.95 | 8.29 | 9.77 | pitched | 32616 (building, 9.08) | -0.13 | -0.15 | ok |
| 233046_908506 | 2011 | 151.1 | 1317 | 33.50 | 6.02 | 5.15 | 6.20 | pitched | 31653 (building, 5.62) | 0.40 | 0.14 | ok; return above roof |
| 233141_908414 | 2011 | 55.3 | 458 | 6.04 | 5.00 | 4.87 | 5.60 | flat | 31176 (out building, 5.32) | -0.31 | -0.14 | ok; small outline |
| 233091_908507 | 2011 | 161.1 | 1413 | 31.11 | 7.78 | 7.39 | 8.15 | flat | 31654 (building, 8.34) | -0.56 | 0.92 | ok; return above roof |
| 232930_908449 | 2011 | 129.6 | 1133 | 9.30 | 9.59 | 9.01 | 9.98 | unknown | 31740 (building, 9.59) | -0.01 | -0.23 | ok |
| 232869_908519 | 2011 | 119.9 | 976 | 15.85 | 7.71 | 7.48 | 7.75 | pitched | 31732 (building, 7.54) | 0.17 | -0.33 | ok |
| 233062_908588 | 2011 | 103.1 | 919 | 33.65 | 8.28 | 7.87 | 8.31 | pitched | 32148 (building, 8.57) | -0.30 | -0.01 | ok |
| 232904_908563 | 2011 | 141.8 | 1213 | 20.84 | 10.20 | 9.92 | 10.65 | pitched | 32232 (building, 10.07) | 0.13 | -0.31 | ok |
| 233071_908604 | 2011 | 153.7 | 1429 | 33.43 | 8.60 | 8.24 | 9.15 | pitched | 32649 (building, 8.68) | -0.08 | -0.12 | ok |
| 233196_908614 | 2011 | 113.3 | 986 | 33.20 | 8.73 | 8.14 | 8.78 | pitched | 32631 (building, 9.01) | -0.28 | 0.04 | ok |
| 233107_908427 | 2011 | 120.1 | 1060 | 8.22 | 10.63 | 10.28 | 10.68 | pitched | 31181 (building, 10.75) | -0.12 | 0.01 | ok; return above roof |
| 232877_908460 | 2011 | 139.8 | 1180 | 10.31 | 9.07 | 8.70 | 9.11 | pitched | 31737 (building, 9.08) | -0.01 | -0.13 | ok; return above roof |
| 233200_908676 | 2011 | 99.9 | 863 | 34.57 | 9.65 | 9.39 | 9.69 | pitched | 33138 (building, 10.28) | -0.63 | 0.45 | ok; return above roof |
| 233130_908444 | 2011 | 85.3 | 680 | 10.48 | 5.25 | 5.07 | 6.11 | pitched | 31183 (building, 4.71) | 0.54 | -0.61 | ok; return above roof |
| 232933_908492 | 2011 | 111.3 | 968 | 14.61 | 8.69 | 8.56 | 8.71 | unknown | 31734 (building, 8.60) | 0.09 | -0.22 | ok; return above roof |
| 233026_908454 | 2013-04 | 157.3 | 1082 | 8.59 | 9.71 | 9.67 | 10.07 | flat | no match |  |  | ok; no City reference; outline after 2011 |
| 232955_908444 | 2011 | 149.3 | 1317 | 6.32 | 9.61 | 9.28 | 9.67 | pitched | 31228 (building, 9.58) | 0.03 | -0.17 | ok |
| 233083_908636 | 2011 | 100.9 | 865 | 33.20 | 6.91 | 6.81 | 6.93 | pitched | 32647 (building, 7.10) | -0.19 | 0.03 | ok |
| 232895_908548 | 2011 | 102.3 | 865 | 19.58 | 7.90 | 7.74 | 7.93 | pitched | 32235 (building, 8.25) | -0.35 | 0.17 | ok |
| 233163_908526 | 2011 | 109.1 | 898 | 24.26 | 7.63 | 7.24 | 7.67 | pitched | 32139 (building, 6.85) | 0.78 | -0.96 | ok; return above roof |
| 233049_908549 | 2011 | 83.1 | 729 | 34.56 | 8.10 | 7.94 | 8.12 | pitched | 32150 (building, 8.24) | -0.14 | -0.07 | ok |
| 232889_908480 | 2011 | 41.9 | 315 | 13.69 | 4.65 | 4.38 | 4.70 | pitched | 31730 (out building, 4.84) | -0.19 | -0.04 | ok; non-building returns over 20 percent; return above roof; small outline |
| 233200_908636 | 2011 | 105.1 | 927 | 33.54 | 9.44 | 9.13 | 10.19 | pitched | 32632 (building, 9.48) | -0.04 | -0.13 | ok; return above roof |
| 233176_908553 | 2011 | 81.7 | 682 | 30.40 | 9.66 | 9.46 | 10.23 | pitched | 32141 (building, 9.07) | 0.59 | -0.77 | ok |
| 232998_908465 | 2011 | 170.3 | 1426 | 10.49 | 10.98 | 9.45 | 11.63 | pitched | 31651 (building, 11.50) | -0.52 | -0.20 | ok |
| 232919_908534 | 2011 | 158.4 | 1370 | 20.53 | 9.24 | 8.80 | 9.68 | unknown | 32237 (building, 8.66) | 0.58 | -0.72 | ok; return above roof |
| 232926_908582 | 2011 | 149.8 | 1272 | 22.25 | 9.31 | 8.94 | 10.34 | pitched | 32234 (building, 9.38) | -0.07 | -0.15 | ok |
| 233060_908520 | 2011 | 38.5 | 292 | 33.67 | 3.81 | 3.71 | 3.82 | unknown | 31652 (out building, 3.94) | -0.13 | -0.06 | ok; return above roof; small outline |
| 233186_908586 | 2011 | 124.4 | 1137 | 33.18 | 7.76 | 7.63 | 7.78 | pitched | 32143 (building, 8.26) | -0.50 | 0.33 | ok |
| 233060_908449 | 2011 | 116.2 | 949 | 9.93 | 7.62 | 7.53 | 7.65 | unknown | 31677 (building, 7.97) | -0.35 | 0.25 | ok; return above roof |
| 233018_908541 | 2011 | 158.2 | 1462 | 32.07 | 8.23 | 7.86 | 8.27 | pitched | 32136 (building, 8.30) | -0.07 | -0.19 | ok; return above roof |
| 233080_908429 | 2011 | 141.9 | 1211 | 6.49 | 9.75 | 9.69 | 9.80 | unknown | 31179 (building, 9.22) | 0.54 | -0.55 | ok |
| 233199_908657 | 2011 | 124.9 | 1019 | 33.53 | 9.50 | 9.17 | 10.15 | pitched | 32634 (building, 9.85) | -0.35 | 0.17 | ok; non-building returns over 20 percent; return above roof |
| 233104_908603 | 2011 | 127.8 | 1132 | 31.10 | 5.49 | 5.34 | 5.55 | pitched | 32640 (building, 6.22) | -0.73 | 0.61 | ok |
| 233093_908426 | 2011 | 94.3 | 753 | 7.51 | 9.54 | 9.21 | 9.60 | pitched | 31180 (building, 9.60) | -0.06 | -0.21 | ok; return above roof |
| 232987_908562 | 2011 | 157.6 | 1432 | 27.44 | 9.29 | 8.50 | 10.07 | pitched | 32134 (building, 9.74) | -0.45 | 0.14 | ok |
| 233163_908539 | 2011 | 127.6 | 1152 | 28.45 | 6.88 | 6.65 | 7.69 | pitched | 32140 (building, 8.23) | -1.35 | 1.16 | ok; return above roof |
| 232991_908482 | 2011 | 44.4 | 0 | 12.26 |  |  |  | unknown | 31650 (out building, 3.06) |  | -0.35 | few building points; non-building returns over 20 percent; small outline |
| 233153_908602 | 2011 | 122.4 | 1044 | 31.03 | 7.56 | 7.19 | 7.77 | pitched | 32639 (building, 8.04) | -0.49 | 0.33 | ok; return above roof |
| 233181_908569 | 2011 | 158.0 | 1462 | 33.21 | 8.53 | 8.33 | 8.61 | pitched | 32142 (building, 7.94) | 0.59 | -0.70 | ok; return above roof |
| 233052_908566 | 2011 | 194.3 | 1756 | 34.39 | 8.41 | 8.10 | 9.20 | unknown | 32149 (building, 8.15) | 0.26 | -0.42 | ok; return above roof |
| 233151_908468 | 2011 | 39.1 | 294 | 14.06 | 3.08 | 3.02 | 3.20 | flat | 31679 (building, 2.84) | 0.24 | -0.20 | ok; small outline |
| 233077_908619 | 2011 | 154.5 | 1363 | 33.30 | 7.25 | 7.08 | 7.29 | pitched | 32648 (building, 7.49) | -0.24 | 0.03 | ok |
| 233047_908535 | 2011 | 76.6 | 663 | 34.09 | 7.62 | 7.37 | 7.75 | pitched | 32151 (building, 7.51) | 0.10 | -0.30 | ok |
| 232970_908440 | 2011 | 175.1 | 1583 | 6.06 | 10.58 | 10.07 | 10.67 | pitched | 31229 (building, 10.74) | -0.16 | -0.03 | ok |
| 233188_908597 | 2011 | 141.8 | 1299 | 32.98 | 8.26 | 8.03 | 8.34 | pitched | 32630 (building, 7.63) | 0.63 | -0.76 | ok |
| 233150_908581 | 2011 | 133.2 | 1205 | 30.23 | 5.33 | 5.17 | 6.07 | pitched | 32144 (building, 5.66) | -0.33 | 0.19 | ok |
| 232862_908507 | 2011 | 84.5 | 690 | 14.76 | 10.37 | 10.21 | 10.99 | pitched | 31733 (building, 10.40) | -0.04 | -0.06 | ok |
| 233120_908431 | 2011 | 54.0 | 389 | 8.52 | 6.26 | 6.13 | 6.28 | pitched | 31182 (building, 6.11) | 0.15 | -0.26 | ok; return above roof; small outline |
| 232940_908576 | 2016-05-11 | 37.8 | 0 | 22.97 |  |  |  | unknown | 32131 (out building, 3.61) |  | 0.16 | few building points; non-building returns over 20 percent; outline after 2011; small outline |
| 232963_908580 | 2016-05-11 | 117.4 | 923 | 25.25 | 9.69 | 9.46 | 9.71 | pitched | no match |  |  | ok; no City reference; outline after 2011 |
| 233132_908463 | 2016-05-11 | 73.1 | 587 | 16.42 | 4.48 | 4.35 | 5.06 | unknown | no match |  |  | ok; no City reference; outline after 2011 |
| 233140_908492 | 2019-04 | 360.0 | 3127 | 17.75 | 7.55 | 7.19 | 7.67 | pitched | no match |  |  | ok; return above roof; no City reference; outline after 2011 |
| 232915_908499 | 2023-04 | 126.5 | 874 | 14.47 | 8.66 | 8.50 | 9.63 | unknown | 31742 (building, 7.45) | 1.21 | -1.18 | ok; return above roof; outline after 2011; outline after flight |
| 232896_908506 | 2023-04 | 122.9 | 810 | 14.47 | 9.28 | 8.95 | 10.07 | pitched | 31735 (building, 9.09) | 0.19 | -0.45 | ok; outline after 2011; outline after flight |

#### fulton-fellsway-west-navarro: City-only outlines (28)

| City FID (type) | Area m² | Building points | Ground | p99 | p90 | Building max | Roof | City HEIGHT | p99 − City | Ground − City | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | --- |
| 31178 (out building) | 6.1 | 0 | 10.02 |  |  |  | unknown | 2.06 |  | -0.01 | few building points; not shrunk; non-building returns over 20 percent |
| 31647 (out building) | 9.7 | 0 | 13.66 |  |  |  | unknown | 2.62 |  | 0.66 | few building points; non-building returns over 20 percent |
| 31648 (building) | 12.2 | 0 | 12.67 |  |  |  | unknown | 5.45 |  | -0.21 | few building points; non-building returns over 20 percent |
| 31649 (out building) | 4.3 | 0 | 14.02 |  |  |  | unknown | 2.62 |  | 0.30 | few building points; not shrunk; non-building returns over 20 percent |
| 31680 (building) | 72.5 | 602 | 16.89 | 8.45 | 8.19 | 8.49 | pitched | 8.88 | -0.43 | 0.26 | ok |
| 31724 (out building) | 10.9 | 0 | 12.06 |  |  |  | unknown | 2.65 |  | 0.21 | few building points; non-building returns over 20 percent |
| 31725 (out building) | 8.9 | 0 | 11.51 |  |  |  | unknown | 2.95 |  | 0.07 | few building points; not shrunk; non-building returns over 20 percent |
| 31726 (out building) | 11.0 | 0 | 10.51 |  |  |  | unknown | 2.85 |  | 1.66 | few building points; non-building returns over 20 percent |
| 31729 (out building) | 4.4 | 0 | 13.54 |  |  |  | unknown | 2.34 |  | 0.08 | few building points; not shrunk; non-building returns over 20 percent |
| 31731 (building) | 290.6 | 0 | 12.34 |  |  |  | unknown | 8.77 |  | 0.43 | few building points; non-building returns over 20 percent |
| 32130 (building) | 110.7 | 887 | 23.03 | 4.17 | 4.14 | 4.39 | flat | 5.99 | -1.81 | -0.36 | ok; return above roof |
| 32132 (out building) | 16.5 | 0 | 24.27 |  |  |  | unknown | 2.99 |  | 0.21 | few building points; non-building returns over 20 percent |
| 32133 (building) | 87.4 | 717 | 24.96 | 9.98 | 9.81 | 10.00 | pitched | 10.00 | -0.02 | -0.20 | ok |
| 32137 (out building) | 106.8 | 577 | 28.64 | 1.72 | 1.68 | 1.98 | flat | 2.44 | -0.72 | 0.72 | below 2 m; non-building returns over 20 percent; return above roof |
| 32138 (out building) | 8.0 | 0 | 27.20 |  |  |  | unknown | 3.00 |  | -0.56 | few building points; not shrunk; non-building returns over 20 percent |
| 32147 (out building) | 12.6 | 0 | 32.23 |  |  |  | unknown | 2.89 |  | 0.12 | few building points; non-building returns over 20 percent |
| 32160 (building) | 5.1 | 0 | 24.76 |  |  |  | unknown | 2.20 |  | 0.09 | few building points; not shrunk; non-building returns over 20 percent |
| 32236 (out building) | 10.0 | 0 | 18.14 |  |  |  | unknown | 2.81 |  | -0.33 | few building points; non-building returns over 20 percent |
| 32635 (out building) | 4.6 | 0 | 33.73 |  |  |  | unknown | 2.44 |  | 0.36 | few building points; not shrunk; non-building returns over 20 percent |
| 32641 (out building) | 12.7 | 0 | 32.06 |  |  |  | unknown | 2.97 |  | -0.05 | few building points; non-building returns over 20 percent |
| 32642 (out building) | 7.4 | 0 | 32.61 |  |  |  | unknown | 3.13 |  | 0.09 | few building points; not shrunk; non-building returns over 20 percent |
| 32644 (out building) | 4.3 | 0 | 31.51 |  |  |  | unknown | 2.30 |  | -0.14 | few building points; not shrunk; non-building returns over 20 percent |
| 33139 (out building) | 7.8 | 0 | 35.33 |  |  |  | unknown | 2.28 |  | 0.19 | few building points; not shrunk; non-building returns over 20 percent |
| 37563 (out building) | 9.2 | 0 | 32.58 |  |  |  | unknown | 1.83 |  | 0.04 | few building points; not shrunk; non-building returns over 20 percent |
| 44749 (building) | 53.8 | 383 | 8.98 | 1.63 | 1.59 | 2.30 | flat | 4.21 | -2.58 | 2.43 | below 2 m; return above roof |
| 44765 (building) | 41.2 | 264 | 23.76 | 2.99 | 2.96 | 3.03 | flat | 5.99 | -3.00 | 0.37 | ok; return above roof |
| 44766 (building) | 127.8 | 1100 | 23.32 | 5.86 | 5.62 | 5.90 | pitched | 5.99 | -0.12 | -0.07 | ok; return above roof |
| 44767 (building) | 95.1 | 717 | 23.88 | 3.89 | 3.52 | 4.56 | pitched | 5.99 | -2.10 | 0.49 | ok; return above roof |

#### grove-norwich-terrier: MassGIS outlines (48)

| Outline | Outline date | Area m² | Building points | Ground | Published height (p99) | p90 | Building max | Roof | City FID (type, HEIGHT) | Published − City | Ground − City | Status and flags |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | --- |
| 229302_909314 | 2011 | 67.7 | 580 | 18.51 | 7.13 | 6.99 | 8.00 | pitched | 34893 (building, 7.24) | -0.10 | -0.14 | ok |
| 229326_909436 | 2011 | 154.8 | 1431 | 22.07 | 7.14 | 6.91 | 7.17 | pitched | 35359 (building, 7.20) | -0.05 | -0.07 | ok |
| 229408_909312 | 2011 | 89.5 | 819 | 20.14 | 7.06 | 6.87 | 7.09 | pitched | 34898 (building, 7.18) | -0.12 | -0.12 | ok; return above roof |
| 229358_909355 | 2011 | 97.5 | 750 | 19.75 | 6.97 | 6.80 | 7.56 | pitched | 35382 (building, 7.07) | -0.10 | -0.13 | ok |
| 229286_909284 | 2011 | 119.4 | 1086 | 17.85 | 7.98 | 7.57 | 8.11 | pitched | 34899 (building, 8.04) | -0.06 | -0.25 | ok; return above roof |
| 229333_909394 | 2011 | 119.4 | 971 | 21.03 | 7.15 | 6.93 | 7.23 | pitched | 35369 (building, 7.51) | -0.36 | 0.12 | ok; return above roof |
| 229380_909357 | 2011 | 122.4 | 1146 | 20.10 | 8.94 | 8.32 | 8.99 | pitched | 35381 (building, 9.01) | -0.08 | -0.20 | ok |
| 229325_909314 | 2011 | 107.3 | 946 | 19.01 | 7.46 | 7.19 | 8.10 | pitched | 34894 (building, 7.34) | 0.12 | -0.36 | ok |
| 229368_909280 | 2011 | 147.5 | 1417 | 22.13 | 5.92 | 5.74 | 6.70 | pitched | 34903 (building, 5.50) | 0.42 | -0.71 | ok |
| 229272_909386 | 2011 | 134.8 | 1160 | 17.60 | 7.53 | 7.19 | 8.07 | pitched | 35366 (building, 7.59) | -0.06 | -0.17 | ok; return above roof |
| 229263_909471 | 2011 | 111.4 | 1012 | 18.54 | 7.11 | 6.84 | 7.24 | pitched | 35347 (building, 7.07) | 0.04 | -0.15 | ok |
| 229422_909268 | 2011 | 97.3 | 899 | 22.52 | 5.83 | 5.53 | 6.42 | pitched | 34906 (building, 5.85) | -0.02 | -0.26 | ok; return above roof |
| 229306_909432 | 2011 | 65.9 | 566 | 20.71 | 7.28 | 7.08 | 7.69 | pitched | 35361 (building, 7.20) | 0.08 | -0.20 | ok |
| 229337_909355 | 2011 | 103.7 | 966 | 19.49 | 7.14 | 6.92 | 8.07 | pitched | 35383 (building, 7.13) | 0.01 | -0.23 | ok |
| 229314_909392 | 2011 | 125.0 | 1111 | 20.05 | 7.48 | 7.35 | 8.35 | pitched | 35368 (building, 7.52) | -0.04 | -0.17 | ok |
| 229416_909212 | 2011 | 88.9 | 764 | 23.18 | 8.35 | 7.46 | 8.43 | pitched | 34930 (building, 7.39) | 0.96 | -0.47 | ok |
| 229363_909434 | 2011 | 62.7 | 552 | 22.53 | 7.15 | 6.99 | 7.53 | pitched | 35357 (building, 7.21) | -0.06 | -0.09 | ok |
| 229361_909471 | 2011 | 71.9 | 626 | 22.80 | 7.03 | 6.88 | 7.08 | pitched | 35353 (building, 7.02) | 0.01 | -0.10 | ok |
| 229373_909394 | 2011 | 69.4 | 633 | 21.78 | 7.86 | 7.15 | 7.94 | pitched | 35371 (building, 8.00) | -0.14 | 0.48 | ok; return above roof |
| 229323_909471 | 2011 | 102.2 | 832 | 21.16 | 7.04 | 6.86 | 7.22 | pitched | 35351 (building, 7.08) | -0.03 | -0.13 | ok |
| 229382_909465 | 2011 | 138.1 | 1224 | 22.98 | 7.32 | 7.07 | 8.00 | pitched | 35354 (building, 7.24) | 0.08 | -0.24 | ok; return above roof |
| 229293_909392 | 2011 | 104.4 | 867 | 19.30 | 7.13 | 6.93 | 7.70 | pitched | 35367 (building, 7.26) | -0.13 | -0.05 | ok |
| 229399_909363 | 2011 | 151.5 | 1425 | 20.31 | 7.75 | 7.35 | 7.78 | pitched | 35377 (building, 7.66) | 0.08 | -0.37 | ok |
| 229275_909356 | 2011 | 130.9 | 1093 | 17.47 | 6.90 | 6.69 | 7.29 | pitched | 35364 (building, 7.11) | -0.21 | 0.01 | ok |
| 229318_909357 | 2011 | 135.1 | 1264 | 18.98 | 6.91 | 6.70 | 7.68 | pitched | 35384 (building, 7.11) | -0.20 | -0.21 | ok; return above roof |
| 229346_909282 | 2011 | 129.1 | 1106 | 20.59 | 7.71 | 7.35 | 8.42 | pitched | 34902 (building, 7.47) | 0.23 | -0.41 | ok; return above roof |
| 229305_909278 | 2011 | 67.8 | 594 | 18.52 | 7.27 | 7.10 | 8.02 | pitched | 34900 (building, 7.35) | -0.08 | -0.16 | ok |
| 229366_909314 | 2011 | 182.1 | 1853 | 19.93 | 7.24 | 6.79 | 8.19 | pitched | 34896 (building, 7.45) | -0.21 | -0.13 | ok; return above roof |
| 229345_909434 | 2011 | 111.9 | 1019 | 22.50 | 7.52 | 6.92 | 7.66 | pitched | 35358 (building, 7.13) | 0.39 | -0.15 | ok |
| 229394_909392 | 2011 | 63.7 | 583 | 21.04 | 7.97 | 7.00 | 8.00 | pitched | 35380 (building, 7.26) | 0.71 | -0.08 | ok |
| 229282_909309 | 2011 | 93.5 | 845 | 17.64 | 7.01 | 6.77 | 7.82 | pitched | 34892 (building, 7.06) | -0.06 | -0.19 | ok |
| 229295_909354 | 2011 | 109.4 | 1008 | 18.14 | 7.57 | 7.05 | 7.62 | pitched | 35385 (building, 7.26) | 0.31 | -0.04 | ok; return above roof |
| 229342_909469 | 2011 | 129.0 | 1174 | 22.16 | 6.95 | 6.60 | 7.91 | pitched | 35352 (building, 7.14) | -0.19 | 0.00 | ok |
| 229289_909432 | 2011 | 80.7 | 674 | 19.91 | 7.58 | 7.10 | 7.92 | pitched | 35362 (building, 7.29) | 0.29 | -0.12 | ok; return above roof |
| 229438_909211 | 2011 | 109.6 | 957 | 22.13 | 7.95 | 7.67 | 8.72 | pitched | 34924 (building, 7.40) | 0.55 | -0.57 | ok |
| 229355_909393 | 2011 | 97.0 | 898 | 21.52 | 7.16 | 6.91 | 7.77 | pitched | 35370 (building, 7.21) | -0.06 | 0.04 | ok; return above roof |
| 229388_909317 | 2011 | 113.9 | 1050 | 20.04 | 7.41 | 6.80 | 7.91 | pitched | 34897 (building, 7.15) | 0.26 | -0.11 | ok |
| 229286_909472 | 2011 | 89.2 | 798 | 19.56 | 7.18 | 6.94 | 7.22 | pitched | 35348 (building, 7.46) | -0.28 | 0.01 | ok |
| 229400_909219 | 2011 | 111.4 | 1023 | 24.85 | 7.21 | 6.94 | 7.70 | pitched | 34883 (building, 7.65) | -0.44 | 0.08 | ok; return above roof |
| 229346_909316 | 2011 | 108.4 | 882 | 19.69 | 7.39 | 6.72 | 7.59 | pitched | 34895 (building, 7.03) | 0.36 | -0.11 | ok |
| 229392_909268 | 2011 | 166.2 | 1629 | 24.74 | 5.46 | 5.31 | 5.60 | pitched | 34904 (building, 5.44) | 0.01 | -0.34 | ok |
| 229304_909472 | 2011 | 114.4 | 985 | 20.60 | 6.93 | 6.72 | 7.87 | pitched | 35349 (building, 6.87) | 0.06 | -0.18 | ok |
| 229330_909368 | 2016-05-11 | 15.8 | 0 | 19.28 |  |  |  | unknown | 35387 (out building, 2.86) |  | -0.04 | few building points; non-building returns over 20 percent; outline after 2011; small outline |
| 229413_909289 | 2019-04 | 149.0 | 1361 | 20.85 | 9.60 | 9.26 | 9.64 | pitched | no match |  |  | ok; no City reference; outline after 2011 |
| 229431_909244 | 2021-04 | 110.6 | 903 | 21.73 | 8.09 | 7.23 | 8.31 | pitched | 34884 (building, 8.25) | -0.16 | -0.34 | ok; return above roof; outline after 2011 |
| 229270_909438 | 2023-04 | 144.5 | 820 | 18.26 | 6.79 | 6.62 | 6.86 | pitched | 35363 (building, 6.98) | -0.19 | 0.01 | ok; non-building returns over 20 percent; return above roof; outline after 2011; outline after flight |
| 229386_909439 | 2023-04 | 174.7 | 1127 | 22.03 | 7.19 | 6.90 | 7.52 | pitched | 35355 (building, 7.24) | -0.05 | -0.10 | ok; outline after 2011; outline after flight |
| 229324_909279 | 2025-04 | 161.1 | 1372 | 19.11 | 7.07 | 6.87 | 7.29 | pitched | no match |  |  | ok; no City reference; outline after 2011; outline after flight |

#### grove-norwich-terrier: City-only outlines (20)

| City FID (type) | Area m² | Building points | Ground | p99 | p90 | Building max | Roof | City HEIGHT | p99 − City | Ground − City | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | --- |
| 34885 (out building) | 5.9 | 0 | 24.96 |  |  |  | unknown | 2.55 |  | 0.06 | few building points; not shrunk; non-building returns over 20 percent |
| 34886 (out building) | 5.2 | 0 | 22.24 |  |  |  | unknown | 2.25 |  | 0.12 | few building points; not shrunk; non-building returns over 20 percent |
| 34901 (building) | 80.9 | 711 | 18.94 | 7.25 | 7.10 | 7.46 | pitched | 7.42 | -0.17 | -0.14 | ok |
| 34905 (building) | 94.3 | 805 | 20.75 | 9.71 | 9.50 | 9.74 | pitched | 7.08 | 2.63 | -0.73 | ok |
| 34926 (out building) | 7.1 | 0 | 19.37 |  |  |  | unknown | 2.54 |  | -0.09 | few building points; not shrunk; non-building returns over 20 percent |
| 34927 (out building) | 9.9 | 0 | 20.01 |  |  |  | unknown | 2.38 |  | -0.15 | few building points; non-building returns over 20 percent |
| 34929 (out building) | 11.0 | 0 | 17.95 |  |  |  | unknown | 3.22 |  | -0.12 | few building points; non-building returns over 20 percent |
| 35350 (out building) | 12.3 | 0 | 20.87 |  |  |  | unknown | 2.87 |  | -0.03 | few building points; non-building returns over 20 percent |
| 35356 (out building) | 13.9 | 0 | 22.49 |  |  |  | unknown | 3.80 |  | -0.18 | few building points |
| 35360 (out building) | 5.3 | 0 | 22.37 |  |  |  | unknown | 2.57 |  | 0.04 | few building points; not shrunk; non-building returns over 20 percent |
| 35365 (out building) | 8.7 | 0 | 17.52 |  |  |  | unknown | 2.62 |  | -0.22 | few building points; not shrunk; non-building returns over 20 percent |
| 35372 (out building) | 2.9 | 0 | 22.04 |  |  |  | unknown | 2.34 |  | -0.05 | few building points; not shrunk; non-building returns over 20 percent |
| 35373 (out building) | 4.7 | 0 | 22.85 |  |  |  | unknown | 2.71 |  | -0.08 | few building points; not shrunk; non-building returns over 20 percent |
| 35374 (out building) | 6.7 | 0 | 19.17 |  |  |  | unknown | 2.56 |  | -0.03 | few building points; not shrunk; non-building returns over 20 percent |
| 35375 (out building) | 8.7 | 0 | 18.82 |  |  |  | unknown | 2.93 |  | -0.04 | few building points; not shrunk; non-building returns over 20 percent |
| 35376 (out building) | 5.0 | 0 | 20.12 |  |  |  | unknown | 2.37 |  | -0.05 | few building points; not shrunk; non-building returns over 20 percent |
| 35378 (out building) | 9.9 | 0 | 20.23 |  |  |  | unknown | 2.71 |  | -0.00 | few building points; non-building returns over 20 percent |
| 35379 (out building) | 6.9 | 39 | 20.83 | 2.79 | 2.75 | 2.79 | unknown | 2.04 | 0.75 | -0.21 | ok; not shrunk; non-building returns over 20 percent; return above roof |
| 35386 (out building) | 7.2 | 0 | 20.12 |  |  |  | unknown | 3.04 |  | -0.03 | few building points; not shrunk; non-building returns over 20 percent |
| 44750 (building) | 62.6 | 542 | 17.45 | 7.68 | 7.51 | 7.70 | pitched | 7.59 | 0.09 | -0.32 | ok |

#### south-medford-main-marion: MassGIS outlines (76)

| Outline | Outline date | Area m² | Building points | Ground | Published height (p99) | p90 | Building max | Roof | City FID (type, HEIGHT) | Published − City | Ground − City | Status and flags |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- | ---: | ---: | --- |
| 232053_905894 | 2011 | 139.1 | 1334 | 7.51 | 10.97 | 10.92 | 11.61 | flat | 21073 (building, 11.03) | -0.07 | -0.06 | ok; return above roof |
| 232272_906019 | 2011 | 148.1 | 989 | 7.78 | 10.71 | 10.59 | 11.66 | flat | 21150 (building, 10.73) | -0.02 | -0.04 | ok; return above roof |
| 232253_906012 | 2011 | 102.0 | 1023 | 8.00 | 9.87 | 9.54 | 9.93 | pitched | 21148 (building, 9.93) | -0.06 | -0.22 | ok; return above roof |
| 232016_905874 | 2011 | 198.3 | 1951 | 7.68 | 10.33 | 10.05 | 11.17 | pitched | 21076 (building, 10.45) | -0.12 | -0.11 | ok |
| 232135_905884 | 2011 | 143.1 | 1337 | 6.74 | 6.26 | 6.06 | 6.29 | pitched | 21110 (building, 6.61) | -0.35 | 0.34 | ok |
| 232041_905829 | 2011 | 128.9 | 1218 | 6.69 | 10.33 | 10.21 | 10.41 | pitched | 1190 (building, 10.69) | -0.36 | 0.04 | ok; return above roof |
| 232288_906033 | 2011 | 159.2 | 1557 | 6.78 | 10.84 | 10.77 | 10.86 | flat | 21151 (building, 10.57) | 0.27 | -0.37 | ok; return above roof |
| 232125_905875 | 2011 | 92.0 | 889 | 6.67 | 10.33 | 10.13 | 10.38 | pitched | 21087 (building, 10.43) | -0.10 | -0.17 | ok |
| 232168_905917 | 2011 | 15.3 | 0 | 6.60 |  |  |  | unknown | no match |  |  | few building points; non-building returns over 20 percent; no City reference; small outline |
| 231963_905855 | 2011 | 132.0 | 1140 | 7.79 | 9.42 | 9.25 | 10.15 | pitched | 1515 (building, 9.54) | -0.12 | -0.10 | ok |
| 232199_905929 | 2011 | 22.5 | 157 | 6.63 | 5.13 | 5.04 | 5.17 | unknown | no match |  |  | ok; no City reference; small outline |
| 232304_905975 | 2011 | 162.8 | 1497 | 7.53 | 8.14 | 7.88 | 8.22 | unknown | 21048 (building, 8.33) | -0.19 | -0.11 | ok; return above roof |
| 232187_905944 | 2011 | 112.2 | 1010 | 7.61 | 7.74 | 7.43 | 7.88 | pitched | 21058 (out building, 7.91) | -0.17 | -0.14 | ok; return above roof |
| 232026_905822 | 2011 | 135.3 | 1246 | 6.71 | 10.21 | 9.86 | 10.53 | pitched | 1183 (building, 10.47) | -0.25 | -0.04 | ok; return above roof |
| 232293_906009 | 2011 | 337.9 | 3403 | 7.49 | 10.31 | 9.32 | 10.55 | pitched | 21042 (building, 11.00) | -0.69 | 0.25 | ok |
| 232152_905949 | 2011 | 140.2 | 1472 | 8.12 | 9.87 | 9.76 | 11.77 | pitched | 21066 (building, 10.23) | -0.36 | 0.03 | ok |
| 231989_905801 | 2011 | 101.7 | 893 | 7.34 | 10.49 | 10.14 | 10.55 | pitched | 1180 (building, 10.85) | -0.36 | -0.05 | ok |
| 232123_905933 | 2011 | 125.2 | 1063 | 7.92 | 10.89 | 10.62 | 10.98 | flat | 21068 (building, 10.45) | 0.45 | 0.05 | ok; return above roof |
| 231990_905861 | 2011 | 137.9 | 1255 | 7.58 | 10.30 | 9.98 | 10.34 | pitched | 21511 (building, 10.50) | -0.20 | -0.08 | ok |
| 231977_905862 | 2011 | 39.6 | 327 | 7.70 | 3.91 | 3.82 | 3.93 | unknown | 1514 (out building, 3.75) | 0.16 | -0.10 | ok; small outline |
| 232001_905833 | 2011 | 68.7 | 594 | 7.49 | 4.69 | 4.59 | 4.72 | pitched | 1177 (out building, 5.00) | -0.30 | -0.01 | ok |
| 232102_905898 | 2011 | 55.8 | 392 | 7.54 | 4.32 | 4.05 | 4.42 | pitched | 21084 (out building, 4.63) | -0.31 | -0.02 | ok; non-building returns over 20 percent; return above roof; small outline |
| 231970_905845 | 2011 | 132.1 | 1151 | 7.76 | 9.73 | 9.35 | 10.00 | pitched | 1173 (building, 10.07) | -0.34 | 0.03 | ok |
| 232266_906010 | 2011 | 21.7 | 0 | 7.97 |  |  |  | unknown | 21149 (out building, 2.93) |  | 0.01 | few building points; non-building returns over 20 percent; small outline |
| 232041_905888 | 2011 | 131.0 | 1196 | 7.41 | 12.94 | 10.89 | 14.27 | flat | 21074 (building, 10.82) | 2.12 | -0.14 | ok; return above roof |
| 231995_905844 | 2011 | 44.1 | 364 | 7.52 | 4.17 | 4.05 | 4.21 | pitched | 1176 (out building, 4.51) | -0.33 | -0.01 | ok; small outline |
| 232143_905943 | 2011 | 115.6 | 1124 | 7.88 | 8.85 | 8.29 | 8.95 | pitched | 21067 (building, 9.29) | -0.44 | 0.02 | ok |
| 232226_905928 | 2011 | 93.2 | 851 | 6.55 | 10.17 | 9.91 | 10.75 | pitched | 21064 (building, 10.43) | -0.26 | 0.02 | ok |
| 232264_905951 | 2011 | 96.4 | 947 | 6.95 | 8.19 | 7.91 | 9.11 | pitched | 21051 (building, 8.47) | -0.28 | 0.01 | ok |
| 232088_905914 | 2011 | 104.8 | 1024 | 8.04 | 9.16 | 8.75 | 9.21 | pitched | 21071 (building, 9.30) | -0.14 | -0.11 | ok; return above roof |
| 232069_905900 | 2011 | 136.9 | 1162 | 7.61 | 11.22 | 10.75 | 12.48 | pitched | no match |  |  | ok; return above roof; no City reference |
| 232054_905838 | 2011 | 135.0 | 1272 | 6.73 | 9.67 | 9.45 | 9.73 | pitched | 1189 (building, 9.98) | -0.31 | 0.02 | ok |
| 232146_905890 | 2011 | 143.4 | 1113 | 6.63 | 10.14 | 9.92 | 11.26 | pitched | 21109 (building, 10.71) | -0.57 | 0.29 | ok; non-building returns over 20 percent |
| 232239_905946 | 2011 | 332.3 | 3522 | 6.92 | 13.76 | 13.10 | 14.04 | pitched | 21052 (building, 16.14) | -2.38 | -0.01 | ok |
| 232092_905861 | 2011 | 255.5 | 2413 | 6.62 | 10.06 | 9.49 | 10.17 | pitched | 21508 (building, 10.47) | -0.41 | 0.03 | ok |
| 232221_905966 | 2011 | 90.2 | 831 | 7.62 | 7.48 | 7.32 | 7.49 | unknown | no match |  |  | ok; return above roof; no City reference |
| 232017_905844 | 2011 | 40.6 | 331 | 6.92 | 4.06 | 3.76 | 4.12 | pitched | 1184 (out building, 4.15) | -0.09 | -0.04 | ok; return above roof; small outline |
| 232007_905814 | 2011 | 67.8 | 600 | 7.21 | 5.12 | 4.98 | 5.16 | pitched | 1181 (out building, 5.45) | -0.33 | -0.07 | ok |
| 232241_905995 | 2011 | 125.0 | 1083 | 7.90 | 8.86 | 8.19 | 9.79 | pitched | 21146 (building, 8.71) | 0.15 | -0.13 | ok; non-building returns over 20 percent; return above roof |
| 232291_905974 | 2011 | 26.9 | 0 | 7.48 |  |  |  | unknown | 21049 (out building, 3.07) |  | -0.15 | few building points; non-building returns over 20 percent; small outline |
| 232030_905881 | 2011 | 127.5 | 1194 | 7.64 | 10.66 | 10.62 | 10.71 | flat | 21075 (building, 10.83) | -0.17 | 0.08 | ok; return above roof |
| 232099_905920 | 2011 | 104.1 | 1040 | 8.04 | 12.31 | 12.04 | 13.33 | pitched | 21070 (building, 12.39) | -0.09 | -0.09 | ok |
| 232091_905891 | 2011 | 20.9 | 0 | 7.45 |  |  |  | unknown | 21082 (out building, 3.76) |  | 0.06 | few building points; non-building returns over 20 percent; small outline |
| 232202_905918 | 2011 | 107.0 | 961 | 6.39 | 9.46 | 9.35 | 10.22 | pitched | 21061 (building, 9.54) | -0.08 | -0.17 | ok |
| 232160_905929 | 2011 | 46.0 | 373 | 7.56 | 3.79 | 3.63 | 3.83 | unknown | 21107 (out building, 3.85) | -0.06 | 0.03 | ok; non-building returns over 20 percent; return above roof; small outline |
| 232066_905843 | 2011 | 158.7 | 1575 | 6.59 | 11.36 | 11.10 | 11.40 | pitched | 1188 (building, 11.60) | -0.24 | -0.04 | ok; return above roof |
| 232212_905980 | 2011 | 137.7 | 1285 | 8.14 | 10.97 | 10.46 | 11.72 | pitched | no match |  |  | ok; return above roof; no City reference |
| 232283_905958 | 2011 | 89.1 | 838 | 6.97 | 8.93 | 8.76 | 9.00 | pitched | 21050 (building, 9.03) | -0.10 | -0.18 | ok |
| 232174_905903 | 2011 | 146.4 | 1417 | 6.07 | 10.62 | 10.43 | 11.22 | pitched | 21104 (building, 10.84) | -0.22 | -0.09 | ok; return above roof |
| 232111_905870 | 2011 | 175.9 | 1667 | 6.61 | 10.58 | 10.06 | 10.75 | pitched | 21507 (building, 10.18) | 0.40 | -0.49 | ok |
| 231976_905833 | 2011 | 132.1 | 1155 | 7.70 | 9.79 | 9.41 | 10.03 | pitched | 1179 (building, 10.21) | -0.42 | -0.01 | ok |
| 232112_905925 | 2011 | 144.2 | 1448 | 8.06 | 12.35 | 10.54 | 12.42 | flat | 21069 (building, 10.47) | 1.88 | 0.10 | ok |
| 232077_905850 | 2011 | 158.7 | 1571 | 6.56 | 10.88 | 10.62 | 11.64 | pitched | 1187 (building, 11.03) | -0.15 | -0.00 | ok |
| 231988_905821 | 2011 | 234.2 | 2166 | 7.71 | 12.35 | 10.65 | 12.45 | pitched | 1178 (building, 10.93) | 1.43 | -0.11 | ok |
| 232174_905961 | 2011 | 135.3 | 1348 | 8.22 | 9.85 | 9.69 | 9.89 | pitched | 21057 (building, 10.16) | -0.31 | 0.05 | ok; return above roof |
| 232057_905865 | 2011 | 73.7 | 662 | 6.82 | 5.90 | 5.47 | 5.92 | pitched | 21509 (out building, 6.01) | -0.11 | -0.29 | ok |
| 232214_905922 | 2011 | 103.2 | 1000 | 6.58 | 9.92 | 9.68 | 10.63 | pitched | 21062 (building, 10.16) | -0.24 | 0.03 | ok |
| 232186_905966 | 2011 | 139.2 | 1365 | 8.12 | 9.93 | 9.47 | 10.02 | pitched | 21055 (building, 10.12) | -0.19 | -0.05 | ok; return above roof |
| 232299_905993 | 2011 | 169.8 | 1631 | 7.44 | 11.42 | 11.19 | 11.45 | pitched | 21047 (building, 11.74) | -0.32 | 0.12 | ok |
| 232225_905990 | 2011 | 162.1 | 1635 | 8.08 | 9.18 | 8.69 | 9.71 | pitched | 21147 (building, 9.33) | -0.15 | -0.12 | ok; return above roof |
| 231984_905849 | 2011 | 51.6 | 425 | 7.60 | 5.08 | 4.75 | 5.11 | pitched | 1174 (out building, 5.34) | -0.26 | -0.06 | ok; small outline |
| 232289_906022 | 2011 | 137.2 | 1362 | 7.77 | 9.39 | 9.11 | 10.72 | pitched | 21041 (building, 10.08) | -0.69 | 0.25 | ok |
| 232155_905897 | 2011 | 133.3 | 1331 | 6.25 | 10.56 | 10.33 | 11.30 | pitched | 21108 (building, 10.43) | 0.13 | -0.16 | ok |
| 232219_905950 | 2011 | 24.9 | 0 | 6.82 |  |  |  | unknown | 21065 (out building, 3.47) |  | -0.11 | few building points; non-building returns over 20 percent; small outline |
| 232002_905867 | 2011 | 141.9 | 1351 | 7.62 | 10.24 | 9.93 | 10.78 | pitched | 21077 (building, 10.38) | -0.14 | -0.10 | ok |
| 232071_905873 | 2016-05-11 | 35.3 | 233 | 6.70 | 4.12 | 3.92 | 4.13 | pitched | 21078 (out building, 4.25) | -0.14 | -0.14 | ok; non-building returns over 20 percent; return above roof; outline after 2011; small outline |
| 232047_905861 | 2016-05-11 | 32.7 | 231 | 7.11 | 3.40 | 2.80 | 3.67 | flat | 1510 (out building, 2.82) | 0.58 | -0.15 | ok; non-building returns over 20 percent; return above roof; outline after 2011; small outline |
| 232065_905878 | 2016-05-11 | 80.7 | 579 | 7.14 | 2.87 | 2.82 | 2.90 | flat | no match |  |  | ok; non-building returns over 20 percent; return above roof; no City reference; outline after 2011 |
| 232048_905868 | 2016-05-11 | 163.8 | 1466 | 7.18 | 3.24 | 2.94 | 3.32 | flat | 21510 (out building, 2.87) | 0.37 | -0.10 | ok; non-building returns over 20 percent; return above roof; outline after 2011 |
| 232076_905876 | 2016-05-11 | 26.0 | 0 | 6.69 |  |  |  | unknown | 21079 (out building, 3.79) |  | -0.12 | few building points; non-building returns over 20 percent; outline after 2011; small outline |
| 232260_905984 | 2016-05-11 | 39.2 | 0 | 7.71 |  |  |  | unknown | 21044 (out building, 2.36) |  | -0.03 | few building points; non-building returns over 20 percent; outline after 2011; small outline |
| 232201_905966 | 2016-05-11 | 25.4 | 0 | 7.91 |  |  |  | unknown | 21056 (out building, 4.03) |  | -0.02 | few building points; non-building returns over 20 percent; outline after 2011; small outline |
| 232271_905982 | 2016-05-11 | 50.5 | 344 | 7.54 | 4.23 | 3.98 | 4.73 | pitched | 21046 (out building, 4.43) | -0.20 | -0.06 | ok; non-building returns over 20 percent; return above roof; outline after 2011; small outline |
| 232262_905977 | 2016-05-11 | 52.8 | 378 | 7.39 | 2.88 | 2.77 | 3.12 | flat | 21045 (out building, 2.89) | -0.01 | -0.03 | ok; non-building returns over 20 percent; return above roof; outline after 2011; small outline |
| 232073_905883 | 2016-03-09 | 42.7 | 0 | 7.21 |  |  |  | unknown | 21080 (out building, 2.84) |  | -0.06 | few building points; non-building returns over 20 percent; outline after 2011; small outline |
| 232187_905917 | 2021-04 | 231.9 | 1708 | 6.66 | 9.90 | 9.67 | 10.02 | pitched | no match |  |  | ok; no City reference; outline after 2011 |

#### south-medford-main-marion: City-only outlines (21)

| City FID (type) | Area m² | Building points | Ground | p99 | p90 | Building max | Roof | City HEIGHT | p99 − City | Ground − City | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: | --- |
| 1175 (out building) | 8.7 | 49 | 7.58 | 2.47 | 2.44 | 2.47 | unknown | 2.71 | -0.24 | -0.09 | ok; not shrunk; non-building returns over 20 percent |
| 1182 (out building) | 8.1 | 0 | 6.79 |  |  |  | unknown | 2.04 |  | -0.02 | few building points; not shrunk; non-building returns over 20 percent |
| 1185 (out building) | 5.1 | 0 | 7.26 |  |  |  | unknown | 2.87 |  | 0.16 | few building points; not shrunk; non-building returns over 20 percent |
| 1186 (out building) | 8.3 | 0 | 7.06 |  |  |  | unknown | 2.10 |  | -0.09 | few building points; not shrunk; non-building returns over 20 percent |
| 21043 (out building) | 7.3 | 0 | 7.84 |  |  |  | unknown | 2.38 |  | 0.07 | few building points; not shrunk; non-building returns over 20 percent |
| 21053 (out building) | 6.9 | 0 | 7.23 |  |  |  | unknown | 1.69 |  | -0.02 | few building points; not shrunk; non-building returns over 20 percent |
| 21054 (building) | 256.5 | 2291 | 8.00 | 11.09 | 10.35 | 11.86 | pitched | 13.32 | -2.23 | -0.12 | ok; return above roof |
| 21059 (out building) | 15.0 | 83 | 7.46 | 3.59 | 3.54 | 3.62 | unknown | 3.43 | 0.16 | -0.10 | ok; return above roof |
| 21060 (out building) | 8.9 | 0 | 6.76 |  |  |  | unknown | 2.91 |  | -0.08 | few building points; not shrunk; non-building returns over 20 percent |
| 21063 (out building) | 6.1 | 0 | 6.76 |  |  |  | unknown | 2.59 |  | -0.00 | few building points; not shrunk; non-building returns over 20 percent |
| 21072 (building) | 177.3 | 1492 | 7.70 | 11.13 | 10.56 | 12.39 | pitched | 11.27 | -0.14 | -0.03 | ok; return above roof |
| 21081 (out building) | 3.6 | 0 | 7.65 |  |  |  | unknown | 2.20 |  | -0.04 | few building points; not shrunk; non-building returns over 20 percent |
| 21083 (out building) | 4.4 | 0 | 7.39 |  |  |  | unknown | 2.47 |  | 0.03 | few building points; not shrunk; non-building returns over 20 percent |
| 21085 (out building) | 7.4 | 0 | 7.57 |  |  |  | unknown | 2.09 |  | -0.03 | few building points; not shrunk; non-building returns over 20 percent |
| 21086 (out building) | 8.2 | 0 | 7.45 |  |  |  | unknown | 2.17 |  | -0.03 | few building points; not shrunk; non-building returns over 20 percent |
| 21088 (out building) | 8.8 | 73 | 7.11 | 2.95 | 2.92 | 2.95 | unknown | 2.87 | 0.08 | -0.21 | ok; not shrunk; non-building returns over 20 percent |
| 21089 (out building) | 6.8 | 71 | 6.99 | 2.63 | 2.59 | 2.64 | unknown | 2.96 | -0.32 | -0.03 | ok; not shrunk |
| 21105 (out building) | 13.5 | 0 | 6.62 |  |  |  | unknown | 3.76 |  | 0.02 | few building points; non-building returns over 20 percent |
| 21106 (out building) | 99.0 | 900 | 7.43 | 8.72 | 8.29 | 8.78 | pitched | 7.26 | 1.46 | 0.53 | ok |
| 21113 (out building) | 4.3 | 0 | 6.69 |  |  |  | unknown | 3.76 |  | -0.01 | few building points; not shrunk; non-building returns over 20 percent |
| 21114 (out building) | 33.3 | 0 | 7.32 |  |  |  | unknown | 3.00 |  | -0.05 | few building points; non-building returns over 20 percent |
