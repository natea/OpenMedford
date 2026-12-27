# Buildings audit: MassGIS Building Structures for Medford

Task 1.2 of the OpenSpec change `port-to-medford`. Facts only. Nothing was built.

Checked 2026-12-27 between 03:02Z and 03:12Z (UTC). Anonymous public access only.

## Summary

- The Medford download is `structures_poly_176.zip` from the MassGIS S3 bucket. It holds 17,972 polygons. 17,942 of them have `TOWN_ID` 176. The other 30 belong to a neighbouring town and list Medford as `TOWN_ID2`.
- The hosted layer returns 17,942 for `TOWN_ID=176`. This matches the download exactly. It was checked twice, at 03:03:37Z and at 03:12:06Z.
- The download has 16 attribute fields. None holds a height, a roof shape, an elevation, a story count or a building type. The statewide geodatabase has the same fields plus its own object id and shape columns. No height field there either.
- The metadata says MassGIS used a LiDAR average height per building, but only as an input to shift roofprints for building lean. That height was not stored as a field in any copy checked.
- 94.04 percent of Medford rows (16,873 of 17,942) carry `SOURCEDATE` 20110000, from 2011 DigitalGlobe imagery. The newest rows are dated April 2025 (45 rows).
- 17,932 Medford rows are `ROOFPRINT`, 8 are `FOOTPRINT` and 2 are `ROOFPRINT_SHIFTED`.
- No separate MassGIS roof height or LiDAR building height product was found. MassGIS publishes LiDAR as bare earth terrain only (DEM, hillshade, shaded relief) plus the 2021 point clouds. Building heights for Medford would have to be derived from those point clouds (Stage 5).

## Download

| Item | Value | Source |
| --- | --- | --- |
| URL | https://s3.us-east-1.amazonaws.com/download.massgis.digital.mass.gov/shapefiles/structures/structures_poly_176.zip | S3 listing of prefix `shapefiles/structures` (353 keys), and the MassGIS `DownloadStructuresLinks` layer row for `TOWN_ID` 176 (TOWN = MEDFORD) |
| Retrieved | 2026-12-27T03:02:38Z | `sources/medford/buildings/retrieved_utc.txt` |
| Size | 2,274,829 bytes | HTTP `Content-Length` and file size |
| SHA-256 | `e40994b7417fa0eb34abb93675e668d44eb95e843d85073fb65d871e2b9be108` | `shasum -a 256`. Equals the server header `x-amz-meta-checksum-sha256` |
| S3 Last-Modified | 2026-05-21T03:41:22Z | Response headers, saved in `structures_poly_176.zip.headers.txt` |
| Edition | "Last updated on 5/20/2026" | Embedded metadata `structures_poly_176.shp.xml` and hosted layer description |
| CRS | NAD83 Massachusetts Mainland, metres (EPSG 26986 by name match of the `.prj`) | `extract/structures_poly_176.prj` |
| Credit | "Rolta, MassGIS, City of Boston" | Metadata credit and hosted layer `copyrightText` |
| Use constraints | "None" | Embedded metadata |
| Terms page | Not checked. `https://www.mass.gov/info-details/massgis-data-building-structures-2-d` returned HTTP 403 at 2026-12-27T03:02:22Z | curl |

Extracted parts and their SHA-256:

| File | SHA-256 |
| --- | --- |
| structures_poly_176.shp | `745ec6d2e3352905d5ae57de78a2322fa6813284cebcea16af478cd79b6da847` |
| structures_poly_176.dbf | `1f562a7404d966ef7fb30e2c9390aae30dab1122bfe8f798a83d8045bd0a7c89` |
| structures_poly_176.shx | `1ffccfc908ff8cb360780f48990c62945433ce162bac03a431a296003075983a` |
| structures_poly_176.prj | `f5abf20e3ed2d2653fd47c677c25b81faca2bf2932d58cb26dfbbaf05d7e6697` |
| structures_poly_176.shp.xml | `8fb040ac279a6c6056dabeb8990d5999293f92e079a79bc2aa9d948f279ae08b` |
| structures_poly_176.cpg | `3ad3031f5503a4404af825262ee8232cc04d4ea6683d42c5dd0a2f2a27ac9824` |
| structures_poly_176.sbn | `f7bb5e9c08f06cd972aabbffbb0653c208f5afb51c77093917326135d74bb992` |
| structures_poly_176.sbx | `6d9d849247b7321f4388046fdee9c0e9286a30f2e2a7053f3577d39fe1320fd0` |

