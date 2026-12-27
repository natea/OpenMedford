# Notes for the Medford data README (task 3.9)

Notes from the Stage 3 data core (tasks 3.1 to 3.6 and 3.12), kept here so task 3.9 can fold them into `data/medford/README.md`. Every count below is printed by the command named next to it.

## Footprints: the boundary rule

`python3 -m massgis.structures --city medford` keeps the 17,942 extract rows whose `TOWN_ID` is 176. That equals the hosted layer's count for `TOWN_ID=176` (docs/medford/audit/buildings.md).

The MassGIS Medford extract also holds 30 rows counted in a neighbouring town first. Their `TOWN_ID` is another town and `TOWN_ID2` is 176. They are excluded and listed with their source rows and `STRUCT_ID` values in [footprints-excluded.csv](footprints-excluded.csv): 26 Malden (165), 2 Somerville (274), 1 Winchester (344) and 1 Everett (93). Whether any of them should be drawn in Medford is open. Comparing each outline with the town boundary would settle it.

95 kept rows list a second town (82 Somerville, 13 Winchester). They carry the flag `crosses_town_line`.
