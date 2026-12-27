# Medford zoning status (task 6.1)

Checked 2026-12-27 UTC. Status as public records show it. This page makes no legal reading of the ordinance. Nothing here is legal advice. A fact without a source is not on this page; an unknown stays unknown.

Every download and query below is logged with UTC time, HTTP status, SHA-256, size and URL in [`sources/medford/zoning/queries/fetch-log.tsv`](../../sources/medford/zoning/queries/fetch-log.tsv). The query script is [`sources/medford/zoning/scripts/query_zoning.py`](../../sources/medford/zoning/scripts/query_zoning.py) (Python 3.13 standard library, anonymous requests, no token). Register rows are in [`data/medford/source-dates.d/zoning-status.csv`](../../data/medford/source-dates.d/zoning-status.csv).

## Summary

- **Edition in force: not established.** The newest consolidated text found is "MEDFORD ZONING ORDINANCE CHAPTER 94, April 28, 2026" (held, see below). Council records show at least three later amendments adopted after that date (Boston Avenue district, inclusionary fractional payment, vacant and foreclosing properties). No consolidated text that includes them was found. The ordinance text names no effective date for the edition.
- **Map as data: one candidate, not confirmed as the adopted map.** The City's public `Zoning_2025` layer (last edit 2026-05-14) and its copy `Zoning` (last edit 2026-05-19) hold 14,889 polygons in 25 classes. They predate the Boston Avenue district (ordained 2026-09-15, veto overridden 2026-10-13) and carry no class for it. Nothing on the layer says it is the adopted map.
- **Held maps** are two pictures from 2024. Neither is the map in force today.

## 1. The ordinance

### What is held

| File | What it is | What it is not |
| --- | --- | --- |
| [`sources/medford/zoning/downloads/MedfoedSquareZoning-5.pdf`](../../sources/medford/zoning/downloads/MedfoedSquareZoning-5.pdf) | Title page "MEDFORD ZONING ORDINANCE CHAPTER 94 April 28, 2026", 290 pages, PDF created 2026-05-27 09:26 EDT (Microsoft Word). SHA-256 `32268ee990033fc451601816ec6ef0b85d95dc46a863438f9b9ad82cc0fe022e`. Fetched 2026-12-27T04:30:19Z (HTTP 200) from the City's file host: https://resources.finalsite.net/images/v1781115731/medfordmaorg/fxngoze8gkgbxbna0nyp/MedfoedSquareZoning-5.pdf (the "Medfoed" spelling is the City's). Found through a web search result, not a City page link. | Not proven to be the file behind the City link "Medford Zoning Ordinance (Updated as of April 28, 2026)", `https://www.medfordma.org/fs/resource-manager/view/f12496f8-2c47-4ee0-87e1-daa65e91ea4a`, which refuses scripts (HTTP 403, see [city-sources.md](city-sources.md) row 1a) and has no Internet Archive capture (CDX query 2026-12-27, empty). Does not contain amendments adopted after April 28, 2026. |
| [`sources/medford/zoning/downloads/MedfoedSquareZoning-1.pdf`](../../sources/medford/zoning/downloads/MedfoedSquareZoning-1.pdf) | "Medford Square City Hall Overlay District Zoning Amendment, Adopted by the City Council 4/14/2026", 18 pages. SHA-256 `f3ade07ff4fdb79d5be1f328f3d2e55bdf9484d7f2f080830e542e4f788c10c4`. Fetched 2026-12-27T04:30:21Z from https://resources.finalsite.net/images/v1781115731/medfordmaorg/w2c8vhku9fgomjktvqmq/MedfoedSquareZoning-1.pdf | Not the whole ordinance. Its text appears in the April 28, 2026 edition as Section 94-9.6. |

Reuse terms for both files: not stated.

### What the April 28, 2026 text says about districts and the map

Quoted facts only, page numbers from the printed pages.

