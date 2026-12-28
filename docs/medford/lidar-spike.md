# LiDAR heights spike: one Medford block

Task 5.1 of the OpenSpec change `port-to-medford`. MassGIS publishes no building heights for Medford (`docs/medford/audit/buildings.md`), so this spike tests whether the public 2021 USGS lidar point cloud can supply them. Run on 2026-12-27 (UTC). Anonymous public access only. Nothing in the atlas changed.

## Summary

- **Block.** Salem Street (south), Court Street (west), Tainter Street (north) and Park Street (east). Bounds -71.09994 to -71.09863 W, 42.42046 to 42.42259 N, 21,511 m². About 600 m east-northeast of Medford Square.
- **Data.** One USGS tile covers it: `19TCG327698`, 157,940,434 bytes, 38,984,080 points, flown 2021-03-20 and 2021-03-22 (leaf-off).
- **Buildings.** 14 MassGIS structures, all dated 2011. All 14 got a usable LiDAR result (100 percent). Four small City sheds that MassGIS lacks got none.
- **Against the City `HEIGHT` field** (13 matched outlines). The highest building-class return comes closest: absolute difference median 0.11 m, 90th percentile 0.72 m, maximum 10.00 m (one roof with a tall feature the City value leaves out). The 90th percentile of building returns runs low: median 0.32 m, 90th percentile 0.65 m, maximum 2.20 m.
- **Ground.** LiDAR ground agrees with the City's implied ground (`ELEV` minus `HEIGHT`) to a median of 0.11 m, 90th percentile 0.28 m.
- **Against OpenStreetMap.** No building in the block has a `height` tag. Six have `building:levels`. Against levels times 3 m, the 90th percentile height differs by a median of 1.57 m and a 90th percentile of 3.57 m (maximum 5.42 m). That is a weak check, because a storey is not a fixed height.
- **Roof shape.** 8 pitched, 3 flat, 3 unknown. Nothing independent was available to check these.
- **Cost.** Download 1,323 s for the one tile (about 119 KB/s from rockyweb that night). Processing 8.7 s. Citywide: 18 tiles, 2,946,645,586 bytes.

The sample is small: 14 MassGIS buildings in one block, almost all houses plus one school. The numbers show the method works here. They do not show it works across the city.

## The block and why

The block is the OpenStreetMap street face that holds the point -71.09933, 42.42155. The script rebuilds it each run by polygonizing OpenStreetMap street centrelines (`highway` primary to residential) and keeping the face that holds that point. The four bounding ways are Salem Street, Court Street, Tainter Street and Park Street.

Why this block:

- It has a mix of sizes: the Milton Fuller Roberts Elementary School (2,571 m² outline, flat roof), a mixed-use row on Salem Street, two- and three-storey houses, and sheds.
- It has the most OpenStreetMap `building:levels` tags of the candidate blocks near the Square (6 matched). The downtown block at Salem Street, Riverside Avenue and City Hall Mall had fewer.
- It sits well inside one lidar tile, so one download covers it.

It is about 600 m from the Square's centre, not in the commercial core. The core blocks have larger flat-roofed buildings that this sample under-represents.

## Sources

| Source | Path | Identity |
| --- | --- | --- |
| USGS lidar tile `19TCG327698`, project `MA_CentralEastern_2021_B21`, work unit `MA_CentralEastern_1_2021` | `sources/medford/lidar/USGS_LPC_MA_CentralEastern_2021_B21_19TCG327698.laz` (git-ignored) | SHA-256 `11800a26099cb0be03dd773a2cd02727fdadcd1d33d835f06c969e96854757a8`. Register row in `data/medford/source-dates.d/lidar.csv` |
| MassGIS Building Structures, Medford extract | `sources/medford/buildings/extract/structures_poly_176.shp` (read only) | As `docs/medford/audit/buildings.md` |
| OpenStreetMap extract | `sources/medford/streets/medford-osm-raw.json` | As `data/medford/source-dates.d/streets.csv` |
| City structure outlines, AxisGIS layer 5 snapshot | `sources/medford/city-gis/data/structures.geojson` | SHA-256 `78fe2201f7a9587c16a64d15fc3a11664bb9982e1068e5fabbf9c59dc8df4090`, retrieved 2026-12-27T04:20:50Z by the City snapshot lane. Reuse terms unconfirmed (design decision 13) |

