# Design

## Source precedence

| Question | Source | Why |
|---|---|---|
| Where is it, what shape, how tall | MassGIS structures and parcels, City of Medford GIS layers, USGS 3DEP LiDAR | Official, dated, measured records |
| What is it called, what is it | OpenStreetMap `name`, `amenity`, `building`, `tourism`, `wikidata` | The official layers carry no names |
| Is it historic | MACRIS (Massachusetts Historical Commission) where listed | The state's own inventory; OSM `historic` is a hint only |
| Things with no official layer (pools, courts, benches) | OpenStreetMap shapes | Nothing else maps them; the legend marks them OSM |
| How is it drawn | Assessor Style from MassGIS parcels | Official and present for every parcel; the drawn form is illustration |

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

## Typed forms

The `TRADES` table in `medford/walk/src/fronts.mjs` already maps some Styles to a shop window and a board word. It gains a `form` for these Styles (records in `data/medford/assessor.csv`, 18,570 rows):

| Style | Records | Form, all illustration |
|---|---|---|
| Serv Sta 1-Bay, 2-bay, 3-Bay | 1, 12, 1 | Roll-up bay doors on the front wall, as many as the Style states, and an office door and window |
| Gas Mart | 10 | Convenience store front, as now |
| Car Wash | 2 | A drive-through opening on each short end of the structure |
| Auto Sales Rpr | 9 | Showroom glass along the front wall and bay doors on a side or rear wall |
| Fire Station | 6 | Tall apparatus doors on the street wall, fitted to its width |
| Churches | 24 | Gabled roof with the ridge along the long axis, tall narrow windows, one central door |
| Parking Garage | 4 | Open decks as horizontal bands, one per level from recorded storeys or height, and a vehicle entrance |

Rules:

- A form is drawn on the recorded outline and inside the recorded height, like every roof today. A structure with no recorded height keeps the Walk's default and gets the wall treatment only.
- Pumps and a pump canopy are drawn only where the parcel holds a separate MassGIS structure to carry them. How many service station and Gas Mart parcels have one is not counted yet (task 5.2). Drawing a canopy on open ground would invent a structure.
- "Churches" is the assessor's word for houses of worship. No symbol or denomination is drawn from it. A matched landmark with an OpenStreetMap `religion` or `denomination` tag may add one.
- Doors fitted to a wall width and levels fitted to a height are illustration, and the record says so. Only the service bay count comes from a record.
- Forms are off in Geometry mode and never pickable as separate objects: a tap reads the structure.
- Other typed Styles in the data (Hospital, Library, School/College, Schools-Public, Branch Bank, Supermarket) are left for a later round.

## Risks

| Risk | Mitigation |
|---|---|
| OSM names are crowd-edited and can be wrong or stale | Each label cites OSM and its extract date; MACRIS and City records win where they speak |
| A name lands on the wrong building in a campus or row | Both-ways overlap thresholds, plus a hand-checked sample before the bulk run |
| MACRIS terms of use | Read before any record is stored; store only the inventory number and listing, with a link |
| A typed form implies detail no record holds | Each form is labelled illustration in the record, counts are stated as fitted unless recorded, and nothing rises above the recorded height |
| An assessor Style is out of date (a closed station, a converted church) | The record names the Style and its snapshot; disagreements with a matched OpenStreetMap kind are listed for a person |
