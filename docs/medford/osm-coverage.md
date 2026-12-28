# OpenStreetMap coverage in Medford

Stage 1, task 1.3 of the OpenSpec change `port-to-medford`. This page records one dated OpenStreetMap (OSM) extract for Medford and what it holds. It builds nothing. Every number below comes from the saved extract through `sources/medford/streets/count.py`. The full output of that script is quoted at the end.

## The extract

| Item | Value |
| --- | --- |
| Source | Overpass API, `https://overpass-api.de/api/interpreter` |
| Boundary | OSM relation 1931997, `boundary=administrative`, `admin_level=8`, `name=Medford` (Overpass area 3601931997) |
| Query | `sources/medford/streets/medford.overpassql`, SHA-256 `aea641b52cb2dbf717e98594fd8bd2953870e359ae51af5be51a028ed7888b43` |
| What it asks for | the boundary relation, every tagged node, and every way and relation at least partly inside the area, with geometry (`out body geom`) |
| Data timestamp | `timestamp_osm_base` 2026-12-27T03:01:32Z. Area index `timestamp_areas_base` 2026-12-26T23:41:14Z |
| Retrieved | 2026-12-27T03:02:56Z |
| Raw file | `sources/medford/streets/medford-osm-raw.json`, 29,304,735 bytes, kept out of git by `sources/medford/streets/.gitignore` |
| SHA-256 | `d3853d89e7abc4eab4bd8d464acd8efae13850aea52601a76d723995d8b7a1b6` |
| Elements | 30,326 unique: 3,907 nodes, 26,058 ways, 361 relations |
| CRS | WGS 84 longitude and latitude (EPSG:4326) |
| Register row | `osm-medford-overpass-20261227` in `data/medford/source-dates.d/streets.csv` |

The query uses `out body`, not `out meta`, so the file holds no mapper user names, user ids or changeset ids. A first download with `out meta` was deleted unread for that reason.

To fetch a fresh extract the same way:

```sh
curl -sS --data-urlencode data@sources/medford/streets/medford.overpassql \
  -o sources/medford/streets/medford-osm-raw.json https://overpass-api.de/api/interpreter
```

A new download will have a later timestamp and different counts. Register it as a new row.

## License and attribution

Checked 2026-12-27T03:04:56Z on `https://www.openstreetmap.org/copyright` and 2026-12-27T03:05:12Z on `https://osmfoundation.org/wiki/Licence/Attribution_Guidelines`.

- OSM data is licensed under the Open Data Commons Open Database License (ODbL) 1.0 by the OpenStreetMap Foundation. Legal code: `https://opendatacommons.org/licenses/odbl/1-0/`.
- The copyright page says you may copy, distribute, transmit and adapt the data "as long as you credit OpenStreetMap and its contributors", and "If you alter or build upon our data, you may distribute the result only under the same license."
- Two things are required wherever the data is used: credit OpenStreetMap with its attribution notice, and make clear the data is under the ODbL. Linking the word "OpenStreetMap" to `https://www.openstreetmap.org/copyright` does both on a web map.
- When distributing OSM in data form, name and link the license directly.
- The attribution guidelines say attribution "must be to OpenStreetMap". They also say the forms "© OpenStreetMap contributors" and "© OpenStreetMap" are acceptable.
- The Overpass response itself says: "The data included in this document is from www.openstreetmap.org. The data is made available under ODbL."

Suggested notice for the Medford views and the future `data/medford/osm/` layer: "Map data © OpenStreetMap contributors, ODbL", with "OpenStreetMap" linked to `https://www.openstreetmap.org/copyright`. Share-alike means any database built from this layer must also be offered under ODbL. That is why design decision 2 keeps OSM in its own files.

## How the counts are scoped

Each count is given two ways.

- **area**: every element the Overpass area query returned. For ways and relations that means at least partly inside Medford, so a road that crosses the city line counts in full.
- **inside**: elements whose representative point falls inside the boundary polygon. The point is the node itself, or the mean of a way's or relation's vertices. The test is an even-odd ray cast over the 274 segments of the boundary relation's outer and inner ways.

Nodes come back only when they are inside, so for node counts the two scopes agree. Shares below use the **inside** figure unless stated.

## Counts and mapped share

