# Medford OpenStreetMap layers

Map data (c) OpenStreetMap contributors, available under the [Open Database License (ODbL) 1.0](https://opendatacommons.org/licenses/odbl/1-0/). See [openstreetmap.org/copyright](https://www.openstreetmap.org/copyright).

Every file in this folder is derived from OpenStreetMap and is offered under the ODbL. Nothing here comes from MassGIS or the City of Medford, and nothing here is merged into the parcel or footprint tables (design decision 2). Any view that draws these files shows the attribution "(c) OpenStreetMap contributors" with a link to the copyright page.

Tasks 4.1, 4.2, 4.6 and 4.7 of the OpenSpec change `port-to-medford`.

## Source

| Item | Value |
| --- | --- |
| Register row | `osm-medford-overpass-20261227` in [source-dates.d/streets.csv](../source-dates.d/streets.csv) |
| Extract | Overpass API, Medford boundary relation 1931997, query `sources/medford/streets/medford.overpassql` |
| Data timestamp | `timestamp_osm_base` 2026-12-27T03:01:32Z |
| Retrieved | 2026-12-27T03:02:56Z |
| Raw file | `sources/medford/streets/medford-osm-raw.json` (not in git), SHA-256 `d3853d89e7abc4eab4bd8d464acd8efae13850aea52601a76d723995d8b7a1b6`, 30,326 unique elements |

The extract holds no mapper user names or changeset ids. See [docs/medford/osm-coverage.md](../../../docs/medford/osm-coverage.md).

## Rebuild and check

From the repository root, with Python 3.13 and `requirements.txt` installed and the raw file in place:

```sh
python3 -m medford_streets.osm        # the layer files, places.json and manifest.json
python3 -m medford_streets.coverage   # sidewalk-coverage.csv and .json, docs/medford/sidewalk-coverage.md
python3 -m medford_streets.check      # standard library only
```

The build stops if the raw file's SHA-256, timestamp or element count differs from the register. The check recounts each layer's selector in the extract and fails unless the count written equals it and every id is an element of the extract. Without the raw file it still checks every file against `manifest.json`.

## Layers

| File | Features | Selector |
| --- | ---: | --- |
| `streets.json.gz` | 2,917 | way with `highway` in motorway to living street, the links, `service`, `track`, `construction`, `road`, `busway`, `raceway` or `proposed`, and not a sidewalk or crossing |
| `paths.json.gz` | 1,048 | way with any other `highway` value (footway, path, cycleway, steps, pedestrian, platform), not a sidewalk or crossing |
| `sidewalks.json.gz` | 1,573 | way with `highway=footway` or `path` and `footway=sidewalk` |
| `crossings.json.gz` | 2,377 | 1,086 ways with `footway=crossing` and 1,291 nodes with `highway=crossing`. They describe the same crossings two ways. Do not add them. |
| `signals.json.gz` | 125 | node with `highway=traffic_signals` |
| `parks.json.gz` | 144 | any element with `leisure` in park, playground, pitch or nature_reserve, or `boundary=protected_area` |
| `water.json.gz` | 52 | way or relation with `natural=water`, or way with `waterway` river, stream, canal or riverbank. Context only. |
| `boundary.json.gz` | 1 | relation 1931997, the Medford boundary as OpenStreetMap maps it |
| `places.json` | 8 | the places list for search (task 4.7) |

Every one of the extract's 6,624 ways with a `highway` tag is in exactly one of streets, paths, sidewalks or crossings. Counts are for every element the area query returned ("area" scope in osm-coverage.md), so a street that crosses the city line is drawn whole. Each feature carries `in`, 1 when its mean vertex lies inside relation 1931997. The sidewalk, crossing and signal counts equal the Stage 1 audit's area counts.

A sidewalk is drawn only where a sidewalk way is mapped. A `sidewalk=*` tag on a street gives no position, so it is reported in the coverage files and shown when a street is selected, but it draws nothing.

## File format

Each `*.json.gz` is one gzip-compressed JSON object, written with a fixed gzip header so the same extract gives the same bytes. Keys:

| Key | Meaning |
| --- | --- |
| `crs`, `origin`, `unit`, `coordinates` | `EPSG:2249`, `[763000, 2978000]`, tenths of a US survey foot. A stored pair `[x, y]` is the point `(763000 + x / 10, 2978000 + y / 10)` in EPSG 2249 feet. The origin is the Medford grid origin in `cities/medford.py`. |
| `source`, `extract_timestamp`, `retrieved`, `extract_sha256`, `query` | the register row and extract this file came from |
| `license`, `license_url`, `attribution`, `notice`, `copyright_url` | the ODbL notice. Show `attribution` with a link to `copyright_url` wherever the layer is drawn. |
| `layer`, `label`, `selector`, `count` | which layer, in plain words, and how many features |
| `features` | the features, in extract order |

Each feature:

| Key | Meaning |
| --- | --- |
| `id` | the OpenStreetMap element, `node/<id>`, `way/<id>` or `relation/<id>`. Link it as `https://www.openstreetmap.org/<id>`. |
| `tags` | the element's tags, limited to names, classes, sidewalk, crossing, cycleway, footway, surface, lanes, speed and access keys. Notes, fixme, contact details, websites and import bookkeeping are left out. |
| `in` | 1 when the element's mean vertex lies inside the OpenStreetMap Medford boundary, else 0 |
| `kind` | `point`, `line` or `area` |
| `g` | geometry. `point`: `[x, y]`. `line`: a list of flat lists `[x0, y0, x1, y1, ...]`, one per run of the way. `area`: a list of rings in the same flat form; draw with the even-odd rule, so inner rings make holes. |
| `open` | areas only, when present: member ways of a relation that did not join into a closed ring |

`places.json` is plain JSON with the same header and a `places` list. Each place has `key`, `name`, `point` and `bbox` in the same stored units, `position` saying how the point was chosen, and `source`: the OpenStreetMap elements used, each with its id, name, class and public URL.

`manifest.json` lists every layer with its selector, the extract's count, the count written, the count inside the boundary, geometry kinds, size and SHA-256.

`sidewalk-coverage.csv` and `sidewalk-coverage.json` give the sidewalk status of each of the 671 named streets inside Medford, with their way ids. The method and totals are in [docs/medford/sidewalk-coverage.md](../../../docs/medford/sidewalk-coverage.md).

## Reading the files

In a browser, from a static server:

```js
const res = await fetch("data/medford/osm/streets.json.gz");
const layer = JSON.parse(await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).text());
```

In Python: `json.load(gzip.open("data/medford/osm/streets.json.gz", "rt"))`.
