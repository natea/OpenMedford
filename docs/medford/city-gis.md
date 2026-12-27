# City of Medford public ArcGIS layers (AxisGIS)

Stage 1, task 1.8 of the OpenSpec change `port-to-medford`. This page records what the City's public ArcGIS Online account holds, as seen anonymously on 2026-12-27 UTC. It builds nothing and reuses no feature data.

**Reuse terms: unconfirmed.** No layer or item publishes a license that grants reuse. The parcel layer's own metadata says the parcel data is "in the public domain" (quoted below), but nothing else does, and the City has not answered. Treat every layer as not yet cleared for use until the City replies (task 1.10 drafts the request).

## How this was gathered

- Anonymous HTTPS GET requests only, with no sign-in, token or key. I did not open the AxisGIS page (`https://www.axisgis.com/MedfordMA/`), so I never saw the token, passphrase or token server it embeds.
- Base URL for every service below: `https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services` (written `B` below).
- I saved service and layer descriptions, item pages, count queries and statistics queries. The only feature rows saved are a 20-building sample of `FID`, `TYPE`, `ELEV`, `HEIGHT` and centroid (for the height check), and the list of object ids used to pick that sample. No bulk download.
- Every request is logged with UTC time, HTTP status, SHA-256, size, local path and URL in `sources/medford/city-gis/fetch-log.tsv`. `sources/medford/city-gis/SHA256SUMS` lists every saved file. Raw files stay out of git (`/sources/medford/` is in `.gitignore`).
- The scripts that made every file are in `sources/medford/city-gis/scripts/` (`fetch.py`, `meta.py`, `counts.py`, `stats.py`, `items.py`, `inventory.py`, `register.py`, `compare_elev_usgs.py`, `verify_counts.py`). Run them from `sources/medford/city-gis` with `python3.13 -I`.
- Register rows: `data/medford/source-dates.d/city-gis.csv`, 132 rows (one per layer or table, plus the directory, the web map item, metadata, comparison queries and the USGS sample).
- A count query is `B/<service>/FeatureServer/<layer>/query?where=1%3D1&returnCountOnly=true&f=json`, saved as `sources/medford/city-gis/queries/<service>-<layer>-count.json`. Statistics queries are saved under the names given in each section, also in `queries/`.

## The account and the web map

| Item | Value |
| --- | --- |
| Org | ArcGIS Online org `nzMSKLOsq7M5AxXJ`, name "City of Medford, MA", access public (`items/org-portal.json`) |
| Services | 62 hosted feature services listed anonymously (`services.json`, retrieved 2026-12-27T03:14:37Z). The task brief said 63 when last listed. I cannot tell whether one was removed or is not public |
| Web map | item `15593c9519a04396bd2c8c05a12b79e0`, title "AxisGIS Public", snippet "Primary Webmap that drives AxisGIS", access public, created 2026-11-04T20:23:58Z, modified 2026-11-27T21:31:00Z (`item-15593c9519a04396bd2c8c05a12b79e0.json`) |
| Web map credit | `accessInformation`: "CAI Technologies" |
| Web map license | `licenseInfo`: empty string |
| Layers it draws | Tax parcels, buildings and streets from `AxisGISDataSync` (layers 2, 3, 4, 5, 6, 7), zoning overlays (`PDD_1` to `PDD_3`, `MBTA3A_Boundary`, `Zoning`), `Historic_Districts`, `City_Open_Space`, `Trails`, `Utility_Towers`, `ACS_Low_Moderate_Income`, `Regional_Map`, plus outside services: MassDOT rail inventory, MassGIS water features and MassDOT roads. A "Tax Map Text" layer goes through an ArcGIS proxy URL (`utility.arcgis.com/usrsvcs/...`). I did not query it (`item-15593c9519a04396bd2c8c05a12b79e0-data.json`) |

### What the item pages say about terms

The "Terms of Use" box on an ArcGIS item page is the `licenseInfo` field. I read it on the item page of all 62 services (`items/<itemId>.json`, item ids in `items/service-item-ids.json`).

- 56 services: `licenseInfo` is an empty string.
- 3 scenario services owned by a second org account (`3729b7e7..._pws`, `af93cef8..._pws`, `dcb077b7..._pws`): `licenseInfo` is null.
- `Abutting_Municipalities`, `Medford_City_BND_Poly`, `Medford_City_Boundary` (MassGIS town boundaries): `licenseInfo` holds the MassGIS use constraint. It begins "Use constraints: This data set, like all other cartographic products may contain inherent aberrations in geography or thematical errors." and ends "These boundaries are suitable for map display and planning purposes. They cannot be used as a substitute for the work of a professional land surveyor." It disclaims liability and grants nothing.
- `ServiceLine_viewing_...` (excluded below): `licenseInfo` is Esri's Apache License 2.0 notice, "Copyright 2025 Esri ... Licensed under the Apache License, Version 2.0". It is the notice for Esri's solution template, not a license for the City's data.

Layer metadata adds one statement. The tax parcel layer metadata (`B/AxisGISDataSync/FeatureServer/2/metadata`, saved redacted as `services/AxisGISDataSync/layer-2-metadata.redacted.xml`) says:

- `useLimit`: "This parcel data is in the public domain and should not be redistributed for a fee beyond reproduction costs."
- `useLimit` and `useconst`: "This data may be appropriate for planning purposes. It should not be utilized where legal and surveyed property boundaries are required."
- `accconst`: "This digital parcel data layer is considered to be in the public domain and will become accessible for download and display from the MassGIS website: http://www.mass.gov/mgis"

That text is the MassGIS Level 3 parcel template and covers the parcel layer only. The served file named contact people with telephone numbers and email addresses, so I kept a copy with 45 contact elements redacted and deleted the original. Its SHA-256 as served is in `layer-2-metadata.REDACTION.txt` and in the register.

`design.md` quotes the AxisGIS site as saying its data is "for planning and informational purposes only". I did not recheck that, because checking it means opening the page that holds the token.

## Key layers

Last edit is the layer's `editingInfo.lastEditDate` (when the hosted copy was last written, not when the data was captured). "Credit" is the layer's `copyrightText`. Every key layer has an empty `licenseInfo` on its item page, so no license is published for any of them.