Raw files sit in `sources/medford/buildings/`, which has its own `.gitignore` of `*` so nothing there enters git.

## Fields in the download

Command: `python3.13 -I sources/medford/buildings/tools/audit_dbf.py sources/medford/buildings/extract/structures_poly_176.dbf sources/medford/buildings/extract/structures_poly_176.shp` (output saved as `audit_dbf_output.txt`).

| Field | DBF type | Width | Meaning (from embedded metadata) |
| --- | --- | --- | --- |
| STRUCT_ID | C | 20 | Unique polygon id based on the centroid X,Y in state plane metres |
| SOURCE | C | 100 | Polygon source: ROLTA (original compilation), MAGIS (digitized by MassGIS), BLACKSHARK in this extract |
| SOURCETYPE | C | 20 | ROOFPRINT, ROOFPRINT_SHIFTED (shifted for building lean) or FOOTPRINT |
| SOURCEDATE | N | 10 | Date of the source in YYYYMMDD form, often with 00 for unknown month or day |
| SOURCEDATA | C | 50 | Imagery used for digitizing |
| MOVED | C | 1 | Y or N, whether the polygon was shifted for lean |
| AREA_SQ_FT | N | 19.8 | Polygon area in square feet from ArcGIS Calculate Geometry |
| TOWN_ID | N | 3 | Town id 1 to 351 |
| TOWN_ID2 | N | 3 | Second town if the structure crosses a boundary |
| TOWN_ID3 | N | 3 | Third town |
| LOCAL_ID | C | 25 | Local id. Metadata says not used. 0 rows non-blank |
| EDIT_DATE | C | 8 | MassGIS edit date |
| EDIT_BY | C | 12 | Two-letter editor code |
| COMMENTS | C | 150 | Editing notes. 694 rows non-blank, 5 distinct values: CH, BLACKSHARK_MODIFIED_APPEND, BLACKSHARK_ACCEPTED, OVERLAP REVIEW 2021, "+1 increment" |
| SHAPE_AREA | F | 19.11 | Shape area |
| SHAPE_LEN | F | 19.11 | Shape perimeter |

The geometry is 17,972 type 5 (polygon) records, equal to the DBF record count. No DBF record is flagged deleted. All 17,972 `STRUCT_ID` values are distinct.

No field contains personal data. The `EDIT_BY` values are staff initials (AN, CA, DM, MM, PE, PM, SR). They are not needed for the build and should be dropped.

## Height and roof fields

**Result: none exists in the download.**

- The script tested every field name for HEIGHT, HGT, ROOF, ELEV, Z, STOR, FLOOR, LIDAR and TOP. Output: `height_like_fields []`.
- So the count of Medford rows with a positive height value is not applicable. There is no height value to count.
- The hosted layer has the same fields plus `OBJECTID`, `ARCHIVED`, `ARCHIVEDATE`, `Shape__Area` and `Shape__Length`. No height field. Source: `hosted_layer0.json`, fetched from `https://services1.arcgis.com/hGdibHYSPO59RG1h/ArcGIS/rest/services/Building_Structures/FeatureServer/0?f=json`.
- The statewide file geodatabase (`https://s3.us-east-1.amazonaws.com/download.massgis.digital.mass.gov/gdbs/structures_gdb.zip`, 349,568,998 bytes) was not downloaded in full. I read its zip directory and the header of its only feature table (`a00000009.gdbtable`) with two HTTP range requests. The header lists 20 fields: OBJECTID, STRUCT_ID, SOURCE, SOURCETYPE, SOURCEDATE, SOURCEDATA, MOVED, AREA_SQ_FT, TOWN_ID, TOWN_ID2, TOWN_ID3, LOCAL_ID, ARCHIVED, ARCHIVEDATE, EDIT_DATE, EDIT_BY, COMMENTS, SHAPE, SHAPE_Length, SHAPE_Area. No height field. The header gives 2,678,977 rows statewide. Commands: `curl -r -200000` then `python3.13 -I tools/zipdir.py`, and `curl -r 38469-140000` then `python3.13 -I tools/gdbfields.py`. Outputs: `statewide_gdb_zip_listing.txt`, `statewide_gdb_fields.txt`.

What the metadata says about height. The embedded metadata, in its section on building lean, reads: "The average height of each building has been obtained from a LiDAR Normalized Difference Surface Model (NDSM). This raster is the difference between the LiDAR last-return elevations, and the LiDAR model of the ground." It then uses that height in the lean formula `d ~ ( D / H ) x h` to move roofprints. It also says the shift was applied only where MassGIS LiDAR terrain data were available (eastern Massachusetts inside I-495). The height was an input to the shift. It is not a field in any copy checked. Only 2 Medford rows are `ROOFPRINT_SHIFTED` and 2 have `MOVED` = Y.

