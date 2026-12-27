# Medford Walk

The [Medford Walk](index.html) is a street-level 3D view of Medford. It opens at Medford Square at eye height (5.5 ft above the ground). Walk with the keyboard or the on-screen pad, look by dragging, and click a structure or the ground to read its record.

## What it draws

| Layer | Source | Files | Drawn as |
| --- | --- | --- | --- |
| Structures | MassGIS Building Structures (2-D), 17,942 outlines | [data/medford/walk/](../../data/medford/walk/) tiles | A box per outline, from the lowest ground under it to the ground at its centroid plus its height |
| Heights | City of Medford GIS `HEIGHT`, joined to 13,458 outlines | [data/medford/city/heights.csv](../../data/medford/city/README.md) | The box height. Basis: City of Medford GIS HEIGHT field; method and date not stated; reuse terms unconfirmed. Unit not stated; read as feet |
| No height | | | A pale 1.5 ft marker with a dark outline: the height is not recorded, not low. No height is invented |
| Parcels | MassGIS Level 3 parcels, 14,823 `LOC_ID` | [data/medford/walk/](../../data/medford/walk/) tiles | Lot lines on the ground. Planning lines, not legal or surveyed boundaries |
| Ground | USGS 3DEP lidar, 125 ft posts, NAVD88 feet | [data/medford/layers/terrain.json](../../data/medford/layers/README.md) | The ground surface every other layer sits on |
| Streets, sidewalks, paths, crossings, signals, parks, water | OpenStreetMap extract of 2026-12-27T03:01:32Z, ODbL | [data/medford/osm/](../../data/medford/osm/README.md) | Mapped lines, points and areas painted on the ground |
| Sidewalk and driveway outlines, crosswalk and road paint, parks, open space, ponds, river, streams, bridges, trails | City of Medford GIS | [data/medford/city/streetscape/](../../data/medford/city/README.md) | Outlines and lines painted on the ground |
| Trees | City of Medford tree inventory, 10,151 records | [data/medford/city/trees.json.gz](../../data/medford/city/README.md) | Geometry mode: a dot per record (a ring for vacant sites and stumps). Illustrated mode: a canopy marker per tree record |
| Transit | MBTA schedule feed, Winter 2027 version D | [data/medford/layers/](../../data/medford/layers/README.md) | Rail and typical bus paths, stops and four station markers, all approximate |
| Distant skyline (Illustrated only) | MassGIS outlines from the tiles, each simplified to its smallest enclosing rectangle; City heights joined at view time | [data/medford/walk/skyline/boxes.gz](../../data/medford/walk/skyline/), built by `medford_walk/skyline.py` | Beyond the loading range, a pale box per outline with a recorded height, in the haze. Illustration: the shape is simplified and the tones invented. No height, no box |
| Distant ground (Illustrated only) | USGS 3DEP terrain, as above | [data/medford/layers/terrain.json](../../data/medford/layers/README.md) | The terrain beyond the loading range in an illustrated colour, so hills such as the Fells close the view |

A street, sidewalk or crossing that is not drawn is not mapped. That says nothing about the ground. A tree marker is a record, not proof a tree stands.

The OpenStreetMap attribution "(c) OpenStreetMap contributors" is always visible in the footer. When the City set is on, so is the notice "City of Medford GIS: reuse terms unconfirmed".

## Two modes

- **Illustrated** (default): one coherent daylight (sky with clouds, sun, hemisphere fill and fog from one look) with sun shadows; near the walker a street section of asphalt roads, raised sidewalks with paving, driveways, paths, lawns, water, lane paint and stone kerbs; wall colours, a roof edge band and window rows on mapped structures; signal posts at mapped signals; and canopy markers on tree records. A banner and the legend name all of it as illustration.
- **Street life** (Illustrated only; Geometry mode draws none of it). Records give positions only where named: mast-arm signals with cycling heads at each cluster of mapped OpenStreetMap signals (the arms, heads, approach placement and phases are illustration); street-name blades at junctions of differently named OpenStreetMap streets; bus stop poles at the kerb nearest each MBTA stop point, with a bench on main streets. Illustration with no record: street lamps and wooden utility poles with wires (Medford maps no street lights), hydrants, litter bins, kerbside bins, benches, bike racks, newspaper boxes, parking meters and sign posts along the block sides that a shop, office or civic structure faces (the class comes from the assessor record, `fronts.mjs`; the furniture is illustration, placed only on the City sidewalk), parked cars along the kerbs (kept clear of City driveways, mapped crossings, signals, stops and mapped structures), cars, riders and people that follow the street graph (people keep to the City sidewalk, most of them along shop frontage, and cross at the corners; cars and buses stop for the drawn signal phases and for the walker), and buses and trains on MBTA route shapes that pause at stops and stations. None of it is a live position.
- **Geometry only**: draws only what the records give, in flat colours keyed by source (MassGIS blue-grey, OpenStreetMap orange, City teal, MBTA purple, terrain neutral), with flat light and no shadow. Near the walker every mapped line and area is draped on the terrain as a vector shape, so it stays sharp. Every three.js object drawn as illustration carries `userData.illustration`; `walk.test.mjs` and `walk.e2e.cjs` check that geometry mode shows none.

