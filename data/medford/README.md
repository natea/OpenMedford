# Medford data

The tables in this folder describe Medford, Massachusetts as of snapshot `medford-2026-12-27`. They are built from MassGIS statewide layers by the builders in [massgis/](../../massgis/), with one separate layer set from City of Medford GIS in [city/](city/). The [Medford home page](../../medford/index.html), the [3D atlas](../../medford/atlas.html) and the [parcel map](../../medford/map/) read them.

Every count on this page is printed by the command shown above it. Run the commands from the repository root. They need only Python, not the build libraries. `python3 medford/check_pages.py --docs` reruns every command here and in the Medford section of [BASELINE.md](../../BASELINE.md) and fails if an output or a number in the text no longer matches.

## Sources and dates

| Source | Publisher | Source date | Downloaded |
| --- | --- | --- | --- |
| Level 3 parcels, Medford, CY26_FY26 | MassGIS with the City of Medford Assessing Department. Parcel mapping by CAI Technologies. | Parcels dated 2026-03-04. File published 2026-03-31. | 2026-12-27 |
| Building Structures (2-D), Medford extract | MassGIS. Credit: Rolta, MassGIS, City of Boston. | Updated 2026-05-20. Each outline carries its own imagery date. | 2026-12-27 |
| Massachusetts Municipalities (survey based) | MassGIS | Layer dated 2024-04-15 | 2026-12-27 |
| Structure outlines with `HEIGHT` | City of Medford GIS (AxisGIS, CAI Technologies) | Not stated | 2026-12-27 |

The URL, SHA-256 and expected rows of each file are in the profile, [cities/medford.py](../../cities/medford.py). The full source register, with every source the audit looked at, has one row per source:

```console
$ python3 medford/counts.py data/medford/source-dates.csv
260 rows
```

## Parcels: `parcels.csv`

One row per polygon in the MassGIS tax parcel layer, including rights of way and water. `LOC_ID` is kept as text and does not repeat.

```console
$ python3 medford/counts.py data/medford/parcels.csv
14823 rows
$ python3 medford/counts.py data/medford/parcels.csv --distinct loc_id
14823 distinct loc_id
$ python3 medford/counts.py data/medford/parcels.csv --by poly_type
FEE 14307
TAX 469
ROW 20
RAIL_ROW 19
WATER 5
PRIV_ROW 3
```

`gis_area_sqft` is measured from the polygon after reprojection to EPSG 2249, in US survey square feet. `recorded_area_sqft` is the assessor's `LOT_SIZE` read as acres; the package does not define the unit code `A`. A missing recorded area stays empty. The flags keep doubtful rows in the table and say why they are doubtful:

```console
$ python3 medford/counts.py data/medford/parcels.csv --split flags
area_diff_over_5pct 3620
multiple_assessor_rows 728
no_recorded_area 549
no_assessor_row 99
row_or_water 47
lot_size_differs_across_rows 12
multipart 11
geometry_repaired 1
```

The map-parcel id (`MAP_PAR_ID`, such as `M-09-13`) is blank on some rows:

```console
$ python3 medford/counts.py data/medford/parcels.csv --blank map_par_id
540 blank map_par_id
```

The assessor fields on a parcel row (address, use, style, year built and so on) are filled only when the parcel has exactly one assessor record, because the records of a parcel with several can differ:

```console
$ python3 medford/counts.py data/medford/parcels.csv --filled site_addr
13996 with site_addr
```

## Assessor records: `assessor.csv`

Every record of the fiscal year 2026 assessor table, with the fields that describe a property. Owner names and addresses, assessed values, sale prices, sale dates and deed book and page are dropped when the table is built and appear in no Medford output.

```console
$ python3 medford/counts.py data/medford/assessor.csv
18570 rows
$ python3 medford/counts.py data/medford/assessor.csv --by fy
2026 18570
$ python3 medford/counts.py data/medford/assessor.csv --by on_tax_parcel
1 18547
0 23
$ python3 medford/counts.py data/medford/assessor.csv --distinct loc_id
14731 distinct loc_id
```

`on_tax_parcel` is 0 when the record's `LOC_ID` matches no parcel row or is blank.

## Structures: `footprints.csv`

One row per MassGIS structure whose `TOWN_ID` is Medford's. `STRUCT_ID` is kept as text. Identify a structure by snapshot and source row; a row alone changes meaning between snapshots.