This corrects design decision 8, which expected "an average roof height from LiDAR in its download". Stage 3 should ship Medford footprints with null heights drawn flat, as the design's risk note already allows.

## Row count verification

| Check | Result | Command or saved query |
| --- | --- | --- |
| Download rows | 17,972 | `audit_dbf.py`: `dbf_records 17972`, `shp_records 17972` |
| Download rows with TOWN_ID 176 | 17,942 | `audit_dbf.py`: `TOWN_ID [('165', 26), ('176', 17942), ('274', 2), ('344', 1), ('93', 1)]` |
| Download rows with TOWN_ID2 176 | 30 | `audit_dbf.py`: `TOWN_ID2 [('0', 17847), ('176', 30), ('274', 82), ('344', 13)]` |
| Hosted layer, TOWN_ID=176 | 17,942 | `curl "https://services1.arcgis.com/hGdibHYSPO59RG1h/ArcGIS/rest/services/Building_Structures/FeatureServer/0/query?where=TOWN_ID%3D176&returnCountOnly=true&f=json"` returned `{"count":17942}` at 2026-12-27T03:03:37Z and again at 2026-12-27T03:12:06Z (`hosted_count_town176.json`, `hosted_count_town176_recheck.json`) |

**The Medford count in the download (17,942 rows with `TOWN_ID` 176) equals the hosted layer's count for `TOWN_ID=176` (17,942).** It also equals the figure in design.md.

The town extract is built from any town field, not `TOWN_ID` alone. The 30 extra rows have `TOWN_ID` 165 Malden (26), 274 Somerville (2), 344 Winchester (1) and 93 Everett (1), with `TOWN_ID2` 176. A further 95 rows with `TOWN_ID` 176 list a second town: 274 Somerville (82) and 344 Winchester (13). Town names come from the `DownloadStructuresLinks` layer query saved as `agol_downloadstructureslinks_neighbours.json`. Stage 3 must decide whether the 30 boundary-crossing rows belong in the Medford table. Their `TOWN_ID` says they are counted in another town first.

I could not cross-check the 30 on the hosted layer. Queries on `TOWN_ID2` and `TOWN_ID3`, and grouped statistics queries, returned HTTP 400 "Unable to perform query" or timed out after 40 to 90 seconds. Saved as `hosted_count_town176_any_error.json`, `hosted_town176_by_sourcedate_error.json`, `hosted_town176_by_sourcetype_error.json` and `hosted_count_checks.txt`. A retry on another day, or a request for the layer's index list, would settle it.

## Source dates and types for Medford rows

Command: `python3.13 -I sources/medford/buildings/tools/medford_spread.py sources/medford/buildings/extract/structures_poly_176.dbf` (output saved as `medford_spread_output.txt`; the first run was rerun and diffed with no changes, then one cross-tab line was added). All figures below are for the 17,942 rows with `TOWN_ID` 176.

`SOURCETYPE`:

| Value | Rows |
| --- | --- |
| ROOFPRINT | 17,932 |
| FOOTPRINT | 8 |
| ROOFPRINT_SHIFTED | 2 |

`SOURCEDATE`, with the matching `SOURCEDATA` imagery:

| SOURCEDATE | Rows | SOURCEDATA (rows) |
| --- | --- | --- |
| 20110000 | 16,873 | DIGITALGLOBE 2011 30CM ORTHO (16,873) |
| 20120000 | 1 | PICTOMETRY (1) |
| 20130400 | 79 | USGS 2013 30CM ORTHO (79) |
| 20150400 | 2 | DIGITALGLOBE 2015 WORLDVIEW ORTHO (2) |
| 20160309 | 9 | DIGITALGLOBE 2016 WORLDVIEW ORTHO (9) |
| 20160511 | 646 | GOOGLE ORTHO (646) |
| 20170400 | 7 | DIGITALGLOBE 2017 WORLDVIEW ORTHO (7) |
| 20170415 | 1 | GOOGLE ORTHO (1) |
| 20180800 | 16 | NAIP 2018 60CM ORTHO (16) |
| 20190400 | 32 | USGS 2019 15CM ORTHO (32) |
| 20210400 | 55 | QUANTUM 2021 15CM ORTHO (55) |
| 20230400 | 176 | NV5 2023 15CM ORTHO (176) |
| 20250400 | 45 | NV5 2025 ORTHO (45) |