How the tile was found: the TNM Access API products query for the block box returned one 2021 tile (and two older ones from 2013 and 2015), saved as `sources/medford/lidar/tnm_products_block.json`:

```sh
curl -sS -G 'https://tnmaccess.nationalmap.gov/api/v1/products' \
  --data-urlencode 'datasets=Lidar Point Cloud (LPC)' \
  --data-urlencode 'bbox=-71.1002,42.4204,-71.0985,42.4226' \
  --data-urlencode 'max=50' --data-urlencode 'outputFormat=JSON'
curl -sS -O https://rockyweb.usgs.gov/vdelivery/Datasets/Staged/Elevation/LPC/Projects/MA_CentralEastern_2021_B21/MA_CentralEastern_1_2021/LAZ/USGS_LPC_MA_CentralEastern_2021_B21_19TCG327698.laz
```

The first query answered HTTP 504 and a retry a few seconds later answered 200.

What the tile header says (read by the script): LAS 1.4, point format 6, 38,984,080 points, extent 327000 to 328500 E and 4698000 to 4699500 N, CRS "NAD83(2011) / UTM zone 19N + NAVD88 height - Geoid18 (m)", created 2022-06-07 by NV5 Geospatial (LasMonkey 2.6.6). Point GPS times fall on 2021-03-20 and 2021-03-22. Classes in the tile: 1 unclassified, 2 ground, 3, 4 and 5 low, medium and high vegetation, 6 building, 7 low noise, 9 water, 17 bridge deck, 18 high noise, 20 (not looked up).

Point density, which `docs/medford/audit/transit-terrain.md` left open: 17.3 points per m² over the whole tile (all returns over 2.25 km²). Inside the block box plus 15 m it is 11.2 points per m² for all returns and 10.1 for first returns. I did not look into why the block is sparser than the tile average. Flight line overlap is a likely cause, not a checked one.

## Method

Script: `medford/lidar_spike.py`. Run:

```sh
uv venv -p 3.13 ~/.venvs/medford-lidar
VIRTUAL_ENV=~/.venvs/medford-lidar uv pip install 'laspy[lazrs]==2.7.0' lazrs==0.8.2 \
    numpy==2.5.5 pyshp==3.2.0 shapely==2.2.0 pyproj==3.8.0
~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py
```

Third-party libraries, all in the virtual environment `~/.venvs/medford-lidar` outside the repository: laspy 2.7.0 with the lazrs 0.8.2 LAZ backend, numpy 2.5.5, pyshp 3.2.0, shapely 2.2.0, pyproj 3.8.0 (with certifi 2026.11.20 as a dependency). Python 3.13.13. `requirements.txt` was not changed.

Owner decision, 2026-12-27: laspy and lazrs stay out of `requirements.txt`. The LiDAR scripts keep using the separate virtual environment `~/.venvs/medford-lidar`, set up with the commands above.

Steps:

1. Reproject everything to the tile's system, EPSG 6348 (NAD83(2011) UTM 19N, metres). MassGIS is EPSG 26986 and the City snapshot and OpenStreetMap are WGS84. pyproj applies no datum shift between NAD83 and NAD83(2011) here.
2. Pick the MassGIS structures (`TOWN_ID` 176) whose centroid lies in the block: 14.
3. Read only the points inside the block box plus 15 m: 421,592 points.
4. **Registration check.** Count building-class points inside all 14 outlines at offsets of up to 2 m in 0.25 m steps. With no shift, 47,778 fall inside; the best, 48,017, comes at 0.25 m east and 0.25 m south. That is half a percent more, so the 2011 outlines and the 2021 points line up to within about a quarter metre. No shift was applied.
5. **Ground.** The median of ground-class (2) points in a ring 1 to 5 m outside the outline, minus anything within 0.5 m of another structure. If fewer than 10 points, widen to 10 m (never needed here).
6. **Roof height.** The outline is shrunk by 0.5 m to keep wall and eave returns out (outlines under 4 m² after shrinking are used whole). Inside it, take the building-class (6) points. If there are at least 20 and a ground value exists:
   - `height_p90_m`: 90th percentile of their elevation minus ground (the robust roof statistic named in the task);
   - `height_p50_m`, `height_p95_m`: the same at the 50th and 95th percentiles;
   - `height_building_max_m`: the highest building-class return inside the unshrunk outline, minus ground;
   - `height_nonground_p90_m`: 90th percentile of all non-ground, non-noise, non-water returns inside the shrunk outline;
   - `height_max_m`: the highest non-noise return of any class inside the unshrunk outline (this catches trees).
