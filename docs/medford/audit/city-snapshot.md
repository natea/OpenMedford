# City of Medford GIS snapshot

Task 3.11 of the `port-to-medford` change. Taken 2026-12-27 from 04:20:50Z to 04:25:55Z UTC.

The owner decided on 2026-12-27 to use the City's public GIS layers now, as a separate and removable layer set (design decision 13). No layer states a license, so every file here is marked "reuse terms unconfirmed". Nothing in this snapshot changes MassGIS geometry or identity, and nothing here is drawn on the map yet.

## How it was taken

- Script: `sources/medford/city-gis/snapshot.py` (Python 3.13, standard library only). Run `python3.13 -I sources/medford/city-gis/snapshot.py` from the repository root. It rewrites `sources/medford/city-gis/data/` and `data/medford/source-dates.d/city-snapshot.csv`.
- Base URL `B` = `https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services`. Anonymous HTTPS GET only. No token, key or sign-in was sent. The AxisGIS web page was not opened.
- For each layer, in turn: the layer description JSON (saved raw as `data/<key>.layer.json`), a live `returnCountOnly`, the features as GeoJSON with `outSR=4326`, then a second live `returnCountOnly`.
- Paging: `orderByFields=<object id> ASC`, `resultOffset` and `resultRecordCount` of 2000, which is each layer's `maxRecordCount`. One request at a time with a 1 second pause after each. 205 requests in all, all HTTP 200, logged with UTC time, HTTP status, SHA-256, size and URL in `sources/medford/city-gis/data/fetch-log.tsv`.
- Pages are joined into one FeatureCollection per layer, `data/<key>.geojson`. Coordinates are as served in EPSG 4326. Property values are not changed.
- `data/manifest.json` holds every value in the tables below. `data/SHA256SUMS` lists all 62 files (check with `shasum -a 256 -c SHA256SUMS` from `sources/medford/city-gis/data`).
- Raw files are git-ignored (`/sources/medford/` in `.gitignore`). This includes `snapshot.py` itself, so the script does not travel with a commit unless the owner adds it or moves it.

## Never fetched

The script refuses these services by name before it builds a request: `Tree_Requests`, `ServiceLine*`, `Rodent*`, `Compost*`, `Weston_Sampson*`, `CCVA*`, `Hydrant`, `System_Valve`, `Water_Mains`, and `AxisGISDataSync` layer 7 (`PiledParcels`, with sale price and sale date). It also stops on any kept field whose name matches resident, owner, phone, tel, email, price, sale, contact, assigned, notes, comment or user. No layer tripped that check after the drops below.

## Layers

Last edit is the layer's `editingInfo.lastEditDate`, when the hosted copy was last written, not when the data was captured. Retrieved is the UTC time the layer's first request was sent on 2026-12-27. Bytes and SHA-256 are for `data/<key>.geojson`.

