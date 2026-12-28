# Notes for the Medford data README (task 3.9)

Notes from the Stage 3 data core (tasks 3.1 to 3.6 and 3.12), kept here so task 3.9 can fold them into `data/medford/README.md`. Every count below is printed by the command named next to it.

## Footprints: the boundary rule

`python3 -m massgis.structures --city medford` keeps the 17,942 extract rows whose `TOWN_ID` is 176. That equals the hosted layer's count for `TOWN_ID=176` (docs/medford/audit/buildings.md).

The MassGIS Medford extract also holds 30 rows counted in a neighbouring town first. Their `TOWN_ID` is another town and `TOWN_ID2` is 176. They are excluded and listed with their source rows and `STRUCT_ID` values in [footprints-excluded.csv](footprints-excluded.csv): 26 Malden (165), 2 Somerville (274), 1 Winchester (344) and 1 Everett (93). Whether any of them should be drawn in Medford is open. Comparing each outline with the town boundary would settle it.

95 kept rows list a second town (82 Somerville, 13 Winchester). They carry the flag `crosses_town_line`.

## Heights from the City structure outlines (task 3.12)

`python3 -m massgis.structures --city medford` joins the City of Medford structure outlines snapshot (`sources/medford/city-gis/data/structures.geojson`, 44,812 features, 15,235 typed BUILDING) to the MassGIS footprints when the snapshot is present. Rule: for each MassGIS footprint, the City BUILDING outline with the largest overlap, accepted when the overlap is more than 50 percent of the footprint and more than 50 percent of the City outline. No City outline is used twice.

Results are in [city/heights-validation.json](city/heights-validation.json): 13,471 of 17,942 footprints matched (75.08 percent), 13,458 of them with a positive `HEIGHT`. 3,953 footprints touch no City BUILDING outline. A one-off check found most of them small and touching a City outline typed OUT BUILDING, which this rule does not read; that check is not part of the build. 518 touch a BUILDING outline but fail the 50 percent test.

`height_ft` then carries `height_basis` "City of Medford GIS HEIGHT field; method and date not stated; reuse terms unconfirmed". The City does not state the unit; values are read as feet (from 2.93 to 147.86 among the joined heights). `height_source_date` stays empty because no capture date is stated.

The City files live only in [city/](city/). `python3 -m massgis.structures --city medford --no-city`, or a build with the snapshot absent, removes them and writes every height empty. That build reproduces the null-height footprint table byte for byte.