```console
$ python3 medford/counts.py data/medford/footprints.csv
17942 rows
$ python3 medford/counts.py data/medford/footprints.csv --distinct struct_id
17942 distinct struct_id
$ python3 medford/counts.py data/medford/footprints.csv --by source_type
ROOFPRINT 17932
FOOTPRINT 8
ROOFPRINT_SHIFTED 2
```

Each outline was traced from aerial imagery. The imagery date is when the picture was taken, not when the building was built. Most outlines come from 2011 imagery, so a building finished later may be missing and a demolished one may remain:

```console
$ python3 medford/counts.py data/medford/footprints.csv --by imagery
DIGITALGLOBE 2011 30CM ORTHO 16873
GOOGLE ORTHO 647
NV5 2023 15CM ORTHO 176
USGS 2013 30CM ORTHO 79
QUANTUM 2021 15CM ORTHO 55
NV5 2025 ORTHO 45
USGS 2019 15CM ORTHO 32
NAIP 2018 60CM ORTHO 16
DIGITALGLOBE 2016 WORLDVIEW ORTHO 9
DIGITALGLOBE 2017 WORLDVIEW ORTHO 7
DIGITALGLOBE 2015 WORLDVIEW ORTHO 2
PICTOMETRY 1
```

The extract also holds structures counted in a neighbouring town first. They are left out and listed in [footprints-excluded.csv](footprints-excluded.csv) by that town's id (165 Malden, 274 Somerville, 344 Winchester, 93 Everett). Whether any belongs in Medford is open.

```console
$ python3 medford/counts.py data/medford/footprints-excluded.csv
30 rows
$ python3 medford/counts.py data/medford/footprints-excluded.csv --by town_id
165 26
274 2
344 1
93 1
$ python3 medford/counts.py data/medford/footprints.csv --split flags
crosses_town_line 95
multipart 1
```

## Structure heights from City of Medford GIS

MassGIS publishes no height for Medford. Heights come from the City's structure outlines, kept apart in [city/](city/). **City of Medford GIS: reuse terms unconfirmed.** The City states no license, unit, method or capture date. Values are read as feet and `height_source_date` stays empty. A structure is matched to the City outline typed BUILDING with the largest overlap when that overlap covers more than half of both outlines.

```console
$ python3 medford/counts.py data/medford/city/heights-validation.json --key city_retrieved
2026-12-27T04:21:34Z
$ python3 medford/counts.py data/medford/city/heights-validation.json --key city_buildings
15235
$ python3 medford/counts.py data/medford/city/heights-validation.json --key matched
13471
$ python3 medford/counts.py data/medford/city/heights-validation.json --key match_rate_pct
75.08
$ python3 medford/counts.py data/medford/city/heights-validation.json --key matched_with_height
13458
$ python3 medford/counts.py data/medford/footprints.csv --filled height_ft
13458 with height_ft
$ python3 medford/counts.py data/medford/city/heights-validation.json --key footprints_touching_no_city_building
3953
```

A structure with no height is not mapped, which says nothing about its roof. `python3 -m massgis.build --city medford --no-city` (or a build without the City snapshot) writes every height empty, and `python3 medford/map/build.py --no-city` leaves every City value out of the parcel map.

## Structures and parcels: `building-parcel-overlaps.csv`

One row per pair of a structure and a parcel it overlaps, with the share of the structure on that parcel. Every structure touches at least one parcel.

```console
$ python3 medford/counts.py data/medford/building-parcel-overlaps.csv
21730 rows
$ python3 medford/counts.py data/medford/building-parcel-overlaps.csv --distinct source_row
17942 distinct source_row
```

## Assessor plan sheets: `assessor-plans.csv`

One row per scanned Assessors plan sheet in the City's public Google Drive folder, with its upload date and checksum. The sheets themselves are not in the repository, and their reuse terms are not stated.

```console
$ python3 medford/counts.py data/medford/assessor-plans.csv
246 rows
```

## Other files

- `*-validation.json`: what each builder checked, with file checksums.
- `source-dates.csv` and `source-dates.d/`: the source register, merged by `medford/merge_sources.py`.
- `tree-plantings.csv` and `lidar-spike.csv`: outputs of the tree planting and LiDAR spike lanes. See their own notes.
- `notes-stage3.md`: working notes from the data build, folded into this page.

## Limits

- Parcel lines are for planning, not legal or surveyed boundaries.
- Assessor fields describe an assessment, not a dated survey. Year built is the assessor's entry.
- Outlines are traced from imagery of different years. Check the imagery date before treating a building as current.
- City of Medford GIS values may have to be removed if the City asks. Nothing in the MassGIS tables depends on them.
- This is an independent project, not produced or endorsed by the City of Medford or MassGIS.