- Section 94-2.1 (p. 3) lists these districts: ROS, SF-1, SF-2, GR, APT-1, APT-2, APT-3, C-1, C-2, I, O, O-2, MUZ, MACD (Mystic Avenue Corridor District), SSNCD (Salem Street Neighborhood Corridor District), MSD (Medford Square District).
- Section 94-2.3 (p. 4) lists overlay and special districts: MUZ, PDD (Planned Development District), MSO (Medford Square City Hall Overlay District).
- Section 94-9.0 (contents, p. 104 onward) has 94-9.1 Mixed Use Zoning District, 94-9.2 Planned Development District (with PDD-1 to PDD-3 provisions), 94-9.3 Wellington Station Multi-family Overlay District (WSMOD, "in accordance with Section 3A of the Zoning Act"), 94-9.4 MACD, 94-9.5 SSNCD, 94-9.6 MSO, 94-9.7 MSD.
- Subdistricts named in the text: MACD has Mixed-use 1, 2, 3 and Commercial (94-9.4.2); SSNCD has Multi-unit Residential, Mixed-use 1, 2 and Commercial (94-9.5.2); MSD has Medford Square 1 to 4 (94-9.7.2).
- Section 94-2.2 (p. 3) says the district boundaries are shown on maps "entitled, "Zoning Map, City of Medford, Massachusetts," dated April 13, 1965", a 1 inch = 600 feet city map and 218 maps at 1 inch = 80 feet, "as amended".
- WSMOD is in Section 94-9.3 but not in the 94-2.3 list. APT-3 is in the 94-2.1 list but on no held map and in no layer class. These are observations about the text, not readings of it.

### A conflict to settle, not resolve

The City's Adopted Zoning Proposals page (Internet Archive copy of 2026-12-02, below) says Phase 1, heard by the Council on 2024-06-11, included "Formally adopting the modern, GIS version of Medford's current zoning map" and that the Community Development Board recommendations were "all adopted by City Council". The April 28, 2026 text still names the 1965 map set. Which map is the legal map is a question for the City Solicitor or Planning office. This project does not decide it.

## 2. Timeline of the 2024 to 2026 update

Each row names its source and what kind of source it is. "City page (Wayback)" is the Internet Archive capture of 2026-12-02 03:22:42 UTC of `https://www.medfordma.org/departments/planning-development-sustainability/zoning/adopted-zoning-proposals` and of `.../zoning/`, saved as [`wayback-pages/adopted-zoning-proposals-20261202032242.html`](../../sources/medford/zoning/wayback-pages/adopted-zoning-proposals-20261202032242.html) and [`wayback-pages/zoning-20261202032242.html`](../../sources/medford/zoning/wayback-pages/zoning-20261202032242.html) (gzip-compressed HTML as served). "Council records" are the official minutes on CivicClerk, read 2026-12-27 through the public API `https://medfordma.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=N,plainText=false)`. The minutes were read and not kept in the repository because they name residents who spoke; their SHA-256 values are in the fetch log.

