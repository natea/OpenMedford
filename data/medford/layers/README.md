# Medford layer files

Transit and terrain for Medford, built by the shared builders in [layers/](../../../layers/) with `--city medford`. Every value comes from a pinned source edition named inside each file. A later lane, such as Walk, can read these files without the sources.

All plane coordinates are local feet on the Medford grid: EPSG 2249 (Massachusetts State Plane, Mainland, US survey feet) minus the origin in [cities/medford.py](../../../cities/medford.py), east 763,000 and north 2,978,000. Points are `[east, north]`. Longitude and latitude appear only in `boundary.geojson`, `mbta-stations.json`, `station-boundary.json` and `benchmarks.json`.

## Rebuild

From the repository root, with the sources listed below in `sources/medford/` (kept out of git):

```sh
F=sources/medford/transit/gtfs/MBTA_GTFS.zip
M=sources/medford/transit/massgis/mbta_rapid_transit.zip
O=data/medford/layers
python3 -m layers.mbta $F --graph --city medford > $O/mbta-stations.json
python3 -m layers.boundary --city medford --massgis $M
python3 -m layers.shapes $F $O/boundary.geojson --city medford --write $O/service-shapes.json
python3 -m layers.bus $F $O/boundary.geojson --city medford --write $O/bus-routes.json
python3 -m layers.underground $F $M --shapes $O/service-shapes.json --city medford --write $O/rail-depth.json
python3 -m layers.stopcheck $F $O/boundary.geojson $O/service-shapes.json $O/bus-routes.json \
  --v3 sources/medford/transit/mbta-v3/stops_glx_orange_lowell.json --city medford --write $O/stop-check.json
python3 -m layers.transit_page --city medford
```

`layers.boundary` and `layers.transit_page` need the build libraries in `requirements.txt`. The others use only the standard library. `shapes` and `bus` stamp `checked` with the day they run.

## Sources

| Source | Edition | SHA-256 | Used for |
| --- | --- | --- | --- |
| MBTA schedule feed, `https://cdn.mbta.com/MBTA_GTFS.zip` | Winter 2027, version D (2026-12-24T17:22:21Z), covers 2026-12-17 to 2027-04-03 | `9f5e3a6b…6e01` | stations, rail shapes, bus routes and stops |
| MassGIS MBTA rapid transit, `mbta_rapid_transit.zip` (MBTA_ARC, MBTA_NODE) | 2025-11 | `6daf7f4c…fe10` | rail grade, station nodes |
| MassGIS Municipalities, `townssurvey_shp.zip` (TOWNSSURVEY_POLYM, row 15, TOWN_ID 176) | members dated 2024-04-15 | archive `fa28c827…537d` | the town line |
| MBTA V3 API `/stops` for Green-E, Orange and CR-Lowell, saved 2026-12-27T03:09Z | live response | `e197245d…9b33` | cross-check of the four stations |

The source rows are in [source-dates.d/transit.csv](../source-dates.d/transit.csv) and [source-dates.d/boundary.csv](../source-dates.d/boundary.csv). The MBTA license terms page and the mass.gov MassGIS pages were not opened (see the audit).

## Transit files

### boundary.geojson

The MassGIS Medford polygon, all 5 parts (8.45 square miles), as a GeoJSON MultiPolygon in longitude and latitude reprojected from EPSG 26986 by pyproj and rounded to 7 places. Properties name the layer, row, edition, archive digest and credit. Read as WGS84, as the schedule feed is; the difference is about a metre. The metadata calls it a cartographic product, not a legal boundary.

### mbta-stations.json

The full station graph from `layers/mbta.py --graph`: every stop record the feed tags `municipality = Medford`, plus whole station complexes (parents, platforms, entrances), with pathways. Keys: `feed`, `nodes` (by stop id: `kind` 0 stop or platform, 1 station, 2 entrance; `name`, `platform`, `parent`, `vehicle_type`, `lon`, `lat`, level), `pathways`, `external_pathways`. 267 nodes, 134 pathways.

