# Design

## Context

See proposal.md for motivation. Facts that shape the approach, checked 2026-12-27 UTC:

- The MassGIS Building Structures layer returns 17,942 structures for Medford (town id 176). Its hosted layer has no height field and no city building id. Sampled rows are dated 2011.
- The City's AxisGIS site (CAI Technologies, run for the Assessor) draws from public ArcGIS layers checked on 2026-12-27 UTC: 14,823 tax parcels with `LOC_ID` (credit "Parcel mapping data maintained by CAI Technologies"), 44,812 structure outlines of which 15,235 are typed BUILDING and 15,215 of those have a positive `HEIGHT` (mean 29.8, maximum 147.9, unit and capture date not stated), 17,971 address points, 11,775 sidewalk polygons, 852 road centerlines, a 2025 zoning layer, 78 park and recreation polygons and a municipal tree inventory of 10,151 points. No layer states a license, and the site says its data is "for planning and informational purposes only". The owner has decided to use them now as a separate layer set (decision 13).
- OpenStreetMap has 17,933 buildings in Medford, almost the same count, which suggests they derive from the MassGIS layer (an inference, not confirmed). Only 20 carry a height tag, 361 a level count and 45 a roof shape.
- OpenStreetMap has 1,685 named street ways, 1,573 sidewalk ways, 1,086 crossings, 125 traffic signals, 177 shops and 35 trees in Medford.
- No public Medford source was found for 3D roof meshes, curbs, street lights, pavement markings, historic map services or turning counts. A street tree inventory exists (funded through TreesMedford grants) with no public copy found.
- Medford lies in the same state plane zone as Cambridge (EPSG 2249). MassGIS publishes in EPSG 26986, metres.
- Builds assert exact row counts and SHA-256 digests on purpose. That guard is kept.

## Goals / Non-Goals

**Goals:**

- A second city builds from the same scripts with no Cambridge value left in shared code.
- Cambridge outputs stay byte-identical through the refactor, proven by `SHA256SUMS` and `python3 check_project.py`.
- Every Medford number traces to a source row, a snapshot and a checksum.
- Work splits into lanes that do not edit the same files, so several agents can run at once.

**Non-Goals:**

- Feature parity with Open Cambridge.
- Deleting or rewriting Cambridge-only modules.
- Any legal reading of Medford zoning in this change.
- Bundling street-level photographs.

## Decisions

**1. MassGIS is the factual base for parcels and buildings. OpenStreetMap supplies the street network.**
MassGIS layers are state-published, dated and free of share-alike terms, which matches how the project treats Cambridge's PDDL layers. OpenStreetMap adds nothing for building outlines (same count, likely same origin) and almost no heights, but it is the only open source found for sidewalks, crossings and signals. Alternative considered: OpenStreetMap for everything. Rejected because it would put the whole dataset under ODbL share-alike and weaken source dating.

**2. OpenStreetMap data lives in its own layer and files.**
Path `data/medford/osm/`, with an ODbL notice, the extract timestamp and attribution shown in every view that draws it. It is never merged into the parcel or footprint tables. Alternative considered: one merged street table. Rejected on license and provenance grounds.

**3. Street-level photographs are linked, not stored.**
OpenStreetMap has no imagery. Mapillary and KartaView are the open counterparts (CC BY-SA). The project already forbids faces, plates and location metadata in the repo, so Walk remains a drawn 3D view and evidence records may cite a photo by URL and capture date. Mapillary coverage in Medford is not yet measured. Stage 1 measures it. Alternative considered: bundling tiles of imagery. Rejected on privacy, size and license grounds.

**4. One profile per city, in `cities/<name>.py`, read through a small loader.**
A profile holds the snapshot id, map origin, bounds, source list (URL, layer, expected rows, digest, CRS), field maps and output paths. Scripts take `--city`, defaulting to `cambridge` so existing commands and checks keep working. Alternative considered: a long-lived Medford branch that edits constants in place. Rejected because every upstream change would conflict and nothing could be offered back.

**5. Cambridge is the regression fixture for Stage 2.**
The refactor is done when the Cambridge build reproduces the committed outputs exactly. Medford values are added only after that passes. This gives a mechanical definition of done for a change that touches many files.

**6. One owner for Stage 2.**
The refactor touches shared scripts, so it runs as a single lane. Stages 1, 3 and 4 fan out into parallel lanes that own separate paths.