| Key | URL | Geometry | Features | Last edit (UTC) | Retrieved (UTC) | Bytes | SHA-256 |
| --- | --- | --- | ---: | --- | --- | ---: | --- |
| address-points | `B/Address_Locations/FeatureServer/0` | Point | 17,971 | 2023-07-06 18:53 | 04:21:55 | 16,346,215 | `da889252c017a1c79ec5ffa201d8d1aa76ab9cd012398a0f28624cca46bdc87c` |
| asphalt-paint | `B/Asphalt_Paint/FeatureServer/5` | Polyline | 23,478 | 2023-07-06 18:59 | 04:22:53 | 7,231,308 | `ac23d2a1a80f49acf40a915717f95223c805aacce299b6c812552c09072286ee` |
| bridges | `B/Bridge/FeatureServer/14` | Polygon | 32 | 2023-07-06 19:10 | 04:25:33 | 40,915 | `1975cac614aa8b019c0668880d9662db8e90da0607fa410da6f84a796229e7d1` |
| cemeteries | `B/City_Open_Space/FeatureServer/99` | Polygon | 2 | 2026-11-04 17:32 | 04:24:12 | 17,212 | `50fa7b07cb49d88c23a59016576c8b1796ae6fd2eba516f8836b98bb801f47e6` |
| city-boundary | `B/Medford_City_Boundary/FeatureServer/4` | Polyline | 19 | 2023-07-06 18:58 | 04:25:28 | 104,412 | `1b523527f94c0b1f82b9fd3c440edd1dd884a2868ffbc59580ae1775022c9eac` |
| davey-trees | `B/Davey_Trees/FeatureServer/0` | Point | 9,586 | 2026-11-09 15:52 | 04:24:57 | 5,586,516 | `7372431459f2e07580ff375d693b9a23d11be060cf02c1c942d72d9083b62a50` |
| driveways | `B/Driveway/FeatureServer/12` | Polygon | 11,740 | 2023-07-06 19:08 | 04:22:31 | 11,350,964 | `f0b5771df8e6649f0889427f3d3c4a678be1e9032ee2d4346d5fa8f687c16e6b` |
| historic-districts | `B/Historic_Districts/FeatureServer/90` | Polygon | 2 | 2026-11-04 17:37 | 04:24:38 | 3,263 | `b312ef0608b70566807a1dad4277554430d9e60e5773574353486a8c4bcc6f06` |
| mbta3a-boundary | `B/MBTA3A_Boundary/FeatureServer/0` | Polygon | 1 | 2026-05-15 11:32 | 04:24:08 | 12,115 | `5170a5db4e7402ff180bf24a76ffd04ad0f51924ee866e159cbc4486f73ff35e` |
| mystic-river | `B/Mystic_River/FeatureServer/11` | Polygon | 15 | 2023-07-06 19:06 | 04:25:50 | 259,471 | `2136d899c14cc50162f572e540e895c702d2f5a6c57d349aad0f507ce48c8520` |
| open-space | `B/City_Open_Space/FeatureServer/100` | Polygon | 48 | 2026-11-04 17:32 | 04:24:17 | 347,855 | `60f8d9e9cbe371a0783bae318c854750a4d6f46de6be53bb9304bb4019faa87a` |
| parcels | `B/AxisGISDataSync/FeatureServer/2` | Polygon | 14,823 | 2026-11-25 18:53 | 04:21:34 | 12,398,118 | `bf02d098ad13c50f18eab3bb8a02413421cad195d29b5e3721d4306793269e9d` |
| parks-rec | `B/City_Open_Space/FeatureServer/101` | Polygon | 78 | 2026-11-04 17:32 | 04:24:23 | 198,477 | `370b6ae9e8609ddb5d915ace8232727d93e8003acaff2e29b2b0667514bf9c28` |
| pdd-1 | `B/PDD_1/FeatureServer/0` | Polygon | 3 | 2026-05-15 11:04 | 04:23:53 | 1,997 | `1f4862d9e79dfde539cb5a977fda0787950c77e212583200c57af4d5197f7d2a` |
| pdd-2 | `B/PDD_2/FeatureServer/0` | Polygon | 1 | 2026-05-15 11:05 | 04:23:58 | 1,591 | `e4568fe3001df40ee6f1a11c06e4753cb220db44ae5a21e60623b70164c3a471` |
| pdd-3 | `B/PDD_3/FeatureServer/0` | Polygon | 1 | 2026-05-15 11:06 | 04:24:03 | 7,702 | `a5eaf0e046063e857982b388e3acfeb351cae9894b7516e5ee3ab4db71c93213` |
| planted-2022 | `B/Newly_Planted_Trees_2022/FeatureServer/0` | Point | 175 | 2026-11-09 15:47 | 04:25:08 | 106,188 | `ef8d46db4241610db584d23dc4e5d1edd9dc6e02ebcab31b1c11eb8565cca502` |
| planted-2023 | `B/Newly_Planted_Trees_2023/FeatureServer/0` | Point | 173 | 2026-11-09 15:49 | 04:25:13 | 105,129 | `4082b96f3ee3a1de654688465b757b71a8bb745e90eed7c38f88878644bdf53b` |
| planted-2024 | `B/Newly_Planted_Trees_2024/FeatureServer/0` | Point | 101 | 2026-11-09 15:50 | 04:25:18 | 63,498 | `d9ab998af216bca2c74d98c55fad6822007622050a188a5c414cf7fbe3b24524` |
| planted-2025 | `B/Newly_Planted_Trees_2025/FeatureServer/0` | Point | 116 | 2026-11-09 15:51 | 04:25:23 | 66,389 | `2388c0f5d509bab261637538a2000f871ac0e5acd91eab4678e28002b35128f8` |
| ponds | `B/Ponds/FeatureServer/10` | Polygon | 113 | 2023-07-06 19:05 | 04:25:39 | 567,118 | `9af20f24c7b491ee441e0756adaeaedef1c06cb0a74a6cbf595fdebaf9ba25de` |
| recreation | `B/Recreation/FeatureServer/9` | Polygon | 99 | 2023-07-06 19:04 | 04:24:28 | 118,963 | `0b18df83fae944fc386ad512e623c4d4d366327d11bd94bd6ff8a18b508637ce` |
| road-centerlines | `B/Road_CenterLine/FeatureServer/0` | Polyline | 852 | 2025-03-28 11:12 | 04:22:47 | 1,911,185 | `c41d521a6f55711fe0acfe6a3f691118521c0ed0e108e97bfcb3a884477b6f98` |
| sidewalks | `B/Sidewalk/FeatureServer/8` | Polygon | 11,775 | 2023-07-06 19:02 | 04:22:14 | 13,848,451 | `d7767ea07d69b37cf0722a706f455783398413e6c8d544a5d73a7ee847136fa6` |
| streams | `B/Streams/FeatureServer/3` | Polyline | 280 | 2023-07-06 18:57 | 04:25:44 | 311,918 | `6102b87bb701402f04fc858054b0ed8f8e2110bb06baf3b35fb01ccc2f9270ba` |
| street-names-axis | `B/AxisGISDataSync/FeatureServer/6` | Polyline | 1,052 | 2026-11-25 18:53 | 04:21:50 | 682,655 | `c77578e725907fde42d32f959bc44170be46157c926b5bab6d2be2811f5cd48d` |
| structures | `B/AxisGISDataSync/FeatureServer/5` | Polygon | 44,812 | 2026-11-25 18:53 | 04:20:50 | 35,567,504 | `78fe2201f7a9587c16a64d15fc3a11664bb9982e1068e5fabbf9c59dc8df4090` |
| trails | `B/Trails/FeatureServer/75` | Polygon | 42 | 2026-11-04 17:10 | 04:24:33 | 1,232,199 | `48fa76243c1814f9b73dfbeee4eabb2984d2bf82597de180823f2acfe4d69d80` |
| tree-inventory | `B/Municipal_Tree_Inventory/FeatureServer/0` | Point | 10,151 | 2026-06-25 15:10 | 04:24:44 | 5,929,352 | `36038abfcb347cc5eaa5d4af3cb1ba8639349a6882598b45ec73e795da60c673` |
| zoning | `B/Zoning/FeatureServer/0` | Polygon | 14,889 | 2026-05-19 17:43 | 04:23:34 | 13,990,257 | `10e6719cf75746047dda5b06d3293bdfb16660c2d559528ceea0bb68eec00476` |
| zoning-2025 | `B/Zoning_2025/FeatureServer/0` | Polygon | 14,889 | 2026-05-14 18:54 | 04:23:16 | 13,990,262 | `f2f8d6b43da33b7b45d36b2a091cea3e321478779d22e9d50f2bd3fe034c27db` |

