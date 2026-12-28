# Draft: request to the Assessing Department and the Engineering Department (GIS)

**Status: draft, not sent.** For the owner to review and send. Sources for every link and count: `docs/medford/city-gis.md`, `docs/medford/audit/assessor-plans.md`, `docs/medford/audit/parcels.md`, and a recheck of the `Asphalt_Paint` layer on 2026-12-27T03:59Z recorded in `docs/medford/AUDIT.md`.

---

To: Assessing Department and Engineering Department (GIS), City of Medford
From: [your name], [your contact]
Date: [date]
Subject: Reuse terms for the City's public GIS layers, and what HEIGHT and ELEV measure

Hello,

I am building a free, open, non-commercial public-records model of Medford. It shows parcels, buildings, streets, trees and public layers on a map and in a simple 3D view, each with its source and date. The source code is public at [repository link]. Nothing is sold.

The City's AxisGIS site draws on public layers in the City's ArcGIS Online account. I read their descriptions and counts anonymously on 2026-12-27. I did not use the access token in the AxisGIS page, and I did not download the layers in bulk. Before I use any of them, I would like to know the City's terms.

All addresses below start with `https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/`.

## The layers

| Layer | Address (after the base) | Rows on 2026-12-27 |
| --- | --- | ---: |
| Tax parcels `M176TaxPar` | `AxisGISDataSync/FeatureServer/2` | 14,823 |
| Other legal interests `M176OthLeg` | `AxisGISDataSync/FeatureServer/3` | 1,751 |
| Structure outlines `BUILDING_POLY` (fields `TYPE`, `ELEV`, `HEIGHT`) | `AxisGISDataSync/FeatureServer/5` | 44,812 |
| Address points | `Address_Locations/FeatureServer/0` | 17,971 |
| Sidewalks | `Sidewalk/FeatureServer/8` | 11,775 |
| Driveways | `Driveway/FeatureServer/12` | 11,740 |
| Road centerlines | `Road_CenterLine/FeatureServer/0` | 852 |
| Pavement paint lines (`Type` ROAD, PARKING, CROSSWALK) | `Asphalt_Paint/FeatureServer/5` | 23,478 |
| Zoning | `Zoning/FeatureServer/0` and `Zoning_2025/FeatureServer/0` | 14,889 each |
| Parks and recreation areas | `City_Open_Space/FeatureServer/101` | 78 |
| Open space | `City_Open_Space/FeatureServer/100` | 48 |
| Recreation fields and courts | `Recreation/FeatureServer/9` | 99 |
| Trails | `Trails/FeatureServer/75` | 42 |
| Historic districts | `Historic_Districts/FeatureServer/90` | 2 |
| Municipal tree inventory | `Municipal_Tree_Inventory/FeatureServer/0` | 10,151 |
| Davey tree inventory | `Davey_Trees/FeatureServer/0` | 9,586 |
| Newly planted trees, 2022 to 2025 | `Newly_Planted_Trees_2022/FeatureServer/0` (and `_2023`, `_2024`, `_2025`) | 175, 173, 101, 116 |

I will not use any field that identifies a person or a sale. In particular I will not use the `Price`, `SaleDate` or `SalesRatio` fields of the `PiledParcels` layer (`AxisGISDataSync/FeatureServer/7`), and I have not opened and will not open the `Tree_Requests`, service line or rodent complaint layers.

## Questions

**1. Reuse terms.** No item page or layer states a license. The item "Terms of Use" boxes are empty. The tax parcel layer's metadata says the parcel data "is in the public domain and should not be redistributed for a fee beyond reproduction costs", but that text appears on the parcel layer only. May I copy, convert and republish the layers listed above, with credit, in this free public project? Would the City be willing to state a license for them, such as the Open Data Commons Public Domain Dedication and License (PDDL) or Creative Commons CC0? If the City prefers other terms, or a particular credit line (for example "City of Medford, CAI Technologies"), please tell me.

**2. What `HEIGHT` and `ELEV` measure.** The structure outline metadata gives the source coordinate system as Massachusetts State Plane feet with NAVD 1988 heights, but it does not define `HEIGHT` or `ELEV`. For a sample of 20 buildings, `ELEV` minus `HEIGHT` matched the ground elevation from the U.S. Geological Survey within about 2 feet. Could you confirm:

- the unit of `HEIGHT` and `ELEV` (feet?);
- what `ELEV` is: the highest roof point, a mean roof height, an eave, or something else;
- how they were measured (photogrammetry, lidar, survey) and by whom;
- the capture date of the outlines and of the heights. The feature class is dated 2011-08-30;
- what the fields `Building_N`, `Building_C` and `LicensedCh` record.

**3. Two building layers.** The account also has `Buildings_Structures` (31,590 polygons, no height field, last edited 2023-07-06). Which of the two outline layers is current?

**4. Assessor plan sheets.** The City's public Google Drive folder "Maps" (https://drive.google.com/drive/folders/1-KS97rw1gTJhIJ0RPe6-fs_qJQQKgf3C) holds 246 scanned plan sheets and a 2005 street index. Each sheet reads "REVISED TO JAN 1" with no legible year. Does the Assessing Department keep a record of the year each sheet was last revised? May the scans be reused on the same terms as above?

**5. Services list.** The account lists 62 public services. An earlier listing seen by this project counted 63. Was one service removed or made private on purpose? I only ask so that my record is accurate.

## How the data would be used

Each layer would be shown with its name, the City as source, the date I read it, and its row count. Building heights would be labelled with what they measure once you confirm it, and left blank until then. I would not publish owner names, sale prices or any personal data.

Thank you for your time. A short reply on question 1 alone would already help a great deal.

[your name]
[your contact]