What Medford does not map is drawn as illustration and said so: road edges (roads are OpenStreetMap centerlines widened to their mapped `width`, else a class default), kerb lines (a kerb is drawn along a City sidewalk edge that faces a street), paint line width, roof forms, wall materials and street lights (none are drawn).

The **City of Medford layers** switch removes every City feature at once: heights (every structure becomes a slab), sidewalk outlines, driveways, paint, parks, water, trails and trees. A build with `--no-city` names no City file, and the switch is then off and disabled.

## The address

`?mode=geometry` opens geometry mode and `?city=0` turns the City set off. The hash keeps position and heading: `#east,north,heading` in feet on the Medford grid (EPSG 2249 minus 763,000 E and 2,978,000 N) and degrees from north. For example [`#-1398.3,-325.6,90`](index.html#-1398.3,-325.6,90) is Medford Square looking east. A place key also works, such as `#west-medford`.

Moving feels like the Cambridge walk: **Walk** follows the mapped street at 10 ft/s and takes the straightest way at a junction unless **Turn** chose another; **Faster** goes 2x and 4x, and Display has a stroll. **−** and **+** step 28 ft, and holding either walks on. **↶** turns round and **◎** looks along the street. W A S D and the up and down arrows walk relative to the view and slide along walls (viewer/roam.mjs `createWalls` on the loaded walk tiles); the left and right arrows, Q and E turn; Shift runs; Space starts and pauses Walk; Escape stops. Drag to look; the wheel or a two-finger pinch steps forward and back; a tap reads a record. A place (the start, the Places menu, the place bar, a search result) opens on its chosen view in `src/views.mjs` when it has one (Medford Square opens on High Street looking along the shop fronts into the square; the Mystic Lakes, Tufts and the Fells open on the nearest mapped street rather than on water or lawn), and otherwise stands you on its nearest street, facing along it; a `#east,north,heading` hash puts you exactly there. The header names the place you are in and the street, as the place bar does (shortened on a phone). The search box finds streets, places and MassGIS parcel addresses (`data/medford/walk/feel/addresses.json.gz`, built by `python3 -m medford_walk.feel` from `data/medford/parcels.csv`: address, LOC_ID and label point only). The round minimap shows records only: parcels, structures, street centrelines, the town line and the named places; tap it to go to the nearest street there. A cover holds until the first view has built, then fades; while it is up the background builders take larger slices (`pace.mjs`), since nothing on screen can hitch. A tap means the building you are looking at: a structure just behind a tree crown, a lamp or a car, or a few pixels beside a tap on the pavement, wins over the tree, prop or ground. A structure's card leads with its parcel's MassGIS site address and what the assessor records, then the height and one action; the structure ID, snapshot and row, outline source and caveats sit under Record details.

Clicking a structure shows its `STRUCT_ID`, snapshot and row, the imagery it was traced from, and its height with the basis, with a link to the [parcel map](../map/) at `#struct=`. Clicking the ground shows the parcel `LOC_ID` there, with a link at `#lot=`.

## Modules

`src/app.mjs` is a thin shell. It owns the renderer, scene, camera, view state, the tile streaming loop and the frame loop, and knows nothing about what a module draws. Each module is one file behind a small interface, so one builder can rewrite one module without touching the others or the shell.

Every module is created as `createX(ctx)` and returns any of these hooks:

| Hook | Called | Contract |
| --- | --- | --- |
| `tile(t)` | once for each 1,000 ft tile, when it is built (the ground again when its detail level changes) | Return a `THREE.Object3D` or `null`. The shell adds it under the tile group and disposes its geometry and unshared materials when the tile leaves. `t` is `{i, j, key, d, level, data: {b, p}, items}`: `data.b` structures and `data.p` parcel parts from the walk tile, `items` the OpenStreetMap, City and MBTA features bucketed to the tile as `{layer, f}` |
| `frame(dt, now)` | every frame, in creation order | Spend at most a few milliseconds. Long work is a generator run a slice at a time (see `ground.mjs`) |
| `mode()` | after the drawing mode changes; the shell has already dropped every tile | Rebuild anything held outside tiles |
| `streets()` | after the City switch reloads the layers | `ctx.data.streets` and `ctx.data.nav` are new |

The shared context `ctx`:

| Field | What |
| --- | --- |
| `THREE`, `renderer`, `scene`, `camera`, `world` | three.js. Put tile-independent objects under `world` (it is what the inspector picks from) |
| `state` | `{x, y, heading, mode, city}`, kept in the address by `ctx.save()` |
| `style()` | the current mode's style from `style.mjs` |
| `data` | the data module (below) |
| `phone()`, `ready()` | phone size; layers loaded |
| `on(event, fn)`, `emit(event, payload)` | events: `tile`, `untile`, `block`, `layers`, `moved`, `pick`, `walking` |
| `get(name)` | another module's public functions, for example `ctx.get("buildings").near(x, y, r)` |
| `setMode(mode)`, `setCity(on)` | ask the shell to switch |
| `W` | `window.medfordWalk`, the test and report hooks |

The modules:

| File | Piece | Public functions beyond the hooks |
| --- | --- | --- |
| `data.mjs` | data loading and block streaming | `load()`, `loadLayers(city)`, `walkTile(key)`, `plan(x, y, mode, built)`, `radius(mode)`; fields `manifest`, `terrain` (Medford surface), `viewerTerrain` (the same ground in the shape `viewer/terrain.js` drapes against), `layers`, `items`, `heights`, `trees`, `stations`, `boundary`, `streets`, `nav` |
| `streets.mjs` | Medford layers in Cambridge street shapes, pure | `streetSection(layers, trees)` returns `{roads, walks, drives, parking, footpaths, lawns, islands, markings, curbs, paths, lights, water, trees, illustration}` plus the finish the ground reads: `fitRoads(x, y, r)` (roads reaching the kerbs, fitted a block at a time), `walkKinds`, `pathKinds`, `gravel`, `plazas`, `wells`, `markingPaint`, `paintPads`, `laneMarks`, `aprons`, `apronKerbs`, `ramps` and `bands` in local tenths of a foot, as `viewer/ground.js` reads them; `paths` is the street graph `[name, line, major, fromNode, toNode]` for `viewer/navigation.mjs` |
| `ground.mjs` | ground and street section | `settled()`, `stats()`. Paving materials live in `surfaces.mjs`; paved lots come from `data/medford/walk/ground/parcel-ground.json` (`python3 -m medford_walk.ground`) |
| `buildings.mjs` | buildings and fronts | `near(x, y, r)` structure records for collisions, `count()`, `plans()`, `stats()`. Illustrated mode plans each structure in `fronts.mjs`, draws the tile shell in `shell.mjs` (wall finishes with painted windows, foundations, gables, gable, hip and flat roofs inside the recorded height, eaves and cornices) with materials from `walls.mjs`, and rebuilds `relief.mjs` near the walker (window bays, glass with rooms, belts, doors, stoops with sloped rails, porches with pediments, porticoes, bay windows, and shopfronts with awnings and blank sign boards on every street wall of a retail, mixed-use or office assessor record, over a taller ground storey). Curved runs of short walls keep one painted window rhythm round the curve; a wall standing high above a slope gets lower storeys of windows. A tapped structure is ringed at its foot and its card is titled with its parcel's assessor site address. Reads `data/medford/walk/fronts/fronts.json.gz` (`python3 -m medford_walk.fronts`) |
| `light.mjs` | light, sky, shadows, fog and post | `render()`, `stats()`, `look()`, `sky()` the dome's uniforms (one sun for glass and rooms), `shade(material, kind)` (`viewer/architecture.js` wall, facade or ground shading on the shared sun, switched on in Illustrated mode), `glass(material)` (`viewer/window-sky.js` sky reflection) |
| `distance.mjs` | the distant skyline and ground beyond the loading range | `stats()` |
| `pace.mjs` | frame budget for sliced building, one slice a frame shared by the street section block, the near relief and the trees (each takes at least one step a frame) | `budget()`, `left()`, `run(it)` advances a step generator within what is left of the frame's slice, `due()` inside a step: the slice is spent, `upload(group)` steps that upload large buffers one a frame before a swap |
| `green.mjs` | trees and greenery (with `green-plan.mjs`, the pure part: species habits, lidar crowns, fitting, distance budgets, pits, shrubs) | `settled()`, `stats()`, `record(i)`, `inspect(hit)` |
| `movement.mjs` | movement and collisions: street-following Walk, steps, turns, wall sliding, drag, wheel and pinch | `goTo(x, y, heading)` exactly there; `goPlace`, `goStreet`, `goAddress` onto the nearest street; `setWalking(on)`, `walking()`, `toggleWalk()`, `stepBy(feet)`, `hold(dir)`, `reverse()`, `lookAhead()`, `pace()`, `setPace(p)`, `nextPace()`, `junctions()`, `chooseTurn(item)`, `jumpTurn()`, `clearTurn()`, `turn()`, `street()`, `position()`, `inside(x, y)`, `setCapture(on)`. Emits `walking`, `moved`, `street`, `pace`, `turn`, `notice`, `escape`, `pick` |
| `life.mjs` | street life and transit (with `life-streets.mjs`, the pure plan, and `life-props.mjs`, the furniture meshes) | `stats()` |
| `ui.mjs` | the control surface: search, Places, place bar, Illustrated and Geometry, Display, inspector, minimap, walk bar, Turn menu, notices, attribution, load cover | `wire()`, `credits()`, `legend()`, `pick(x, y)`, `notice(text, ms)`, `addSwitch({id, label, title, checked, onChange})` adds a Display switch for any module and returns its input. The inspector reads `rec.storeys` on a structure with no height (Illustrated mode says "height not recorded; drawn from N storeys as illustration"), and any picked object whose `userData` has `record` and `describe()` shows `describe()`'s HTML. A module that owns a kind of object may offer `inspect(hit)` returning `{selected, html}` (the trees do); a tap on near relief reads the structure it belongs to (`buildings.structureAt(x, y)`); a tap on any other illustrated object names it as illustration above the ground record under it |
| `minimap.mjs`, `search.mjs`, `views.mjs` | the round minimap, the street, place and address search (used by `ui.mjs`), and the places' opening views (used by `movement.mjs`; camera choices, not records, each on a named OSM street, checked by the tests) | `createMinimap(ctx, canvas)`, `createSearch(ctx)` with `addressOf(loc)`, `streetIndex(paths)`, `rank(items, q, n)`, `norm(text)`, `viewFor(key)` |

Shared helpers: `geo.mjs` (terrain, tiles, address, collisions), `style.mjs` (the two styles and their illustration labels), `paint.mjs` (the tile painter), `drape.mjs` (geometry mode vector ground), `meshes.mjs` (structure, marker and post meshes).

Imported from `viewer/` without change, through `bundle.mjs`: `ground.js` (`Batch`, `curb`), `grain.js` (`grainMaps`), `paving-grain.mjs` (`pavingGLSL`, `pavingGrain`), `paving-stone.mjs` (`stoneGLSL`, `streetStone`), `memorial-lawn.mjs` (`grassFinish`) and `journey/central/sidewalk.mjs` (`sidewalk`) for the paving materials in `surfaces.mjs`, whose road and sidewalk shaders are Medford's own, `terrain.js` (`drapeGroundSteps`), `finishes.js` (`materials`, `sky`), `lighting.js` (`createLighting`, `lightName`) with `architecture.js`, `street-sky.js`, `rooms.js` and `river-daylight.mjs`, `navigation.mjs` (`createNavigator`), and for the trees `green.js` (`generateTreeSteps`, `greenery`) with `bark-relief.mjs`, `tree-records.mjs` (`treeForm`), `avenue-verge.mjs` (`canopyLight` only) and `slices.mjs` (`finishNow`). Street life adds `furniture.js` (`drawFurniture`: signal mast arms and heads, hydrants, bins, benches), `vehicles.js` (`createActor`, `poseActor`: cars, trucks, riders and people) and `fleet-detail.mjs` (`busGeometry`, `railGeometry`). Light adds `window-sky.js` (`reflectSky`), `street-contact.mjs` (`streetContact`, the contact shade pass) and `walk-upload.mjs` (`uploadSteps`); the film curve is the Cambridge walk's `#filmCurve` display filter, copied into `light.mjs`. Their licences (three.js, earcut, and Boston Drive for the cloud banks in `lighting.js`, viewer/BOSTON-DRIVE-LICENSE) are kept in the bundle header. `viewer/terrain.js` `createTerrain` checks the Cambridge origin, so Medford passes `data.viewerTerrain` instead; no Cambridge file was changed. The fronts add, also unchanged: `details.js` (`detailBay`, `belt`), `shop.js` (`storefront`), `depth.js` (`deepBay`, `depthLimits`), `rooms.js` (`instanceRooms`), `window-sky.js` (`reflectSky`), `residential-finish.mjs` (`cedarShingles`, `flatCover`) and `architecture.js` (`shadeArchitecture`, `art`); `walls.mjs` carries a copy of the window mask from `window-mask.mjs`, which does not export it.

## Trees and greenery

Two records place the trees. The City tree inventory gives street and park trees their place, trunk diameter and species. The 2021 USGS 3DEP lidar (project MA_CentralEastern_2021_B21, flown on the dates the file lists (20 and 22 March and 9 April 2021), leaf off; public domain) gives the rest, on private lots and on streets the inventory does not cover: `medford_walk/canopy.py` reads its vegetation returns (classes 3 to 5) outside MassGIS structure outlines grown by 1 m, finds crown tops on a 1 m canopy height grid, measures each top's height above the ground returns and its crown width, drops tops with fewer than 30 vegetation returns more than 2 m up within 2 m (overhead wires, signal arms, poles and roof edges, which the classification leaves among the vegetation), measures each top's and each City tree's distance to the nearest structure, and writes `data/medford/walk/green/canopy.json.gz` with the credit, the tile list, the flight dates, the method and its limits. A top within the crown of a City tree is linked to it by OBJECTID: that tree is drawn once, from the City record with its species, at the lidar's height and width. Tiles still downloading when the file was built are listed under `missing`; nothing is drawn there. Rebuild the file in the lidar environment of `docs/medford/lidar-spike.md` (`MEDFORD_LIDAR=<folder with the LAZ tiles> ~/.venvs/medford-lidar/bin/python -m medford_walk.canopy`, about a minute); `python3 -m medford_walk.canopy --check` (in `check_project.py`) checks the committed file with the standard library.

Every tree near the walker is drawn with the Cambridge walk's tree generator (`viewer/green.js`): a trunk, branches and leaf cards painted in the page, with the crown habit of the recorded species (`green-plan.mjs` `habit`, mapping Medford's "Maple, Norway" style names onto the habits of `viewer/tree-records.mjs`), or for a lidar crown, which has no species, a broadleaf habit chosen by position (a spire when the crown is much narrower than tall). `green-plan.mjs` `fit` then re-proportions each generated tree: the bare stem is shortened to a street-pruned 4.5 to 13 ft, the crown is stretched to the recorded height and spread to the recorded width (City trees without a lidar crown keep the generated height), and leaf cards grow with the crown so it stays full. Trees under 8 in are drawn smaller in proportion, with a fuller crown than their scale, and staked. A crown is drawn no wider than twice its distance to the nearest structure plus 3 ft, so branches stop at walls. A lidar crown over a street grows from behind the sidewalk: its trunk is set back and stands upright to the crown base, and the crown reaches back toward the recorded top by at most a third of its width (`standOff`); one more than 14 ft out is left to the trees on either side. Each tree gets its own leaf tone by position, and a near tree outside a pit stands in a mulch ring (City trees) or a soft contact shade (lidar trees). The budgets are the Cambridge walk's: the nearest 85 trees (50 on a phone) get branches, the next 300 (150) within 520 ft (460 ft) a crown of cards; beyond them, out to 1,500 ft (1,000), one instanced draw of simple crowns at the recorded positions and sizes. The choice is remade after 110 ft of walking, a few trees a frame, and swapped in whole. A City tree standing in a City sidewalk polygon gets a mulch pit along the street; mapped parks and open space get shrubs along their edges. A tap on a tree's leaves or trunk, or within 1.5 ft of a near trunk, shows its record, even with a building behind it. Place, trunk diameter and species are the City's, and place, height and crown width the lidar's; branches, leaves, lidar habits, the stem below the crown, stakes, far crowns, pits and shrubs are illustration, labelled on each mesh and in the legend.