| Layer | URL | Geometry | Rows | Last edit (UTC) | Credit | Fields |
| --- | --- | --- | --- | --- | --- | --- |
| Tax parcels `M176TaxPar` | `B/AxisGISDataSync/FeatureServer/2` | Polygon | 14,823 | 2026-11-25 18:53 | "Parcel mapping data maintained by CAI Technologies." | `OBJECTID`, `MAP_PAR_ID`, `LOC_ID`, `POLY_TYPE`, `MAP_NO`, `SOURCE`, `PLAN_ID`, `LAST_EDIT`, `BND_CHK`, `NO_MATCH`, `TOWN_ID`, `Type`, `Parcel_Num`, `Full_Num`, `Orig_Map_No`, `Shape__Area`, `Shape__Length` |
| Other legal `M176OthLeg` | `B/AxisGISDataSync/FeatureServer/3` | Polygon | 1,751 | 2026-11-25 18:53 | none | `OBJECTID`, `MAP_PAR_ID`, `LEGAL_TYPE`, `LS_BOOK`, `LS_PAGE`, `REG_ID`, `TAXPAR_ID`, `TOWN_ID`, `Shape__Area`, `Shape__Length` |
| Map grid `grid80` | `B/AxisGISDataSync/FeatureServer/4` | Polygon | 144 | 2026-11-25 18:53 | none | `OID`, `PageName`, `PageNumber`, `Shape__Area`, `Shape__Length` |
| Structure outlines `BUILDING_POLY` | `B/AxisGISDataSync/FeatureServer/5` | Polygon | 44,812 | 2026-11-25 18:53 | none | `FID`, `LAYER`, `TYPE`, `ELEV`, `HEIGHT`, `Shape_Leng`, `Building_N`, `Building_C`, `LicensedCh`, `Shape__Area`, `Shape__Length` |
| Streets `QM_Online_Streets` | `B/AxisGISDataSync/FeatureServer/6` | Polyline | 1,052 | 2026-11-25 18:53 | none | `FID`, `FRC`, `FOW`, `STATE`, `FULLNAME`, `FULLNAME1`, `RENDER_CL`, `SHIELDNUM`, `SHIELD_CL`, `SHIELD_MAS`, `SHIELD_LBL`, `CARTO`, `Shape__Length` |
| Piled parcels `PiledParcels` | `B/AxisGISDataSync/FeatureServer/7` | Polygon | 18,603 | 2026-11-25 18:53 | none | `OBJECTID`, `ParcelNumber`, `GisFullNumber`, `CamaFullNumber`, `Zone`, `Nhbd`, `Price`, `SaleDate`, `Total_Assessed_Parcel_Value`, `SalesRatio`, `LND_SITE_INDEX`, `year_built`, `EYB`, `Style_Desc`, `Shape__Area`, `Shape__Length` |
| Address points | `B/Address_Locations/FeatureServer/0` | Point | 17,971 | 2023-07-06 18:53 | none | 46 fields: `OBJECTID`, `ADDR_PT_ID`, `X`, `Y`, `POINT_TYPE`, `ADDRESS_ID`, `ADDR_NUM`, `STREETNAME`, `REL_LOC`, `SITE_NAME`, `BUILDING`, `FLOOR`, `UNIT`, `OTHER_LOC`, `SUBSITE`, `ZIPCODE`, `NEIGHBORHD`, `COMMUNITY`, `TOWN`, `STATE`, `NUM1_PFX`, `NUM1`, `NUM1_TXT`, `NUM1_SFX`, `NUM2_PFX`, `NUM2`, `NUM2_TXT`, `NUM2_SFX`, `PRE_MOD`, `PRE_DIR`, `PRE_TYPE`, `BASE`, `POST_TYPE`, `USPS_TYPE`, `POST_DIR`, `POST_MOD`, `STRNAME_ID`, `SITENM_ID`, `COMM_ID`, `ADDRTWN_ID`, `GEOTOWN_ID`, `EDIT_DATE`, `MATCHFIELD`, `SOURCE`, `NOTES`, `UNIQUE_ID` |
| Sidewalks | `B/Sidewalk/FeatureServer/8` | Polygon | 11,775 | 2023-07-06 19:02 | none | `OBJECTID`, `Type`, `Shape__Area`, `Shape__Length` |
| Driveways | `B/Driveway/FeatureServer/12` | Polygon | 11,740 | 2023-07-06 19:08 | none | `OBJECTID`, `Type`, `Shape__Area`, `Shape__Length` |
| Road centerlines `Road_CL_All` | `B/Road_CenterLine/FeatureServer/0` | Polyline | 852 | 2025-03-28 11:12 | none | `OBJECTID`, `Type`, `ROAD_NAME`, `ROAD_STATUS`, `Shape__Length` |
| Zoning (service `Zoning`, layer named `Zoning_2025`) | `B/Zoning/FeatureServer/0` | Polygon | 14,889 | 2026-05-19 17:43 | none | `OBJECTID`, `Zoning_Classification`, `Innes_Check`, `Innes_Classification`, `Innes_Descrip`, `Shape__Area`, `Shape__Length` |
| Zoning 2025 | `B/Zoning_2025/FeatureServer/0` | Polygon | 14,889 | 2026-05-14 18:54 | none | same 7 fields as `Zoning` |
| Open space | `B/City_Open_Space/FeatureServer/100` | Polygon | 48 | 2026-11-04 17:32 | none | `OBJECTID`, `Name`, `SHAPE_Leng`, `Shape__Area`, `Shape__Length` |
| Parks and recreation areas | `B/City_Open_Space/FeatureServer/101` | Polygon | 78 | 2026-11-04 17:32 | none | `OBJECTID`, `LAYER`, `TYPE`, `ELEV`, `NAME`, `Shape__Area`, `Shape__Length` |
| Cemeteries | `B/City_Open_Space/FeatureServer/99` | Polygon | 2 | 2026-11-04 17:32 | none | `OBJECTID`, `LAYER`, `TYPE`, `ELEV`, `NAME`, `Shape__Area`, `Shape__Length` |
| Recreation (fields and courts) | `B/Recreation/FeatureServer/9` | Polygon | 99 | 2023-07-06 19:04 | none | `OBJECTID`, `Type`, `Shape__Area`, `Shape__Length` |
| Trails | `B/Trails/FeatureServer/75` | Polygon | 42 | 2026-11-04 17:10 | none | `OBJECTID`, `LAYER`, `TYPE`, `ELEV`, `Shape__Area`, `Shape__Length` |
| Historic districts | `B/Historic_Districts/FeatureServer/90` | Polygon | 2 | 2026-11-04 17:37 | none | `OBJECTID`, `Id`, `HistoricDi`, `Shape__Area`, `Shape__Length` |
| Municipal tree inventory `Tree_Inventory` | `B/Municipal_Tree_Inventory/FeatureServer/0` | Point | 10,151 | 2026-06-25 15:10 | none | `OBJECTID`, `inspect_dt`, `inv_date`, `Tree_ID`, `Common_Name`, `Scientific_Name`, `Park_Name`, `Diameter_at_Breast_Height`, `Condition`, `Location_or_Address`, `Street_Name`, `Forestry_Mun_Tree_Date`, `Newly_Planted_Trees_Species`, `City_Wide_Tree_Species`, `Newly_Planted_Trees_Latin_Name`, `Newly_Planted_Trees_Year`, `Notes`, `Additional_Notes` |
| Davey trees | `B/Davey_Trees/FeatureServer/0` | Point | 9,586 | 2026-11-09 15:52 | none | same 18 fields as the inventory |
| Newly planted trees 2022 | `B/Newly_Planted_Trees_2022/FeatureServer/0` | Point | 175 | 2026-11-09 15:47 | none | same 18 fields |
| Newly planted trees 2023 | `B/Newly_Planted_Trees_2023/FeatureServer/0` | Point | 173 | 2026-11-09 15:49 | none | same 18 fields |
| Newly planted trees 2024 | `B/Newly_Planted_Trees_2024/FeatureServer/0` | Point | 101 | 2026-11-09 15:50 | none | same 18 fields |
| Newly planted trees 2025 | `B/Newly_Planted_Trees_2025/FeatureServer/0` | Point | 116 | 2026-11-09 15:51 | none | same 18 fields |

Item descriptions add little. `AxisGISDataSync` (item `7cad74840d1e4f8c887d42039930b48f`): "Parcel boundaries are piled up with all property addresses coming from the CAMA system. CAI runs a process to periodically refresh this data from the AxisGIS servers." Credit "CAI Technologies". `City_Open_Space`, `Historic_Districts`, `Trails`, `Utility_Towers` and `ACS_Low_Moderate_Income` have snippets saying "Shown publicly on AxisGIS". The parcel layer description ends "Annual parcel updates completed March 2026. Geometry and attribute data updated on 03/2026."

### Sale price and sale date

`PiledParcels` (layer 7) holds `Price`, `SaleDate`, `SalesRatio` and `Total_Assessed_Parcel_Value`. I recorded the field names and the row count only. No value from those fields was requested or saved. Any later use must drop `Price`, `SaleDate` and `SalesRatio`.

### Parcels

- 14,823 rows, all `TOWN_ID` 176 (`queries/parcel-by-town.json`). `LOC_ID` is present on all 14,823 (`queries/parcel-taxpar-locid.json`) and has 14,823 distinct values (`queries/parcel-distinct-locid.json`).
- `POLY_TYPE`: FEE 14,307, TAX 469, ROW 20, RAIL_ROW 19, WATER 5, PRIV_ROW 3 (`queries/parcel-by-polytype.json`).
- `LAST_EDIT` ranges from 20110727 to 20260304 (`queries/parcel-lastedit.json`).
- `M176OthLeg`: FEE 1,147, EASE 604 (`queries/othleg-by-type.json`).

### Structure outlines, `HEIGHT` and `ELEV`

Rows by `TYPE` (`queries/bldg-by-type.json`): BUILDING 15,235; DECK 12,346; OUT BUILDING 8,453; PATIO 7,579; POOL - ABOVE GROUND 549; POOL - INGROUND 434; MISC_STRUCTURE 103; RUIN 55; MOBILE HOME 37; FOUNDATION 10; OVERHEAD_WALKWAY 10; blank 1. Total 44,812. 20 BUILDING rows have a blank `LAYER`; the other 15,215 have `LAYER` BLDG_GEN (`queries/bldg-by-layer-type.json`).

**What the metadata says.** The layer metadata (`B/AxisGISDataSync/FeatureServer/5/metadata`, saved as `services/AxisGISDataSync/layer-5-metadata.xml`) gives:

- feature class `BUILDING_POLY`, created 2011-08-30, metadata date 2021-11-02, one process step "Dataset copied." dated 2011-08-30, source and links "withheld";
- source coordinate system NAD 1983 StatePlane Massachusetts Mainland FIPS 2001 Feet (EPSG 2249, US survey feet), with a NAVD 1988 vertical coordinate system;
- 44,806 features at the 2021 metadata date;
- `ELEV` and `HEIGHT` as Double fields with no definition, no unit, no method and no source date.

