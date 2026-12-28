# Medford audit: transit and terrain (task 1.6)

Checked 2026-12-27 between 03:07Z and 03:15Z. This lane gathers facts only. No repository code was changed. Raw files are in `sources/medford/transit/` with a `SHA256SUMS` file. Source rows are in [`data/medford/source-dates.d/transit.csv`](../../../data/medford/source-dates.d/transit.csv).

## Summary

- **The same sources cover Medford.** The MBTA schedule feed the repository already pins (Winter 2027 version D, SHA-256 `9f5e3a6b…6e01`) tags 267 stop records with `municipality = Medford`. They include four stations: Medford/Tufts and Ball Square (Green Line Extension), Wellington (Orange Line) and West Medford (Lowell Line commuter rail). 14 bus routes stop in Medford.
- **The MassGIS rapid transit file the repository already pins** (edition 2025-11, SHA-256 `6daf7f4c…fe10`) holds the Green Line Extension to Medford/Tufts and the Orange Line through Wellington. Commuter rail is not in that file. The repository draws commuter rail from the GTFS feed. The separate MassGIS Trains layer lists West Medford on the Lowell Line, but no repository code reads it.
- **The existing code cannot be pointed at Medford without a change.** `layers/mbta.py` (lines 53 and 60) and `layers/bus.py` (line 40) hard-code `"Cambridge"`. `layers/shapes.py`, `layers/bus.py` and `layers/underground.py` clip to the Cambridge City boundary and use the Cambridge local origin (761000, 2963000) in EPSG:2249. To list Medford stops I ran a copy of `layers/mbta.py` outside the repository with only the town name changed. See [Verification](#verification).
- **Terrain.** Cambridge terrain comes from the USGS 3DEP image service, pinned to lidar project `MA_CentralEastern_2021_B21`. The same project covers Medford. It is Quality Level 1, collected 2021-03-20 to 2021-04-24, NAVD88 (GEOID18) heights, aggregate nominal pulse spacing 0.27 m. A point density figure is not stated in any file I read.
- **Not checked.** The three mass.gov MassGIS pages (rapid transit, trains, LiDAR) answered HTTP 403. MassGIS's own LiDAR status is therefore not established here. The MBTA license terms were not opened.

## What the repository uses today

Read from `layers/README.md`, `layers/*.py`, `data/source-dates.csv`, `data/rail-depth.json` and `data/terrain.json`.

| Source | Code that reads it | How it selects Cambridge | Pinned edition in the repo |
| --- | --- | --- | --- |
| MBTA GTFS schedule ZIP, `https://cdn.mbta.com/MBTA_GTFS.zip` | `layers/mbta.py` (stations, entrances, pathways) | Stops whose `municipality` is `Cambridge`, then whole station complexes (parents and children) | Winter 2027 version D, SHA-256 `9f5e3a6b599dfb446a2491711e000ac7cba736e47a892de255cdd7afcc126e01` (layers/README.md) |
| Same ZIP | `layers/bus.py` (bus routes and stops) | Route patterns of typicality 1 to 3 with any stop tagged `Cambridge`; no shuttles; stops kept inside the City boundary | Same |
| Same ZIP | `layers/shapes.py`, `layers/history.py` (rail service shapes, Red, Green, Fitchburg, Lowell) | Clipped to the Cambridge City boundary plus 800 ft | Same |
| MassGIS MBTA rapid transit ZIP, `MBTA_ARC` | `layers/underground.py` (grade per vertex: 7 underground, 4 elevated) | Arcs matched to the clipped service shapes | Edition 2025-11, SHA-256 `6daf7f4c5fa788dc20e8b133d6a81dbf9d8230dab60495f17ecf79240b68fe10` (data/rail-depth.json) |
| MBTA V3 API, `https://api-v3.mbta.com` | Browser code for live trains, buses and departures | Routes near Cambridge | Live, no key, nothing stored |
| USGS 3DEP ImageServer | `layers/terrain.py` | One `exportImage` request on the Cambridge EPSG:2249 grid | Project `MA_CentralEastern_2021_B21`, raster SHA-256 `4c0982e9…e709` (data/terrain.json) |

## Does each source cover Medford?

| Service | Source checked | Result |
| --- | --- | --- |
| Green Line Extension, Medford/Tufts branch | GTFS stops and route patterns; MassGIS `MBTA_NODE` and `MBTA_ARC` | Yes. GTFS: Medford/Tufts (`place-mdftf`) and Ball Square (`place-balsq`), both tagged Medford. MassGIS nodes: Medford/Tufts (terminus Y), Ball Square, Gilman Square and Magoun Square, all `E - Medford/Tufts`. The `E - Medford/Tufts` arc within 300 m of Medford/Tufts and Ball Square has GRADE 1 (above ground, private right of way). |
| Orange Line, Wellington | GTFS; MassGIS | Yes. GTFS: Wellington (`place-welln`), tagged Medford, with two Orange Line platforms (Forest Hills, Oak Grove) and 8 busway berth records. MassGIS node: Wellington, ORANGE. The ORANGE arc within 300 m has GRADE 1. |
| Commuter rail, West Medford, Lowell Line | GTFS; MassGIS Trains (not used by the repo) | Yes in GTFS: West Medford (`place-NHRML-0055`), tagged Medford, with tracks 1 (outbound) and 2 (Boston) and two shuttle stops. Not in the MassGIS rapid transit file (it has no commuter rail). MassGIS Trains `TRAINS_NODE` has two rows named WEST MEDFORD, LOWELL LINE. |
| Bus | GTFS route patterns, the rules of `layers/bus.py` | Yes. 14 routes stop at 216 Medford-tagged stop records (209 when the 8 Wellington berths count as one station). |
| Live service | MBTA V3 `/stops` for Green-E, Orange, CR-Lowell | Yes. 50 stops returned, 4 tagged Medford: the same four stations. |

### Notes on the GTFS results

- The feed tags Ball Square as Medford. Ball Square lies near the Medford and Somerville line. Whether a city boundary file puts it inside Medford was not tested. A Medford boundary from the streets or city lane would settle it.
- Green Line B and C patterns reach Medford/Tufts in this feed. All four are typicality 3 (atypical): `Green-B-816-0` and `Green-C-836-0` "Mornings only", `Green-B-816-1` and `Green-C-836-1` "Early mornings only". The usual service is Green Line E (`Green-E-886-0`, `Green-E-886-1`, typicality 1). Patterns `Green-E-C1-0` and `Green-E-C1-1` have typicality 5 and are outside the 1 to 3 rule.
- `layers/mbta.py` counts 218 bus boarding records tagged Medford. The route rule finds 216 of them served by a typical, deviation or atypical pattern. The 2 others were not examined.
- The municipality tag selects candidates. It is not a surveyed boundary and does not prove a bus serves a stop on a given day. `layers/README.md` already says this for Cambridge.
- For comparison, the unmodified `layers/mbta.py` on the same ZIP returns 6 Cambridge stations and 259 bus boarding records. Both match `layers/README.md`, so the downloaded file is the feed the repository already describes.

## Medford stations

From the GTFS feed, Winter 2027 version D. Coordinates are the parent station record (WGS84).

| Station | Stop ID | Lines in the feed (route patterns of typicality 1 to 3) | Lat | Lon | Entrances | Boarding records by vehicle type |
| --- | --- | --- | --- | --- | ---: | --- |
| Medford/Tufts | place-mdftf | Green Line E; Green Line B and C (atypical, mornings) | 42.407975 | -71.117044 | 1 | light rail 2 |
| Ball Square | place-balsq | Green Line E; Green Line B and C (atypical, mornings) | 42.399889 | -71.111003 | 2 | light rail 2 |
| Wellington | place-welln | Orange Line | 42.40237 | -71.077082 | 2 | subway 2, bus 8 |
| West Medford | place-NHRML-0055 | Lowell Line | 42.421776 | -71.133342 | 0 | rail 3, bus 2 (shuttle stops) |

Vehicle type codes are GTFS: 0 light rail, 1 subway, 2 rail, 3 bus. West Medford has no entrance records in the feed. That does not mean the station has no entrance.

## Medford bus routes

Routes with at least one Medford-tagged stop on a pattern of typicality 1 to 3. "Medford stops" counts stops and stations, with the Wellington berths counted once.

| Route | Name in the feed | Medford stops |
| --- | --- | ---: |
| 80 | Arlington Center - Lechmere Station | 24 |
| 94 | Medford Square - Davis Station | 52 |
| 95 | West Medford or Arlington Center - Sullivan Square Station | 77 |
| 96 | Medford Square - Harvard Station | 25 |
| 97 | Malden Center Station - Wellington Station | 2 |
| 99 | Woodland Road - Wellington Station | 8 |
| 100 | Elm Street - Wellington Station | 28 |
| 101 | Malden Center Station - Sullivan Square Station via Winter Hill | 74 |
| 106 | Lebanon Loop - Wellington Station | 2 |
| 108 | Linden Square - Wellington Station | 18 |
| 110 | Wonderland Station - Wellington Station | 2 |
| 112 | Wellington Station - Wood Island Station | 2 |
| 134 | North Woburn - Wellington Station | 63 |
| 354 | North Burlington - State Street, Boston | 1 |

The full list of 216 bus stop records is at the end of this page.

## Verification

The task asks for the command that lists the Medford stops with the existing layer code. The code hard-codes Cambridge, so I copied it outside the repository and changed only the town name. `diff` shows exactly two changed lines (53 and 60). The error message on line 54 still says Cambridge; it is not reached.

```sh
S="$HOME/Library/Application Support/orca/chat-scratch/<session>/transit"   # any folder outside the repo
curl -sS -o sources/medford/transit/gtfs/MBTA_GTFS.zip https://cdn.mbta.com/MBTA_GTFS.zip
shasum -a 256 sources/medford/transit/gtfs/MBTA_GTFS.zip
# 9f5e3a6b599dfb446a2491711e000ac7cba736e47a892de255cdd7afcc126e01
sed 's/"Cambridge"/"Medford"/g' layers/mbta.py > "$S/mbta_medford.py"
python3.13 -I "$S/mbta_medford.py" sources/medford/transit/gtfs/MBTA_GTFS.zip
```

Output, as run at 2026-12-27T03:07Z (saved as `sources/medford/transit/derived/medford_summary.json`, SHA-256 `5eba34466f6f3f25c38e14442acfaca4b0cafe4131d1dec955e71c5ce34c6705`):

```json
{
  "feed": {
    "id": "mbta-ma-us",
    "sha256": "9f5e3a6b599dfb446a2491711e000ac7cba736e47a892de255cdd7afcc126e01",
    "version": "Winter 2027, 2026-12-24T17:22:21+00:00, version D",
    "start": "2026-12-17",
    "end": "2027-04-03"
  },
  "stations": {
    "place-NHRML-0055": {"name": "West Medford", "entrances": 0,
      "boarding_records_by_vehicle_type": {"2": 3, "3": 2}},
    "place-balsq": {"name": "Ball Square", "entrances": 2,
      "boarding_records_by_vehicle_type": {"0": 2}},
    "place-mdftf": {"name": "Medford/Tufts", "entrances": 1,
      "boarding_records_by_vehicle_type": {"0": 2}},
    "place-welln": {"name": "Wellington", "entrances": 2,
      "boarding_records_by_vehicle_type": {"3": 8, "1": 2}}
  },
  "boarding_records_by_vehicle_type": {"3": 218, "1": 2, "0": 4, "2": 3}
}
```

(Whitespace compacted. Values unchanged.) The `--graph` form of the same command returns 267 nodes, 134 pathways and 0 external pathways.

Routes and bus stops come from a second scratch script, `medford_audit.py`, that applies the selection rules of `layers/bus.py` (patterns of typicality 1 to 3, representative trips, no `Shuttle` routes) with the tag `Medford`. It imports `records` from `layers/mbta.py` and needs no boundary file. Its output is `sources/medford/transit/derived/medford_audit.json` (SHA-256 `de2de5d3351f097f6a5df7c301ed55012c3661cbe8ae3a9e5084682b8a1a0227`). The script is reproduced in [Appendix A](#appendix-a-scratch-route-script). The bus stop list comes from the same rule written per stop record; its output is `sources/medford/transit/derived/medford_bus_stops.csv` (SHA-256 `4b131880eee3a0c383a055bf301dde007656283d9f3188dcad647e73c6a05c26`).

Cross-check with the live API (one anonymous request):

```sh
curl -sS 'https://api-v3.mbta.com/stops?filter%5Broute%5D=Green-E,Orange,CR-Lowell&fields%5Bstop%5D=name,municipality,latitude,longitude'
# 50 stops; municipality Medford: place-NHRML-0055 West Medford, place-welln Wellington,
# place-balsq Ball Square, place-mdftf Medford/Tufts
```

MassGIS rapid transit check: the ZIP was read with a standard library dBASE and shapefile reader (the same approach as `read_arcs` in `layers/underground.py`). `MBTA_NODE` has 170 rows and `MBTA_ARC` 141 rows (SILVER 77, ORANGE 22, GREEN 20, RED 16, BLUE 6). Station node coordinates in EPSG:26986: Medford/Tufts 231469.3, 906551.1; Ball Square 232054.2, 905518.4; Wellington 234813.7, 905778.2.

## Terrain

### How Cambridge terrain is sourced

`layers/terrain.py` sends one `exportImage` request to the USGS 3DEP ImageServer (`https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer`). The mosaic rule pins it to `Name = 'MA_CentralEastern_2021_B21'`. It asks for a 2731 by 2041 float raster at 10 ft on the City's EPSG:2249 grid, averages it to a 125 ft grid, fills construction pits, converts metres to US survey feet and writes `data/terrain.json`. That file records: publisher USGS 3DEP, "1 metre bare earth DEM, requested at 10 ft", acquired 2021-03-20 to 2021-04-24, public domain, vertical datum NAVD88, raster SHA-256 `4c0982e91548383def4084568986b6636981fe507c429f851f5bb1f480b6e709`. The grid and raster extents are Cambridge constants (lines 25 and 31), so Medford needs its own origin and extent.

### The lidar edition that covers Medford

| Item | Value | Where it comes from |
| --- | --- | --- |
| Project | MA_CentralEastern_2021_B21, work unit MA_CentralEastern_1_2021 (ID 218599) | 3DEP Elevation Index layer 8, point queries at West Medford, Medford/Tufts, Wellington and Ball Square; project report |
| Same as Cambridge? | Yes, the same project `layers/terrain.py` pins | Same |
| Collection | 2021-03-20 to 2021-04-24 | Project report; tile metadata `begdate` and `enddate` |
| Published | Point cloud 2022-10-13 (tile `pubdate`); project report dated 2022-08-26 | Tile metadata; project report |
| Quality level | QL 1, USGS Lidar Base Specification 2020 Revision A, linear-mode lidar | Elevation Index; project report; summary report |
| Point spacing | Single swath nominal pulse spacing designed at 0.50 m at nadir. Aggregate nominal pulse spacing 0.27 m from all valid first returns | Vendor point cloud metadata `01_USGS_MA_CentralEastern_ClassifiedPointCloud.xml` |
| Point density | Not stated in the files read | See "What would settle it" below |
| Vertical datum | NAVD88, GEOID18, metres (EPSG:5703) | Elevation Index; project report; tile metadata |
| Horizontal | NAD83(2011) / UTM zone 19N, metres (EPSG:6348) | Same |
| DEM | Hydro-flattened bare earth, 0.5 m ground sample distance | Elevation Index; project report |
| Accuracy | Non-vegetated, 95% confidence: 7.35 cm point cloud, 7.51 cm DEM (19.6 cm required). Vegetated, 95th percentile: 13.58 cm point cloud, 12.54 cm DEM (30.0 cm required for the DEM) | Project report |
| Classes | Includes 2 ground, 6 building, 17 bridge deck | Project report |
| Sensors | Optech Galaxy T2000 and Riegl VQ-1560i; contractor Quantum Spatial Inc. | Project report |
| Point cloud download | `https://rockyweb.usgs.gov/vdelivery/Datasets/Staged/Elevation/LPC/Projects/MA_CentralEastern_2021_B21/MA_CentralEastern_1_2021/LAZ/` (1,500 m tiles, LAZ) | Elevation Index `lpc_link`; TNM Access API |
| DEM download | `https://prd-tnm.s3.amazonaws.com/index.html?prefix=StagedProducts/Elevation/OPR/Projects/MA_CentralEastern_2021_B21/MA_CentralEastern_1_2021` | Elevation Index `sourcedem_link` |
| Service (as Cambridge) | 3DEP ImageServer, mosaic rule `Name = 'MA_CentralEastern_2021_B21'` | ImageServer catalog query at -71.1167, 42.4184 lists the raster |
| License | USGS public domain (as `data/terrain.json` records). Tile metadata carries a no warranty disclaimer and access constraints "None" | Tile metadata |

Twenty tiles of this project fall in the hand-chosen box -71.135 to -71.075 W, 42.398 to 42.445 N. The tile holding Medford/Tufts is `19TCG324696`. Two older collections also cover the four points: `MA_NE_CMGP_Sandy_Z19_A2_2015` (New_England_CMGP_SANDY_LiDAR, QL 2, GEOID12A) and the 2013 Sandy point cloud (`USGS_LPC_MA_Sndy_CMPG_2013_LAS_2015`). The 2021 project is the newest and highest quality level seen.

Commands:

```sh
# Work units at each station point (repeat for each lon, lat)
curl -sS 'https://index.nationalmap.gov/arcgis/rest/services/3DEPElevationIndex/MapServer/8/query?geometry=-71.117044%2C42.407975&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects&outFields=workunit,project,ql,geoid,vert_crs,horiz_crs,dem_gsd_meters,collect_start,collect_end&returnGeometry=false&f=json'
# Point cloud tiles in a box around Medford
curl -sS -G 'https://tnmaccess.nationalmap.gov/api/v1/products' --data-urlencode 'datasets=Lidar Point Cloud (LPC)' --data-urlencode 'bbox=-71.135,42.398,-71.075,42.445' --data-urlencode 'max=200' --data-urlencode 'outputFormat=JSON'
# Project report and vendor metadata
curl -sS -O https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/metadata/MA_CentralEastern_2021_B21/USGS_MA_CentralEastern_2021_B21_Project_Report.pdf
curl -sS -O https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/metadata/MA_CentralEastern_2021_B21/MA_CentralEastern_1_2021/reports/vendor_provided_xml/01_USGS_MA_CentralEastern_ClassifiedPointCloud.xml
```

### MassGIS LiDAR status

Not checked. `https://www.mass.gov/info-details/massgis-data-lidar-terrain-data` answered HTTP 403 at 2026-12-27T03:13:28Z. I did not retry or work around it. MassGIS may republish the same 2021 USGS collection, but I have no MassGIS source that says so. A person opening that page in a browser, or a MassGIS contact, would settle it.

### Points to resolve

- **Point density.** The vendor states spacing (0.27 m aggregate), not density. The LazQC report (3960 files) has no density field. Reading the header of one Medford LAZ tile (point count over tile area) or the vendor's 141 MB lidar report (`Central_East_MA_NIR_lidar_Report_Final_220803_Revised.pdf`, not downloaded) would settle it.
- **DEM resolution wording.** `data/terrain.json` calls the source a "1 metre bare earth DEM". The Elevation Index and project report give a 0.5 m DEM ground sample distance for this work unit. The image service may serve a 1 m product. This audit did not test which. It does not change the 10 ft request.
- **Medford boundary.** All coverage checks use station points and a hand-drawn box. A Medford boundary file would let a later lane test full coverage.
- **ImageServer reliability.** Repeated catalog queries to the 3DEP ImageServer at 03:09Z to 03:10Z returned HTTP 504. One earlier query succeeded. The Elevation Index answered every query.

## Housekeeping notes for the coordinator

- `sources/medford/transit/` is not ignored by git (`git check-ignore` returned nothing). The task says raw downloads stay out of git. This lane may not edit `.gitignore`.
- Downloads total about 28 MB, mostly the 25 MB GTFS ZIP. Extracted shapefiles sit in `sources/medford/transit/massgis/extract/` and `trains_extract/`.

## Appendix A: scratch route script

Kept outside the repository. Run as `python3.13 -I medford_audit.py <repo root> sources/medford/transit/gtfs/MBTA_GTFS.zip Medford`.

```python
import sys, json
from collections import defaultdict, Counter
from zipfile import ZipFile
sys.path.insert(0, sys.argv[1])          # repository root, for layers.mbta.records
from layers.mbta import records
feed = sys.argv[2]
TOWN = sys.argv[3] if len(sys.argv) > 3 else "Medford"
with ZipFile(feed) as z:
    stops = {s["stop_id"]: s for s in records(z, "stops")}
    routes = {r["route_id"]: r for r in records(z, "routes")}
    patterns = {p["route_pattern_id"]: p for p in records(z, "route_patterns")
                if p["route_pattern_typicality"] in ("1", "2", "3") and not p["route_id"].startswith("Shuttle")}
    rep = {p["representative_trip_id"]: pid for pid, p in patterns.items()}
    seq = defaultdict(list)
    for row in records(z, "stop_times"):
        if row["trip_id"] in rep:
            seq[rep[row["trip_id"]]].append(row["stop_id"])
town = {k for k, s in stops.items() if s.get("municipality") == TOWN}
def parent(sid):
    return stops[sid]["parent_station"] or sid
served = defaultdict(set)       # stop or parent -> route ids
for pid, order in seq.items():
    rid = patterns[pid]["route_id"]
    for sid in order:
        if sid in town:
            served[parent(sid)].add(rid)
# ... then group by route_type and count stops per bus route (full text in the scratch folder)
```

## Appendix B: Medford bus stop records

216 stop records tagged Medford and served by a bus route pattern of typicality 1 to 3 in Winter 2027 version D. Columns come straight from `stops.txt` and the route rule.

| Stop ID | Name | Parent | Routes |
| --- | --- | --- | --- |
| 9172 | 116 Riverside Ave |  | 134 |
| 5317 | 160 Main St |  | 96 101 |
| 9152 | 163 Riverside Ave |  | 134 |
| 2413 | 196 Boston Ave opp Stoughton St |  | 80 94 |
| 6321 | 238 High St opp Essex St |  | 94 95 |
| 5008 | 300 Winthrop St |  | 94 95 101 134 |
| 5006 | 305 Winthrop St |  | 94 95 101 134 |
| 41883 | 326 Mystic Ave |  | 95 |
| 9165 | 350 Riverside Ave |  | 134 |
| 63241 | 37 Riverside Ave @ Medford Sq |  | 94 95 96 101 134 |
| 5283 | 390 Salem St |  | 95 101 |
| 49164 | 400 Riverside Ave opp Linden St |  | 134 |
| 9176 | 475 Winthrop St @ Temple Shalom |  | 94 95 101 134 |
| 5035 | 55 George St opp Wedgemere Rd |  | 96 101 |
| 9146 | 578 Winthrop St |  | 134 |
| 49157 | 61 Locust St |  | 134 |
| 2371 | Boston Ave @ Arlington St |  | 80 94 101 |
| 2415 | Boston Ave @ Arlington St |  | 80 94 |
| 2378 | Boston Ave @ College Ave - Green Line |  | 80 94 96 |
| 2408 | Boston Ave @ College Ave - Green Line |  | 80 94 96 |
| 2373 | Boston Ave @ Harris Rd |  | 80 94 101 |
| 2369 | Boston Ave @ Harvard Ave |  | 80 94 101 |
| 2417 | Boston Ave @ Harvard Ave |  | 80 94 |
| 2418 | Boston Ave @ High St |  | 80 94 |
| 3513 | Boston Ave @ High St |  | 80 94 101 |
| 2375 | Boston Ave @ Hillsdale Rd |  | 80 94 101 |
| 2370 | Boston Ave @ Holton St |  | 80 94 101 |
| 2416 | Boston Ave @ Holton St |  | 80 94 |
| 2374 | Boston Ave @ North St |  | 80 94 101 |
| 2412 | Boston Ave @ North St |  | 80 94 |
| 2411 | Boston Ave @ Piggott Rd |  | 80 94 |
| 2376 | Boston Ave @ Winthrop St |  | 80 94 96 |
| 2410 | Boston Ave @ Winthrop St |  | 80 94 96 |
| 45003 | City Hall Mall @ Salem St - Medford City Hall |  | 95 101 354 |
| 50021 | Clippership Dr @ Riverside Towers |  | 94 95 96 101 |
| 2379 | College Ave @ Boston Ave |  | 80 94 96 |
| 2407 | College Ave @ Boston Ave |  | 80 94 96 |
| 6569 | Corporation Way |  | 97 99 106 110 112 |
| 9318 | Corporation Way after bridge |  | 100 108 134 |
| 9045 | Fellsway @ Bradbury Ave |  | 100 108 134 |
| 5267 | Fellsway @ Central Ave |  | 100 |
| 9319 | Fellsway @ Middlesex Ave - Wellington Circle |  | 100 108 134 |
| 5269 | Fellsway @ Myrtle St |  | 100 |
| 5275 | Fellsway @ Myrtle St |  | 100 |
| 5215 | Fellsway @ Riverside Ave |  | 100 108 |
| 9042 | Fellsway @ Riverside Ave |  | 100 108 134 |
| 5270 | Fellsway @ Second St |  | 100 |
| 5274 | Fellsway @ Second St |  | 100 |
| 9043 | Fellsway @ Wellington Circle Shopping Ctr |  | 100 108 134 |
| 8306 | Fellsway W @ Cherry St |  | 100 |
| 8301 | Fellsway W @ Elm St |  | 100 |
| 83111 | Fellsway W @ Fells Ave |  | 100 |
| 8313 | Fellsway W @ Fern Rd |  | 100 |
| 8317 | Fellsway W @ Foss St |  | 100 |
| 8316 | Fellsway W @ Fulton Springs Rd |  | 100 |
| 8304 | Fellsway W @ Fulton St |  | 100 |
| 8314 | Fellsway W @ Fulton St |  | 100 |
| 8307 | Fellsway W @ Grant Ave |  | 100 |
| 8305 | Fellsway W @ Paris St |  | 100 |
| 48304 | Fellsway W @ Park St |  | 100 |
| 8315 | Fellsway W @ Ridgeway Rd - Roosevelt Circle |  | 100 |
| 8303 | Fellsway W @ S Border Rd |  | 100 |
| 5264 | Fellsway W @ Salem St |  | 100 |
| 8311 | Fellsway W @ Salem St |  | 100 |
| 8302 | Fellsway W opp Elm St |  | 100 |
| 15038 | George St @ Burget Ave |  | 96 101 |
| 5034 | George St @ Main St |  | 96 101 |
| 5040 | George St @ Main St |  | 96 101 |
| 5036 | George St @ Marston St |  | 96 101 |
| 5039 | George St @ Wedgemere Rd |  | 96 101 |
| 5037 | George St @ Winthrop St |  | 96 101 |
| 5038 | George St @ Winthrop St |  | 96 101 |
| 6302 | High St @ Allston St |  | 94 95 101 |
| 6317 | High St @ Allston St |  | 94 95 |
| 15002 | High St @ Bradlee Rd |  | 94 95 134 |
| 6316 | High St @ Canal St - W Medford Sq |  | 94 95 |
| 6298 | High St @ Essex St |  | 94 95 101 |
| 16316 | High St @ Harvard Ave |  | 94 95 |
| 6320 | High St @ Hastings Ln |  | 94 95 |
| 5003 | High St @ Hillside Ave |  | 94 95 134 |
| 2367 | High St @ Jerome St |  | 80 95 |
| 16305 | High St @ Johnson Ave |  | 94 95 101 |
| 2368 | High St @ Monument St |  | 80 95 |
| 6301 | High St @ Mystic St |  | 94 95 101 |
| 6318 | High St @ Mystic St |  | 94 95 |
| 2420 | High St @ Mystic Valley Pkwy |  | 80 95 |
| 2419 | High St @ Pitcher Ave |  | 80 95 |
| 5004 | High St @ Powder House Rd |  | 94 95 134 |
| 5005 | High St @ Rural Ave - Winthrop Circle |  | 94 95 134 |
| 6303 | High St @ Warren St - W Medford Sq |  | 94 95 101 |
| 6322 | High St @ Winthrop St - Winthrop Circle |  | 94 95 134 |
| 6299 | High St @ Woburn St |  | 94 95 101 |
| 6324 | High St opp Governors Ave |  | 94 95 134 |
| 6323 | High St opp Powder House Rd |  | 94 95 134 |
| 5087 | Highland Ave @ Blomerth St |  | 99 |
| 50881 | Highland Ave @ E Border Rd |  | 99 |
| 9037 | Highland Ave @ Middlesex Ave |  | 108 |
| 25059 | Highland Ave @ Molyneaux Circle |  | 99 |
| 15060 | Highland Ave @ Sturges St |  | 99 |
| 5088 | Highland Ave @ Tucker St |  | 99 |
| 15061 | Highland Ave @ Waddell St |  | 99 |
| 5299 | Main St @ Albion St |  | 101 |
| 5301 | Main St @ Bow St |  | 101 |
| 5312 | Main St @ Bowen Ave |  | 101 |
| 5300 | Main St @ Dexter St |  | 101 |
| 5307 | Main St @ Dexter St |  | 101 |
| 5032 | Main St @ Emerson St |  | 96 101 |
| 5291 | Main St @ George St |  | 101 |
| 5315 | Main St @ Hancock Ave |  | 101 |
| 5314 | Main St @ Hancock St |  | 101 |
| 5296 | Main St @ Harvard St |  | 101 |
| 5311 | Main St @ Harvard St |  | 101 |
| 5306 | Main St @ Henry St |  | 101 |
| 5031 | Main St @ High St |  | 95 96 101 |
| 5297 | Main St @ Marion St |  | 101 |
| 5310 | Main St @ Mayberry Ave |  | 101 |
| 5298 | Main St @ Medford St |  | 101 |
| 5309 | Main St @ Medford St |  | 101 |
| 5319 | Main St @ Mystic Ave |  | 95 96 101 |
| 5295 | Main St @ Princeton St |  | 101 |
| 5292 | Main St @ Stearns Ave |  | 101 |
| 5290 | Main St @ Summer St |  | 96 101 |
| 5294 | Main St @ Wellesley St |  | 101 |
| 5293 | Main St @ Windsor Rd |  | 101 |
| 5308 | Main St opp Albion St |  | 101 |
| 5316 | Main St opp George St |  | 101 |
| 49158 | Meadow Glen Mall @ Main Entrance |  | 134 |
| 91771 | Medford High School |  | 94 95 101 134 |
| 45002 | Medford Sq @ City Hall Parking lot |  | 94 96 |
| 9038 | Middlesex Ave @ First St |  | 108 134 |
| 9049 | Middlesex Ave @ First St |  | 108 134 |
| 9050 | Middlesex Ave @ Highland Ave - Townline Plaza |  | 108 |
| 9039 | Middlesex Ave @ Third St |  | 108 134 |
| 9048 | Middlesex Ave @ Third St |  | 108 134 |
| 2892 | Mystic Ave @ Billings Ave |  | 95 |
| 2894 | Mystic Ave @ Bonner Ave |  | 95 |
| 2889 | Mystic Ave @ Columbia Rd |  | 95 |
| 2883 | Mystic Ave @ Fulbright St |  | 95 |
| 2893 | Mystic Ave @ Golden Ave |  | 95 |
| 42885 | Mystic Ave @ Hancock St |  | 95 |
| 2887 | Mystic Ave @ James St |  | 95 |
| 12888 | Mystic Ave @ Main St |  | 95 |
| 2886 | Mystic Ave @ Reardon Rd |  | 95 |
| 2891 | Mystic Ave @ Whyte St |  | 95 |
| 2885 | Mystic Ave opp Billings Ave |  | 95 |
| 42883 | Mystic Ave opp Bonner Ave |  | 95 |
| 2896 | Mystic Ave opp Fulbright St |  | 95 |
| 2884 | Mystic Ave opp Harvard St |  | 95 |
| 2890 | Mystic Ave opp Reardon Rd |  | 95 |
| 2895 | Opp 326 Mystic Ave |  | 95 |
| 6307 | Playstead Rd @ Clewley Rd |  | 95 |
| 6308 | Playstead Rd @ Dianne Rd |  | 95 |
| 6304 | Playstead Rd @ Irving St - W Medford Sta |  | 95 |
| 6305 | Playstead Rd @ Madison St |  | 95 |
| 6309 | Playstead Rd @ Osborne Rd |  | 95 |
| 6312 | Playstead Rd @ Roberts Rd |  | 95 |
| 6310 | Playstead Rd @ Winthrop St - W Medford Sq |  | 95 |
| 6313 | Playstead Rd opp Clewley Rd |  | 95 |
| 6315 | Playstead Rd opp Madison St |  | 95 |
| 6311 | Playstead Rd opp Osborne Rd |  | 95 |
| 49040 | Riverside Ave @ Bradbury Ave |  | 108 134 |
| 49096 | Riverside Ave @ Bradbury Ave |  | 108 134 |
| 9168 | Riverside Ave @ Carolina St |  | 134 |
| 9160 | Riverside Ave @ Commercial St |  | 134 |
| 9041 | Riverside Ave @ Fellsway |  | 108 134 |
| 9161 | Riverside Ave @ Fellsway |  | 134 |
| 9162 | Riverside Ave @ Fellsway |  | 134 |
| 9155 | Riverside Ave @ Foster Ct |  | 134 |
| 9159 | Riverside Ave @ Hall St |  | 134 |
| 9167 | Riverside Ave @ Hunewill Ave |  | 134 |
| 9156 | Riverside Ave @ Light Guard Dr |  | 134 |
| 9158 | Riverside Ave @ Locust St |  | 134 |
| 9153 | Riverside Ave @ Marine St |  | 134 |
| 9154 | Riverside Ave @ Maverick St |  | 134 |
| 9040 | Riverside Ave @ Middlesex Ave |  | 108 134 |
| 9047 | Riverside Ave @ Middlesex Ave |  | 108 134 |
| 9170 | Riverside Ave @ Park St |  | 134 |
| 9169 | Riverside Ave @ Pembroke St |  | 134 |
| 9157 | Riverside Ave @ Rockwell Ave |  | 134 |
| 9151 | Riverside Ave @ Saltonstall Building |  | 134 |
| 9163 | Riverside Ave opp Commercial St |  | 134 |
| 9164 | Riverside Ave opp Hall St |  | 134 |
| 5287 | Salem St @ Allen Ct |  | 95 101 |
| 5284 | Salem St @ Almont St |  | 95 101 |
| 5286 | Salem St @ Court St |  | 95 101 |
| 5323 | Salem St @ Dudley St |  | 95 101 |
| 5333 | Salem St @ Fellsway Garage |  | 95 101 |
| 8308 | Salem St @ Fellsway W |  | 101 |
| 5324 | Salem St @ Garfield Ave |  | 95 101 |
| 5282 | Salem St @ Grant Ave |  | 95 101 |
| 5325 | Salem St @ Grant Ave |  | 95 101 |
| 5321 | Salem St @ Hadley Pl |  | 95 101 |
| 5285 | Salem St @ Paris St |  | 95 101 |
| 5322 | Salem St @ Park St |  | 95 101 |
| 5002 | Salem St opp River St |  | 94 95 96 101 134 |
| 52710 | Wellington | place-welln | 97 |
| 52711 | Wellington | place-welln | 100 |
| 52712 | Wellington | place-welln | 99 106 |
| 52713 | Wellington | place-welln | 110 |
| 52714 | Wellington | place-welln | 134 |
| 52715 | Wellington | place-welln | 108 |
| 52716 | Wellington | place-welln | 112 |
| 52720 | Wellington | place-welln | 97 99 100 106 108 110 112 134 |
| 9147 | Winthrop St @ Brooks St - Medford HS |  | 94 95 101 134 |
| 9149 | Winthrop St @ Exeter St |  | 94 95 101 134 |
| 9174 | Winthrop St @ Lawrence Rd |  | 94 95 101 134 |
| 9177 | Winthrop St @ Medford HS |  | 134 |
| 12376 | Winthrop St @ Orchard St |  | 96 |
| 8692 | Winthrop St @ Playstead Rd |  | 134 |
| 9145 | Winthrop St @ Playstead Rd |  | 134 |
| 9150 | Winthrop St @ Suffolk St |  | 94 95 101 134 |
| 9101 | Winthrop St @ Winford Way |  | 134 |
| 9175 | Winthrop St @ Woodside Rd |  | 94 95 101 134 |
| 21411 | Winthrop St opp Orchard St |  | 96 101 |
| 9178 | Winthrop St opp Smith Ln |  | 134 |
| 6961 | Winthrop St opp Winford Way |  | 134 |