Medford Square has few trees, and that is the record, not a dropped one. Within 300 ft of the square the City inventory holds 13 live trees, most of them young (trunks of 1 to 14 in: Callery pears, a ginkgo, red maples, honeylocusts), and the lidar about a dozen real crowns besides. Along High Street east of the opening view the City records a 2 in ginkgo, a vacant site and a 6 in red maple in the first 200 ft. In round 2 the lidar file also held a row of 17 to 18 ft tops on the street centre and the kerb lines: overhead wires and signal arms, with 2 to 16 returns each against 40 to 330 for the pears. They are now dropped, so the square is drawn with the trees it has. Geometry mode draws the tree records as dots on the ground and the lidar crowns as neutral grey markers, and no tree. With the City layers off there are no City trees; the lidar crowns, a federal record, are still drawn.

### Light, sky and post

Illustrated mode lights everything from one look of `viewer/lighting.js`. The Display menu's Light list offers the Cambridge light menu's static looks: Spring mist (`springAfterRain`, the default), Morning, Daylight, Autumn sun, Golden hour, Blue hour and After rain. The choice stays in the link as `?light=`. Live Cambridge and Time Machine are left out because they need Cambridge's weather and date feeds. Spring mist takes a Medford sun (`TUNE` in `light.mjs`): lower (about 19 degrees) from the south-east, stronger, with a weaker sky fill, a bluer haze, and a cooler, darker shade on walls and pavement (`architecture.js` `art.cool` and `art.warm`) in place of the spring mood's near-neutral one. The street dome there is bluer and less milky, and on this page its cirrus streaks and the wide glow round the sun are kept close to the sun. Cambridge's terraced streets shade themselves, but Medford's detached houses stand apart on lawns, so the shared spring sun left every yard lit. The sky is the Cambridge street dome (`viewer/river-daylight.mjs`) with its clouds; the same sun vector drives the sun light, the dome's bright disc, the tree crowns, `architecture.js` wall shading and `window-sky.js` glass. The sun's shadow square (330 ft) leans 105 ft ahead of the walker and is redrawn after 25 ft, a 20 degree turn, or two frames after new geometry arrives. Phones keep shadows (a 1,024 map with the four-tap filter) and the lighter sky. After the scene, `street-contact.mjs` darkens contact from the depth buffer. The canvas takes the Cambridge film curve with a muted, slightly warm colour matrix in place of Cambridge's saturation lift. Haze follows the look's fog density near the walker and levels off at 90%. Past a few hundred feet, light rolls off below the haze colour, so far walls stay darker than the horizon and keep their sun and shade sides. Geometry mode has flat light, no shadows, no post, no film and no light list.

