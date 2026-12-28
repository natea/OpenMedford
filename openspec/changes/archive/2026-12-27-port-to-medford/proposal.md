# Proposal

## Why

Open Cambridge recreates one city from its public records, and its method (dated sources, snapshot and row identity, evidence kept apart from illustration) would serve Medford, Massachusetts just as well. The code cannot build any other city today: City of Cambridge URLs, layer names, field names, row counts, checksums and a map origin are written into 27 Python scripts and about 40 files, and Medford publishes far less open GIS than Cambridge does.

This change turns the fork into OpenMedford in seven reviewable stages, starting with what Medford's public data supports now.

## What Changes

- **Stage 1, data audit.** A checked register of every Medford source we intend to use, with publisher, URL, license, dates and gaps. Draft data requests to the City and TreesMedford for the owner to send.
- **Stage 2, city profile.** City-specific settings move out of the scripts into one profile per city. Cambridge stays buildable and is the regression check: its outputs must not change.
- **Stage 3, map-first slice.** Medford parcels, building footprints, a flat-topped 3D atlas and a searchable parcel map, built from MassGIS.
- **Stage 4, streets and Walk.** Streets, sidewalks, crossings and signals from OpenStreetMap, MBTA lines and stops, terrain, and a walkable view with box buildings.
- **Stage 5, roofs and heights from LiDAR.** A spike and its own follow-up change.
- **Stage 6, zoning tools.** A spike and its own follow-up change, gated on Medford publishing its zoning map.
- **Stage 7, local character.** Medford Square, Tufts, the Mystic, West Medford. A contributor guide and its own follow-up changes.
- OpenStreetMap is added as a source for the street network only, kept in a separate layer because its license (ODbL) differs from the public-record layers.
- **BREAKING** for anyone treating this fork as Open Cambridge: the published site, README and home page will describe Medford. Cambridge-only modules (tour, journey, Mass Ave, Memorial Drive, campus, Every Lot rules) stay in the tree untouched and are left out of the Medford site.

Out of scope: publishing a site, pushing to any remote, sending any message, and removing Cambridge content. Each needs the owner's separate approval.

## Capabilities

### New Capabilities

- `city-profile`: one place that holds everything specific to a city, so a build names a city and the scripts stay generic.
- `source-register`: the record of every dataset a build reads, with its publisher, license, dates and checksum, and the rule that a changed source stops the build.
- `parcel-inventory`: the table of a city's assessing parcels with stable identity and area measures.
- `building-footprints`: the table of mapped structures with stable identity, geometry and clearly labelled heights.
- `city-atlas`: the browsable result, a flat-topped 3D atlas and a searchable parcel map that work offline.
- `street-network`: streets, sidewalks, crossings and transit drawn from open sources, and the walkable view built on them.

### Modified Capabilities

None. The project has no OpenSpec specs yet.

## Impact

- **Code.** `build.py`, `buildings.py`, `atlas.py`, `streets.py`, `street_build.py`, `addresses.py`, `baseline.py`, `layers/`, `walk/make_meshes.py` and the viewer entry points gain a city parameter. New `cities/` package. New Medford outputs under their own paths.
- **Data.** New `sources/medford/` archives and `data/medford/` tables. Cambridge files are not moved or edited.
- **Dependencies.** One new build-time Python package for reprojection (MassGIS publishes in metres, the project works in EPSG 2249 feet). Checks stay standard-library only.
- **Licenses.** MassGIS layers are public state records. OpenStreetMap is ODbL and needs attribution and a separate layer. Cambridge meshes, photos and audio keep their own terms and are not reused for Medford.
- **Docs.** README, AGENTS.md, CONTRIBUTING.md and BASELINE.md gain Medford sections as each stage lands.
- **Repository.** `origin` is `natea/OpenMedford`, `upstream` is `burhanazeem/open-cambridge`. Stage 2 is written so it could be offered upstream later.
