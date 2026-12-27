# Parks in Medford: OpenStreetMap and City names

Task 4.6 of the OpenSpec change `port-to-medford`. Built by `python3 -m medford_streets.parks`. This page compares names only. The two sources stay in their own layers: OpenStreetMap parks in [data/medford/osm/parks.json.gz](../../data/medford/osm/README.md) and City parks in [data/medford/city/streetscape/](../../data/medford/city/streetscape/README.md). Nothing here moves a name or an outline from one source into the other.

- OpenStreetMap: extract `osm-medford-overpass-20261227`, data timestamp 2026-12-27T03:01:32Z. Map data (c) OpenStreetMap contributors, available under the Open Database License (ODbL) 1.0. https://www.openstreetmap.org/copyright
- City: City of Medford GIS (parcel mapping by CAI Technologies), layer `Parks_Rec` (https://services5.arcgis.com/nzMSKLOsq7M5AxXJ/arcgis/rest/services/City_Open_Space/FeatureServer/101), 78 features, last edited 2026-11-04T17:32:33Z, retrieved 2026-12-27T04:24:23Z. City of Medford GIS: reuse terms unconfirmed.

## Which City list

The City's Recreation page says it links "a list of all the 24 passive and active parks in Medford" (Wayback copy of 2026-08-19, register row `wayback-medford-recreation`). That list page (`/fs/pages/580`) is refused to scripts and has no Wayback copy, so its names are not held. It was tried again on 2026-12-27 and refused (HTTP 403).

This comparison uses the City's own park names from its Parks and Recreation GIS layer instead: 23 distinct names on 26 of its 78 outlines. The other 52 outlines have no name. When the owner saves the 24-park page in a browser, compare its names the same way and record any park this layer lacks.

## Result

| Status | City park names |
| --- | ---: |
| Matched | 17 |
| Renamed | 5 |
| Missing from OpenStreetMap | 1 |
| Total | 23 |

Matched means the same name after folding case and apostrophes. Renamed means no exact match, but an OpenStreetMap feature inside or within 150 m of the City outline has the same distinctive part of the name (the name without Park, Field, Memorial, St and similar words), or has it as `alt_name` or `old_name`. Missing means neither. Missing says OpenStreetMap does not map the park under that name. It does not say the park is gone.

| City park name | City OBJECTID | Status | OpenStreetMap feature | OpenStreetMap name | Distance to City outline | Note |
| --- | --- | --- | --- | --- | ---: | --- |
| Barry Park | 25, 27 | matched | [relation/20251044](https://www.openstreetmap.org/relation/20251044) (park) | Barry Park | 0 m | same name |
| Brooks Park | 75 | matched | [way/29743074](https://www.openstreetmap.org/way/29743074) (park) | Brooks Park | 0 m | same name |
| Capen St Park | 24 | renamed | [way/29836397](https://www.openstreetmap.org/way/29836397) (park) | Capen Park | 0 m | shares the name part "Capen"; inside or within 150 m of the City outline |
| Carr Park | 69 | matched | [way/29861462](https://www.openstreetmap.org/way/29861462) (park) | Carr Park | 0 m | same name |
| Columbus Park | 5 | renamed | [way/29835110](https://www.openstreetmap.org/way/29835110) (park) | Columbus Memorial Park | 0 m | shares the name part "Columbus"; inside or within 150 m of the City outline |
| Cummings Park | 29 | matched | [way/29818288](https://www.openstreetmap.org/way/29818288) (park) | Cummings Park | 0 m | same name |
| Dugger Park | 31 | matched | [relation/1809310](https://www.openstreetmap.org/relation/1809310) (park) | Dugger Park | 0 m | same name |
| Gillis Park | 47 | renamed | [way/29830207](https://www.openstreetmap.org/way/29830207) (park) | Gillis Field | 0 m | shares the name part "Gillis"; inside or within 150 m of the City outline |
| Grant Park | 73 | matched | [way/29859293](https://www.openstreetmap.org/way/29859293) (park) | Grant Park | 0 m | same name |
| Harris Park | 18 | matched | [way/29830024](https://www.openstreetmap.org/way/29830024) (park) | Harris Park | 0 m | same name |
| Hastings Heights Park | 76 | matched | [way/29862275](https://www.openstreetmap.org/way/29862275) (park) | Hastings Heights Park | 0 m | same name |
| Hickey Park | 48 | matched | [way/29861855](https://www.openstreetmap.org/way/29861855) (park) | Hickey Park | 0 m | same name |
| Logan Park | 32 | matched | [way/29817982](https://www.openstreetmap.org/way/29817982) (park) | Logan Park | 0 m | same name |
| Magoun Park | 28 | matched | [way/29868090](https://www.openstreetmap.org/way/29868090) (park) | Magoun Park | 0 m | same name |
| McNally Park | 44 | matched | [way/29863499](https://www.openstreetmap.org/way/29863499) (park) | McNally Park | 0 m | same name |
| Morrison Park | 36 | matched | [way/29830805](https://www.openstreetmap.org/way/29830805) (park) | Morrison Park | 0 m | same name |
| Playstead Park | 46, 58 | renamed | [way/134718626](https://www.openstreetmap.org/way/134718626) (playground) | Playstead Park Playground | 0 m | shares the name part "Playstead"; inside or within 150 m of the City outline |
| Prescott Park | 72 | matched | [way/29837635](https://www.openstreetmap.org/way/29837635) (park) | Prescott Park | 0 m | same name |
| Royal Park | 74 | missing | none | | | no OpenStreetMap park, playground, pitch or reservation with this name. Lead for a person to check: [way/29838325](https://www.openstreetmap.org/way/29838325) Royall House Park (park) lies inside the City outline. |
| Thomas Brooks Park | 77 | matched | [way/29819325](https://www.openstreetmap.org/way/29819325) (park) | Thomas Brooks Park | 0 m | same name |
| Tufts Park | 3 | matched | [way/29743756](https://www.openstreetmap.org/way/29743756) (park) | Tufts Park | 0 m | same name |
| Victory Park | 60 | matched | [way/579993946](https://www.openstreetmap.org/way/579993946) (park) | Victory Park | 0 m | same name |
| Wright's Pond Park | 70, 78 | renamed | [relation/905637](https://www.openstreetmap.org/relation/905637) (nature_reserve) | Wright's Pond | 0 m | shares the name part "Wrights Pond"; inside or within 150 m of the City outline |

## OpenStreetMap parks with no City name here

OpenStreetMap has 48 named parks, playgrounds, pitches and reservations in the extract and 96 unnamed ones. These 26 named features match no City park name above. They include reservations, named sports pitches and small squares.

| OpenStreetMap feature | Name | Class |
| --- | --- | --- |
| [way/229587666](https://www.openstreetmap.org/way/229587666) | Alumni Field | pitch |
| [way/229587691](https://www.openstreetmap.org/way/229587691) | Bello Field | pitch |
| [way/29836250](https://www.openstreetmap.org/way/29836250) | Brooks Estate | nature_reserve |
| [way/1064700589](https://www.openstreetmap.org/way/1064700589) | Clippership Park | park |
| [way/924582837](https://www.openstreetmap.org/way/924582837) | Daniel Ounjian Field | pitch |
| [way/270244469](https://www.openstreetmap.org/way/270244469) | Edgerly Field | pitch |
| [way/924582840](https://www.openstreetmap.org/way/924582840) | Field A | pitch |
| [way/924582839](https://www.openstreetmap.org/way/924582839) | Field C | pitch |
| [way/924582838](https://www.openstreetmap.org/way/924582838) | Field D | pitch |
| [way/229587707](https://www.openstreetmap.org/way/229587707) | Field F | pitch |
| [way/346005394](https://www.openstreetmap.org/way/346005394) | Honor Roll Park | park |
| [way/80394074](https://www.openstreetmap.org/way/80394074) | Hormel Stadium | pitch |
| [way/1064700588](https://www.openstreetmap.org/way/1064700588) | Krystle Campbell Peace Garden | park |
| [way/29837437](https://www.openstreetmap.org/way/29837437) | Malden River Greenway | protected_area |
| [way/1340880791](https://www.openstreetmap.org/way/1340880791) | Medford Square | park |
| [relation/64823](https://www.openstreetmap.org/relation/64823) | Middlesex Fells Reservation | nature_reserve |
| [way/29861451](https://www.openstreetmap.org/way/29861451) | Middlesex Fells Reservation | park |
| [relation/20600776](https://www.openstreetmap.org/relation/20600776) | Mystic Lakes State Park | nature_reserve |
| [relation/1809311](https://www.openstreetmap.org/relation/1809311) | Mystic River Reservation | nature_reserve |
| [way/80662159](https://www.openstreetmap.org/way/80662159) | Riverside Plaza | park |
| [way/29838325](https://www.openstreetmap.org/way/29838325) | Royall House Park | park |
| [way/229587708](https://www.openstreetmap.org/way/229587708) | Spicer Field | pitch |
| [way/686499134](https://www.openstreetmap.org/way/686499134) | The Park at River's Edge | park |
| [way/564740006](https://www.openstreetmap.org/way/564740006) | Torbert Macdonald State Park | park |
| [way/576900541](https://www.openstreetmap.org/way/576900541) | Washington Place Park | park |
| [way/1340880566](https://www.openstreetmap.org/way/1340880566) | Winthrop Square | park |

## What would settle the open rows

- The City's 24-park list page, saved with its date. It would show whether the City counts parks this GIS layer does not name, and the City's own spelling of each.
- For a renamed row, a sign or a City document naming the park. OpenStreetMap names such as "Gillis Field" and City names such as "Gillis Park" may both be in use.
- For a missing row, a visit or a City document giving the park's location, so a mapper can add it to OpenStreetMap with a source note. This project does not edit OpenStreetMap.