So **no metadata states the unit, method or capture date of `HEIGHT` or `ELEV`.** The item page, the layer description (empty) and the item metadata (`items/7cad74840d1e4f8c887d42039930b48f-metadata.xml`) say nothing more.

**Summary statistics by `TYPE`** (`queries/bldg-height-by-type.json`, `queries/bldg-height-pos-by-type.json`, `queries/bldg-height-zero-by-type.json`, `queries/bldg-elev-by-type.json`, `queries/bldg-elev-zero-by-type.json`). No row has a null `HEIGHT` (`queries/bldg-height-null-by-type.json` is empty).

| TYPE | Rows | `HEIGHT` > 0 | `HEIGHT` = 0 | `HEIGHT` min to max (all rows) | `HEIGHT` mean (all rows) | `HEIGHT` std dev | `ELEV` = 0 | `ELEV` min to max | `ELEV` mean |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BUILDING | 15,235 | 15,215 | 20 | 0 to 147.86 | 29.80 | 7.84 | 20 | 0 to 236.84 | 81.51 |
| DECK | 12,346 | 12,341 | 5 | 0 to 109.94 | 8.50 | 5.52 | 5 | 0 to 215.43 | 62.54 |
| OUT BUILDING | 8,453 | 8,453 | 0 | 1.46 to 53.50 | 10.59 | 3.33 | 0 | 9.70 to 272.74 | 62.79 |
| PATIO | 7,579 | 0 | 7,579 | 0 to 0 | 0 | 0 | 2 | 0 to 208.80 | 58.79 |
| POOL - ABOVE GROUND | 549 | 0 | 549 | 0 to 0 | 0 | 0 | 0 | 9.67 to 195.95 | 65.23 |
| POOL - INGROUND | 434 | 0 | 434 | 0 to 0 | 0 | 0 | 0 | 8.46 to 192.46 | 75.31 |
| MISC_STRUCTURE | 103 | 0 | 103 | 0 to 0 | 0 | 0 | 0 | 6.51 to 273.33 | 89.45 |
| RUIN | 55 | 0 | 55 | 0 to 0 | 0 | 0 | 0 | 11.95 to 201.74 | 64.20 |
| MOBILE HOME | 37 | 37 | 0 | 5.55 to 13.38 | 9.17 | 1.77 | 0 | 14.35 to 184.62 | 41.83 |
| FOUNDATION | 10 | 0 | 10 | 0 to 0 | 0 | 0 | 1 | 0 to 100.25 | 25.50 |
| OVERHEAD_WALKWAY | 10 | 0 | 10 | 0 to 0 | 0 | 0 | 0 | 25.67 to 125.67 | 68.24 |
| blank | 1 | 0 | 1 | 0 | 0 | n/a | 1 | 0 | 0 |

For the 15,215 BUILDING rows with `HEIGHT` > 0: minimum 2.70, maximum 147.86, mean 29.84, std dev 7.77 (`queries/bldg-height-pos-by-type.json`). The 20 BUILDING rows with `HEIGHT` 0 are the same 20 rows that have `ELEV` 0 and a blank `LAYER` (`queries/bldg-building-zero-height-elev-blanklayer.json`).

**Planimetric unit.** The source length field `Shape_Leng` sums to 2,691,971.1 over BUILDING rows, against 1,115,867.9 for the hosted Web Mercator `Shape__Length`, a ratio of 2.412 (`queries/bldg-length-ratio.json`). US survey feet against Web Mercator metres at latitude 42.42 N would give about 2.422. That fits the stated EPSG 2249 feet source. It says nothing directly about `HEIGHT`.

**Independent check on 20 buildings.** I took every 760th id from the 15,215 BUILDING ids with `HEIGHT` > 0 (`queries/bldg-ids-building-height-pos.json`, sample in `queries/bldg-sample20.json`) and asked the USGS 3DEP Elevation Point Query Service for the bare-earth ground elevation, in feet, at each outline's centroid (`queries/usgs-epqs/fid-<FID>.json`). Command: `python3.13 -I scripts/compare_elev_usgs.py`. Output, run 2026-12-27:

```
FID | ELEV | HEIGHT | USGS ground ft | ELEV-ground | ELEV-HEIGHT-ground | 3DEP acquisition
1 | 108.6 | 37.8 | 71.7 | 36.9 | -0.8 | 3/6/2021
1080 | 56.6 | 35.6 | 21.2 | 35.4 | -0.2 | 3/6/2021
2285 | 72.0 | 58.9 | 13.3 | 58.7 | -0.2 | 3/6/2021
3497 | 70.8 | 27.7 | 42.9 | 27.8 | 0.1 | 3/6/2021
4727 | 49.9 | 35.6 | 14.0 | 35.9 | 0.4 | 3/6/2021
6012 | 47.6 | 32.0 | 15.8 | 31.8 | -0.3 | 3/6/2021
7267 | 54.6 | 30.3 | 23.4 | 31.3 | 1.0 | 3/6/2021
8493 | 37.4 | 24.6 | 13.0 | 24.4 | -0.1 | 3/6/2021
9771 | 47.2 | 31.0 | 16.6 | 30.6 | -0.4 | 3/6/2021
11082 | 146.0 | 28.3 | 115.4 | 30.6 | 2.2 | 3/6/2021
12317 | 62.0 | 30.4 | 31.5 | 30.4 | -0.0 | 3/6/2021
21846 | 42.5 | 32.7 | 10.0 | 32.4 | -0.2 | 3/6/2021
23229 | 71.4 | 35.3 | 36.1 | 35.3 | 0.0 | 3/6/2021
28731 | 79.1 | 24.8 | 54.4 | 24.7 | -0.1 | 3/6/2021
30354 | 90.5 | 26.1 | 63.9 | 26.7 | 0.6 | 3/6/2021
31648 | 60.1 | 17.9 | 42.7 | 17.4 | -0.5 | 3/6/2021
32864 | 69.5 | 29.4 | 40.4 | 29.1 | -0.3 | 3/6/2021
34045 | 139.8 | 29.0 | 110.8 | 29.0 | -0.0 | 3/6/2021
35225 | 163.0 | 31.2 | 130.0 | 33.0 | 1.8 | 3/6/2021
36415 | 172.1 | 21.7 | 150.0 | 22.2 | 0.4 | 3/6/2021
n=20 ELEV-HEIGHT-ground mean 0.16 median -0.05 min -0.84 max 2.23
```

What this shows: for all 20 buildings, `ELEV` minus `HEIGHT` matches the USGS ground elevation in feet within 2.3 ft. So in this sample `ELEV` behaves like a roof elevation in feet above the vertical datum, and `HEIGHT` behaves like `ELEV` minus ground, in feet. What it does not show:

- whether `ELEV` is the highest roof point, a mean roof or something else;
- how and when the values were captured. The USGS lidar date (2021) is the date of the reference ground, not of the City's data. The feature class dates from 2011;
- that the result holds for the 15,195 BUILDING rows not sampled.

I did not compare heights with published building heights. I found no public source that names these outlines, and matching one by guess would break the rules. What would settle unit, method and date: a statement from the City or CAI Technologies, or the original planimetric delivery report.

**Other fields.** `Building_C` is a category ("OTHER" on 44,049 rows) and `Building_N` names 307 Medford Housing Authority outlines plus schools, churches and public buildings. `LicensedCh` is "Yes" on 48 rows and "No" on 1 (`queries/bldg-by-namefields.json`). Neither field is defined in the metadata.

### Address points

- `POINT_TYPE`: BC 10,037; BMP 4,080; blank 3,792; PC 42; ABC 15; DBMP 3; NEW 2 (`queries/addr-by-pointtype.json`).
- `SOURCE`: MassGIS 14,156; City 3,814; blank 1 (`queries/addr-by-source.json`).
- `EDIT_DATE` ranges from 2014-03-03 to 2017-02-07 UTC (`queries/addr-editdate.json`).

### Streets, sidewalks, driveways and centerlines

- `Sidewalk`: all 11,775 rows `Type` SWALK (`queries/Sidewalk-by-type.json`).
- `Driveway`: PAVED 11,593, UNPAVED 147 (`queries/Driveway-by-type.json`).
- `Road_CenterLine` by `Type` and `ROAD_STATUS` (`queries/roadcl-by-type-status.json`): PAVED Public 421, PAVED Private 271, PAVED Somerville 59, PAVED Roads Under Other Jurisdiction 41, PAVED Malden 36, PAVED Winchester 13, PAVED Arlington 5, PAVED Stoneham 3, PAVED Everett 1, ALLEY Private 1, UNPAVED Roads Under Other Jurisdiction 1.
- `QM_Online_Streets` (layer 6) by `FRC`: 0: 6, 3: 44, 4: 68, 5: 103, 6: 503, 7: 327, 8: 1 (`queries/streets6-by-frc.json`). The meaning of `FRC` and `FOW` is not documented.
- `Streets` (service, layer 7) is 39 polygons: CEMUNPAVED 15, ALLEY 11, UNPAVED 7, PAVED 5, CEMPAVED 1 (`queries/Streets-by-type.json`).
- A second outline layer, `Buildings_Structures` (31,590 polygons, last edit 2023-07-06), has `Type` BLDG 13,804, MINOR 8,397, DECK 7,166, PATIO 1,410, POOL-INGROUND 394, POOL-ABOVE 361, OTHER 16, RUIN 15, COURTYARD 12, U/C 12, TANK 2, FOUNDATION 1 (`queries/Buildings_Structures-by-type.json`). It has no height field. It differs from `BUILDING_POLY` in count and types.

