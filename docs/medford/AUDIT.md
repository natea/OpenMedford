# Medford Stage 1 audit: review document

Task 1.11 of the OpenSpec change `port-to-medford`. This page gathers what the nine Stage 1 lanes found, for the owner to review before Stage 2 starts. It adds no new data except the one recheck listed under [Contradictions](#contradictions). **Owner review: not yet done.**

Every number below names the lane document it came from, in square brackets:

| Tag | Lane document | Task |
| --- | --- | --- |
| [parcels] | [audit/parcels.md](audit/parcels.md) | 1.1 |
| [buildings] | [audit/buildings.md](audit/buildings.md) | 1.2 |
| [osm] | [osm-coverage.md](osm-coverage.md) | 1.3 |
| [imagery] | [street-imagery.md](street-imagery.md) | 1.4 |
| [city] | [city-sources.md](city-sources.md) | 1.5 |
| [transit] | [audit/transit-terrain.md](audit/transit-terrain.md) | 1.6 |
| [plans] | [audit/assessor-plans.md](audit/assessor-plans.md) | 1.7 |
| [city-gis] | [city-gis.md](city-gis.md) | 1.8 |
| [trees] | [audit/tree-plantings.md](audit/tree-plantings.md) | 1.9 |
| [recheck] | the recheck on this page, 2026-12-27T03:59Z | 1.11 |
| [register] | [data/medford/source-dates.csv](../../data/medford/source-dates.csv) | 1.11 |

## What was checked and when

All times UTC, all on 2026-12-27. Anonymous public access only. No sign-in, token or key. The AxisGIS page, which embeds a token, was never opened [city-gis]. The `Tree_Requests`, service line and rodent layers were never queried [city-gis].

| Lane | What it checked | When |
| --- | --- | --- |
| Parcels | MassGIS Level 3 parcel package for Medford, downloaded twice and hashed; assessor table fields | 03:02:42Z to 03:03:39Z [parcels] |
| Buildings | MassGIS Building Structures download, hosted layer count, statewide geodatabase header, MassGIS height products | 03:02Z to 03:12Z [buildings] |
| Streets | One OpenStreetMap extract through Overpass, ODbL terms | data timestamp 03:01:32Z, retrieved 03:02:56Z, terms read 03:04:56Z to 03:05:12Z [osm] |
| Imagery | KartaView grid search, Mapillary access, both services' terms | 03:02:30Z to 03:09:52Z [imagery] |
| City | City web pages (through Internet Archive copies, since the site refused scripts), City files on its CDN, VGSI, CivicClerk | 03:05Z to 03:12Z [city] |
| Transit and terrain | MBTA GTFS and V3 API, MassGIS rapid transit and Trains, USGS 3DEP lidar | 03:07Z to 03:15Z [transit] |
| Assessor plans | The City's public Google Drive folder of plan sheets, all 246 files downloaded | listed 03:12:08Z and 03:46:04Z, downloaded 03:12:44Z to 03:23:25Z [plans] |
| City GIS | All 62 public services in the City's ArcGIS Online account; counts reproduced | services listed 03:14:37Z, counts reverified 03:54:44Z [city-gis] |
| Tree plantings | Six owner-supplied City planting documents, transcribed | 2026-12-27 [trees] |
| This review | Merged register, one recheck of two City GIS responses, `git check-ignore` | 03:59:04Z to 04:02Z |

### The merged source register

`python3 medford/merge_sources.py` merges the nine lane files in `data/medford/source-dates.d/` into [data/medford/source-dates.csv](../../data/medford/source-dates.csv), sorted by `source_id`, with a leading `lane` column. It fails on a changed header, a row with the wrong field count, a blank row, a blank `source_id` or a repeated `source_id`. Output of `python3.13 medford/merge_sources.py --check`:

```text
lane files 9, rows 196, fields per row 14, duplicate source_id 0
  assessor-plans     1
  buildings          4
  city              20
  city-gis         132
  imagery           11
  parcels            6
  streets            1
  transit           15
  tree-plantings     6
data/medford/source-dates.csv up to date, sha256 85c0705987928cfada3d460e0eb8342528fab93c880edfab3132dcbba58970ab
```

Both failure paths were tested on a temporary copy: a repeated `source_id` printed `FAIL: duplicate source_id 'osm-medford-overpass-20261227' at data/medford/source-dates.d/streets.csv:2 and data/medford/source-dates.d/parcels.csv:8`, and a three-field row printed `FAIL: data/medford/source-dates.d/parcels.csv:8: 3 fields, expected 13`. Both exited 1.

## Final source list

Status means:

- **usable now**: public, dated, with terms that allow this project's use as far as the lane could read them.
- **usable after the City answers**: public, but no license is stated. Not to be drawn or copied into tables until the City confirms reuse terms (drafts in [requests/](requests/README.md)).
- **reference only**: to check a fact, to compare a count, or to link as evidence. Never copied into project tables.
- **not usable**: holds personal data, is gone, or would need a token.

The table groups the 196 register rows into sources. The register keeps every row.

| # | Source | Publisher | Edition or date | Count | Terms | Status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Level 3 tax parcels and assessor table, `L3_SHP_M176_MEDFORD.zip` | MassGIS with the City Assessing Department | CY26_FY26, S3 Last-Modified 2026-03-31 [parcels] | 14,823 parcel polygons; 18,570 assessor rows; 1,751 other legal; 19 misc [parcels] | Metadata: "in the public domain and should not be redistributed for a fee beyond reproduction costs". Terms web page HTTP 403 [parcels] | usable now (drop owner, mailing address, sale and deed fields) |
| 2 | Building Structures (2D), `structures_poly_176.zip` | MassGIS | last updated 2026-05-20 [buildings] | 17,972 rows, 17,942 with `TOWN_ID` 176 [buildings] | Use constraints "None". Credit "Rolta, MassGIS, City of Boston". Terms page HTTP 403 [buildings] | usable now (no height field) |
| 3 | OpenStreetMap extract, Overpass | OpenStreetMap contributors | osm_base 2026-12-27T03:01:32Z [osm] | 30,326 elements [osm] | ODbL 1.0, attribution and share-alike [osm] | usable now, in its own layer only |
| 4 | MBTA GTFS schedule feed | MBTA | Winter 2027 version D, 2026-12-24 [transit] | 267 Medford-tagged stop records [transit] | Not opened by the lane. The repository already uses this feed for Cambridge [transit] | usable now (terms page still to read) |
| 5 | MBTA V3 API | MBTA | live [transit] | 50 stops on Green-E, Orange, CR-Lowell, 4 tagged Medford [transit] | Not checked [transit] | usable now, live, nothing stored |
| 6 | MBTA Rapid Transit, `mbta_rapid_transit.zip` | MassGIS | 2025-11 [transit] | 141 arcs, 170 nodes [transit] | useLimit "None"; terms page HTTP 403 [transit] | usable now |
| 7 | 2021 lidar, project `MA_CentralEastern_2021_B21` (point cloud, DEM, 3DEP image service) | USGS 3DEP (vendor NV5, contractor Quantum Spatial) | collected 2021-03-20 to 2021-04-24, point cloud published 2022-10-13 [transit] | 20 tiles in a box around Medford [transit] | Public domain (USGS) [transit] | usable now |
| 8 | City tax parcels and other legal interests, `AxisGISDataSync` layers 2 and 3 | City of Medford; credit CAI Technologies | last edit 2026-11-25 [city-gis] | 14,823 and 1,751 [city-gis] | No license on the item. Parcel metadata repeats the MassGIS public domain text [city-gis] | usable after the City answers (row 1 is the same count and is usable now) |
| 9 | City structure outlines `BUILDING_POLY` with `HEIGHT` and `ELEV` | City of Medford; credit CAI Technologies | feature class 2011-08-30, last edit 2026-11-25 [city-gis] | 44,812; 15,235 typed BUILDING, 15,215 of them with `HEIGHT` > 0 [city-gis] | No license. Unit, method and date of `HEIGHT` not stated [city-gis] | usable after the City answers |
| 10 | City outlines `Buildings_Structures` | City of Medford | last edit 2023-07-06 [city-gis] | 31,590; 13,804 typed BLDG; no height field [city-gis] | No license [city-gis] | usable after the City answers |
| 11 | City address points | City of Medford | last edit 2023-07-06; `EDIT_DATE` 2014-03-03 to 2017-02-07 [city-gis] | 17,971 [city-gis] | No license [city-gis] | usable after the City answers |
| 12 | City sidewalks | City of Medford | last edit 2023-07-06 [city-gis] | 11,775 polygons [city-gis] | No license [city-gis] | usable after the City answers |
| 13 | City driveways | City of Medford | last edit 2023-07-06 [city-gis] | 11,740 [city-gis] | No license [city-gis] | usable after the City answers |
| 14 | City road centerlines | City of Medford | last edit 2025-03-28 [city-gis] | 852 [city-gis] | No license [city-gis] | usable after the City answers |
| 15 | City pavement paint lines `Asphalt_Paint` | City of Medford | last edit 2023-07-06 [city-gis] | 23,478 [city-gis]: ROAD 11,913, CROSSWALK 9,215, PARKING 2,350 [recheck] | No license [city-gis] | usable after the City answers |
| 16 | City zoning, `Zoning` and `Zoning_2025`, with overlays `PDD_1` to `PDD_3`, `MSO_Dissolve`, `MBTA3A_Boundary` | City of Medford | last edit 2026-05-19 and 2026-05-14 [city-gis] | 14,889 polygons each, 25 classes [city-gis] | No license [city-gis] | usable after the City answers |
| 17 | City open space, parks and recreation, trails | City of Medford | last edit 2026-11-04 and 2023-07-06 [city-gis] | Parks_Rec 78, Open_Space 48, Cemeteries 2, Recreation 99, Trails 42 [city-gis] | No license [city-gis] | usable after the City answers |
| 18 | City historic districts | City of Medford | last edit 2026-11-04 [city-gis] | 2 [city-gis] | No license [city-gis] | usable after the City answers |
| 19 | City tree inventory, `Municipal_Tree_Inventory` and `Davey_Trees` | City of Medford | last edit 2026-06-25 and 2026-11-09; Davey survey dates 2020-04-14 to 2025-03-31 [city-gis] | 10,151 and 9,586 [city-gis] | No license [city-gis] | usable after the City answers |
| 20 | City newly planted trees, 2022 to 2025 | City of Medford | last edit 2026-11-09 [city-gis] | 175, 173, 101, 116 [city-gis] | No license [city-gis] | usable after the City answers |
| 21 | City `PiledParcels` (assessor attributes per parcel) | City of Medford; CAI Technologies | last edit 2026-11-25 [city-gis] | 18,603 [city-gis] | No license. Holds `Price`, `SaleDate`, `SalesRatio`, which must be dropped [city-gis] | usable after the City answers, without sale fields |
| 22 | Other City base and utility layers (boundaries, ponds, streams, wet areas, rail, bridges, street names, hydrants, valves, water mains, map grid) | City of Medford; boundaries credit MassGIS | 2023-06-13 to 2026-11-25 [city-gis] | per layer in [city-gis] | No license; boundary items carry the MassGIS disclaimer only [city-gis] | usable after the City answers (no stage needs them yet) |
| 23 | Six City tree planting documents in `sources/medford/trees/`, transcribed to `data/medford/tree-plantings.csv` | City of Medford (Forestry, Engineering) | 2020-11-25 to April 2024 [trees] | 2020: 101 entries, 121 trees; 2021: 103 entries, 209 trees; 2022: 139 entries, 180 trees [trees] | Not stated [trees] | usable after the City answers |
| 24 | Scanned assessor plan sheets (Google Drive folder "Maps") | City of Medford | scanned 2013-09-16 and 17, folder dated 2018-10-25 [plans] | 246 PDFs (245 sheets and an index) [plans] | Not stated [plans] | usable after the City answers (not georeferenced) |
| 25 | Medford Square District zoning map PDF | City of Medford | created 2026-04-22 [city] | 1 page [city] | Not stated [city] | usable after the City answers |
| 26 | Zoning ordinance and citywide zoning map (City file links) | City of Medford | ordinance said to be "Updated as of April 28, 2026" by a search result, not confirmed [city] | links only; files refused (HTTP 403) [city] | Not stated [city] | usable after the City answers (owner must download first) |
| 27 | Online assessor database | Vision Government Solutions for the City | FY2027 values as of 2026-01-01 [city] | per-record lookup only [city] | "All rights reserved" [city] | reference only (one record at a time, never crawled) |
| 28 | KartaView street photos | Grab (KartaView) | captures 2016-06-14 to 2024-11-11 [imagery] | 1,031 photos, 79 sequences seen; 88 of 139 grid points [imagery] | CC BY-SA 4.0 [imagery] | reference only (link as evidence) |
| 29 | Mapillary street photos | Meta (Mapillary) | terms effective 2024-02-15 [imagery] | not measured; needs a developer token [imagery] | CC BY-SA 4.0 unless stated otherwise [imagery] | reference only (link as evidence) |
| 30 | MassGIS statewide hosted tax parcels, `TOWN_ID` 176 | MassGIS | queried 2026-12-27 [city-gis] | 18,609 rows, 14,786 distinct `LOC_ID` [city-gis] | Comparison only [city-gis] | reference only |
| 31 | MassGIS Trains layer | MassGIS | files dated 2026-04-28 [transit] | 368 nodes [transit] | Not checked [transit] | reference only (no repository code reads it) |
| 32 | City Council and board records (CivicClerk) | CivicClerk for the City | live [city] | total not established [city] | robots.txt `use=reference` [city] | reference only |
| 33 | Internet Archive copies of City pages | Internet Archive | snapshots 2026-07-27 to 2026-12-07 [city] | 12 pages registered [register] | Not stated [city] | reference only (what a page linked on that date) |
| 34 | Urban forest StoryMap | City of Medford (ArcGIS StoryMap) | modified 2026-02-24 [city] | content not read [city] | No license [city] | reference only |
| 35 | Older planting layer `New_Tree_Plantings_2` | City of Medford | last edit 2023-06-23 [city-gis] | 180, no year field [city-gis] | No license [city-gis] | reference only |
| 36 | Zoning scenario services (`*_pws`, from a second account) | City account | 2026-07-29 and 2026-09-16 [city-gis] | per layer in [city-gis] | licenseInfo null [city-gis] | reference only (illustrations of proposals, not records) |
| 37 | Climate study layers `CCVA_Flood_Heat_WFL1`, `Raster_Polygon_Heat` | City of Medford | 2025-07 [city-gis] | 51,614 polygons per storm scenario; 7,148 [city-gis] | No license [city-gis] | reference only |
| 38 | USGS ground elevation at 20 City buildings (EPQS) | USGS | lidar of 2021-03-06 [city-gis] | 20 points [city-gis] | Public domain (not separately checked) [city-gis] | reference only (the `HEIGHT` check) |
| 39 | `Tree_Requests` layer | City of Medford | last edit 2026-07-28 [city-gis] | not queried [city-gis] | holds resident names and telephone numbers [city-gis] | not usable |
| 40 | Lead service line inventory view | BlueConduit account in the City org | last edit 2026-12-22 [city-gis] | not queried [city-gis] | holds names, account ids, phone and email [city-gis] | not usable |
| 41 | Rodent complaint layers (3) | City of Medford | 2025-10-30 and 2026-08-14 [city-gis] | not queried [city-gis] | `Owner` and `Complaint_Location` may identify residents [city-gis] | not usable |
| 42 | `Weston_Sampson_CCVA_Layers3` (26 layers and tables) | City of Medford | 2025-07 [city-gis] | not queried [city-gis] | holds a `Phone` field [city-gis] | not usable |
| 43 | Compost service locations (`Compost_Location`, `Compost_Locations`) | City of Medford | 2026-01 [city-gis] | 8,120 each [city-gis] | Service addresses with a `Service_ID` [city-gis] | not usable (household service records; no stage needs them) |
| 44 | TreeKeeper public tree map | Davey Resource Group for the City | checked 2026-12-27 [city] | none; "subscription has expired" [city] | Not stated [city] | not usable |
| 45 | Older citywide zoning district map on the City CDN | City of Medford | linked from a 2026-10-25 snapshot [city] | none; HTTP 404 [city] | Not stated [city] | not usable |
| 46 | The AxisGIS web page itself | CAI Technologies for the City | not opened [city-gis] | none | embeds a token and passphrase [city-gis] | not usable |

**Count by status:** usable now 7, usable after the City answers 19, reference only 12, not usable 8. Total 46.

## What each later stage can build today

Only rows 1 to 7 are usable now: MassGIS parcels and structures, the OpenStreetMap extract under ODbL, MBTA GTFS and V3, MassGIS rapid transit, and the USGS 2021 lidar.

| Stage | Build today from usable sources | What improves if the City confirms reuse |
| --- | --- | --- |
| 2. City profile | A Medford profile can name rows 1 to 7, their URLs, counts and digests. The code still hard-codes Cambridge: `layers/mbta.py` lines 53 and 60, `layers/bus.py` line 40, the Cambridge boundary clip and origin (761000, 2963000) in `layers/shapes.py`, `layers/bus.py` and `layers/underground.py`, and the grid constants at `layers/terrain.py` lines 25 and 31 [transit] | Nothing. Stage 2 does not depend on City data |
| 3. Map-first slice | 14,823 parcels with `LOC_ID` [parcels]; 17,942 structures with `TOWN_ID` 176, flat, `height_ft` null [buildings]; year built, style, stories and use code from the assessor table, with personal fields dropped [parcels]; address search from the assessor site address fields [parcels]; plan sheet name from `MAP_PAR_ID` (231 of 234 sheet prefixes match a file) as a lead only [plans] | City address points (17,971) for search [city-gis]; City `HEIGHT` on 15,215 buildings, if its unit and meaning are confirmed [city-gis]; plan sheet links [plans] |
| 4. Streets and Walk | OSM streets (1,520 street ways inside the boundary), 1,554 separate sidewalk ways, 1,291 crossing nodes, 125 signals [osm]; 4 rail stations and 14 bus routes [transit]; terrain from the same 2021 lidar project as Cambridge [transit]; OSM parks (34), playgrounds (24) and pitches (80) [osm] | City sidewalk polygons (11,775), driveways (11,740) and crosswalk paint (9,215 lines) for a factual street surface [city-gis] [recheck]; tree points (10,151) instead of 35 OSM trees [city-gis] [osm]; City park polygons (78) for task 4.6 [city-gis] |
| 5. Roofs from lidar | Heights and roof shapes from the 2021 QL 1 point cloud, which classifies buildings (class 6) [transit] | City `HEIGHT` as an independent comparison [city-gis] |
| 6. Zoning | Nothing. No zoning source is usable now | The City zoning layer (14,889 polygons, 25 classes) and the ordinance edition [city-gis] [city] |
| 7. Local character | Evidence records may link KartaView and Mapillary photos by URL, capture date and credit [imagery]; OSM photo tags (2 Mapillary, 3 Panoramax) [imagery] | Planting lists and plan sheets as dated evidence [trees] [plans]; TreesMedford data, if any |

## Gaps and open questions

Gathered from every lane's "Not verified" list. Each says what would settle it.

### For the owner (top five first)

1. **Send, edit or hold the four request letters** in [requests/](requests/README.md). Nothing from rows 8 to 26 may be drawn until the City answers. None has been sent.
2. **What the City `HEIGHT` and `ELEV` measure.** A 20-building check fits `HEIGHT` in feet above ground and `ELEV` as a roof elevation in feet, within 2.3 ft [city-gis]. No source states unit, method or capture date, or whether `ELEV` is the top or a mean. Settle: the City or CAI Technologies (asked in the Assessor and Engineering draft).
3. **Read the pages scripts could not open, in a browser.** The mass.gov terms pages for parcels, structures, rapid transit, trains and lidar, and the Level 3 parcel standard, all returned HTTP 403 [parcels] [buildings] [transit]. The City file links for the zoning ordinance, citywide zoning map, parks list, planting lists, capital plan and paving reports were refused [city]. Record each file's SHA-256 and date as was done for the planting PDFs.
4. **Decide whether the 30 boundary-crossing structures belong in the Medford table.** The MassGIS download has 17,972 rows. 30 of them have another town as `TOWN_ID` and Medford as `TOWN_ID2` [buildings]. The hosted layer could not confirm them (queries on `TOWN_ID2` failed) [buildings].
5. **Account and storage choices.** Whether to register a Mapillary developer application to measure its coverage [imagery]; whether to commit the 19 MB of planting documents or keep checksums only [trees]; and whether to move the lane audit scripts, now under the untracked `sources/medford/`, into a tracked tools folder [parcels] [buildings].

### Other open questions

- MBTA developer terms were not opened for the GTFS feed or the V3 API [transit]. The repository already relies on both for Cambridge.
- Meaning of `POLY_TYPE` FEE versus TAX, of `LOT_UNITS` "A", and units of `BLD_AREA` and `RES_AREA`. Settle: the Level 3 standard or the Assessor [parcels].
- Why 730 assessor `LOC_ID` values repeat over 4,553 rows (condominiums is an inference), and the 99 parcels with no assessor row [parcels].
- Hosted MassGIS spread of `SOURCEDATE` and `SOURCETYPE`; statistics queries failed [buildings].
- Whether the old Boston 2002 building height set covers Medford [buildings], and whether MassGIS kept the NDSM heights it used for lean shifting [buildings].
- Whether OSM buildings derive from MassGIS. 17,933 OSM buildings against 17,942 MassGIS structures is close but not proof [osm] [buildings].
- The OSM sidewalk test thresholds (20 m, 5 m) are untuned. 270 of 671 named streets have no sidewalk information, which is not evidence that a sidewalk is missing [osm].
- KartaView coverage by street length, and the exact photo page URL form for each service [imagery].
- Whether Ball Square lies inside Medford; the GTFS tag is not a surveyed boundary. No lane fetched a Medford boundary file [transit].
- Lidar point density, and whether the image service serves the 0.5 m DEM or a 1 m product [transit].
- MassGIS's own lidar status (page HTTP 403) [transit].
- The year of each plan sheet (no sheet shows a full year; 91 have a black mark where a year would be) and what `T-0`, `18-LS` and `D13-27A` refer to. Sheet bodies were not reviewed for personal data [plans].
- Meaning of `LicensedCh`, `FRC`, `FOW`, `Innes_*`, `POINT_TYPE` codes and the unit of `Diameter_at_Breast_Height` [city-gis].
- Which City outlines match which MassGIS structures, and why the MassGIS statewide hosted parcels have 37 fewer distinct `LOC_ID` values. Both need the City's permission for a row or spatial match [city-gis].
- The AxisGIS site's own wording on terms, which no lane read [city-gis].
- The Google Drive folders and Google Sheet linked from City pages were not opened [city].
- A third-party copy of City Council paper 24-005 on an open data policy was found but not opened; its outcome is unknown [city].
- The direct link for each of the six planting documents [trees].

## Contradictions

Between lanes, or between a lane and `design.md`. Each is resolved by a rerun or listed as open.

| # | Contradiction | Result |
| --- | --- | --- |
| 1 | design.md: "17,942 structures for Medford". The MassGIS download holds 17,972 [buildings] | **Resolved by the lane.** 17,942 have `TOWN_ID` 176 and match the hosted count, checked twice. The other 30 list Medford as a second town [buildings]. Whether to keep them is open question 4 |
| 2 | design.md: OSM has "1,685 named street ways" and "1,086 crossings". The streets lane counts 1,420 named street ways and 1,291 crossing nodes [osm] | **Resolved by the lane.** 1,685 is named `highway` ways of any class; 1,086 is crossing ways. Neither is wrong, but they describe other things [osm] |
| 3 | design.md: OSM has 361 buildings with a level count and 45 with a roof shape. The extract has 369 and 47 [osm] | **Open.** The earlier query was not saved, so the cause (OSM edits or a different scope) cannot be found [osm] |
| 4 | design.md: "A street tree inventory exists ... with no public copy found". The same file also lists a public City tree inventory of 10,151 points, and the City GIS lane confirms that layer [city-gis] | **Resolved.** A public copy exists as a City ArcGIS layer with no license [city-gis]. The TreeKeeper copy has expired [city]. The TreesMedford funding claim is not confirmed by any lane; the TreesMedford draft asks |
| 5 | design.md: "No public Medford source was found for ... pavement markings". The City account has an `Asphalt_Paint` layer of 23,478 polylines [city-gis] | **Resolved by recheck.** Layer `B/Asphalt_Paint/FeatureServer/5?f=json` and a count by `Type`, fetched 2026-12-27T03:59Z: fields `OBJECTID`, `Type`, `Shape__Length`, empty description, last edit 2023-07-06; ROAD 11,913, CROSSWALK 9,215, PARKING 2,350 (sum 23,478). SHA-256 of the two responses `2fa8268574681e0a4b3742610e98f3b191824f749a8cd1ae692f5205b696a95a` and `a9f70a6f6a6292c2046e44633673e063dc50578cc44feeabe4b07e6c4e54e641`. A pavement paint source exists, without a license and without a definition of what each `Type` line is |
| 6 | design.md risk: "no map download was found" for zoning. The City account has two zoning layers of 14,889 polygons [city-gis], and the City CDN serves a Medford Square District map [city] | **Resolved.** A zoning layer exists but has no license and no statement that it is the legal map. The citywide map file is still refused to scripts [city] |
| 7 | City GIS lane: 62 services. The task brief for that lane said 63 [city-gis] | **Rerun, still open.** The services directory fetched 2026-12-27T03:59:04Z again lists 62 (response SHA-256 `7b2634c9b909bd8ef90ae2331e34dd92f37a85780da57f009cbd7978849b0aba`). The 63 cannot be reproduced. The Assessor and Engineering draft asks |
| 8 | 2022 plantings: spreadsheet 180, species summary 181 [trees], Forestry page 180 [city], City 2022 layer 175 [city-gis] [trees], older layer 180 with no year [city-gis] | **Open.** A layer point and a list entry may not be one tree each [trees]. The Tree Warden draft asks |
| 9 | 2020 plantings: the list sums to 121, the document says 120 [trees] | **Open.** 15 entries print no count [trees]. The Tree Warden draft asks |
| 10 | Building counts: MassGIS 17,942 [buildings]; City BUILDING 15,235 [city-gis]; City `Buildings_Structures` BLDG 13,804 [city-gis]; OSM 17,933 [osm] | **Open.** The layers type structures differently and come from different captures. A count gap is not a list of missing buildings [city-gis]. A spatial match needs the City's permission |
| 11 | Parcels: City and MassGIS Level 3 both 14,823 polygons; MassGIS statewide hosted layer 14,786 distinct `LOC_ID` [city-gis]; Level 3 assessor table 14,731 distinct non-blank `LOC_ID` [parcels] | **Open.** The polygon counts agree. The other figures count assessor records, not polygons, and the 37-value gap in the hosted layer is unexplained [city-gis] |
| 12 | Parks: the City Recreation page says 24 parks [city]; the City Parks_Rec layer has 78 polygons [city-gis]; OSM has 34 parks [osm] | **Open.** Different definitions. Task 4.6 compares names, not counts |
| 13 | Assessed values: the MassGIS assessor table is FY 2026 [parcels]; the online assessor database shows FY2027 [city] | **Not a conflict.** Two editions. Stage 3 should state FY 2026 for every building attribute |
| 14 | `data/terrain.json` calls the source a "1 metre bare earth DEM"; USGS gives a 0.5 m DEM for this work unit [transit] | **Open.** Does not change the 10 ft request [transit] |
| 15 | Transit lane: `sources/medford/transit/` was not ignored by git [transit] | **Resolved by recheck.** `git check-ignore -v sources/medford/transit/x` now prints `.gitignore:17:/sources/medford/`. The working tree `.gitignore` adds that line; it is not yet committed |
| 16 | City GIS lane cites the Level 3 parcel register row as "lane 1.2" [city-gis]; it is the parcels lane, task 1.1 [parcels] | **Resolved.** Labelling slip; the row `massgis-l3-m176-taxpar` is in the parcels lane file [register] |
| 17 | Assessor plans: an earlier listing saw 223 files; the lane counts 246 [plans] | **Resolved by the lane.** The first was a partial view; the full list read 246 twice [plans] |
| 18 | design.md quotes the AxisGIS site: data "for planning and informational purposes only" [city-gis] | **Open.** Not rechecked, because the page embeds a token [city-gis] |

## Changes this forces on Stages 2 to 7

These are proposals for the owner. `tasks.md` and `design.md` are not edited here.

- **Stage 2.** The profile needs a Medford boundary. No lane fetched one. The City boundary items repeat MassGIS data with a MassGIS disclaimer [city-gis]; the streets and imagery lanes used OSM relation 1931997 [osm] [imagery], which is ODbL. Proposal: add a task to fetch the MassGIS town boundary for Medford and register it. The four layer scripts and the terrain grid named above need city parameters [transit].
- **Stage 3.** MassGIS has no building heights in any copy [buildings], so Stage 3 draws every Medford structure flat with `height_ft` null, as design decision 8 now says. The 30 boundary-crossing rows need a rule (open question 4). 94.04 percent of structures carry 2011 imagery dates; show `SOURCEDATE` as an imagery date, never a build date [buildings]. Drop `OWNER1`, `OWN_CO`, the `OWN_*` address fields, `LS_PRICE`, `LS_DATE`, `LS_BOOK`, `LS_PAGE`, `REG_ID` and `EDIT_BY` [parcels] [buildings]. State the assessor edition as FY 2026 [parcels].
- **Stage 4.** OSM sidewalks cover some stretch of 393 of 671 named streets [osm], so the sidewalk report must say "not mapped", never "missing". If the City confirms reuse, its sidewalk polygons, driveways and crosswalk paint would change task 4.2 from a coverage report to a drawn surface, and its tree points would replace OSM's 35 [city-gis] [recheck] [osm]. Task 4.6 should compare against the City Parks_Rec layer as well as the 24-park list [city] [city-gis]. Terrain needs only a new origin and extent; the lidar project is the same as Cambridge's [transit].
- **Stage 5 matters more.** With no MassGIS heights, lidar is the only usable source for Medford heights today. Task 5.1 says "compare with the MassGIS heights", which do not exist [buildings]. Proposal: compare with the City `HEIGHT` once its meaning and reuse are confirmed, else with the 20 OSM `height` tags [osm].
- **Stage 6.** The City has a 2025 zoning layer (14,889 polygons) but no stated license and no statement that it is the legal map [city-gis]. The ordinance date "April 28, 2026" is unconfirmed [city]. Task 6.1 can start from [city] rows 1a to 1c and the Planning draft. Stage 6 stays gated on the City's answer.
- **Stage 7.** Photos are link-only, CC BY-SA 4.0, and never stored [imagery]. Planting lists and plan sheets can become dated evidence once reuse is confirmed [trees] [plans]. A Mapillary count needs an owner decision on a developer token [imagery].
- **design.md facts to refresh when the owner next edits it** (not done here): the tree inventory sentence (contradiction 4), the pavement markings sentence (contradiction 5), the zoning risk (contradiction 6), and the OSM counts with their definitions (contradictions 2 and 3).

## Reproduce

```sh
python3.13 medford/merge_sources.py --check
python3 evidence/check.py
python3.13 check_project.py
```

The lane checks are listed in each lane document. The recheck used two anonymous GET requests to `https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services?f=json` and to `.../Asphalt_Paint/FeatureServer/5` (layer description and a `groupByFieldsForStatistics=Type` count). Their responses were not saved in the repository; the SHA-256 values above identify them.

## Result of the project check

`python3.13 check_project.py` ran on this working tree between 2026-12-27T04:02Z and 04:04Z and exited 0. Its last line:

```text
Open Cambridge checks passed.
```

That check covers the Cambridge project and evidence validation. It does not test the Medford files; `python3.13 medford/merge_sources.py --check` above does that for the register.
