# Medford streets

The [street map](index.html) draws Medford's streets, sidewalks, crossings, signals and parks from two separate sources, each behind its own switch:

- **OpenStreetMap layers**, from the registered extract of 2026-12-27T03:01:32Z. (c) OpenStreetMap contributors, ODbL. Files and format: [data/medford/osm/](../../data/medford/osm/README.md).
- **City of Medford layers**: sidewalk outlines, driveways, crosswalk and road paint, road centerlines, parks and open space, trails, bridges and water. City of Medford GIS: reuse terms unconfirmed. Files and format: [data/medford/city/](../../data/medford/city/README.md).

Search a street, park or place. Each result says which source it comes from. Click any drawn feature to see its source, its id and its date. The OpenStreetMap attribution shows whenever an OpenStreetMap layer is drawn, and the City notice whenever a City layer is drawn. Switching a set off removes it from the map, from search and from selection.

Only mapped features are drawn. A street with no mapped sidewalk shows no sidewalk, and the coverage view colors it "not mapped". Not mapped is not the same as absent on the ground. See [sidewalk coverage](../../docs/medford/sidewalk-coverage.md) and [parks compared](../../docs/medford/parks.md).

The places list (Medford Square, West Medford, South Medford, Wellington, Tufts University, Hillside, the Mystic Lakes and the Fells) takes each position from a named OpenStreetMap element, linked in the place's card and listed in [places.json](../../data/medford/osm/places.json).

## Run it

Serve the repository root and open the page. It reads only files from the same server.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
# http://127.0.0.1:8000/medford/streets/
```

The address keeps the view, for example `#-13983,-3256,0.06` (centre in tenths of a foot on the Medford grid, then zoom). If the City set was built with `--no-city`, the page says so and draws nothing from the City.

## Rebuild and test

```sh
python3 -m medford_streets.build                 # needs requirements.txt and the sources under sources/medford/
python3 -m medford_streets.check
python3 -m unittest test_medford_streets
node --test medford/streets/model.test.mjs
```