**7. Reprojection uses pyproj at build time.**
Pinned in `requirements.txt`. A test compares projected sample points with the MassGIS service's own EPSG 2249 output and fails above 0.01 ft. Alternative considered: hand-written Lambert conformal conic maths to keep dependencies at three. Rejected as needless risk in measurement code.

**8. Heights are labelled by what they measure.**
Cambridge's `TOP_GL` is the highest mapped point. The Stage 1 audit found that MassGIS Building Structures has no height or roof field for Medford in the download, the hosted layer or the statewide geodatabase, and that MassGIS publishes no separate building height product (`docs/medford/audit/buildings.md`). Medford heights therefore start null. Medford records carry `height_ft`, `height_basis` and `height_source_date`, and a missing height stays null and draws flat. Shadow and envelope tools stay off for Medford until Stage 5.

**9. Identity.**
Footprints are identified by snapshot plus row, as today, with MassGIS `STRUCT_ID` kept as text. Parcels use the MassGIS `LOC_ID`, kept as text. Cross-edition identity remains an open problem, as upstream states.

**10. Medford gets its own local origin.**
Chosen in Stage 2 near Medford Square, in EPSG 2249 feet, rounded to 1,000 ft, stored in the profile. Nothing baked against the Cambridge origin is reused.

**11. Stages 5, 6 and 7 are spikes that end in their own change proposals.**
Their shape depends on facts not yet known: LiDAR roof quality, whether the City releases its zoning map, and which local contributors appear. Writing detailed tasks now would be invention.

**12. Building attributes come from the MassGIS assessor table, not from the City's online assessor database.**
The Vision-hosted database (FY2027 values, valuation date January 1, 2026) offers per-property lookup, a street listing and a sales search, with no bulk export, and is marked all rights reserved. It is used the way a person would use it: to check one record and cite it in an evidence entry with the date checked. It is never crawled. Owner names and sale prices are left out of every table, as upstream does. Alternative considered: harvesting record cards for year built, style and photos. Rejected on rights, privacy and load grounds.

**13. The City's public GIS layers are used now, as a separate and removable layer set.**
The owner decided this on 2026-12-27 after the Stage 1 audit (answer recorded on the audit page). The layers state no license and the City's viewer says its data is for planning and informational purposes only, so they are kept in their own files under `data/medford/city/`, credited to the City of Medford (parcel mapping by CAI Technologies), labelled "reuse terms unconfirmed" wherever they are shown, and built so one switch removes them all if the City asks. They never overwrite MassGIS geometry or identity. Layers that hold personal details (tree requests, service lines, rodent concerns) and sale price or sale date fields are never fetched. This supersedes the earlier position that City layers wait for the City's answer. The request letters stay drafted for the owner to send.

## Risks / Trade-offs

- [Sampled MassGIS roofprints date from 2011, so new buildings may be missing] → Record source dates per row, show them in the atlas, and list known gaps in the audit.
- [The MassGIS height field may be absent or sparse for Medford] → Stage 3 ships with null heights drawn flat if so, and Stage 5 is promoted.
- [Stage 2 is a wide refactor of working code] → Byte-identical Cambridge outputs as the gate, done in small commits by one owner.
- [OpenStreetMap sidewalk coverage is partial: 1,573 ways for 1,685 named streets] → Draw what is mapped, state coverage, never infer a missing sidewalk.
- [Medford zoning has been changing and no map download was found] → No zoning work until the City publishes or shares the map.
- [Fork drift from upstream] → Keep Cambridge paths untouched so upstream merges stay clean.
- [The fork is public] → No push until the owner approves each one. No personal data, faces, plates or credentials in any commit.

## Migration Plan

1. Land Stage 2 behind `--city`, default `cambridge`. Existing commands behave as before.
2. Add Medford outputs under new paths. Nothing existing moves.
3. Switch the home page and README to Medford only when Stage 3 is reviewed.
4. Rollback at any point is a branch revert, since Cambridge files are never edited.

## Open Questions

- Does the City of Medford hold planimetric layers (curbs, sidewalks) and a tree inventory it will share, and under what terms? Stage 1 asks. The answer changes Stage 4 detail, not its shape.
- Should the Stage 2 refactor be offered upstream? Decide after it lands.