### Zoning

`Zoning` and `Zoning_2025` give the same row count (14,889), the same 25 classes with the same counts (`queries/zoning-by-class.json`, `queries/zoning2025-by-class.json`) and the same total area, 241,139,682.5 square feet (the layers are in EPSG 2249 feet) (`queries/zoning-area.json`, `queries/zoning2025-area.json`). Both layers are named `Zoning_2025`. Largest classes: GR 5,640; SF2 4,165; SF1 3,529; APT1 325; APT2 245; I 205. 50 rows are `No_ZValue`. The row count suggests one polygon per parcel or part, but I did not check that. No zoning reading is made here.

### Open space, recreation, trails, historic districts

- `Parks_Rec`: PARK_REC_AREA 76, PARK 2 (`queries/parksrec-by-type.json`). `Recreation`: PLAYGROUND 40, BASKETBALL 20, BASEBALL 13, TENNIS 11, SOCCER 7, FIELD 3, SOFTBALL 3, FOOTBALL 1, HOCKEY 1 (`queries/Recreation-by-type.json`).
- `Trails`: TRAIL_UNPAVED 38, TRAIL_PAVED 4, stored as polygons (`queries/trails-by-type.json`).
- `Historic_Districts`: "Hillside Avenue Historic District" and "Mary Simonds Historic District", one polygon each (`queries/historic-by-name.json`).

### Trees

- `Municipal_Tree_Inventory` (10,151) equals `Davey_Trees` (9,586) plus the four yearly planting layers (175 + 173 + 101 + 116 = 565). Its `Newly_Planted_Trees_Year` groups are 2022: 175, 2023: 173, 2024: 101, 2025: 116 and blank 9,586, matching each layer's count exactly (`queries/Municipal_Tree_Inventory-by-year.json` and the four `queries/Newly_Planted_Trees_<year>-by-year.json`). That the rows are the same trees is an inference from the counts, not a row match.
- `Davey_Trees` `inv_date` runs from 2020-04-14 to 2025-03-31, in three campaigns: April 2020, March 2024 and January to March 2025 (`queries/Davey_Trees-by-invdate.json`). No `Newly_Planted_Trees_Year` is set on it.
- `Condition` in the inventory: Fair 4,024; Good 3,833; N/A 1,316; Poor 715; Dead 53; blank 210 (`queries/Municipal_Tree_Inventory-by-condition.json`). `Diameter_at_Breast_Height` is set on 9,942 rows, 0 to 60, mean 10.33, unit not stated (`queries/Municipal_Tree_Inventory-dbh.json`).
- Many planting rows have no `inv_date` (2022: 40, 2023: 41, 2024: 30, 2025: 98), and those that do carry dates from the same survey campaigns as `Davey_Trees`, some earlier than the planting year (`queries/Newly_Planted_Trees_<year>-by-invdate.json`). The field is not a planting date.
- An older `New_Tree_Plantings_2` layer (180 points, last edit 2023-06-23) has `St_Num`, `Street_Name`, `Species`, `Notes` and no year field. Its snippet is the string "i8t7oitlioh".
- Lane 1.9 compares the planting layer totals with the City planting lists in `docs/medford/audit/tree-plantings.md`.

## Comparison with MassGIS

| Measure | City layer | MassGIS | Query |
| --- | --- | --- | --- |
| Tax parcel polygons, Medford | 14,823 rows, 14,823 distinct `LOC_ID` | 14,823 polygons in the Level 3 shapefile `M176TaxPar_CY26_FY26` (register row `massgis-l3-m176-taxpar` in `data/medford/source-dates.d/parcels.csv`, lane 1.2) | `queries/AxisGISDataSync-2-count.json`, `queries/parcel-distinct-locid.json` |
| MassGIS statewide hosted tax parcels, `TOWN_ID` 176 | n/a | 18,609 rows (FY 2026: 18,547, blank 62), 14,786 distinct `LOC_ID`. This layer has one row per assessor record, so its row count is not a polygon count | `queries/massgis-taxparcels-town176-count.json`, `queries/massgis-taxparcels-town176-by-fy.json`, `queries/massgis-taxparcels-town176-distinct-locid.json` |
| Structures typed BUILDING | 15,235 (15,215 with `HEIGHT` > 0) | 17,942 in MassGIS Building Structures for `TOWN_ID` 176 | `queries/bldg-by-type.json`, `queries/massgis-structures-town176-count.json` (`https://services1.arcgis.com/hGdibHYSPO59RG1h/ArcGIS/rest/services/Building_Structures/FeatureServer/0/query?where=TOWN_ID%3D176&returnCountOnly=true&f=json`) |

- Parcels: the City layer and the MassGIS Level 3 shapefile agree at 14,823, and both have `LAST_EDIT` from 20110727 to 20260304. I compared counts and the date range only, not geometry row by row. The statewide hosted layer has 37 fewer distinct `LOC_ID` values (14,786). I did not find out why.
- Buildings: MassGIS has 2,707 more structures than the City has BUILDING outlines. The two layers type things differently (the City splits OUT BUILDING, DECK and others out) and come from different captures. A count gap is not a list of missing buildings. A spatial match would settle it, which needs the City's permission to use the outlines.

## Excluded layers

These layers have fields for resident names, telephone numbers, email, customer account data or complaint owners. I listed them from their layer descriptions only. I ran no query of any kind on them, not even a count.

- `Tree_Requests` (layer 0, point, last edit 2026-07-28): `OBJECTID`, `Stump`, `Private_Way`, `Address_Num`, `Street_Name`, `Resident_Name`, `Tel_Num`, `Comments`, `Date_Requested`, `NOTES`.
- `ServiceLine_viewing_753cad4931334b64a7b8289d22c2050e` (lead service line inventory view, owned by a BlueConduit account in the same org, last edit 2026-12-22): layer 0 `ServiceLine` has `name`, `accountid`, `address` and 48 more fields; table 3 `Notifications` has `phone`, `email`, `mail`; table 4 `Sampling` has `accountid`, `address`. Full lists below.
- `Rodent_Concerns`, `Rodent_Concerns_2023_to_2026`, `Rodent_Concern_Address_Ranges` (complaint records): `Establishment_Name`, `Complaint_Location`, `Owner`, `Assigned_To` and others. Excluded because `Owner` and `Complaint_Location` may identify residents.
- `Weston_Sampson_CCVA_Layers3` (26 layers and tables of climate vulnerability scoring): fields include `Phone`, `USER_NAME`, `FEE_OWNER`, `OWNER_ABRV`. Excluded for `Phone`.

Full field lists of the excluded layers (one entry per distinct schema):


