# Proposal

## Why

The Walk draws every MassGIS structure, but it can't say which one is the Chevalier Theatre, City Hall or Tufts' Ballou Hall. MassGIS and City outlines carry no names. OpenStreetMap does: in the 2026-12-27 extract (osm-medford-overpass-20261227), 156 building ways have a `name` tag, and 22 of those also have a `wikidata` link. A visitor should be able to stand on Forest Street, click the big building and read "Chevalier Theatre", and see where that name came from.

## What Changes

- **A source rule for every Walk layer.** Official records give each thing's location, shape and height; OpenStreetMap gives its name and what it is:
  - **Location, shape and height** come from MassGIS structures and parcels, City of Medford GIS layers, and the 2021 USGS LiDAR. These are the official measured records.
  - **Name and type** come from OpenStreetMap: `name`, `amenity`, `building`, `historic`, `tourism` and `wikidata`.
  - **Where no official layer exists**, the Walk may draw OpenStreetMap shapes. Examples are pools, courts and benches, already marked "OSM" in the legend.
  - **The same thing is never drawn twice.**
- **A landmark layer.** Each named OpenStreetMap building is matched to one MassGIS structure by outline overlap. The match carries:
  - the OSM name, type and Wikidata ID
  - the structure ID, snapshot and row
  - the overlap measure
- **Unclear matches stay unmatched.** If a name matches no structure, or more than one, or the outlines disagree on area, it is listed for a person to check, as AGENTS.md asks.
- **Historic status is a separate source.** Where the Massachusetts Historical Commission's MACRIS inventory lists a building, its inventory number and listing are recorded alongside the OSM name. MACRIS wins on historic facts, and each source is cited on its own. The OSM `historic` tag alone is not proof of historic status.
- **The Walk shows landmarks.** Clicking a matched structure shows its name, what it is and the sources. A small name plate or marquee may be drawn on the front as illustration, labeled as such.

## First example

The Chevalier Theatre, 30 Forest Street:
- **OpenStreetMap:** way 29686962, tagged `amenity=theatre`, `building=yes`, `name=Chevalier Theatre`, `wikidata=Q115227398`.
- **MassGIS:** structure `232168_907828`, snapshot medford-2026-12-27, row 3282 of `data/medford/footprints.csv`, 56,347 sq ft.
- **The match:** the OSM outline measures 56,152 sq ft in EPSG 2249, and the structure's centroid lies inside it.
- **Height:** the City records no height for this structure. A landmark name doesn't change that; it stays unmeasured until the LiDAR heights work covers it.
- **Historic status:** whether MACRIS lists the Chevalier has not been checked yet. That is the first task.

## Impact

- New builder step in `medford_streets/osm.py` (a `landmarks` layer) and a match table in `data/medford/landmarks.csv`.
- Walk: the record panel and an optional facade name plate.
- Legend and Sources gain a "Landmark names: OpenStreetMap; historic status: MACRIS where listed" line.
- No new paid services. The OSM extract is already in the repo. MACRIS is a public website, to be read item by item for the matched buildings, not crawled.