Each date maps to one imagery value. Output line `Medford SOURCEDATE x SOURCEDATA`.

By year: 2011 16,873; 2012 1; 2013 79; 2015 2; 2016 655; 2017 8; 2018 16; 2019 32; 2021 55; 2023 176; 2025 45. Earliest 20110000, latest 20250400. Share dated 2011: 94.04 percent.

`SOURCE`: ROLTA 16,873, MAGIS 1,025, BLACKSHARK 44.

`SOURCEDATE` is the imagery date. It is not a construction or occupancy date. A row dated 2011 says the outline was seen in 2011 imagery and has not been edited since. It does not say the building was built in 2011 or still stands. Per the hosted layer description, MassGIS has also reviewed later imagery (2019, 2021, 2023 and 2025), so an unedited 2011 row may have been checked against newer imagery and left alone. The data do not record which rows were reviewed.

## Separate height or LiDAR building products

| Product | Finding | URL | Checked |
| --- | --- | --- | --- |
| MassGIS ArcGIS Server, `LiDAR` folder | 5 image services: `DEM_lidar_2013to2021_32bitFloat`, `ELEVATION_LIDAR_INT_2013to2021`, `Elevation_LiDAR_INT`, `ShadedRelief_LiDAR_2013to2021`, `ShadedRelief_LiDAR`. All terrain. No DSM, nDSM or building height service | https://arcgisserver.digital.mass.gov/arcgisserver/rest/services/LiDAR?f=json | 2026-12-27T03:10Z |
| MassGIS ArcGIS Server, `AGOL` folder | Height-related names are only `Hillshade_lidar_2013to2021` and `Lidar_DEM_Mosaic_Index`. Structures services are download links only | https://arcgisserver.digital.mass.gov/arcgisserver/rest/services/AGOL?f=json | 2026-12-27T03:10Z |
| MassGIS ArcGIS Online services (492) | Only one structures service, `Building_Structures`. Names with "elevation" are sea level rise layers (`Adjusted_Elevation_*`) | https://services1.arcgis.com/hGdibHYSPO59RG1h/arcgis/rest/services?f=json | 2026-12-27T03:03Z |
| MassGIS data hub search for "building height", "roof height", "lidar building" | MassGIS items returned are only the Building Structures (2D) layers. Nothing with a height field | https://gis.data.mass.gov/api/search/v1/collections/all/items?q=building%20height (saved `hub_search_*.json`) | 2026-12-27T03:10Z |
| 2021 Central and Eastern MA LiDAR (USGS 3DEP, collected by NV5) | Classified point clouds. A web search snippet says MassGIS describes them as classified for buildings, supporting estimates of building heights. Not a ready building height layer. MassGIS page not checked (HTTP 403 from mass.gov). USGS project report not opened | https://www.mass.gov/info-details/massgis-data-2021-central-and-eastern-ma-lidar-data (not checked) and https://rockyweb.usgs.gov/vdelivery/Datasets/Staged/Elevation/metadata/MA_CentralEastern_2021_B21/USGS_MA_CentralEastern_2021_B21_Project_Report.pdf (not opened) | web search 2026-12-27 |
| Boston 2002 building footprints with LiDAR heights (3Di for MassGIS) | Has roof and ground height attributes but covers Boston-area communities only. Whether Medford is included was not established | https://geo.nyu.edu/catalog/harvard-massgis-bldgs (not opened, from web search) | web search 2026-12-27 |

Conclusion: MassGIS does not publish a current roof height or LiDAR building height product that covers Medford, as far as these public listings show. The 2021 point clouds are the state source for deriving one. That is Stage 5. Two things would settle this fully: reading the mass.gov LiDAR page (blocked to automated requests here, a person can open it in a browser), and asking MassGIS whether the NDSM building heights used for lean shifting were ever kept.

## Not verified

- License and terms on the mass.gov Building Structures page. HTTP 403. Embedded metadata says "Use constraints: None".
- The 30 boundary-crossing rows on the hosted layer. Queries on `TOWN_ID2` failed.
- Hosted layer spread of `SOURCEDATE` and `SOURCETYPE`. Statistics queries failed. The spread above is from the download only.
- Whether the old Boston 2002 height set includes Medford.

## Saved evidence

All in `sources/medford/buildings/` (not in git). SHA-256 of each saved file:

| File | SHA-256 |
| --- | --- |
| structures_poly_176.zip | `e40994b7417fa0eb34abb93675e668d44eb95e843d85073fb65d871e2b9be108` |
| Downloadlinks_Structures.xlsx (MassGIS link sheet, S3 Last-Modified 2021-11-17) | `70a0bac6ed6a4bf6cdc2b04e7fa8569ec9f6ff8f61d57001166beda5f3ab9493` |
| s3_listing_shapefiles_structures.xml | `2b2d93bffe70f91ea80fb563ec52e4ecf18978d56dc2d8bdc9a80df77a471438` |
| s3_listing_gdbs_structures.xml | `12eb901b363a593b0bbc57a4bcdc9b0fa547a11d7c2065abf869e0db696aba81` |
| hosted_layer0.json | `53495efd7cd56464bf1f8884b5e5122af71a0b93447a83546a52524d9fb01760` |
| hosted_count_town176.json and hosted_count_town176_recheck.json (identical) | `56ba4622b5fb48b1b294767359f28534c97698460e664a99ecbdfbb98adc0b22` |
| hosted_services_index.json | `d762960dbd0d5c9be6f61a7d609516ed2443d060c3d6a19f0f5e00c324fd6634` |
| agol_downloadstructureslinks_176.json | `02aa9d671386e392ad8697c57bb78f13c51a9b26dfd7ba82da3ce9b6f5350fbe` |
| agol_downloadstructureslinks_neighbours.json | `1e9190cddb2a0b0a1ba92362bde3b12612276e368bbbfdf03735337627f4c209` |
| arcgisserver_LiDAR_folder.json | `96c63cc29bc861b374c646593e043e0c6eccc069ceb1ba525c973c60cf4dc7ab` |
| agol_folder_index.json | `f858460ec3710d679a29e89c7e49eb6efa4243679c382c9c83a919bca5354f59` |
| statewide_gdb_range_last200000.bin | `617fa1d79bdca6d377a491429ebd609bbffd360c4f3794003c6ddbd1d2a29724` |
| statewide_gdb_range_38469-140000.bin | `977cb46051b951d9d6e9bbaa455cf1f7ec8874b173f217755530a40dd1b9e8e1` |
| audit_dbf_output.txt | `764368db2c117f46900f4fcd74110aa86326400f580d2ec6c826d713cd0acf1b` |
| medford_spread_output.txt | `3ce8dd9fc2417679b586625bedee60c509b4c9908988afa237c22cfd7a5729ad` |
| tools/audit_dbf.py | `743b2ba1cdd65eb8ab9aea97597efb11a35f5e67b4c81aa62051f3adc857862c` |
| tools/medford_spread.py | `ce3700234b4fae26e6aed7e7275fef1bd37d63cc6eb46ea944f7ed50a8499d60` |
| tools/zipdir.py | `14b4131bdaf1545bf7937b65356897915d899f21b8ee5606711b68c5f18751eb` |
| tools/gdbfields.py | `2ff68691044f50e6eaedb42f3f937256f4e69a6ccd048729fd07669814f45e79` |

The scripts use the Python 3.13 standard library only. They live outside git with the raw data. If the owner wants them reviewable, the Stage 3 builder can take them over.

Source register rows: [data/medford/source-dates.d/buildings.csv](../../../data/medford/source-dates.d/buildings.csv).

## Reproduce

```sh
mkdir -p sources/medford/buildings/extract
curl -s -o sources/medford/buildings/structures_poly_176.zip \
  https://s3.us-east-1.amazonaws.com/download.massgis.digital.mass.gov/shapefiles/structures/structures_poly_176.zip
shasum -a 256 sources/medford/buildings/structures_poly_176.zip
unzip -o -q sources/medford/buildings/structures_poly_176.zip -d sources/medford/buildings/extract
python3.13 -I sources/medford/buildings/tools/audit_dbf.py \
  sources/medford/buildings/extract/structures_poly_176.dbf \
  sources/medford/buildings/extract/structures_poly_176.shp
python3.13 -I sources/medford/buildings/tools/medford_spread.py \
  sources/medford/buildings/extract/structures_poly_176.dbf
curl -s "https://services1.arcgis.com/hGdibHYSPO59RG1h/ArcGIS/rest/services/Building_Structures/FeatureServer/0/query?where=TOWN_ID%3D176&returnCountOnly=true&f=json"
```

The download changes when MassGIS republishes it. A new SHA-256 means a new edition, and the counts above apply only to the edition with SHA-256 `e40994b7…be108`.