- `Tree_Requests` layer 0 `Tree_Requests` (10 fields): `OBJECTID`, `Stump`, `Private_Way`, `Address_Num`, `Street_Name`, `Resident_Name`, `Tel_Num`, `Comments`, `Date_Requested`, `NOTES`
- `ServiceLine_viewing_...` layer 0 `ServiceLine` (51 fields): `OBJECTID`, `accountid`, `address`, `location`, `name`, `sensitivepop`, `disadvantaged`, `utilassetid`, `utilmaterial`, `everlead`, `utilinstalldate`, `utildiameter`, `utilsource`, `utilverified`, `utilverifmethod`, `utilverifdate`, `utilstatus`, `utilnotes`, `custassetid`, `custmaterial`, `custinstalldate`, `custdiameter`, `custsource`, `custverified`, `custverifmethod`, `custverifdate`, `custstatus`, `custnotes`, `bothsidesstatus`, `leadconnector`, `leadsolder`, `otherfittings`, `buildingtype`, `pointofentry`, `copperwithlead`, `samplingsite`, `replacestatus`, `utilscheddate`, `utilreplacedate`, `custscheddate`, `custreplacedate`, `filter`, `yearstructbuilt`, `GlobalID`, `created_user`, `created_date`, `last_edited_user`, `last_edited_date`, `utilleadpred`, `recinspectionsite`, `custleadpred`
- `ServiceLine_viewing_...` layer 3 `Notifications` (17 fields): `OBJECTID`, `reason`, `phone`, `phonedate`, `email`, `emaildate`, `mail`, `maildate`, `sitevisit`, `sitevisitdate`, `notes`, `assetguid`, `CreationDate`, `Creator`, `EditDate`, `Editor`, `GlobalID`
- `ServiceLine_viewing_...` layer 4 `Sampling` (22 fields): `OBJECTID`, `accountid`, `address`, `tier`, `sampledby`, `sampledate`, `resultdate`, `leadfirstliter`, `leadfifthliter`, `copperfirstliter`, `copperfifthliter`, `labsampleidfirst`, `labsampleidfifth`, `notes`, `assetguid`, `GlobalID`, `created_user`, `created_date`, `last_edited_user`, `last_edited_date`, `highresultlead`, `highresultcopper`
- `Rodent_Concerns` layer 0 `Rodent_Concerns` (12 fields): `OBJECTID`, `Complaint_ID`, `Year`, `OBJECTID_1`, `Complaint_ID_1`, `Establishment_Name`, `Complaint_Location`, `Owner`, `Complaint_Received`, `Complaint_Type`, `Assigned_To`, `Complaint_Status`
- `Rodent_Concerns_2023_to_2026` layer 0 `Rodent_Concerns_2023_to_2026` (10 fields): `OBJECTID`, `Complaint_ID`, `Year`, `Establishment_Name`, `Complaint_Location`, `Owner`, `Complaint_Received`, `Complaint_Type`, `Assigned_To`, `Complaint_Status`
- `Rodent_Concern_Address_Ranges` layer 0 `Rodent_Concern_Address_Ranges` (12 fields): `OBJECTID`, `Complaint_ID`, `Year`, `OBJECTID_1`, `Complaint_ID_1`, `Complaint_Location`, `Owner`, `Complaint_Received`, `Complaint_Type`, `Assigned_To`, `Complaint_Status`, `Shape__Length`
- `Weston_Sampson_CCVA_Layers3` layer 0 `CriticalAssets` (294 fields): `OBJECTID`, `Loc_name`, `Status`, `Score`, `Match_type`, `Match_addr`, `LongLabel`, `ShortLabel`, `Addr_type`, `Place_addr`, `Phone`, `URL`, `Rank`, `AddBldg`, `AddNum`, `AddNumFrom`, `AddNumTo`, `AddRange`, `Side`, `StPreDir`, `StPreType`, `StName`, `StType`, `StDir`, `BldgType`, `BldgName`, `LevelType`, `LevelName`, `UnitType`, `UnitName`, `SubAddr`, `StAddr`, `Block`, `Sector`, `Nbrhd`, `District`, `City`, `MetroArea`, `Subregion`, `Region`, `RegionAbbr`, `Territory`, `Zone`, `Postal`, `PostalExt`, `Country`, `CntryName`, `LangCode`, `Distance`, `X`, `Y`, `DisplayX`, `DisplayY`, `Xmin`, `Xmax`, `Ymin`, `Ymax`, `ExInfo`, `StrucType`, `StrucDet`, `IN_Address`, `IN_Address2`, `IN_Address3`, `IN_Neighborhood`, `IN_City`, `IN_Subregion`, `IN_Region`, `IN_Postal`, `IN_PostalExt`, `IN_CountryCode`, `USER_CATEGORY`, `USER_SUBCATEGORY`, `USER_FACILITY_TYPE`, `USER_NAME`, `USER_ADDRESS`, `USER_TOWN`, `USER_STATE`, `USER_ZIP`, `USER_Address_1`, `STATION`, `LINE`, `TERMINUS`, `ROUTE`, `town`, `latitude`, `longitude`, `posted`, `fhwaRecord`, `bridgeInspectionDate`, `nhs`, `deckArea`, `created_user`, `created_date`, `last_edited_user`, `last_edited_date`, `bridgeIdentificationNumber`, `structureType`, `yearReconstructed`, `postingSingle`, `bridgeDepartmentNumber`, `typeOfService`, `deckCondition`, `underClearanceM`, `posting3Axle`, `structureCategory`, `structurallyDeficient`, `facilityCarried`, `superstructureCondition`, `structureLength`, `substructureCondition`, `bridgeName`, `dateModified`, `highwayAgencyDistrict`, `yearBuilt`, `culvertCondition`, `posting5Axle`, `structureMaterial`, `posting2Axle`, `bridgeOwner`, `featureIntersected`, `overallCondition`, `yearsOld`, `referenceFeatureMinimum`, `minimumVerticalClearance`, `C_RAILSTAT`, `AMTRAK`, `MAP_STA`, `LINE_BRNCH`, `STATE`, `STOP_ID`, `STOP_NAME`, `TOWN_ID`, `NATID`, `REGAUTH`, `OWNTYPE1`, `OWNTYPE2`, `OWNTYPE3`, `MGMTUNIT`, `DAMLAT`, `DAMLONG`, `LOCSTATUS`, `DAMNAME`, `HAZCODE`, `FID_1`, `case_id`, `faa_ors`, `faa_asn`, `usgs_pr_id`, `eia_id`, `t_state`, `t_county`, `t_fips`, `p_name`, `p_year`, `p_tnum`, `p_cap`, `t_manu`, `t_model`, `t_cap`, `t_hh`, `t_rd`, `t_rsa`, `t_ttlh`, `retrofit`, `retrofit_y`, `t_conf_atr`, `t_conf_loc`, `t_img_srce`, `xlong`, `ylat`, `t_img_date`, `OBJECTID_1`, `ObjectID_12`, `Street_Address`, `NAME`, `CATEGORY`, `SUBCATEGORY`, `FACILITY_TYPE`, `Heat2050_Score`, `Heat2070_Score`, `Heat_Total`, `SLR_2070`, `SLR_2050`, `SLR_Total`, `River_Precip`, `Urban_Flooding_2050_Score`, `Urban_Flooding_2070_Score`, `Urban_Precip_Total`, `TOTAL_Sensitivity`, `TOTAL_AC`, `Vuln_Heat2050`, `Vuln_Heat2070`, `Vuln_SLR2050`, `Vuln_SLR2070`, `Vuln_UrbanFlood2050`, `Vuln_UrbanFlood2070`, `Vuln_River`, `Total_Vuln2050`, `Total_Vuln2070`, `Vuln_Heat2050__Norm_`, `Vuln_Heat2070__Norm_`, `Vuln_SLR2050__Norm_`, `Vuln_SLR2070__Norm_`, `Vuln_UrbanFlood2050__Norm_`, `Vuln_UrbanFlood2070__Norm_`, `Vuln_River__Norm_`, `Total_Vuln2050__Norm_`, `Total_Vuln2070__Norm_`, `COL_AK`, `COL_AL`, `COL_AM`, `COL_AN`, `COL_AO`, `COL_AP`, `COL_AQ`, `COL_AR`, `COL_AS`, `COL_AT`, `COL_AU`, `COL_AV`, `COL_AW`, `COL_AX`, `COL_AY`, `COL_AZ`, `COL_BA`, `COL_BB`, `COL_BC`, `COL_BD`, `COL_BE`, `COL_BF`, `COL_BG`, `COL_BH`, `Q1`, `Q2`, `Q3`, `VULN_2050`, `VULN_2070`, `OID`, `ObjectID_12_13`, `Street_Add`, `NAME_1`, `CATEGORY_1`, `SUBCATEGOR`, `FACILITY_T`, `F2050_Extr`, `F2050_Norm`, `F2050_Sea_`, `F2050_No_1`, `F2050_Ex_1`, `F2050_No_2`, `F2050_Ex_2`, `F2050_No_3`, `F2070_Extr`, `F2070_Norm`, `F2070_Sea_`, `F2070_No_1`, `F2070_Ex_1`, `F2070_No_2`, `F2070_Ex_2`, `F2070_No_3`, `SENSITIVIT`, `Normalized`, `ADAPTIVE_C`, `Normaliz_1`, `Vul_Heat_2`, `Vul_Heat_1`, `Vul_Heat_3`, `Vul_Heat_4`, `Vul_SLR_SS`, `Vul_SLR__1`, `Vul_SLR__S`, `Vul_SLR__2`, `Vuln_PR_20`, `Vuln_PR__1`, `Vul_PU_205`, `Vul_PU_2_1`, `Vul_PU_207`, `Vul_PU_2_2`, `Total_Vuln`, `Total_Vu_1`, `Total_Vu_2`, `Total_Vu_3`, `Sens_Vuln`, `AC_Vuln`, `F2050_Heat`, `F2070_Heat`, `F2050_SLR_`, `F2070_SLR_`, `F2050_PR_V`, `F2070_PR_V`, `F2050_PU_V`, `F2070_PU_V`, `F2050_Tota`, `F2070_Tota`
- `Weston_Sampson_CCVA_Layers3` layer 14 `MedfordAssets_PG_Vuln_PR` (309 fields): `OBJECTID`, `Loc_name`, `Status`, `Score`, `Match_type`, `Match_addr`, `LongLabel`, `ShortLabel`, `Addr_type`, `Place_addr`, `Phone`, `URL`, `Rank`, `AddBldg`, `AddNum`, `AddNumFrom`, `AddNumTo`, `AddRange`, `Side`, `StPreDir`, `StPreType`, `StName`, `StType`, `StDir`, `BldgType`, `BldgName`, `LevelType`, `LevelName`, `UnitType`, `UnitName`, `SubAddr`, `StAddr`, `Block`, `Sector`, `Nbrhd`, `District`, `City`, `MetroArea`, `Subregion`, `Region`, `RegionAbbr`, `Territory`, `Zone`, `Postal`, `PostalExt`, `Country`, `CntryName`, `LangCode`, `Distance`, `X`, `Y`, `DisplayX`, `DisplayY`, `Xmin`, `Xmax`, `Ymin`, `Ymax`, `ExInfo`, `StrucType`, `StrucDet`, `IN_Address`, `IN_Address2`, `IN_Address3`, `IN_Neighborhood`, `IN_City`, `IN_Subregion`, `IN_Region`, `IN_Postal`, `IN_PostalExt`, `IN_CountryCode`, `USER_CATEGORY`, `USER_SUBCATEGORY`, `USER_FACILITY_TYPE`, `USER_NAME`, `USER_ADDRESS`, `USER_TOWN`, `USER_STATE`, `USER_ZIP`, `USER_Address_1`, `USER_Full_Address`, `STATION`, `LINE`, `TERMINUS`, `ROUTE`, `Category`, `Subcategory`, `FacilityType`, `town`, `latitude`, `longitude`, `posted`, `fhwaRecord`, `bridgeInspectionDate`, `nhs`, `deckArea`, `created_user`, `created_date`, `last_edited_user`, `last_edited_date`, `bridgeIdentificationNumber`, `structureType`, `yearReconstructed`, `postingSingle`, `bridgeDepartmentNumber`, `typeOfService`, `deckCondition`, `underClearanceM`, `posting3Axle`, `structureCategory`, `structurallyDeficient`, `facilityCarried`, `superstructureCondition`, `structureLength`, `substructureCondition`, `bridgeName`, `dateModified`, `highwayAgencyDistrict`, `yearBuilt`, `culvertCondition`, `posting5Axle`, `structureMaterial`, `posting2Axle`, `bridgeOwner`, `featureIntersected`, `overallCondition`, `yearsOld`, `referenceFeatureMinimum`, `minimumVerticalClearance`, `C_RAILSTAT`, `AMTRAK`, `MAP_STA`, `LINE_BRNCH`, `STATE`, `STOP_ID`, `STOP_NAME`, `TOWN_ID`, `NATID`, `REGAUTH`, `OWNTYPE1`, `OWNTYPE2`, `OWNTYPE3`, `MGMTUNIT`, `DAMLAT`, `DAMLONG`, `LOCSTATUS`, `DAMNAME`, `HAZCODE`, `FID_1`, `case_id`, `faa_ors`, `faa_asn`, `usgs_pr_id`, `eia_id`, `t_state`, `t_county`, `t_fips`, `p_name`, `p_year`, `p_tnum`, `p_cap`, `t_manu`, `t_model`, `t_cap`, `t_hh`, `t_rd`, `t_rsa`, `t_ttlh`, `retrofit`, `retrofit_y`, `t_conf_atr`, `t_conf_loc`, `t_img_srce`, `xlong`, `ylat`, `t_img_date`, `BUFF_DIST`, `ORIG_FID`, `MINOR_TOT`, `POLY_CODE`, `PWSID`, `PALIS_ID`, `SOURCE`, `MINOR_NUM`, `RESOLUTION`, `NAME`, `JOIN_ID`, `COASTAL`, `POLY_ID`, `SITE_NAME`, `FEE_OWNER`, `OWNER_ABRV`, `OWNER_TYPE`, `MANAGER`, `MANAGR_ABRV`, `MANAGR_TYPE`, `PRIM_PURP`, `PUB_ACCESS`, `LEV_PROT`, `OLI_1_ORG`, `OLI_1_ABRV`, `OLI_1_TYPE`, `OLI_1_INT`, `OLI_2_ORG`, `OLI_2_ABRV`, `OLI_2_TYPE`, `OLI_2_INT`, `OLI_3_ORG`, `OLI_3_ABRV`, `OLI_3_TYPE`, `OLI_3_INT`, `GRANTPROG1`, `GRANTTYPE1`, `GRANTPROG2`, `GRANTTYPE2`, `PROJ_ID1`, `PROJ_ID2`, `PROJ_ID3`, `EOEAINVOLVE`, `ARTICLE97`, `FY_FUNDING`, `GIS_ACRES`, `DEED_ACRES`, `OS_DEED_BOOK`, `OS_DEED_PAGE`, `ASSESS_ACRE`, `ASSESS_MAP`, `ASSESS_BLK`, `ASSESS_LOT`, `ASSESS_SUB`, `ALT_SITE_NAME`, `ATT_DATE`, `BASE_MAP`, `SOURCE_MAP`, `SOURCE_TYPE`, `COMMENTS`, `LOC_ID`, `DCAM_ID`, `FEESYM`, `INTSYM`, `OS_ID`, `CAL_DATE_R`, `FORMAL_SITE_NAME`, `CR_REF`, `OS_TYPE`, `EEA_CR_ID`, `OBJECTID_1`, `ObjectID__`, `CATEGORY_1`, `SUBCATEGORY_1`, `FACILITY_TYPE`, `OBJECTID_12`, `ObjectID_12_13`, `Street_Address`, `NAME_1`, `CATEGORY_12`, `SUBCATEGORY_12`, `FACILITY_TYPE_1`, `F2050_Extreme_Heat__1_5_`, `F2050_Normalized_Extreme_Heat__`, `F2050_Sea_Level_Rise__0_3_`, `F2050_Normalized_SLR__1_4___Not`, `F2050_Extreme_Precip_River__0_4`, `F2050_Normalized_Extreme_Precip`, `F2050_Extreme_Precip_Urban__0_7`, `F2050_Normalized_Extreme_Prec_1`, `F2070_Extreme_Heat__1_5_`, `F2070_Normalized_Extreme_Heat__`, `F2070_Sea_Level_Rise__0_3_`, `F2070_Normalized_SLR__1_4___Not`, `F2070_Extreme_Precip_River__0_4`, `F2070_Normalized_Extreme_Precip`, `F2070_Extreme_Precip_Urban__0_7`, `F2070_Normalized_Extreme_Prec_1`, `SENSITIVITY_SCORING`, `Normalized_Sensitivity_Scoring`, `ADAPTIVE_CAPACITY_SCORING`, `Normalized_Adaptive_Capacity_Sc`, `Vul_Heat_2050__actual_`, `Vul_Heat_2050__norm_`, `Vul_Heat_2070__actual_`, `Vul_Heat_2070__norm_`, `Vul_SLR_SS_2050__actual_`, `Vul_SLR_SS_2050__norm_`, `Vul_SLR__SS_2070___actual_`, `Vul_SLR_SS_2070__norm_`, `Vuln_PR_2050___2070___actual_`, `Vuln_PR_2050__2070__norm_`, `Vul_PU_2050__actual_`, `Vul_PU_2050__norm_`, `Vul_PU_2070__actual_`, `Vul_PU_2070__norm_`, `Total_Vuln_2050__actual_`, `Total_Vuln2050__norm_`, `Total_Vuln_2070__actual_`, `Total_Vuln2070__norm_`, `Sens_Vuln`, `AC_Vuln`, `F2050_Heat_Vuln`, `F2070_Heat_Vuln`, `F2050_SLR_Vuln`, `F2070_SLR_Vuln`, `F2050_PR_Vuln`, `F2070_PR_Vuln`, `F2050_PU_Vuln`, `F2070_PU_Vuln`, `F2050_Total_Vuln`, `F2070_Total_Vuln`, `Shape__Area`, `Shape__Length`
- `Weston_Sampson_CCVA_Layers3` layer 23 `Vuln_Scoring` (57 fields): `OID`, `ObjectID_1`, `Street_Add`, `NAME`, `CATEGORY`, `SUBCATEGOR`, `FACILITY_T`, `F2050_Extr`, `F2050_Norm`, `F2050_Sea_`, `F2050_No_1`, `F2050_Ex_1`, `F2050_No_2`, `F2050_Ex_2`, `F2050_No_3`, `F2070_Extr`, `F2070_Norm`, `F2070_Sea_`, `F2070_No_1`, `F2070_Ex_1`, `F2070_No_2`, `F2070_Ex_2`, `F2070_No_3`, `SENSITIVIT`, `Normalized`, `ADAPTIVE_C`, `Normaliz_1`, `Vul_Heat_2`, `Vul_Heat_1`, `Vul_Heat_3`, `Vul_Heat_4`, `Vul_SLR_SS`, `Vul_SLR__1`, `Vul_SLR__S`, `Vul_SLR__2`, `Vuln_PR_20`, `Vuln_PR__1`, `Vul_PU_205`, `Vul_PU_2_1`, `Vul_PU_207`, `Vul_PU_2_2`, `Total_Vuln`, `Total_Vu_1`, `Total_Vu_2`, `Total_Vu_3`, `Sens_Vuln`, `AC_Vuln`, `F2050_Heat`, `F2070_Heat`, `F2050_SLR_`, `F2070_SLR_`, `F2050_PR_V`, `F2070_PR_V`, `F2050_PU_V`, `F2070_PU_V`, `F2050_Tota`, `F2070_Tota`