| Date | Event | Status | Source |
| --- | --- | --- | --- |
| 2024-05-10 | City Engineering zoning map PDF created (sheet dated May 2024) | Map picture | Held PDF metadata; [zoning.csv](../../data/medford/source-dates.d/zoning.csv) |
| 2024-06-11 | Council public hearing on Phase 1 amendments (Table of Uses, municipal site plan review, definitions, GIS zoning map). Page says CDB recommendations "all adopted by City Council" | Adopted (per City page; adoption date not stated beyond the hearing date) | City page (Wayback) |
| June 2024 | Innes Associates analysis maps produced; PDF created 2024-09-05 | Analysis maps | Held PDF, page 6 note |
| 2024-12-17 | Council hearing on Mystic Avenue Corridor District; CDB recommendations "all adopted by City Council" | Adopted | City page (Wayback). Third-party summary at citizenportal.ai refused (HTTP 403) |
| 2025-03-11 | Council "final vote on Salem Street Corridor District zoning (approved)"; Green Score heard the same night | Adopted | City page (Wayback) |
| 2025-12-02 | Council third hearing on the Salem Street zoning map amendment, "votes to approve the amendment" | Adopted | City page (Wayback). News: Gotta Know Medford, 2025-12-04, says the corridor went from MX-2 to MX-1 |
| 2025-12-16 | Council withdraws residential and ADU proposals (back to Planning and Permitting Committee); splits West Medford Square and Medford Square proposals | Withdrawn / pending | City page (Wayback) |
| 2026-04-14 | Medford Square City Hall Overlay District (MSO) | Adopted | Held amendment PDF ("Adopted by the City Council 4/14/2026"); City page (Wayback) |
| 2026-04-28 | Paper 26-023, "Proposed Amendments to the Medford Zoning Ordinance, Chapter 94": motion "to accept all the recommendations of the CDB, Zoning map and Ordinance to be Ordained", 7-0. City page lists "Medford Square District Zoning Amendment (Adopted 4/28/26)" | Adopted | Council records, Eighth Regular Meeting (fileId 890); City page (Wayback) |
| 2026-09-15 | Paper 26-093, Boston Avenue Neighborhood Corridor District (BANCD, subdistricts BA-1 to BA-3), ordained 7-0 after a reconsideration; amendment making purpose-built student housing by right in BA-3 passed 4-3 | Ordained | Council records, Fifteenth Regular Meeting (fileId 981) |
| 2026-09-23 | Mayor's veto of the BANCD amendment, with objections on by-right student housing in BA-3 | Vetoed | Council records, 2026-10-13 (fileId 1003), quoting the veto; news: Patch 2026-09-25, Tufts Daily 2026-10-14 |
| 2026-09-29 | Paper 25-136, public hearing on Section 94-8.1 (Inclusionary Housing) fractional payments; "Motion ... to approve", 7-0 | Approved (whether this is final adoption is not stated in the excerpt read) | Council records, Sixteenth Regular Meeting (fileId 990) |
| 2026-10-13 | "Motion ... to override the Mayor's veto of the Boston Avenue zoning and to ordain BANCD as finally adopted by the Council on September 15, 2026", 7-0 | Veto overridden | Council records, Seventeenth Regular Meeting (fileId 1003) |
| 2026-10-27 | Paper 24-047, linkage fee rewrite of Section 94-10.0, referred to the Community Development Board, 7-0 | Pending | Council records, Eighteenth Regular Meeting (fileId 1028) |
| 2026-11-10 | Paper 26-196, Section 94-7.5 Vacant and Foreclosing Properties: approved with the CDB recommendation "that the amendment not take effect until August 4, 2027", 6-0, one absent | Adopted, effect deferred to 2027-08-04 | Council records, Nineteenth Regular Meeting (fileId 1060) |
| Pending | "Clean up zoning": legal counsel questions on 94-9.8.5(3)(j) and by-right student housing, referred 2026-09-15 | Pending | Council records (fileId 981) |
| Pending | Residential, ADU and West Medford Square proposals; zoning consultant RFP (paper 26-033, referred to Committee of the Whole 2026-09-29) | Pending | City page (Wayback); Council records (fileId 990) |

Council minutes for 2026-11-17 (1059), 2026-12-01 (1076), the special meetings of 2026-10-21 (1030) and 2026-11-02 (1029), and the 2026-12-15 agendas (1065, 1069) were searched and do not contain the word "zoning". Minutes for 2026-12-15 were not yet published on 2026-12-27.

Not checked: the Council records of 2024 and 2025 votes (the dates above rest on the City page), the CDB's own records, and any filing with the Massachusetts Attorney General. The Salem Street map amendment (2025-12-02) and BANCD (2026-09-15) were not checked for a recorded effective date.

## 3. Map files