| Feature | OSM selector | area | inside | Mapped share |
| --- | --- | ---: | ---: | --- |
| Street ways | way `highway` in motorway, trunk, primary, secondary, tertiary, unclassified, residential, living_street and their `_link` forms | 1,561 | 1,520 | |
| Named street ways | street ways with `name` | 1,420 | 1,382 | 90.9% of street ways are named |
| Distinct street names | unique `name` on street ways | 678 | 671 | |
| Street length | sum of way lengths, haversine | 260.3 km | 251.8 km | |
| Separate sidewalk ways | way `highway=footway` or `path` with `footway=sidewalk` | 1,573 | 1,554 | 157.3 km long |
| Street ways with a sidewalk tag | candidate street ways (street classes minus motorway, 1,430 inside) with any of `sidewalk`, `sidewalk:both`, `sidewalk:left`, `sidewalk:right` | 531 | 511 | 35.7% of candidate ways |
| ... tag says a sidewalk exists | value `both`, `left`, `right`, `yes` or `separate` on any of those keys | 502 | 485 | 33.9% of candidate ways |
| ... tag says no sidewalk | only `no` or `none` values | 29 | 26 | |
| Crossing nodes | node `highway=crossing` | 1,291 | 1,291 | 91.2% (1,178) carry `crossing=*` or `crossing:markings=*` |
| Crossing ways | way `footway=crossing` | 1,086 | 1,083 | |
| Traffic signals | node `highway=traffic_signals` | 125 | 125 | 123 crossing nodes are `crossing=traffic_signals` |
| Trees | node `natural=tree` | 35 | 35 | 0 have species, genus or taxon. 0.3% of the City inventory count (see below) |
| Tree rows | way `natural=tree_row` | 0 | 0 | |
| Wood or forest areas | `natural=wood` or `landuse=forest` | 28 | 25 | |
| Buildings | way or relation with `building=*` | 17,933 | 17,875 | |
| ... with `height` | | 20 | 20 | 0.1% |
| ... with `building:levels` | | 369 | 362 | 2.0% |
| ... with height or levels | | 387 | 380 | 2.1% |
| ... with `roof:shape` | | 47 | 43 | 0.2% |
| ... with `addr:housenumber` | | 13,557 | 13,504 | 75.5% |
| Parks | `leisure=park`, any element type | 34 | 34 | 31 named |
| Playgrounds | `leisure=playground` | 24 | 24 | 1 named |
| Pitches | `leisure=pitch` | 80 | 80 | 10 named. 71 carry `sport=*` |
| Nature reserves | `leisure=nature_reserve` | 5 | 5 | 5 named |
| Protected areas | `boundary=protected_area` | 6 | 6 | 6 named |

Notes on the shares:

- OSM has no internal denominator for trees, parks, playgrounds, pitches or signals. A "mapped share" there needs an outside count. For trees the only one at hand is the 10,151 points in the City tree inventory layer named in `openspec/changes/archive/2026-12-27-port-to-medford/design.md`. This lane did not recheck that number. The 0.3% figure is 35 divided by it and stands or falls with it.
- For parks, task 4.6 will compare OSM names with the City's Parks and Playgrounds list. No share against that list is claimed here.
- For signals, the only cross-check inside OSM is that 123 of 125 signal nodes are matched by a crossing tagged `crossing=traffic_signals`. This does not say how many signalised intersections Medford has.

How these differ from the figures in `design.md`, which came from an earlier query:

- design.md gives 1,685 "named street ways". The same 1,685 appears here as named `highway` ways of any class (area scope). That includes 150 service roads, 86 paths, 12 cycleways and others. Under the street classes used here the figure is 1,420.
- design.md gives 1,086 crossings. That matches the crossing **ways** (`footway=crossing`). There are also 1,291 crossing **nodes**. The two describe the same crossings in two ways and must not be added.
- design.md gives 361 buildings with a level count and 45 with a roof shape. This extract has 369 and 47 (area scope). Either OSM changed or the earlier query was scoped differently. That query was not saved, so the cause is not known.
- Building, sidewalk, signal and tree totals match design.md exactly (17,933, 1,573, 125, 35).

## Sidewalk coverage by street name

Question: how many named streets have any mapped sidewalk?

Answer from this extract: **393 of 671 named candidate streets (58.6%) have some mapped sidewalk.** 270 (40.2%) have no sidewalk information at all. 10 are tagged as having no sidewalk on every way.

| Group (inside scope) | Names | Share of 671 |
| --- | ---: | ---: |
| Sidewalk tag on the street says one exists | 171 | 25.5% |
| Separate sidewalk way runs alongside | 380 | 56.6% |
| Either (any mapped sidewalk) | 393 | 58.6% |
| Both | 158 | |
| Every way tagged no sidewalk | 10 | |
| No sidewalk information | 270 | 40.2% |

