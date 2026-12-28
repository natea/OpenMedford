# Tasks

Lanes marked **parallel** own separate paths and can run at the same time. Each stage ends at a review gate: stop and report to the owner before the next stage starts. No push, publish or outside message without the owner's approval.

## 1. Data audit (parallel lanes, no code changes outside `data/medford/` and `docs/medford/`)

- [x] 1.1 Parcels lane: download the MassGIS parcel package for Medford, record publisher, URL, fiscal year, feature count, CRS, license and checksum in `data/medford/source-dates.csv`, and list which assessor fields its table carries (year built, style, stories, units, use code) and which are personal (owner names, sale prices) and must be dropped; verify by re-downloading and matching the checksum
- [x] 1.2 Buildings lane: download the MassGIS Building Structures extract for Medford, list its fields, confirm whether a height field exists and how many Medford rows have a positive value, and record source-date spread; verify the count equals the public layer's count for town id 176
- [x] 1.3 Streets lane: take one dated OpenStreetMap extract for Medford, record its timestamp and ODbL terms, and report counts and mapped share for streets, sidewalks, crossings, signals and trees in `docs/medford/osm-coverage.md`; verify counts reproduce from the saved extract
- [x] 1.4 Imagery lane: measure Mapillary and KartaView coverage of Medford streets and their license terms, and write `docs/medford/street-imagery.md` stating what may be linked as evidence; verify each claim cites a URL and check date
- [x] 1.5 City lane: list what the City of Medford publishes (zoning map, planimetrics, tree inventory, assessor data, historic maps, traffic counts) with a found or not-found result and search date for each in `docs/medford/city-sources.md`; verify every row has a URL or a not-found note
- [x] 1.6 Transit and terrain lane: confirm the MBTA and MassGIS layers already used cover Medford (Green Line Extension, Orange Line, commuter rail, bus) and name the LiDAR edition for terrain; verify by listing Medford stops returned by the existing layer code
- [x] 1.7 Assessor plans lane: index the City's public folder of scanned assessor plan sheets (PDFs named by grid sheet, such as M-10) in `data/medford/assessor-plans.csv` with sheet name, file URL, upload date and the revision date printed on the sheet, and note how sheet names relate to parcel identifiers; verify the row count equals the folder's file count and no sheet is treated as georeferenced
- [x] 1.8 City GIS lane: audit the public ArcGIS layers behind the City's AxisGIS site (web map `15593c9519a04396bd2c8c05a12b79e0`, services under `services5.arcgis.com/nzMSKLOsq7M5AxXJ`) in `docs/medford/city-gis.md`, covering parcels, building outlines with `HEIGHT` and `ELEV`, address points, sidewalks, road centerlines, zoning, open space and parks, trails, historic districts, the municipal tree inventory and the yearly newly planted tree layers; for each record layer URL, row count, fields, last edit date, stated credit and the fact that no license is published, establish the unit, method and capture date of `HEIGHT` before any use, compare parcel and building counts with MassGIS, drop sale price and sale date fields, and use only anonymous public endpoints, never the token or passphrase embedded in the site's page; verify every count reproduces from a saved query and reuse terms are marked unconfirmed until the City answers
- [x] 1.9 Tree plantings lane: register the six owner-supplied City planting documents in `sources/medford/trees/` (2020 list of 120 trees, 2021 list of 209, 2022 spreadsheet and species summary of 181, and the Engineering maps dated March 2023 and April 2024) with file checksum, author, document date and the web address each was downloaded from, transcribe the 2020 to 2022 lists into `data/medford/tree-plantings.csv` keeping the address text as written and one row per source line, and compare yearly totals with the City's public planting layers for 2022 to 2025; do not geocode by guess, do not read positions off the map PDFs, and never fetch the public `Tree_Requests` layer, which holds resident names and telephone numbers; verify each year's row and tree totals match the totals printed in its source document or the difference is listed
- [x] 1.10 Draft, do not send, data requests to Medford Planning, the Assessor and Engineering (reuse terms for the City GIS layers), the tree warden and TreesMedford in `docs/medford/requests/`; verify each draft names the dataset, the intended public use and the license question
- [x] 1.11 Review gate: compile `docs/medford/AUDIT.md` with the final source list, gaps and any change this forces on later stages; verify the owner has reviewed it

## 2. City profile (one owner, serial)

