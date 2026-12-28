# Design

## Source precedence

| Question | Source | Why |
|---|---|---|
| Where is it, what shape, how tall | MassGIS structures and parcels, City of Medford GIS layers, USGS 3DEP LiDAR | Official, dated, measured records |
| What is it called, what is it | OpenStreetMap `name`, `amenity`, `building`, `tourism`, `wikidata` | The official layers carry no names |
| Is it historic | MACRIS (Massachusetts Historical Commission) where listed | The state's own inventory; OSM `historic` is a hint only |
| Things with no official layer (pools, courts, benches) | OpenStreetMap shapes | Nothing else maps them; the legend marks them OSM |

## Matching

1. Take OSM ways and relations with `building=*` and `name=*` (156 in the 2026-12-27 extract). Optionally add named `amenity`/`tourism`/`historic` nodes that fall inside a MassGIS structure.
2. Reproject each outline to EPSG 2249 and intersect it with MassGIS structures.
3. A match needs one structure that holds most of the OSM area, and whose own area is mostly inside the OSM outline (thresholds to be set from a sample of about 20 buildings, by hand). Campus buildings and attached rows are the likely hard cases.
4. Write `data/medford/landmarks.csv` with:
   - `osm_type`, `osm_id`, `name`, `kind`, `wikidata`
   - `snapshot`, `source_row`, `struct_id`
   - `overlap_osm`, `overlap_struct`
   - `status` (matched, unmatched, ambiguous)
   - `macris_id`, `macris_checked`
5. Unmatched and ambiguous rows are kept and listed, never forced.

## Walk

- The record panel for a structure gains name, kind and sources when it has a matched row.
- A name plate or marquee is illustration, drawn only for matched rows, with the lettering taken from the OSM name. It never changes the structure's measured shape or height.

## Risks

| Risk | Mitigation |
|---|---|
| OSM names are crowd-edited and can be wrong or stale | Each label cites OSM and its extract date; MACRIS and City records win where they speak |
| A name lands on the wrong building in a campus or row | Both-ways overlap thresholds, plus a hand-checked sample before the bulk run |
| MACRIS terms of use | Read before any record is stored; store only the inventory number and listing, with a link |