7. **Status.** `ok` if ground and roof both exist and `height_p90_m` is at least 2 m. Otherwise `no_ground`, `few_building_points` or `below_2m`. Flags: `nonbuilding_returns_over_20pct` (building-class share of non-ground returns under 0.8), `nonbuilding_return_above_roof` (some return of another class is over 1 m above the highest building return, usually a tree).
8. **Roof shape.** Grid the building-class points at 1 m, keep the highest point per cell, take the slope between neighbouring cells, and use the median slope. Flat below 10°, pitched at 20° or more, unknown between, or when there are fewer than 10 slope cells. This is a simple test. A gable, a hip and a mansard all read as pitched, and a flat roof with a pitched part reads by whichever covers more cells.
9. **Matching.** A MassGIS outline matches an OpenStreetMap way or a City outline when their intersection over union is at least 0.5, taking the best one. OpenStreetMap levels compare at 3.0 m per storey, an assumption. City `HEIGHT` and `ELEV` compare in US survey feet converted to metres, as `docs/medford/city-gis.md` found them to behave (roof elevation and height above ground in feet). `ELEV` minus `HEIGHT` is compared with LiDAR ground.
10. **City-only outlines.** City `BUILDING` and `OUT BUILDING` outlines with a centroid in the block and no MassGIS match are measured the same way on their own outline and compared with their own `HEIGHT`. There are 7.

Summary statistics are over rows with status `ok` that have the comparison value. Percentiles of absolute differences are numpy linear-interpolation percentiles over 13 or 6 values, so the 90th percentile sits between the two largest.

Output: `data/medford/lidar-spike.csv`, one row per outline (14 MassGIS, 7 City), 41 columns.

## Per-building results

Heights in metres above LiDAR ground. Ground in metres NAVD88. "City" is the matched City outline's `HEIGHT` in metres. Differences are LiDAR minus the comparison value.