- [x] 2.1 Record a Cambridge baseline: run the documented build and `python3 check_project.py`, and save output checksums; verify they match `SHA256SUMS`
- [x] 2.2 Add the `cities/` package with a loader and a Cambridge profile holding the values now in `build.py`; verify `python3 build.py` output is byte-identical
- [x] 2.3 Move city values out of `buildings.py`, `atlas.py`, `streets.py`, `street_build.py`, `addresses.py` and `baseline.py` into the profile, one script per commit; verify byte-identical output after each
- [x] 2.4 Move city values out of `layers/` and `walk/make_meshes.py`; verify `python3 check_project.py` passes and outputs are byte-identical
- [x] 2.5 Add `--city` to every build and check command, defaulting to `cambridge`, with a clear error for an unknown city; verify with a test for both cases
- [x] 2.6 Add a project check that fails when a known city value appears in shared scripts; verify it passes now and fails on a planted value
- [x] 2.7 Document profiles in `cities/README.md` and AGENTS.md; verify the documented commands run as written
- [ ] 2.8 Review gate: report the diff summary and checksum evidence; verify the owner has reviewed it

## 3. Map-first slice (parallel lanes after 2.8)

- [x] 3.1 Add the Medford profile: snapshot id, local origin, bounds, the MassGIS town boundary for Medford fetched and registered as a source, sources from the audit, field maps; verify the loader test passes and Cambridge outputs are unchanged
- [x] 3.2 Add build-time reprojection from EPSG 26986 to EPSG 2249 with pyproj pinned in `requirements.txt`; verify sampled vertices agree with the publisher's EPSG 2249 output within 0.01 ft
- [x] 3.3 Parcels lane: build `data/medford/parcels.csv` with identity, two area measures and flags; verify row count equals the registered source count and a test covers duplicate and repaired rows
- [x] 3.4 Buildings lane: build the Medford footprint table with snapshot and row identity, height basis and null heights; verify the row count, the id, type and height match against source rows, and a rejected cross-snapshot query
- [x] 3.5 Overlaps lane: build Medford building and parcel overlaps; verify a structure crossing two parcels lists both
- [x] 3.6 Atlas lane: build the Medford flat-topped atlas; verify it opens from a local file with networking disabled and draws structures
- [x] 3.7 Map lane: build the Medford parcel map with address and identifier search and shareable selection; verify with a browser check on desktop and phone sizes
- [x] 3.8 Hide tools with no Medford data (shadow, envelopes, Every Lot, tours, journey); verify none is linked from the Medford pages
- [x] 3.9 Write `data/medford/README.md` and a Medford section of BASELINE.md with dates, counts and limits; verify every count is produced by a command in the text
- [ ] 3.10 Review gate: serve locally and report screenshots, counts and known gaps; verify the owner has reviewed it
- [x] 3.11 City layers lane (owner decision 2026-12-27: use the City's public GIS layers now): take one dated snapshot of the City's public ArcGIS layers named in `docs/medford/city-gis.md` (structure outlines with `HEIGHT` and `ELEV`, address points, sidewalks, driveways, road centerlines, pavement paint, `Zoning_2025` and the planned development districts, open space, parks and recreation, trails, historic districts, tree inventory and yearly plantings) into `sources/medford/city-gis/data/` with a checksum and register row for each, never fetching the excluded layers (tree requests, service lines, rodent concerns, the consultant climate layers) or any sale price or sale date field; verify each saved layer's row count equals the live count taken at the same time
- [x] 3.12 City heights lane: join the City structure outlines typed BUILDING to the MassGIS structures and carry `HEIGHT` into the Medford footprint table as `height_ft` with `height_basis` "City of Medford GIS, method and date not stated, reuse terms unconfirmed", leaving unmatched structures null; verify the match rate is reported and a sample of 20 joins is listed with both ids

## 4. Streets and Walk (parallel lanes after 3.10)

- [x] 4.1 Streets lane: build the street layer from the registered OpenStreetMap extract into `data/medford/osm/` with ODbL notice; verify feature count equals the extract's and each feature keeps its source id
- [x] 4.2 Sidewalks lane: draw mapped sidewalks, crossings and signals only, and write a coverage report by street; verify an unmapped street draws no sidewalk and is counted
- [x] 4.3 Transit lane: add MBTA rail and bus features for Medford with publisher, edition and approximate labels; verify against the published stop list
- [x] 4.4 Terrain lane: build Medford terrain from the registered LiDAR edition; verify elevations at three benchmark points
- [x] 4.5 Walk lane: open the walkable view on Medford streets with box buildings and a geometry mode; verify it opens at Medford Square on desktop and phone and that geometry mode removes illustrative detail
- [x] 4.6 Parks lane: draw parks, playgrounds and reservations from the registered OpenStreetMap extract and compare names with the City's Parks and Playgrounds list (24 parks, names only), recording matches and differences in `docs/medford/parks.md` without merging the two; verify every City-listed park is marked matched, renamed or missing
- [x] 4.7 Add OpenStreetMap attribution wherever its layer is drawn and a places list for Medford; verify attribution is visible in each view
- [ ] 4.8 Review gate: report coverage numbers and a same-camera comparison of illustrated and geometry modes; verify the owner has reviewed it
- [x] 4.9 City streetscape lane: draw the City's sidewalk polygons, crosswalk paint and tree inventory points as their own credited layer set, separate from the OpenStreetMap layer and from the state layers, with a notice in every view that reuse terms are unconfirmed and a single switch that removes the whole set; verify the switch removes every City-sourced feature and the notice is visible
- [x] 4.10 Find a Tree lane: build a Medford tree finder at `medford/trees/` from the City tree inventory snapshot (species, trunk diameter, condition, street, park and inspection date, free-text notes dropped), with street and species search and shareable record links carrying the snapshot date and row, credited to the City with the reuse notice; verify record counts equal the snapshot's and the finder's tests pass
- [x] 4.12 Departures lane (owner request 2026-12-27): add an opt-in departures board to the Medford Walk that lists upcoming MBTA buses and trains for the stops within 1,000 ft of where the walker stands, following as they move, from the MBTA V3 API `/predictions` endpoint asked by the browser only while the board is open, with a pinned board for each of the four stations, delay shown only against the matching scheduled departure, and nothing saved to `data/`; verify the unit tests cover the stop list, the request and the reading rules, and the browser test shows no request leaving the server before the board opens or after it closes
- [x] 4.13 Transit signs (owner request 2026-12-27): sign each illustrated bus in the Medford Walk with the route and direction of the MBTA shape it follows (front, door side and rear) and each train with its line name from the feed on the cab ends. No terminus is shown for rail, because the rail shapes carry none. The vehicles stay illustration: they follow no timetable and no live position, and the README and the illustration label say so.
- [x] 4.11 Medford home page: write `medford/index.html` linking every Medford view that exists (atlas, parcel map, streets, Walk, Find a Tree, sources and limits), with the source dates, the open questions and no link to a Cambridge-only tool; verify every link resolves locally and the page works on desktop and phone sizes

## 5. Roofs and heights from LiDAR (spike)

- [x] 5.1 Derive heights and roof shapes for one Medford block from the 2021 state LiDAR and compare with the OpenStreetMap height tags in that block, since MassGIS publishes no heights (and with the City `HEIGHT` field only if the City has confirmed reuse); verify with a written error table in `docs/medford/lidar-spike.md`
- [x] 5.2 Write a separate OpenSpec change for citywide roofs based on the spike; verify `openspec validate` passes on it

## 6. Zoning tools (spike, gated on the City's zoning map)

- [x] 6.1 Record the current Medford ordinance edition, effective date and whether a zoning map file has been obtained in `docs/medford/zoning-status.md`; list what is held (the owner-supplied June 2024 city-wide analysis maps by Innes Associates in `sources/medford/zoning/`, which show the districts before the later amendments and are not the adopted map, and the City's public `Zoning` and `Zoning_2025` layers, reuse unconfirmed) and what is still missing (the ordinance text in force and the adopted map as data); verify each fact cites its source
- [x] 6.2 If a map file exists, write a separate OpenSpec change for one-block zoning interpretation; verify `openspec validate` passes on it, otherwise record the block as waiting on the City

## 7. Local character (ongoing)

- [x] 7.1 Write a Medford contributor guide and evidence template covering Medford Square, Tufts, the Mystic and West Medford; verify a sample evidence record passes `python3 evidence/check.py`
- [x] 7.2 Survey the Medford Public Library local history archive (maps and atlases, photographs, directories from 1869), Digital Commonwealth and the Medford Historical Register for dated sources, recording collection, item URL, date and reuse terms in `docs/medford/history-sources.md`; verify each row cites a page a reader can open
- [x] 7.3 Write one sample place study with dated public sources as the pattern for later changes; verify every factual claim has a source, date and limit

## Workflow follow-up

- Archive this change after Stage 4 is reviewed, moving the six specs into `openspec/specs/`.
- Open separate changes for Stages 5, 6 and 7 from their spikes.