Total on disk: 142,737,202 bytes (GeoJSON plus layer descriptions), 31 layers, 177,319 features.

## Fields kept and dropped

| Key | Fields kept | Fields dropped | Layer JSON bytes | Layer JSON SHA-256 (prefix) |
| --- | --- | --- | ---: | --- |
| address-points | `OBJECTID`, `ADDR_PT_ID`, `X`, `Y`, `POINT_TYPE`, `ADDRESS_ID`, `ADDR_NUM`, `STREETNAME`, `REL_LOC`, `SITE_NAME`, `BUILDING`, `FLOOR`, `UNIT`, `OTHER_LOC`, `SUBSITE`, `ZIPCODE`, `NEIGHBORHD`, `COMMUNITY`, `TOWN`, `STATE`, `NUM1_PFX`, `NUM1`, `NUM1_TXT`, `NUM1_SFX`, `NUM2_PFX`, `NUM2`, `NUM2_TXT`, `NUM2_SFX`, `PRE_MOD`, `PRE_DIR`, `PRE_TYPE`, `BASE`, `POST_TYPE`, `USPS_TYPE`, `POST_DIR`, `POST_MOD`, `STRNAME_ID`, `SITENM_ID`, `COMM_ID`, `ADDRTWN_ID`, `GEOTOWN_ID`, `EDIT_DATE`, `MATCHFIELD`, `SOURCE`, `UNIQUE_ID` | `NOTES` | 15,963 | `2dd8df9e67c6255b` |
| asphalt-paint | `OBJECTID`, `Type`, `Shape__Length` | none | 7,846 | `2fa8268574681e0a` |
| bridges | `OBJECTID`, `Type`, `Shape__Area`, `Shape__Length` | none | 8,231 | `d905f181e631aeeb` |
| cemeteries | `OBJECTID`, `LAYER`, `TYPE`, `ELEV`, `NAME`, `Shape__Area`, `Shape__Length` | none | 8,736 | `ffbde5f53bf7ccaf` |
| city-boundary | `OBJECTID`, `BND_QUAL`, `FINISHED`, `BND_UNCLAS`, `REASON`, `OUTLINE`, `BND`, `Shape__Length` | none | 9,741 | `93500bdb1b7fff25` |
| davey-trees | `OBJECTID`, `inspect_dt`, `inv_date`, `Tree_ID`, `Common_Name`, `Scientific_Name`, `Park_Name`, `Diameter_at_Breast_Height`, `Condition`, `Location_or_Address`, `Street_Name`, `Forestry_Mun_Tree_Date`, `Newly_Planted_Trees_Species`, `City_Wide_Tree_Species`, `Newly_Planted_Trees_Latin_Name`, `Newly_Planted_Trees_Year` | `Notes`, `Additional_Notes` | 10,497 | `7c3ec01bcb74448b` |
| driveways | `OBJECTID`, `Type`, `Shape__Area`, `Shape__Length` | none | 8,239 | `eea0cf586ca03420` |
| historic-districts | `OBJECTID`, `Id`, `HistoricDi`, `Shape__Area`, `Shape__Length` | none | 8,450 | `132b04fd2560e22f` |
| mbta3a-boundary | `OBJECTID`, `Shape_Leng`, `Type`, `Shape__Area`, `Shape__Length` | none | 8,479 | `4134c0138a56588d` |
| mystic-river | `OBJECTID`, `Type`, `Shape__Area`, `Shape__Length` | none | 8,255 | `26048cd89ad54a0b` |
| open-space | `OBJECTID`, `Name`, `SHAPE_Leng`, `Shape__Area`, `Shape__Length` | none | 8,403 | `9dfcc3f543b1774c` |
| parcels | `OBJECTID`, `MAP_PAR_ID`, `LOC_ID` | `POLY_TYPE`, `MAP_NO`, `SOURCE`, `PLAN_ID`, `LAST_EDIT`, `BND_CHK`, `NO_MATCH`, `TOWN_ID`, `Type`, `Parcel_Num`, `Full_Num`, `Orig_Map_No`, `Shape__Area`, `Shape__Length` | 13,411 | `0723b3232f8ce1af` |
| parks-rec | `OBJECTID`, `LAYER`, `TYPE`, `ELEV`, `NAME`, `Shape__Area`, `Shape__Length` | none | 8,738 | `3ae712a161813f5c` |
| pdd-1 | `OBJECTID`, `Medford_30`, `Shape__Area`, `Shape__Length` | none | 8,217 | `0f22fd83a3b9e1b7` |
| pdd-2 | `OBJECTID`, `Medford_30`, `Shape__Area`, `Shape__Length` | none | 8,223 | `6166751c7c57f08b` |
| pdd-3 | `OBJECTID`, `Medford_30`, `Shape__Area`, `Shape__Length` | none | 8,216 | `858937c709da5a02` |
| planted-2022 | `OBJECTID`, `inspect_dt`, `inv_date`, `Tree_ID`, `Common_Name`, `Scientific_Name`, `Park_Name`, `Diameter_at_Breast_Height`, `Condition`, `Location_or_Address`, `Street_Name`, `Forestry_Mun_Tree_Date`, `Newly_Planted_Trees_Species`, `City_Wide_Tree_Species`, `Newly_Planted_Trees_Latin_Name`, `Newly_Planted_Trees_Year` | `Notes`, `Additional_Notes` | 10,545 | `09fe898f5d2f0972` |
| planted-2023 | `OBJECTID`, `inspect_dt`, `inv_date`, `Tree_ID`, `Common_Name`, `Scientific_Name`, `Park_Name`, `Diameter_at_Breast_Height`, `Condition`, `Location_or_Address`, `Street_Name`, `Forestry_Mun_Tree_Date`, `Newly_Planted_Trees_Species`, `City_Wide_Tree_Species`, `Newly_Planted_Trees_Latin_Name`, `Newly_Planted_Trees_Year` | `Notes`, `Additional_Notes` | 10,548 | `731a81c4d7b82e7f` |
| planted-2024 | `OBJECTID`, `inspect_dt`, `inv_date`, `Tree_ID`, `Common_Name`, `Scientific_Name`, `Park_Name`, `Diameter_at_Breast_Height`, `Condition`, `Location_or_Address`, `Street_Name`, `Forestry_Mun_Tree_Date`, `Newly_Planted_Trees_Species`, `City_Wide_Tree_Species`, `Newly_Planted_Trees_Latin_Name`, `Newly_Planted_Trees_Year` | `Notes`, `Additional_Notes` | 10,547 | `8b0c3e3bb9daa3cf` |
| planted-2025 | `OBJECTID`, `inspect_dt`, `inv_date`, `Tree_ID`, `Common_Name`, `Scientific_Name`, `Park_Name`, `Diameter_at_Breast_Height`, `Condition`, `Location_or_Address`, `Street_Name`, `Forestry_Mun_Tree_Date`, `Newly_Planted_Trees_Species`, `City_Wide_Tree_Species`, `Newly_Planted_Trees_Latin_Name`, `Newly_Planted_Trees_Year` | `Notes`, `Additional_Notes` | 10,547 | `329edcabb3170581` |
| ponds | `OBJECTID`, `Type`, `Shape__Area`, `Shape__Length` | none | 8,226 | `2df01f7f828ca850` |
| recreation | `OBJECTID`, `Type`, `Shape__Area`, `Shape__Length` | none | 8,247 | `6b7d5f89bb88f006` |
| road-centerlines | `OBJECTID`, `Type`, `ROAD_NAME`, `ROAD_STATUS`, `Shape__Length` | none | 8,235 | `dc2a70a3a5056398` |
| sidewalks | `OBJECTID`, `Type`, `Shape__Area`, `Shape__Length` | none | 8,238 | `224b68a484ebd04e` |
| streams | `OBJECTID`, `Type`, `Shape__Length` | none | 7,823 | `e3c6db4de7503b21` |
| street-names-axis | `FID`, `FRC`, `FOW`, `STATE`, `FULLNAME`, `FULLNAME1`, `RENDER_CL`, `SHIELDNUM`, `SHIELD_CL`, `SHIELD_MAS`, `SHIELD_LBL`, `CARTO`, `Shape__Length` | none | 9,616 | `7f6b985ad678df70` |
| structures | `FID`, `LAYER`, `TYPE`, `ELEV`, `HEIGHT`, `Shape_Leng`, `Building_N`, `Building_C`, `LicensedCh`, `Shape__Area`, `Shape__Length` | none | 9,475 | `9c719efd0460da23` |
| trails | `OBJECTID`, `LAYER`, `TYPE`, `ELEV`, `Shape__Area`, `Shape__Length` | none | 11,031 | `c2018eee90722e55` |
| tree-inventory | `OBJECTID`, `inspect_dt`, `inv_date`, `Tree_ID`, `Common_Name`, `Scientific_Name`, `Park_Name`, `Diameter_at_Breast_Height`, `Condition`, `Location_or_Address`, `Street_Name`, `Forestry_Mun_Tree_Date`, `Newly_Planted_Trees_Species`, `City_Wide_Tree_Species`, `Newly_Planted_Trees_Latin_Name`, `Newly_Planted_Trees_Year` | `Notes`, `Additional_Notes` | 16,393 | `fcb3efc96d7ace06` |
| zoning | `OBJECTID`, `Zoning_Classification`, `Innes_Check`, `Innes_Classification`, `Innes_Descrip`, `Shape__Area`, `Shape__Length` | none | 29,444 | `991948b296a4bc19` |
| zoning-2025 | `OBJECTID`, `Zoning_Classification`, `Innes_Check`, `Innes_Classification`, `Innes_Descrip`, `Shape__Area`, `Shape__Length` | none | 29,443 | `3f225846153d71bf` |

