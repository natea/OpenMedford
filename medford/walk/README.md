# Medford Walk

The [Medford Walk](index.html) is a street-level 3D view of Medford. It opens at Medford Square at eye height (5.5 ft above the ground). Walk with the keyboard or the on-screen pad, look by dragging, and click a structure or the ground to read its record.

## What it draws

| Layer | Source | Files | Drawn as |
| --- | --- | --- | --- |
| Structures | MassGIS Building Structures (2-D), 17,942 outlines | [data/medford/walk/](../../data/medford/walk/) tiles | A box per outline, from the lowest ground under it to the ground at its centroid plus its height |
| Heights | City of Medford GIS `HEIGHT`, joined to 13,458 outlines | [data/medford/city/heights.csv](../../data/medford/city/README.md) | The box height. Basis: City of Medford GIS HEIGHT field; method and date not stated; reuse terms unconfirmed. Unit not stated; read as feet |
| No height | | | A 1.5 ft violet slab, labelled "height not mapped". No height is invented |
| Parcels | MassGIS Level 3 parcels, 14,823 `LOC_ID` | [data/medford/walk/](../../data/medford/walk/) tiles | Lot lines on the ground. Planning lines, not legal or surveyed boundaries |
| Ground | USGS 3DEP lidar, 125 ft posts, NAVD88 feet | [data/medford/layers/terrain.json](../../data/medford/layers/README.md) | The ground surface every other layer sits on |
| Streets, sidewalks, paths, crossings, signals, parks, water | OpenStreetMap extract of 2026-12-27T03:01:32Z, ODbL | [data/medford/osm/](../../data/medford/osm/README.md) | Mapped lines, points and areas painted on the ground |
| Sidewalk and driveway outlines, crosswalk and road paint, parks, open space, ponds, river, streams, bridges, trails | City of Medford GIS | [data/medford/city/streetscape/](../../data/medford/city/README.md) | Outlines and lines painted on the ground |
| Trees | City of Medford tree inventory, 10,151 records | [data/medford/city/trees.json.gz](../../data/medford/city/README.md) | Geometry mode: a dot per record (a ring for vacant sites and stumps). Illustrated mode: a canopy marker per tree record |
| Transit | MBTA schedule feed, Winter 2027 version D | [data/medford/layers/](../../data/medford/layers/README.md) | Rail and typical bus paths, stops and four station markers, all approximate |

A street, sidewalk or crossing that is not drawn is not mapped. That says nothing about the ground. A tree marker is a record, not proof a tree stands.

The OpenStreetMap attribution "(c) OpenStreetMap contributors" is always visible in the footer. When the City set is on, so is the notice "City of Medford GIS: reuse terms unconfirmed".

## Two modes

- **Illustrated** (default): adds a sky, ground and surface colours, street widths (the OpenStreetMap `width` tag where mapped, else a class default), wall colours, a window rhythm on walls of structures 12 ft or taller, and canopy markers on tree records. A banner names all of it as illustration.
- **Geometry only**: draws only what the records give, in flat colours keyed by source (MassGIS blue-grey, OpenStreetMap orange, City teal, MBTA purple, terrain neutral). Every three.js object drawn as illustration carries `userData.illustration`, and `walk.test.mjs` and `walk.e2e.cjs` check that geometry mode holds none.

The **City of Medford layers** switch removes every City feature at once: heights (every structure becomes a slab), sidewalk outlines, driveways, paint, parks, water, trails and trees. A build with `--no-city` names no City file, and the switch is then off and disabled.

## The address