| File or layer | What it is | What it is not | Districts shown |
| --- | --- | --- | --- |
| `sources/medford/zoning/wayback/Medford_Zoning_E_Size_5_2024002cropped.pdf` | City Engineering zoning map, sheet dated "May, 2024", PDF created 2024-05-10 (Esri ArcMap 10.9.1). The City zoning page calls it "the map of Medford's zoning districts, which reflects updates through June 2024" (City page, Wayback). Internet Archive copy, register row in `zoning.csv` | Not georeferenced data. Predates MACD (2024-12), SSNCD (2025), MSO and MSD (2026-04) and BANCD (2026-09). Sheet disclaimer: "for general planning use only". Not stated to be the legal map | Legend (read from the rendered sheet): ROS, SF1, SF2, GR, APT1, APT2, C1, C2, I, O, O2, MUZ, PDD-1, PDD-2, PDD-3, WSMOD. 16 entries |
| `sources/medford/zoning/Medfordcity-wideMaps-lr.pdf`, page 6 "Zoning" | Innes Associates analysis map, "produced in June 2024", from MassGIS data. SHA-256 matches the City CDN copy at https://resources.finalsite.net/images/v1725990272/medfordmaorg/hmsls8z5krk7gvpawkfe/Medfordcity-wideMaps-lr.pdf (fetched 2026-12-27T04:33:50Z, not kept twice), linked from the City zoning page (Wayback) | An analysis map, not the adopted map. Not data. Same date limits as above | Legend: APT1, APT2, C1, C2, GR, I, MUZ, O, O2, ROS, SF1, SF2, PDD-1, PDD-2, PDD-3, WSMOD. 16 entries, same set as the Engineering map |
| City layer `Zoning_2025` (`https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/Zoning_2025/FeatureServer/0`) | Polygon layer, 14,889 rows, last edit 2026-05-14 18:54 UTC, EPSG 2249 feet, description and copyright empty | Reuse terms unconfirmed (no license on the item; see [city-gis.md](city-gis.md)). Not stated to be the adopted map. No BANCD class, so it predates 2026-09-15. Overlays are not in it | 25 classes, table below |
| City layer `Zoning` (same URL with service `Zoning`) | Same row count, classes, counts and areas as `Zoning_2025` (queries below); layer name also `Zoning_2025`; last edit 2026-05-19 17:43 UTC | Same limits | Same 25 classes |
| `PDD_1`, `PDD_2`, `PDD_3` | 3, 1 and 1 polygons; one field `Medford_30` with values GR (PDD_1, all 3), C2 (PDD_2), APT1 (PDD_3); last edits 2026-05-15 | Overlays shown on the 2024 maps as PDD-1 to PDD-3. What `Medford_30` means is not stated | PDD-1, PDD-2, PDD-3 |
| `MBTA3A_Boundary` | 1 polygon, `Type` = `WSMOD`, area 5,912,223 sq ft; last edit 2026-05-15 11:32 UTC | Not stated to be the adopted WSMOD boundary | WSMOD |
| `MSO_Dissolve` | 1 polygon, no descriptive field; last edit 2026-05-15 11:24 UTC | That it is the MSO is inferred from the name only | (MSO, by name) |
| Medford Square District map (not held here) | Recorded in [city-sources.md](city-sources.md) row 1c: one-district PDF titled "...Proposed Zoning..." created 2026-04-22 | Not held in `sources/medford/zoning/` | Not read for this page |

### `Zoning_2025` classes

Saved responses: [`queries/Zoning_2025-by-class.json`](../../sources/medford/zoning/queries/Zoning_2025-by-class.json) (count and summed `Shape__Area`, grouped by `Zoning_Classification`), [`queries/Zoning_2025-count.json`](../../sources/medford/zoning/queries/Zoning_2025-count.json), and the same for `Zoning`. Area is `Shape__Area` in square feet, rounded.

| `Zoning_Classification` | Polygons | Area (sq ft) | Innes fields set |
| --- | ---: | ---: | --- |
| APT1 | 325 | 3,217,758 | no |
| APT2 | 245 | 4,251,643 | no |
| C1 | 126 | 2,873,003 | no |
| C2 | 6 | 36,675 | no |
| GR | 5,640 | 30,638,331 | no |
| I | 205 | 11,034,548 | no |
| MACD-Commercial | 22 | 1,053,088 | Commercial / Commercial |
| MACD-MX-1 | 56 | 1,118,368 | MX-1 / Mixed Use 1 |
| MACD-MX-2 | 48 | 600,218 | MX-2 / Mixed Use 2 |
| MACD-MX-3 | 48 | 1,487,159 | MX-3 / Mixed Use 3 |
| Medford Square 1 | 22 | 159,618 | no |
| Medford Square 2 | 53 | 907,194 | no |
| Medford Square 3 | 32 | 845,073 | no |
| Medford Square 4 | 12 | 434,881 | no |
| MUZ | 13 | 845,966 | no |
| No_ZValue | 50 | 47,413,567 | no |
| O | 23 | 3,008,815 | no |
| O2 | 8 | 245,074 | no |
| ROS | 48 | 71,197,242 | no |
| SF1 | 3,529 | 34,835,305 | no |
| SF2 | 4,165 | 23,200,056 | no |
| SSNCD-Commercial | 1 | 15,109 | Commercial / Commercial |
| SSNCD-MR | 85 | 430,887 | MR / Multi-Unit Residential |
| SSNCD-MX-1 | 88 | 599,270 | MX-1 / Mixed-Use 1 |
| SSNCD-MX-2 | 39 | 690,836 | MX-2 / Mixed-Use 2 |
| **Total** | **14,889** | **241,139,683** | |