By length: the named candidate streets total 230.9 km. Ways with any mapped sidewalk total 155.8 km (67.5%). Measured point by point, 84.0 km of named street (36.4%) has a separate sidewalk within 20 m on at least one side.

How it is computed (`count.py`, section "SIDEWALK COVERAGE BY STREET NAME"):

1. Take street ways in the **inside** scope, drop motorways and motorway links, keep those with `name`. Group them by exact `name`. This gives 671 names. A name is one street even if OSM splits it into many ways.
2. **Tag test.** A name passes if any of its ways has `sidewalk`, `sidewalk:both`, `sidewalk:left` or `sidewalk:right` set to `both`, `left`, `right`, `yes` or `separate`.
3. **Geometry test.** Only 2 of the 1,573 separate sidewalk ways carry a street name, so they cannot be joined by name. Instead each street way is sampled every 5 m. Samples within 20 m of either end of the way are skipped, so a cross street's sidewalk at a corner does not count. A sample is covered if a segment of a separate sidewalk way (area scope, so edge sidewalks still count) lies within 20 m. Distances use a local flat projection at latitude 42.42. A name passes if any sample on any of its ways is covered.
4. Coverage is tag test OR geometry test. "No sidewalk information" means neither test passed and not every way says `no`.

Limits of this figure:

- "Any mapped sidewalk" means at least one short stretch on one side. It does not mean the whole street has sidewalks. The length figures are the better guide to completeness.
- The 20 m and 5 m values are choices, not standards. A wide road with a sidewalk drawn more than 20 m from the centreline will be missed. A sidewalk of a parallel street within 20 m would be wrongly counted. Neither has been measured.
- Absence in OSM is not evidence that a sidewalk is missing on the ground. Per design.md, the project must never infer a missing sidewalk.
- The City's 11,775 sidewalk polygons (design.md, not rechecked here) would settle actual coverage. A ground or imagery check of a sample of the 270 names would settle how many truly lack sidewalks.

The script prints the first five names, A to Z, of each group for a human spot check. A reviewer can open these on openstreetmap.org:

- separate sidewalk only: Adams Street, Alfred Terrace, Allen Court, Allston Street, Almont Court
- tag only: Ashcroft Road, Cedar Road North, Grace Road, Holmes Road, Jeremiah Circle
- no sidewalk information: Abbott Street, Adam Circle, Alan Dale Road, Alden Lane, Allston Court

These samples were not checked against the ground or imagery by this lane.

## Verification

Command, run from the repository root on 2026-12-27 UTC with Python 3.13 and the standard library only:

```sh
python3.13 -I sources/medford/streets/count.py sources/medford/streets/medford-osm-raw.json
```

The script reads only the saved file, prints its SHA-256 so it can be compared with the register row, and fetches nothing. Full output:

```text
file sources/medford/streets/medford-osm-raw.json
sha256 d3853d89e7abc4eab4bd8d464acd8efae13850aea52601a76d723995d8b7a1b6
timestamp_osm_base 2026-12-27T03:01:32Z
timestamp_areas_base 2026-12-26T23:41:14Z
copyright The data included in this document is from www.openstreetmap.org. The data is made available under ODbL.
boundary relation 1931997 Medford admin_level 8 segments 274
elements by type {'relation': 361, 'node': 3907, 'way': 26058}

STREETS (ways, highway in street classes)
  street ways                                          area   1561  inside   1520
  named street ways                                    area   1420  inside   1382  share named area 91.0% inside 90.9%
  distinct street names                                area    678  inside    671
  street length km                                     area  260.3  inside  251.8
  street ways by class (area): {'motorway': 59, 'motorway_link': 33, 'primary': 168, 'primary_link': 11, 'residential': 842, 'secondary': 185, 'secondary_link': 6, 'tertiary': 162, 'tertiary_link': 2, 'trunk': 58, 'trunk_link': 16, 'unclassified': 19}
  named highway ways, any class (for comparison)       area   1685  inside   1644
  named highway ways by class (area): {'construction': 3, 'cycleway': 12, 'footway': 4, 'path': 86, 'pedestrian': 1, 'platform': 2, 'primary': 166, 'residential': 837, 'secondary': 179, 'service': 150, 'steps': 3, 'tertiary': 162, 'track': 4, 'trunk': 58, 'unclassified': 18}
  service ways (not counted as streets)                area   1326  inside   1312

SIDEWALKS
  separate sidewalk ways (footway=sidewalk)            area   1573  inside   1554
  separate sidewalk length km                          area  160.1  inside  157.3
  candidate street ways (street classes minus motorway) area   1469  inside   1430
    with any sidewalk* tag                             area    531  inside    511  share area 36.1% inside 35.7%
    tag says a sidewalk exists (both/left/right/yes/separate) area    502  inside    485  share area 34.2% inside 33.9%
    tag says no sidewalk (only no/none values)         area     29  inside     26
  sidewalk=* values on candidate ways (area): {'both': 31, 'left': 4, 'no': 18, 'right': 10, 'separate': 3}
  sidewalk:both values (area): {'no': 11, 'separate': 243, 'yes': 10}
  sidewalk:left values (area): {'no': 169, 'separate': 28, 'yes': 3}
  sidewalk:right values (area): {'no': 13, 'separate': 167, 'yes': 20}

SIDEWALK COVERAGE BY STREET NAME (inside scope, candidate classes, named)
  distinct named candidate streets                        671
  with a sidewalk tag saying one exists                   171  25.5%
  with a separate sidewalk within 20 m (ends trimmed)    380  56.6%
  with either (any mapped sidewalk)                       393  58.6%
  with both                                               158
  sample for human check, first 5 names A to Z in each group:
    separate sidewalk only: ['Adams Street', 'Alfred Terrace', 'Allen Court', 'Allston Street', 'Almont Court']
    tag only: ['Ashcroft Road', 'Cedar Road North', 'Grace Road', 'Holmes Road', 'Jeremiah Circle']
    no sidewalk information: ['Abbott Street', 'Adam Circle', 'Alan Dale Road', 'Alden Lane', 'Allston Court']
  every way tagged no sidewalk                             10
  with no sidewalk information at all                     270  40.2%
  named candidate street km 230.9, km on ways with any mapped sidewalk 155.8  67.5%
  sampled named candidate street km within 20 m of a separate sidewalk 84.0  36.4%

CROSSINGS AND SIGNALS
  crossing nodes (highway=crossing)                    area   1291  inside   1291
    with crossing=* or crossing:markings=* detail      area   1178  share 91.2%
  crossing=* values (area): {None: 121, 'marked': 126, 'marked;uncontrolled': 2, 'traffic_signals': 123, 'uncontrolled': 433, 'unmarked': 436, 'zebra': 49, 'zebra;uncontrolled': 1}
  crossing ways (footway=crossing)                     area   1086  inside   1083
  traffic signal nodes (highway=traffic_signals)       area    125  inside    125
  crossing nodes with crossing=traffic_signals         area    123

TREES AND WOODS
  tree nodes (natural=tree)                            area     35  inside     35  vs City inventory 10151: 0.3%
    with species, genus or taxon                       area      0
  tree rows (natural=tree_row)                         area      0  inside      0
  wood or forest areas                                 area     28  inside     25

BUILDINGS (ways and relations with building=*)
  buildings                                            area  17933  inside  17875
    with height                                        area     20  inside     20  share area 0.1% inside 0.1%
    with building:levels                               area    369  inside    362  share area 2.1% inside 2.0%
    with height or building:levels                     area    387  inside    380  share area 2.2% inside 2.1%
    with roof:shape                                    area     47  inside     43  share area 0.3% inside 0.2%
    with addr:housenumber                              area  13557  inside  13504  share area 75.6% inside 75.5%
  building:part ways                                   area      4  inside      4

PARKS AND OPEN SPACE (nodes, ways, relations)
  leisure=park                                         area     34  inside     34  named (area) 31 91.2%
  leisure=playground                                   area     24  inside     24  named (area) 1 4.2%
  leisure=pitch                                        area     80  inside     80  named (area) 10 12.5%
  leisure=nature_reserve                               area      5  inside      5  named (area) 5 100.0%
  boundary=protected_area                              area      6  inside      6  named (area) 6 100.0%
  pitch sport=* values (area): {None: 9, 'american_football': 1, 'baseball': 18, 'basketball': 20, 'chess': 1, 'four_square': 1, 'hockey': 2, 'pickleball': 6, 'soccer': 5, 'softball': 1, 'tennis': 16}
```

## Not verified

- The City tree inventory count (10,151) and sidewalk polygon count (11,775) are quoted from design.md. Another lane owns them.
- Whether OSM buildings derive from the MassGIS layer. The counts are close (17,933 here) but that is not proof.
- The geometry test thresholds have not been tuned against a ground sample.
- Mapillary and KartaView imagery coverage is outside this task.