### service-shapes.json

Rail service shapes in use on 2026-12-23 (the first Wednesday of the feed) for Green Line E, Orange Line and Lowell Line, clipped to the town line plus 800 ft and simplified to 2 ft. Keys:

- `feed`: url, id, version, start, end, sha256, `publisher`, `alignment` ("approximate: …").
- `boundary`: url, publisher, license, archive digest, layer, `town_id`, `edition`, sha256 of `boundary.geojson`, `margin_ft`.
- `routes`: `id`, `name`, `color`, GTFS `type` (0 light rail, 1 subway, 2 rail), in drawing order.
- `shapes`: `id`, `route`, `direction`, `line` (list of points), `length_ft`.
- `stations`: `id`, `name`, `point` (mean of its stops on the drawn shapes), `routes`, `max_snap_ft` (largest gap from a stop to its shape).

7 shapes (Green-E 3, Orange 2, CR-Lowell 2) and 4 stations. Green Line B and C reach Medford/Tufts only on atypical early morning patterns and are left out.

### rail-depth.json

`layers/underground.py` output for those shapes. `grade` holds the MassGIS GRADE per shape vertex (1 above ground, 4 elevated, 7 underground; see `grades`). Within Medford the Green Line and Orange Line are grade 1. The Orange Line's grade 4 and 7 vertices lie south of the town, inside the 800 ft margin. Commuter rail is not in the MassGIS layer, so its `grade` is null with a note. No depth estimates apply in Medford: `stations` is empty.

### bus-routes.json

`layers/bus.py` output: 14 routes, 48 route patterns, 216 stops. Each route has `id`, `name`, `long_name`, `color` and `patterns`. Each pattern has `name`, `direction`, `toward`, `typicality` (typical, deviation, atypical), `when`, `days`, `stops` (ids inside the town line, in order) and `line` (the GTFS shape clipped to the town line plus margin). `stops` lists `id`, `name`, `point`, `routes`. No trips or times are kept.

### station-boundary.json

Each station, platform and entrance record of the four stations, and each MassGIS station node within 1,000 m of the town line, tested against the MassGIS polygon in EPSG 26986: `inside`, `distance_to_line_m`, `distance_to_line_ft`, `town_polygon`.

**Ball Square.** The feed's station point is inside Medford, 12.2 m from the Medford and Somerville line. Both platforms (27.0 m and 50.8 m) and the Boston Ave entrance (8.3 m) are inside. The Broadway entrance is in Somerville, 14.9 m out. The MassGIS station node is in Somerville, 13.4 m out. The station sits on the line. Because the line is a cartographic product, these few metres do not settle which city the station is in. A surveyed boundary or the City's own record would settle it. The page labels it "on the town line".

### stop-check.json

The drawn lists compared with the published stop list, which is the feed's `stops.txt` records tagged `municipality = Medford`:

| | Published | Drawn | In both |
| --- | ---: | ---: | ---: |
| Stations | 4 | 4 | 4 |
| Bus stops on a route the bus layer reads | 216 | 216 | 216 |

The saved V3 API response tags the same four stations. The 216 bus stops also equal the list in the Stage 1 audit (`sources/medford/transit/derived/medford_bus_stops.csv`). Two more bus boarding records are tagged Medford (218 in all): the West Medford rail replacement shuttle stops `NHRML-0055-B0` and `NHRML-0055-B1`. No regular bus route pattern of typicality 1 to 3 stops at them, so neither list holds them.

### Page

[medford/transit/](../../../medford/transit/) draws these files over the town line and the MassGIS parcel lines. `data.js` there is generated by `layers.transit_page` and records the SHA-256 of every file it read.

## Limits

- Paths are GTFS service shapes: drawing aids, not surveyed track or lane centerlines. Every view labels them approximate.
- A stop in the feed is scheduled. That does not say a bus serves it on a given day.
- The municipality tag and the MassGIS polygon are two different publishers' views. They agree here record for record.