The other 23 `Weston_Sampson_CCVA_Layers3` layers and tables repeat one of these three schemas to within two fields (point layers 292 to 294 fields, polygon layers 309, tables 57). Every list is in `sources/medford/city-gis/services/<service>/layer-<id>.json`.

## Every service in the account

One line per service, in the order the directory lists them. Rows are from `queries/<service>-<layer>-count.json`. Last edit is the latest `lastEditDate` among the service's layers. All are public. None publishes a license that grants reuse.

| # | Service | Layers (id: name, geometry, rows) | Last edit (UTC, latest layer) | Credit | Item licenseInfo |
| --- | --- | --- | --- | --- | --- |
| 1 | `Abutting_Municipalities` | 15: Abutting_Municipalities, Polygon, 1,232 | 2023-07-06 19:11Z | Massachusetts Highway Survey Section, MassGIS | MassGIS use constraints (disclaimer) |
| 2 | `Address_Locations` | 0: Address_Locations, Point, 17,971 | 2023-07-06 18:53Z | none | empty |
| 3 | `Asphalt_Paint` | 5: Asphalt_Paint, Polyline, 23,478 | 2023-07-06 18:59Z | none | empty |
| 4 | `Bridge` | 14: Bridge, Polygon, 32 | 2023-07-06 19:10Z | none | empty |
| 5 | `Buildings_Structures` | 13: Buildings_Structures, Polygon, 31,590 | 2023-07-06 19:09Z | none | empty |
| 6 | `Carr_Park_Centroid` | 0: Carr_Park_Centroid, Point, 1 | 2025-03-28 11:09Z | none | empty |
| 7 | `CCVA_Flood_Heat_WFL1` | 0: Base_Model___100_year__24_hour__2070_Storm, Polygon, 51,614; 1: Base_Model___100_year__24_hour__2030_Storm, Polygon, 51,614; 2: Base_Model___10_year__24_hour__2070_Storm, Polygon, 51,614; 3: Base_Model___10_year__24_hour__2030_Storm, Polygon, 51,614 | 2025-07-08 17:04Z | none | empty |
| 8 | `Driveway` | 12: Driveway, Polygon, 11,740 | 2023-07-06 19:08Z | none | empty |
| 9 | `Hydrant` | 18: wHydrant, Point, 1,437 | 2023-07-07 12:54Z | none | empty |
| 10 | `Medford_City_BND_Poly` | 7: Medford_City_BND_Poly, Polygon, 7 | 2023-06-13 15:50Z | Massachusetts Highway Survey Section, MassGIS | MassGIS use constraints (disclaimer) |
| 11 | `Medford_City_Boundary` | 4: Medford_City_Boundary, Polyline, 19 | 2023-07-06 18:58Z | Massachusetts Highway Survey Section, MassGIS | MassGIS use constraints (disclaimer) |
| 12 | `Mystic_River` | 11: Mystic_River, Polygon, 15 | 2023-07-06 19:06Z | none | empty |
| 13 | `NE_Quadrant` | 1: NE_Quadrant, Polygon, 1 | 2023-07-13 14:42Z | none | empty |
| 14 | `New_Tree_Plantings_2` | 1: New_Tree_Plantings_2, Point, 180 | 2023-06-23 15:42Z | none | empty |
| 15 | `NW_Quadrant` | 0: NW_Quadrant, Polygon, 1 | 2023-07-13 14:40Z | none | empty |
| 16 | `Ponds` | 10: Ponds, Polygon, 113 | 2023-07-06 19:05Z | none | empty |
| 17 | `Rail_Road` | 1: Rail_Road, Polyline, 118 | 2023-07-06 18:55Z | none | empty |
| 18 | `Raster_Polygon_Heat` | 0: Raster_Polygon_Heat, Polygon, 7,148 | 2025-07-29 15:41Z | none | empty |
| 19 | `Recreation` | 9: Recreation, Polygon, 99 | 2023-07-06 19:04Z | none | empty |
| 20 | `Road_CenterLine` | 0: Road_CL_All, Polyline, 852 | 2025-03-28 11:12Z | none | empty |
| 21 | `SE_Quadrant` | 3: SE_Quadrant, Polygon, 1 | 2023-07-13 14:45Z | none | empty |
| 22 | `ServiceLine_viewing_753cad4931334b64a7b8289d22c2050e` (excluded) | 0: ServiceLine, Point, not queried; 3: Notifications, table, not queried; 4: Sampling, table, not queried | 2026-12-22 15:27Z | none | Esri Apache-2.0 template notice |
| 23 | `Sidewalk` | 8: Sidewalk, Polygon, 11,775 | 2023-07-06 19:02Z | none | empty |
| 24 | `Streams` | 3: Streams, Polyline, 280 | 2023-07-06 18:57Z | none | empty |
| 25 | `Street_Names` | 2: Street_Names, Polyline, 751 | 2023-07-06 18:56Z | none | empty |
| 26 | `Streets` | 7: Streets, Polygon, 39 | 2023-07-06 19:01Z | none | empty |
| 27 | `SW_Quadrant` | 2: SW_Quadrant, Polygon, 1 | 2023-07-13 14:43Z | none | empty |
| 28 | `System_Valve` | 20: System Valve, Point, 3,830 | 2023-07-07 12:58Z | none | empty |
| 29 | `Water_Mains` | 6: wMain, Polyline, 2,536 | 2023-07-14 12:53Z | none | empty |
| 30 | `Weston_Sampson_CCVA_Layers3` (excluded) | 0: CriticalAssets, Point, not queried; 1: Vuln_Scoring_Medford_Assets_2070Heat_NoDams, Point, not queried; 2: Vuln_Scoring_Medford_Assets_2050Total_NoDams, Point, not queried; and 23 more layers or tables | 2025-07-03 07:09Z | none | empty |
| 31 | `Wet_Areas` | 6: Wet_Areas, Polygon, 83 | 2023-07-06 19:00Z | none | empty |
| 32 | `Rodent_Concerns` (excluded) | 0: Rodent_Concerns, Point, not queried | 2025-10-30 16:20Z | none | empty |
| 33 | `Rodent_Concern_Address_Ranges` (excluded) | 0: Rodent_Concern_Address_Ranges, Polyline, not queried | 2025-10-30 16:24Z | none | empty |
| 34 | `Compost_Locations` | 0: Compost_Location, Point, 8,120 | 2026-01-14 18:24Z | none | empty |
| 35 | `Compost_Location` | 0: Compost_Location, Point, 8,120 | 2026-01-15 16:17Z | none | empty |
| 36 | `Road_Name` | 0: Road_Names, Polyline, 715 | 2026-05-12 17:16Z | none | empty |
| 37 | `Zoning_2025` | 0: Zoning_2025, Polygon, 14,889 | 2026-05-14 18:54Z | none | empty |
| 38 | `PDD_1` | 0: PDD_1, Polygon, 3 | 2026-05-15 11:04Z | none | empty |
| 39 | `PDD_2` | 0: PDD_2, Polygon, 1 | 2026-05-15 11:05Z | none | empty |
| 40 | `PDD_3` | 0: PDD_3, Polygon, 1 | 2026-05-15 11:06Z | none | empty |
| 41 | `MSO_Dissolve` | 0: MSO_Dissolve, Polygon, 1 | 2026-05-15 11:24Z | none | empty |
| 42 | `MBTA3A_Boundary` | 0: MBTA3A_Boundary, Polygon, 1 | 2026-05-15 11:32Z | none | empty |
| 43 | `Zoning` | 0: Zoning_2025, Polygon, 14,889 | 2026-05-19 17:43Z | none | empty |
| 44 | `Municipal_Tree_Inventory` | 0: Tree_Inventory, Point, 10,151 | 2026-06-25 15:10Z | none | empty |
| 45 | `Street_Name` | 0: Street_Names, Polyline, 861 | 2026-06-25 16:25Z | none | empty |
| 46 | `Tree_Requests` (excluded) | 0: Tree_Requests, Point, not queried | 2026-07-28 15:46Z | none | empty |
| 47 | `3729b7e75da643409bc1c1e1c4140961_pws` | 0: PlannedBuildings, Polygon, 5; 1: PlannedSurfaces, Polygon, 0; 2: Parcels, Polygon, 1; and 5 more layers or tables | 2026-07-29 22:43Z | none | null |
| 48 | `Rodent_Concerns_2023_to_2026` (excluded) | 0: Rodent_Concerns_2023_to_2026, Point, not queried | 2026-08-14 13:12Z | none | empty |
| 49 | `af93cef8c0a14714a2c4ee35172ae036_pws` | 0: PlannedBuildings, Polygon, 44; 1: PlannedSurfaces, Polygon, 0; 2: Parcels, Polygon, 1,480; and 5 more layers or tables | 2026-09-16 00:13Z | none | null |
| 50 | `dcb077b7a5a64d5e97610345e73f9d58_pws` | 0: PlannedBuildings, Polygon, 44; 1: PlannedSurfaces, Polygon, 0; 2: Parcels, Polygon, 1,480; and 5 more layers or tables | 2026-09-16 00:19Z | none | null |
| 51 | `Trails` | 75: Trails, Polygon, 42 | 2026-11-04 17:10Z | none | empty |
| 52 | `Utility_Towers` | 79: Utility Towers, Point, 7 | 2026-11-04 17:29Z | none | empty |
| 53 | `City_Open_Space` | 99: Cemeteries, Polygon, 2; 101: Parks_Rec, Polygon, 78; 100: Open_Space, Polygon, 48 | 2026-11-04 17:32Z | none | empty |
| 54 | `ACS_Low_Moderate_Income` | 85: >51% Low-Moderate Income Effective 4-1-19, Polygon, 19 | 2026-11-04 17:35Z | none | empty |
| 55 | `Historic_Districts` | 90: Historic Districts, Polygon, 2 | 2026-11-04 17:37Z | none | empty |
| 56 | `Regional_Map` | 0: State Lines, Polyline, 0; 1: Town Lines, Polyline, 304; 2: Town Polygons, Polygon, 75 | 2026-11-04 18:41Z | CAI Technologies | empty |
| 57 | `Newly_Planted_Trees_2022` | 0: Newly_Planted_Trees_2022, Point, 175 | 2026-11-09 15:47Z | none | empty |
| 58 | `Newly_Planted_Trees_2023` | 0: Newly_Planted_Trees_2023, Point, 173 | 2026-11-09 15:49Z | none | empty |
| 59 | `Newly_Planted_Trees_2024` | 0: Newly_Planted_Trees_2024, Point, 101 | 2026-11-09 15:50Z | none | empty |
| 60 | `Newly_Planted_Trees_2025` | 0: Newly_Planted_Trees_2025, Point, 116 | 2026-11-09 15:51Z | none | empty |
| 61 | `Davey_Trees` | 0: Davey_Trees, Point, 9,586 | 2026-11-09 15:52Z | none | empty |
| 62 | `AxisGISDataSync` | 6: QM_Online_Streets, Polyline, 1,052; 5: BUILDING_POLY, Polygon, 44,812; 4: grid80, Polygon, 144; and 3 more layers or tables | 2026-11-25 18:53Z | CAI Technologies | empty |