Why fields were dropped:

- `parcels`: the task asks for geometry with `MAP_PAR_ID` and `LOC_ID` only. `OBJECTID` is kept as the row id.
- `address-points`: `NOTES` is free text that may name people. I did not read it. The six distinct `SITE_NAME` values are place names (for example "TUFTS COLLEGE", "MEDFORD HOUSING FOR THE ELDERLY").
- Tree layers: `Notes` and `Additional_Notes` are free text that may name people. Species, size, condition, dates, street and park fields are kept.
- No other layer had a field that looks like a person's name, phone, email, price or sale date. `Building_N` on the structures names buildings (housing authority sites, schools, churches), not people.

## Verification

For every layer the saved feature count equals both live counts taken in the same run (before and after paging), and the object id set has no duplicates or blanks. The script records both counts in the manifest and the register notes.

Output of `python3.13 -I sources/medford/city-gis/snapshot.py --verify`, which recomputes each file's SHA-256, recounts features and ids, checks that no dropped field is present, and asks the live service for a fresh count:

```
verify at 2026-12-27T04:26:10Z (with live counts)
key | saved | unique ids | live now | sha256 | result
address-points | 17971 | 17971 | 17971 | da889252c017 | OK
asphalt-paint | 23478 | 23478 | 23478 | ac23d2a1a80f | OK
bridges | 32 | 32 | 32 | 1975cac614aa | OK
cemeteries | 2 | 2 | 2 | 50fa7b07cb49 | OK
city-boundary | 19 | 19 | 19 | 1b523527f94c | OK
davey-trees | 9586 | 9586 | 9586 | 7372431459f2 | OK
driveways | 11740 | 11740 | 11740 | f0b5771df8e6 | OK
historic-districts | 2 | 2 | 2 | b312ef0608b7 | OK
mbta3a-boundary | 1 | 1 | 1 | 5170a5db4e74 | OK
mystic-river | 15 | 15 | 15 | 2136d899c14c | OK
open-space | 48 | 48 | 48 | 60f8d9e9cbe3 | OK
parcels | 14823 | 14823 | 14823 | bf02d098ad13 | OK
parks-rec | 78 | 78 | 78 | 370b6ae9e860 | OK
pdd-1 | 3 | 3 | 3 | 1f4862d9e79d | OK
pdd-2 | 1 | 1 | 1 | e4568fe3001d | OK
pdd-3 | 1 | 1 | 1 | a5eaf0e04606 | OK
planted-2022 | 175 | 175 | 175 | ef8d46db4241 | OK
planted-2023 | 173 | 173 | 173 | 4082b96f3ee3 | OK
planted-2024 | 101 | 101 | 101 | d9ab998af216 | OK
planted-2025 | 116 | 116 | 116 | 2388c0f5d509 | OK
ponds | 113 | 113 | 113 | 9af20f24c7b4 | OK
recreation | 99 | 99 | 99 | 0b18df83fae9 | OK
road-centerlines | 852 | 852 | 852 | c41d521a6f55 | OK
sidewalks | 11775 | 11775 | 11775 | d7767ea07d69 | OK
streams | 280 | 280 | 280 | 6102b87bb701 | OK
street-names-axis | 1052 | 1052 | 1052 | c77578e72590 | OK
structures | 44812 | 44812 | 44812 | 78fe2201f7a9 | OK
trails | 42 | 42 | 42 | 48fa76243c18 | OK
tree-inventory | 10151 | 10151 | 10151 | 36038abfcb34 | OK
zoning | 14889 | 14889 | 14889 | 10e6719cf757 | OK
zoning-2025 | 14889 | 14889 | 14889 | f2f8d6b43da3 | OK
31 layers, 0 failed, 142737202 bytes on disk
```

## Register

`data/medford/source-dates.d/city-snapshot.csv` has one row per layer, `source_id` `medford-city-snapshot-<key>`, license "not stated; reuse terms unconfirmed; owner decision 2026-12-27". The notes column lists both live counts, fields kept and dropped, bytes and the raw layer description's SHA-256. `python3.13 medford/merge_sources.py` merged it into `data/medford/source-dates.csv` (229 rows, 11 lanes).

## Not verified

- Geometry was not checked against MassGIS or any other source here. Task 3.12 joins the structures.
- Unit, method and capture date of `HEIGHT` and `ELEV` are still unstated by the City (see `docs/medford/city-gis.md`).
- Reuse terms. Settle: a written answer from the City.
- `Zoning` and `Zoning_2025` have the same count and fields but different SHA-256 and last edit dates. I did not diff them row by row.
