# Medford tree finder

[Find a tree](index.html) · [An American elm on Main St](index.html#date=2026-12-27&row=8868) · [Trees planted in 2022](index.html#year=2022) · [Park trees](index.html#park=*)

Search a street or a species, then filter by park and planting year. The leaves are shortcuts to species groups. Each shortcut counts its group under the other filters. **Surprise me** picks a matching record. **Browse** and **Next record** move through results in file order. **Copy link** copies a link with the snapshot date, the City row and the filters in use. **Planting lists** opens the City's 2020 to 2022 lists as text.

Drag or pinch the map. With the map focused, use arrows to pan, plus and minus to zoom, Home to fit Medford and Enter to choose the visible record nearest the center. Escape closes the record. In a search field, use Up and Down to choose a suggestion and Enter to select it.

## Public records and limits

Every dot is one row of the City of Medford municipal tree inventory, saved on December 27, 2026 (task 3.11, [snapshot notes](../../docs/medford/audit/city-snapshot.md)). **City of Medford GIS: reuse terms unconfirmed.** The City layers state no license. Credit: City of Medford GIS (AxisGIS, CAI Technologies). A row is a record. It is not proof that a tree stands there today.

| Source | Publisher | Last edit | What appears here |
| --- | --- | --- | --- |
| [Municipal tree inventory](https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/Municipal_Tree_Inventory/FeatureServer/0) | City of Medford | Jun 25, 2026 | All 10,151 rows: OBJECTID, point, common and scientific name, planting layer species and Latin name, City-wide species, trunk diameter, condition, address, street, park, inspection date, inventory date, planting year. `Notes` and `Additional_Notes` were dropped at snapshot time because they may name people. `Forestry_Mun_Tree_Date` is blank in every row and is left out. `Tree_ID` equals OBJECTID in every row. |
| [Road centerlines](https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/Road_CenterLine/FeatureServer/0) | City of Medford | Mar 28, 2025 | 852 lines with `ROAD_NAME`, simplified to 1 ft. Drawn as schematic roads and labels. |
| [Ponds](https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/Ponds/FeatureServer/10) and [Mystic River](https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/Mystic_River/FeatureServer/11) | City of Medford | Jul 6, 2023 | 128 water polygons, simplified to 1 ft. |
| [Massachusetts Municipalities](https://s3.us-east-1.amazonaws.com/download.massgis.digital.mass.gov/shapefiles/state/townssurvey_shp.zip) | MassGIS | Apr 15, 2024 | The Medford outline (TOWN_ID 176), read through the profile in `cities/medford.py`. |
| `data/medford/tree-plantings.csv` | City of Medford Forestry | 2020 to 2023 | The 2020 to 2022 planting lists, transcribed by task 1.9. Shown as a list only. |

What the counts can and cannot establish, all checked by `records.test.mjs`:

- The inventory has 10,151 rows. It equals the City's Davey inventory layer (9,586 rows) plus its newly planted layers for 2022 (175), 2023 (173), 2024 (101) and 2025 (116), row for row apart from OBJECTID. The build checks this when the part layers are present. Counts are rows, not trees.
- 1,310 rows are not trees: 972 `Vacant site ...` rows and 338 `Stump` rows. 12 rows say `Tree, Unknown`. Condition is `N/A` in 1,316 rows and blank in 210.
- 192 rows have a blank common name. All of them are planting layer rows, and the page shows the planting layer species with a note.
- No two rows share an exact point. 50 pairs of rows lie within 3 ft of each other. Each pair could be one tree recorded twice or two trees close together. Both rows stay.
- 14 rows fall just outside the MassGIS town boundary. They are kept and drawn.
- Trunk diameter is `Diameter_at_Breast_Height`. The City does not state the unit. 976 rows record 0 and 209 are blank.
- Street search reads each row's `Street_Name` as written: 520 distinct values, 26 rows blank. "Winthrop St" and "Winthrop Street" stay separate, and some values name a corner, such as "Main St, on Emerson St". The highlighted line is the City road centerline whose name matches after case and suffixes are normalized. 76 street values have no centerline with a matching name.
- Park trees are the 2,581 rows with a park name, across 28 parks. The other rows say `N/A` (7,418) or are blank (152).
- Planting year comes from the newly planted layers. The 9,586 Davey rows have no planting year. That does not mean they were never planted.
- The 2020 to 2022 planting lists are text and are never placed on the map. Matching an address such as "Main St, on Emerson St" to a dot would be a guess. The 2020 list sums to 121 against a stated 120, and the 2022 spreadsheet sums to 180 against a stated 181 (see [the planting audit](../../docs/medford/audit/tree-plantings.md)).
- Private trees are not in the inventory. A place with no dot is not mapped. It is not shown to have no tree.
- Groups use the first word of the scientific name: *Acer* (Maple), *Pyrus* (Pear), *Quercus* (Oak), *Tilia* (Linden) and *Prunus* (Cherry and plum). Colors, leaf drawings and road widths are illustrations.
- Record links carry the snapshot date and the OBJECTID. A different date, an unknown row or an unknown filter value opens the full map with a warning. Recheck sample links and totals whenever the snapshot changes.

## Build and check

Run these commands from the repository root with Python 3.13 and Node 24. The build needs the requirements in `requirements.txt` and the ignored City snapshot in `sources/medford/city-gis/data/` (`tree-inventory`, `road-centerlines`, `ponds`, `mystic-river`, the four `planted-*` layers, `davey-trees` and `manifest.json`). It reads the MassGIS town archive named in the profile and fetches it anonymously if it is missing.

```sh
python3 medford/trees/build.py            # write data/medford/city/trees.json.gz and trees-validation.json
python3 medford/trees/build.py --check    # rebuild in memory and compare byte for byte
python3 medford/trees/build.py --no-city  # remove both files; the page then says the inventory is not in this build
node --test medford/trees/records.test.mjs
python3 -m http.server 8000 --bind 127.0.0.1
```

`--check` skips, and says why, when the snapshot or the build libraries are absent. A build with the snapshot absent removes the two files, as `--no-city` does. The tests skip when the files are absent and compare every row with the snapshot when it is present.

Open [the local finder](http://127.0.0.1:8000/medford/trees/) in a browser with DecompressionStream support. With Chrome and `playwright-core` available, run `node medford/trees/finder.e2e.cjs` from another terminal. Optional arguments are a local URL ending in `/medford/trees/` and a screenshot directory outside the repository.

The packed `trees` array stores OBJECTID, east, north and the fields listed in `fields`. Text values are indexes into `strings`, and a missing value is `null`. Coordinates are tenths of a US survey foot from the Medford origin (763000, 2978000) in EPSG:2249. `streets` holds road names and paths, `water` and `outline` hold rings, and each path alternates east and north.