`?mode=geometry` opens geometry mode and `?city=0` turns the City set off. The hash keeps position and heading: `#east,north,heading` in feet on the Medford grid (EPSG 2249 minus 763,000 E and 2,978,000 N) and degrees from north. For example [`#-1398.3,-325.6,90`](index.html#-1398.3,-325.6,90) is Medford Square looking east. A place key also works, such as `#west-medford`.

Clicking a structure shows its `STRUCT_ID`, snapshot and row, the imagery it was traced from, and its height with the basis, with a link to the [parcel map](../map/) at `#struct=`. Clicking the ground shows the parcel `LOC_ID` there, with a link at `#lot=`.

## Loading and frame time

The view loads 1,000 ft tiles nearest first, within 2,000 ft of the camera on desktop and 1,400 ft at phone size, and drops tiles more than 900 ft beyond that. Within 320 ft of the camera (200 ft at phone size) the streets, sidewalks, crossings, paint, driveways, parks and water are drawn as vector shapes draped on the terrain, so they stay sharp underfoot. Nearby tiles are painted at 1,024 pixels (512 at phone size) and farther tiles at 256 (128). One tile is built a frame; a vector tile takes about 40 to 50 ms to build. A small overview map in the corner shows the town line from OpenStreetMap with your position and heading.

Structures with no City height draw as a pale 1.5 ft marker with a dark outline: the height is unknown, not low. City bridges draw as a dark blue outline over a tinted fill. Illustrated mode adds kerb height on City sidewalks, a darker roof edge band and window rows (one per 10.5 ft of recorded height) on mapped structures, and signal posts at OSM signals; each carries its label and geometry mode drops it.

Measured on 2026-12-27 in headless Chrome on an Apple M5 Mac (ANGLE Metal renderer), with `node medford/walk/walk.e2e.cjs` (walking 4 s at Medford Square) and a second run walking 8 s at running speed, about 224 ft, while new tiles were built:

| Size | Structures loaded | Frame interval, median and 95th percentile | Main-thread work a frame, median and 95th percentile |
| --- | ---: | --- | --- |
| Desktop 1400x900, walking | 2,095 | 16.7 ms, 16.8 ms | 3.7 ms, 4.6 ms |
| Desktop 1400x900, running across tiles | 2,095 at the start | 16.7 ms, 16.8 ms (longest 16.8 ms) | 3.5 ms, 4.9 ms |
| Phone 390x844 (emulated), walking | 978 | 16.7 ms, 16.7 ms | 3.3 ms, 4.4 ms |
| Phone 390x844 (emulated), running across tiles | 978 at the start | 16.7 ms, 16.8 ms (longest 16.8 ms) | 3.9 ms, 4.7 ms |

The frame interval is capped by the 60 Hz display, so the main-thread work shows the headroom. Phone size is an emulated viewport on the same machine, not a measurement on a phone. A real phone GPU has not been measured.

## Run it

Serve the repository root and open the page. It reads only files from the same server and makes no third-party request.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
# http://127.0.0.1:8000/medford/walk/
```

## Rebuild and test

```sh
python3 -m medford_walk.build             # data/medford/walk/; needs requirements.txt and sources/medford/
python3 -m medford_walk.build --no-city   # the same, naming no City of Medford file
python3 -m medford_walk.build --check     # rebuild in memory and compare; skips without libraries or sources
python3 -m medford_walk.check             # standard library: tiles, counts and every referenced file
npm ci --prefix viewer --ignore-scripts --no-audit --no-fund
node medford/walk/bundle.mjs              # bundle src/ into app.js with esbuild and three from viewer/
node medford/walk/bundle.mjs --check
node --test medford/walk/walk.test.mjs
python3 -m unittest test_medford_walk
node medford/walk/walk.e2e.cjs http://127.0.0.1:8000/medford/walk/ /tmp/shots   # optional, playwright-core and Chrome
```

`app.js` is generated. Edit `src/` and rebundle; never edit `app.js` by hand. The manifest names every file the view reads with its SHA-256, so a change to an OpenStreetMap, City, terrain or transit file fails `medford_walk.check` until the walk is rebuilt.

## Limits

- Boxes, not buildings: no roof shapes, no floors, no facades. The City does not state what `HEIGHT` measures.
- Outlines are traced from imagery of different years, mostly 2011. A newer building may be missing.
- 4,484 structures have no City height and draw as slabs.
- Structures outside the town line that the MassGIS extract counts in a neighbouring town are not drawn ([footprints-excluded.csv](../../data/medford/footprints-excluded.csv)).
- Collisions are against footprint outlines with a 1 ft walker radius. A walker that starts inside a structure can walk out.
- Shared materials from [walk/MATERIALS.md](../../walk/MATERIALS.md) are not used; the window rhythm is a small canvas pattern made in the browser. No Cambridge mesh, texture or place text is used.