| Outline | Area m² | Building points | Ground | p90 | Building max | Any class max | Roof | Median slope ° | OSM way (levels) | City FID (HEIGHT) | p90 − City | Building max − City | Ground − City | p90 − OSM levels × 3 | Status and flags |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| 232984_907892 | 439.3 | 4100 | 6.08 | 4.89 | 6.06 | 13.56 | flat | 1.9 | 29686334 | no match | | | | | ok; return above roof |
| 233021_907915 | 235.2 | 1932 | 6.34 | 9.61 | 10.52 | 10.57 | pitched | 32.2 | 29623037 (3) | 9680 (9.93) | -0.32 | 0.59 | -0.10 | 0.61 | ok |
| 232959_907910 | 187.4 | 1517 | 6.55 | 7.48 | 7.97 | 13.85 | pitched | 21.6 | 29686333 | 9386 (7.88) | -0.40 | 0.09 | -0.24 | | ok; return above roof |
| 232962_907940 | 268.8 | 2283 | 6.91 | 9.08 | 9.69 | 9.69 | pitched | 29.6 | 712353821 | 29336 (9.58) | -0.50 | 0.11 | -0.21 | | ok |
| 232986_908071 | 130.2 | 1158 | 5.96 | 10.24 | 11.28 | 11.41 | pitched | 35.5 | 29686323 (3) | 10956 (10.53) | -0.29 | 0.75 | -0.16 | 1.24 | ok |
| 233014_908071 | 135.2 | 1161 | 5.69 | 8.30 | 8.54 | 9.04 | unknown | 17.5 | 29556584 | 10904 (8.45) | -0.15 | 0.09 | -0.20 | | ok |
| 232956_907875 | 100.4 | 834 | 6.34 | 7.29 | 7.81 | 15.00 | pitched | 21.5 | 29517210 (3) | 8926 (7.88) | -0.59 | -0.07 | -0.08 | -1.71 | ok; return above roof |
| 233018_907946 | 114.8 | 975 | 6.72 | 7.62 | 7.74 | 7.74 | unknown | 17.7 | 29569411 (2) | 9681 (7.82) | -0.20 | -0.08 | -0.10 | 1.62 | ok |
| 232969_907922 | 44.0 | 342 | 6.67 | 3.39 | 3.77 | 3.77 | unknown | 19.9 | 214527091 | 9387 out building (4.02) | -0.63 | -0.25 | 0.07 | | ok |
| 232937_908063 | 187.9 | 1578 | 6.35 | 10.53 | 10.96 | 10.96 | pitched | 24.8 | 29827843 (3) | 10916 (10.81) | -0.28 | 0.14 | -0.29 | 1.53 | ok |
| 232963_907995 (school) | 2571.3 | 21715 | 7.01 | 17.42 | 19.85 | 21.36 | flat | 1.5 | 29819728 (4) | 10405 (19.62) | -2.20 | 0.23 | -0.11 | 5.42 | ok; return above roof |
| 232967_907884 | 181.3 | 1612 | 6.48 | 6.35 | 6.51 | 10.73 | flat | 2.3 | 29829532 | 8925 (6.50) | -0.15 | 0.01 | -0.00 | | ok; return above roof |
| 232956_907897 | 113.8 | 933 | 6.57 | 7.84 | 8.07 | 13.90 | pitched | 30.2 | 29935331 | 9390 (8.13) | -0.29 | -0.06 | -0.03 | | ok; return above roof |
| 233000_907912 | 282.2 | 2549 | 6.56 | 10.90 | 21.55 | 21.77 | pitched | 29.6 | 29517211 | 9679 (11.55) | -0.65 | 10.00 | 0.40 | | ok |
| City FID 9388 (out building) | 14.7 | 0 | 6.45 | | | 15.36 | unknown | | none | 9388 (3.10) | | | 0.02 | | few building points; non-building returns over 20 percent |
| City FID 9389 (out building) | 12.1 | 0 | 6.53 | | | 14.77 | unknown | | none | 9389 (2.83) | | | 0.01 | | few building points; non-building returns over 20 percent |
| City FID 9403 (out building) | 10.9 | 0 | 6.78 | | | 15.08 | unknown | | none | 9403 (2.40) | | | 0.04 | | few building points; non-building returns over 20 percent |
| City FID 10454 (out building) | 3.7 | 0 | 6.26 | | | 8.09 | unknown | | none | 10454 (3.03) | | | 0.20 | | few building points; not shrunk; non-building returns over 20 percent |
| City FID 29337 | 105.2 | 827 | 6.82 | 8.48 | 9.51 | 9.55 | pitched | 28.3 | none | 29337 (9.58) | -1.10 | -0.07 | -0.30 | | ok |
| City FID 29338 | 338.6 | 2973 | 6.36 | 5.93 | 6.69 | 15.91 | flat | 2.4 | none | 29338 (6.77) | -0.84 | -0.08 | 0.14 | | ok; return above roof |
| City FID 29339 | 188.7 | 1650 | 6.07 | 4.83 | 6.29 | 6.29 | flat | 1.7 | none | 29339 (6.77) | -1.94 | -0.48 | -0.15 | | ok |

The CSV holds more columns: point counts, building share, p50 and p95, non-ground p90, match overlaps and the raw City feet values.

## Summary statistics

MassGIS outlines with status `ok` and a matched comparison value. Signed values are LiDAR minus comparison.