Notes on the less obvious services:

- `CCVA_Flood_Heat_WFL1` (4 storm scenarios, 51,614 polygons each), `Raster_Polygon_Heat` and `Weston_Sampson_CCVA_Layers3` appear to come from a climate vulnerability study. Their names suggest it; no description says so.
- The three `*_pws` services are zoning scenario items from a second org account. Titles: "140 Riverside redev (7/27/26) 5 story 30 unit redev", "BANCD-BA3 North Street stepbacks 5  2 10' stepback" and "BANCD-BA3 North Street stepbacks 5 2 30' stepback". They are illustrations of proposals, not records.
- `Compost_Location` and `Compost_Locations` (8,120 points each) hold service addresses with a `Service_ID`. I took counts only.
- `Hydrant`, `System_Valve` and `Water_Mains` are water utility layers. Their `Owner` field is the utility asset owner.
- `NE_Quadrant`, `NW_Quadrant`, `SE_Quadrant`, `SW_Quadrant` are map bookmarks, one polygon each.

## Verification

Every count and statistic on this page is a saved response in `sources/medford/city-gis/queries/`. `scripts/verify_counts.py` re-sends each saved count and statistics query (the URL comes from `fetch-log.tsv`) and compares the fresh answer with the saved one. It does not overwrite anything. Output of `python3.13 -I scripts/verify_counts.py`, run from `sources/medford/city-gis`:

```
run at 2026-12-27T03:54:44Z
OK   queries/Address_Locations-0-count.json 17971
OK   queries/AxisGISDataSync-2-count.json 14823
OK   queries/AxisGISDataSync-5-count.json 44812
OK   queries/AxisGISDataSync-6-count.json 1052
OK   queries/AxisGISDataSync-7-count.json 18603
OK   queries/City_Open_Space-100-count.json 48
OK   queries/City_Open_Space-101-count.json 78
OK   queries/City_Open_Space-99-count.json 2
OK   queries/Davey_Trees-0-count.json 9586
OK   queries/Driveway-12-count.json 11740
OK   queries/Historic_Districts-90-count.json 2
OK   queries/Municipal_Tree_Inventory-0-count.json 10151
OK   queries/Newly_Planted_Trees_2022-0-count.json 175
OK   queries/Newly_Planted_Trees_2023-0-count.json 173
OK   queries/Newly_Planted_Trees_2024-0-count.json 101
OK   queries/Newly_Planted_Trees_2025-0-count.json 116
OK   queries/Recreation-9-count.json 99
OK   queries/Road_CenterLine-0-count.json 852
OK   queries/Sidewalk-8-count.json 11775
OK   queries/Trails-75-count.json 42
OK   queries/Zoning-0-count.json 14889
OK   queries/Zoning_2025-0-count.json 14889
OK   queries/bldg-building-zero-height-elev-blanklayer.json 1 groups
OK   queries/bldg-by-type.json 12 groups
OK   queries/bldg-height-pos-by-type.json 4 groups
OK   queries/massgis-structures-town176-count.json 17942
OK   queries/massgis-taxparcels-town176-by-fy.json 2 groups
OK   queries/massgis-taxparcels-town176-by-polytype.json 3 groups
OK   queries/massgis-taxparcels-town176-count.json 18609
OK   queries/massgis-taxparcels-town176-distinct-locid.json 14786
OK   queries/parcel-distinct-locid.json 14823
...
155 reproduced, 0 differ, 155 queries
```

The full output, one line per query, lists all 155 saved count and statistics queries. The USGS lookups are not in it; `scripts/compare_elev_usgs.py` reuses its saved responses and fetches only missing ones. Layer descriptions and item pages were fetched once and are checked by `SHA256SUMS` (`shasum -a 256 -c SHA256SUMS` from `sources/medford/city-gis`).

## Not verified, and what would settle it

- Reuse terms for every layer. Settle: a written answer from the City (task 1.10 drafts it). Until then nothing here may go into the map.
- Unit, method and capture date of `HEIGHT` and `ELEV`. The 20-building check fits feet and a roof elevation, but no source states it. Settle: the City or CAI Technologies, or the planimetric delivery report.
- Whether `ELEV` is the top, the mean or another roof measure. Settle: the same.
- Why the services list shows 62, not 63. Settle: ask the City whether a service was removed or made private.
- Why MassGIS's statewide hosted parcels have 37 fewer distinct `LOC_ID` values than the City layer. Settle: a row match by `LOC_ID`, allowed once reuse terms are known.
- Which City outlines match which MassGIS structures. Settle: a spatial match, allowed once reuse terms are known.
- The meaning of `LicensedCh`, `FRC`, `FOW`, `Innes_*` and `POINT_TYPE` codes, and the unit of `Diameter_at_Breast_Height`. None is documented in the saved descriptions.
- The AxisGIS site's own wording on terms, which I did not open.