Block building is paced by `pace.mjs`: each frame's slice is what is left of a CPU target (9 ms desktop, 7.5 ms phone) after the last frames' own work, long loops yield when the slice is spent, and a new street section block's buffers are uploaded one a frame before it replaces the old one.

## Capture

`capture.cjs` saves matched screenshots for review: the Medford Walk in both modes at Medford Square, West Medford, the Salem Street shop block, a residential street (Vine Street) and Wellington (Third Street), and the Cambridge walk at `#street=central` and on Norfolk Street, each at 1400x900 and 390x844, after the scene has finished loading.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
NODE_PATH=<folder with playwright-core> node medford/walk/capture.cjs http://127.0.0.1:8000/ /tmp/walk-capture
```

## Loading and frame time

The view loads 1,000 ft tiles nearest first, within 2,000 ft of the camera on desktop and 1,400 ft at phone size, and drops tiles more than 900 ft beyond that. In geometry mode, within 320 ft of the camera (200 ft at phone size), the streets, sidewalks, crossings, paint, driveways, parks and water are drawn as vector shapes draped on the terrain, so they stay sharp underfoot. In illustrated mode the street section block covers 640 ft around the walker (420 ft at phone size) and is rebuilt, a few milliseconds a frame, when the walker moves 155 ft from its centre. Nearby tiles are painted at 1,024 pixels (512 at phone size) and farther tiles at 256 (128). One tile is built a frame. Illustrated mode loads tiles within 1,500 ft (1,050 ft at phone size), since fog hides what is farther. A small overview map in the corner shows the town line from OpenStreetMap with your position and heading.

Structures with no City height draw as a pale 1.5 ft marker with a dark outline: the height is unknown, not low. City bridges draw as a dark blue outline over a tinted fill. In illustrated mode the inspector says "Height not recorded. Drawn as a 1.5 ft marker. No height is invented." Illustrated mode adds kerb height on City sidewalks, a darker roof edge band and window rows (one per 10.5 ft of recorded height) on mapped structures, and signal posts at OSM signals; each carries its label and geometry mode drops it.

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
python3 -m medford_walk.feel --check      # the search address list matches data/medford/parcels.csv
python3 -m medford_walk.skyline [--check] # data/medford/walk/skyline/boxes.gz from the tiles; standard library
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
- 4,484 structures have no City height and draw as low markers in both modes. Raising them from assessor storeys, labelled as illustration, is allowed but not done yet.
- Without the City layers (the switch or `--no-city`) the street section uses OpenStreetMap alone: roads, mapped sidewalks widened to 5 ft and paths, with no kerbs, driveways or paint.
- The street section finish is illustration drawn from records: roads reach the City sidewalk edges (the class default width where no kerb lies within 12 ft of it), asphalt is laid under every City paint line, crosswalk bars are 1.5 ft wide and paired City road lines are drawn yellow, a 4 ft tree pit is cut at each City tree that stands in a City sidewalk, sidewalks are concrete slabs unless OpenStreetMap records brick or asphalt there, private parcels are lawn and commercial or industrial parcels (by assessed use) are paved. Slab joints, cracks, kerb stone and paint wear are texture, not record. Where a City driveway splits a City sidewalk the walk is carried across it as a concrete apron with a dropped kerb (the City cuts its sidewalk outlines at each driveway; the apron surface is illustration). A detectable warning panel lies where a City crosswalk or an OpenStreetMap crossing meets a kerb, and OpenStreetMap crossings tagged as marked are painted as bars where the City maps no crosswalk. Sidewalks 9 ft wide or more get a 2.5 ft brick band inside the kerb. Walls on a paved lot or beside a driveway get a 4 ft kerbed concrete apron, other walls a mulch bed, and each yard a slightly different green. Medford's paint layer maps no centre line on some two-way streets (Salem Street at Medford Square among them), so none is drawn there. On classified streets (tertiary and up) where the City maps no road paint at all, lane paint is drawn from OpenStreetMap's `lanes` and `oneway` tags and labelled "lane paint drawn from OpenStreetMap lane tags, not surveyed": a double yellow on a two-way street of two lanes or more, dashed white lines between lanes running the same way. It stops short of junctions and crossings; residential and service streets and untagged ways get none. Crosswalks and stop bars still appear only where the City or OpenStreetMap maps them. Parcel and park lawn is cut back from the fitted carriageway so it never lies on a travel lane, and mapped water sits a step below its ground behind a stone bank and granite coping, with a ripple and a Fresnel sky tint (no reflection pass). Asphalt and concrete are matte: their sun specular is cut so the road stays darker than the sidewalk under the low Medford sun.
- Roads are widened from centerlines, so a road edge can be off by a few feet, and a junction is a simple rounded patch.
- The Walk button follows the OpenStreetMap street graph; it does not avoid structures that overlap a mapped street.
- Structures outside the town line that the MassGIS extract counts in a neighbouring town are not drawn ([footprints-excluded.csv](../../data/medford/footprints-excluded.csv)).
- Collisions are against footprint outlines with a 1 ft walker radius. A walker that starts inside a structure can walk out.
- Shared procedural code and generic materials from `viewer/` (listed under Modules) are imported into this bundle. Hand-authored Cambridge content is not: no named building, Mass Ave, square, campus, Hampshire Street or place text.