| Comparison | n | Absolute median | Absolute 90th percentile | Absolute max | Signed median | Signed mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| p90 vs City `HEIGHT` | 13 | 0.32 | 0.65 | 2.20 | -0.32 | -0.51 |
| p95 vs City `HEIGHT` | 13 | 0.17 | 0.95 | 7.90 | -0.15 | +0.37 |
| Building max vs City `HEIGHT` | 13 | 0.11 | 0.72 | 10.00 | +0.09 | +0.89 |
| Ground vs City `ELEV` − `HEIGHT` | 13 | 0.11 | 0.28 | 0.40 | -0.10 | -0.08 |
| p90 vs OSM `building:levels` × 3 m | 6 | 1.57 | 3.57 | 5.42 | +1.38 | +1.45 |
| p90 vs OSM `height` | 0 | | | | | |

City-only outlines (3 with status `ok`, all split outlines, none of them sheds): building max vs City `HEIGHT` absolute median 0.08 m, maximum 0.48 m; p90 vs City absolute median 1.10 m, maximum 1.94 m.

Usable results: 14 of 14 MassGIS structures (100 percent). Counting the City-only outlines too, 17 of 21. The 4 without a result are all City sheds that MassGIS does not hold.

Roof shapes, MassGIS outlines: 8 pitched, 3 flat, 3 unknown (median slopes 17.5°, 17.7° and 19.9°, inside the band the test leaves open).

What the numbers say:

- **The City `HEIGHT` field behaves like the top of the main roof.** The highest building-class return matches it within 0.25 m on 10 of 13 buildings, and within 0.75 m on 12 of 13. The p90 sits 0.15 to 0.65 m below it on houses, as a percentile of a pitched roof should. On the school it sits 2.20 m below, because fewer than a tenth of the school's roof returns come from its highest part. This is the first independent check of what `HEIGHT` measures. It is consistent with `docs/medford/city-gis.md` and adds that `HEIGHT` is close to a highest point, not a mean roof.
- **The exception is outline 233000_907912** (OSM way 29517211). It holds a compact patch of building-class returns, 4.7 by 5.1 m, at 18 to 22 m above ground, over a main roof near 11 m. The City gives 11.55 m, so it leaves this feature out. It could be a tower, a steeple or a chimney stack. I did not check it against imagery or a site visit, so it stays unresolved. A street-level photo or the City's capture rules would settle which height is meant.
- **The City and LiDAR agree on the ground.** A 0.11 m median difference fits the City's `ELEV` sharing NAVD88 with the LiDAR, as the City metadata states.
- **OpenStreetMap levels are a poor height check.** At 3 m per storey, LiDAR p90 runs 1.4 m higher on the median, which a pitched roof above the top storey explains. Implied height per level (p90 over levels) ranges 2.43 to 4.36 m over the six. A level count cannot confirm or reject a LiDAR height to better than a few metres.

## Failure cases seen

- **Trees over roofs.** 6 of 14 MassGIS outlines carry the `nonbuilding_return_above_roof` flag. Their highest return of any class sits 1.5 to 7.5 m above the highest building return, from trees overhanging the outline. A plain "highest return" therefore gives wrong heights for nearly half the block. The building-class statistics were not affected, because the vendor classified those returns as vegetation: building share inside the shrunk outlines is 0.97 to 1.00 for all 14. This was a leaf-off flight in March. Evergreens and a leaf-on flight would be worse.
- **Small sheds.** All 4 City sheds (3.7 to 14.7 m²) have no building-class returns at all. Their points are classed as vegetation (3, 4 and 5) and ground. The median non-ground return sits 2.50 to 2.75 m above LiDAR ground for the three larger sheds and 4.76 m for the 3.7 m² one, against City heights of 2.40 to 3.10 m. Under trees there is no way to tell shed roof from low branches in this classification. Sheds stay without a LiDAR height. MassGIS does not hold them either.
- **One MassGIS outline covering two buildings.** Outline 232962_907940 overlaps two OpenStreetMap buildings (ways 712353821 and 29728006) and two City outlines (29336 and 29337). Outline 232984_907892 overlaps two City outlines (29338 and 29339) and matches none of them at 0.5. A single height for a merged outline hides any step between the parts. The City gives both parts the same height in each pair (9.58 m twice, 6.77 m twice). LiDAR measured on the City parts gives p90 8.48 m for 29337 and 5.93 m against 4.83 m for 29338 and 29339, so the second pair has a step of about 1.1 m that the merged MassGIS outline reports as one 4.89 m roof. Roughly 2 of 14 outlines in this block are merged.
- **2011 outlines against 2021 points.** All 14 MassGIS outlines are dated 2011. In this block they still fit: the registration search moves only 0.25 m, and only 1,868 of 53,755 building-class points in the block (3.5 percent) fall more than 1 m outside every MassGIS outline. Gridded at 1 m, they form 13 clusters of 5 m² or more. The three largest (91, 57 and 27 m²) lie 85 to 88 percent inside City `BUILDING` or `OUT BUILDING` outlines, so the City outlines there are larger than the MassGIS ones. The largest cluster outside every City building outline is 19 m², about the size of a shed or small garage. Nothing house-sized was found without an outline. That holds for a block with no recent construction. Blocks with demolitions or new buildings since 2011 would give heights for buildings that no longer exist, or none for new ones. Comparing building-class coverage with each outline would flag them.
- **The school's roof.** One p90 for a large building with roofs at several levels reports none of them well (17.42 m p90 against a highest part near 19.85 m). Large buildings need a height per roof part, or at least both p90 and highest point.
- **Roof shape is unverified.** No building in the block has an OpenStreetMap `roof:shape` tag, and I had no imagery. Three of 14 fell in the undecided slope band.