The Innes fields (`Innes_Check`, `Innes_Classification`, `Innes_Descrip`) are set on exactly the 387 MACD and SSNCD rows, with `Innes_Check` = `YES`, and empty on the other 14,502 ([`queries/Zoning_2025-by-class-innes.json`](../../sources/medford/zoning/queries/Zoning_2025-by-class-innes.json), [`-by-innes-check.json`](../../sources/medford/zoning/queries/Zoning_2025-by-innes-check.json), [`-by-innes-class.json`](../../sources/medford/zoning/queries/Zoning_2025-by-innes-class.json), [`-by-innes-descrip.json`](../../sources/medford/zoning/queries/Zoning_2025-by-innes-descrip.json)). What "Innes_Check" means is not stated.

### How the sources line up

- In both 2024 maps and not as a class in the layer: PDD-1 to PDD-3 and WSMOD (they are separate layers).
- In the layer and not on the 2024 maps: MACD (4 subdistricts), SSNCD (4), Medford Square 1 to 4, and `No_ZValue` (50 polygons, 47.4 million sq ft; not a district name in the text).
- In the April 28, 2026 text and in no map or layer: APT-3.
- Adopted after the text and in no map or layer: BANCD (BA-1 to BA-3).
- Code spelling differs: the text writes SF-1, APT-1, C-1, O-2; the maps and layer write SF1, APT1, C1, O2. Matching them is an assumption to be confirmed.

## 4. What is still missing and who could supply it

| Missing | Why it matters | Who could supply it |
| --- | --- | --- |
| The ordinance text in force with every amendment since April 28, 2026 (BANCD, 94-8.1 fractional payment, 94-7.5), and a statement of its effective date | Any interpretation needs the governing text | City Clerk (keeper of ordinances) or the Office of Planning, Development and Sustainability (ocd@medford-ma.gov, published on the City zoning page). The owner can also download the City link in a browser and record its SHA-256 |
| The adopted zoning map, and which map controls (the 1965 map set named in 94-2.2 or the GIS map adopted in Phase 1) | Districts on a block depend on it | City Solicitor or Planning office; City Engineering for the file |
| The adopted map as data, current to BANCD and the MSD map vote of 2026-04-28 | `Zoning_2025` predates BANCD and is not stated to be the adopted map | City GIS staff or CAI Technologies (who run the City's AxisGIS) through the Planning office |
| Reuse terms for the City layers | Decision 13 lets the project show them as a removable set; terms stay unconfirmed | The data request drafted in `docs/medford/requests/` (not sent) |
| Council records for the 2024 and 2025 votes and any effective dates | The dates above for 2024 and 2025 rest on a City web page | CivicClerk portal (public); City Clerk |
| Meaning of `No_ZValue`, `Innes_Check` and `Medford_30` | Needed before any polygon is read as a district | City GIS staff |

## What was refused or not done

- `medfordma.org` refuses scripts (HTTP 403 with a Cloudflare challenge, recorded in [city-sources.md](city-sources.md)). It was not worked around. City pages were read only as Internet Archive copies.
- No geometry was downloaded. Only counts, grouped statistics, layer metadata and attribute-only reads of the five small overlay layers.
- The Medford City Council newsletter (third party) and the citizenportal.ai Mystic Avenue summary were not read (binary text and HTTP 403). Their content is not used.
- Third-party text mirrors of the ordinance (zoneomics.com) were not used.