## Time and disk

For this block:

| Step | Time | Disk |
| --- | ---: | ---: |
| TNM query and directory listing | a few seconds (one 504 and a retry) | 0.6 MB |
| Download of `19TCG327698` | 1,323 s (2026-12-27T04:31:45Z to 04:53:49Z), about 119 KB/s | 157,940,434 bytes |
| Script total | 8.7 s wall | CSV 6,115 bytes |
| of which reading the block's points from the tile | 2.4 s | |
| of which per-outline work, 21 outlines plus registration search | 2.1 s | |
| Peak memory (`/usr/bin/time -l`) | 433 MB | |

A full decode of the tile into memory, all 38,984,080 points, took 4.2 s.

The tile is shared. It holds the centroids of 3,161 MassGIS Medford structures, so the download cost per building is small once a tile is fetched.

## Estimate for all 17,942 structures

Tiles: assigning every Medford MassGIS centroid (`TOWN_ID` 176) to the 1,500 m tile grid gives 18 tiles, all present in the rockyweb listing. Sixteen are `19TCG…` and two are `19TCH325701` and `19TCH327701` across the 100 km square line (they hold 1 and 2 centroids). Their sizes from the TNM Access API (`sources/medford/lidar/tnm_products_medford.json`) total **2,946,645,586 bytes (2.95 GB)**, from 108,736,152 to 239,599,863 bytes each.

| Item | Estimate | Basis |
| --- | --- | --- |
| Download | about 6.9 hours at the 119 KB/s seen tonight; minutes on a fast link | 2.95 GB and the one measured download |
| Disk | 3.0 GB of LAZ, plus outputs under 10 MB | TNM sizes |
| Decode | about 76 s | 4.2 s per tile, 18 tiles |
| Per-building work | about 30 minutes single-threaded with this script's approach | about 0.1 s per outline here, times 17,942. A per-tile spatial index would cut it. Not measured citywide |
| Memory | about 1 to 1.5 GB per tile if decoded whole | 433 MB for the block read; scale from 0.42 to 39 million points |

The disk on this machine had 33 GB free at the time of the run, so 3 GB of tiles fits but is not trivial.

## What stays unverified

- Accuracy away from this block: commercial blocks, large flat roofs, new construction and the Fells edge were not sampled.
- What the City `HEIGHT` field measures by rule. The match to the highest building return is an observation on 13 buildings, not a definition.
- The tall feature on outline 233000_907912.
- Roof shapes, with no reference.
- The block's lower point density than the tile average.
- Whether a datum shift between NAD83 (MassGIS, EPSG 26986) and NAD83(2011) matters elsewhere. Here the registration search found at most 0.25 m.
- MassGIS's own LiDAR pages remain unchecked (HTTP 403 in the terrain audit).

## Next

The citywide proposal is `openspec/changes/medford-lidar-heights/`.
