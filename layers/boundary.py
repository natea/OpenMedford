"""The city boundary the transit layers clip to, cut from a MassGIS town boundary archive,
and a test of each station point against that boundary.

For a city whose profile has a town section. The boundary layer, row, archive digest and edition
come from the profile. Cambridge reads the City GIS file instead and does not use this module.

    python3 -m layers.boundary --city medford

Writes, in the town's layers folder (data/medford/layers for Medford):

- boundary.geojson: the town's MassGIS polygon, every part, as longitude and latitude.
- station-boundary.json: each station, platform and entrance record the schedule feed tags with
  the city, and each MassGIS rapid transit station node near the city, tested against the polygon
  in the publisher's own coordinates (EPSG 26986 metres), with the distance to the line.

Needs pyshp, Shapely and pyproj (requirements.txt). Reads only local files. The boundary is a
cartographic product, not a legal line: the publisher's metadata says so.
"""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import sys
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import cities  # noqa: E402

MASSGIS_URL = "https://s3.us-east-1.amazonaws.com/download.massgis.digital.mass.gov/shapefiles/state/mbta_rapid_transit.zip"
MASSGIS_EDITION = "2025-11"   # as layers/underground.py; this module avoids importing it before --city is read

METRE_TO_US_FOOT = 3937 / 1200
NEAR_M = 1000.0       # MassGIS station nodes this close to the boundary are tested
PLACES = 7            # decimal places of longitude and latitude, about 1 cm


def layers_dir(city):
    """The folder a town-section city writes its layer files to."""
    if city.town is None:
        raise SystemExit(f"City {city.name!r} has no town section in its profile.")
    path = ROOT / city.town.out / "layers"
    path.mkdir(parents=True, exist_ok=True)
    return path


def town_polygons(city):
    """Every town polygon in the boundary layer, in source coordinates, with the town's row."""
    from massgis import common
    import shapely.geometry
    t = city.town
    r = common.reader(common.members(common.archive(t.boundary_archive), t.boundary))
    if len(r) != t.boundary.rows:
        raise SystemExit(f"{t.boundary.name} has {len(r)} rows, the profile says {t.boundary.rows}.")
    rows = r.records()
    geoms = [shapely.geometry.shape(s.__geo_interface__) for s in r.iterShapes()]
    ids = [row["TOWN_ID"] for row in rows]
    if ids.count(t.town_id) != 1:
        raise SystemExit(f"Expected one boundary row for town {t.town_id}, found {ids.count(t.town_id)}.")
    i = ids.index(t.town_id)
    return geoms, rows, i


def geojson(city, geom, row_index):
    """The town polygon as a GeoJSON FeatureCollection in longitude and latitude."""
    from massgis import common
    import shapely
    t = city.town
    lonlat = common.to_grid(geom, t.boundary.crs, "EPSG:4326")
    parts = lonlat.geoms if lonlat.geom_type == "MultiPolygon" else [lonlat]
    coords = [[[[round(x, PLACES), round(y, PLACES)] for x, y in ring.coords]
               for ring in (p.exterior, *p.interiors)] for p in parts]
    return {
        "type": "FeatureCollection",
        "features": [{
            "type": "Feature",
            "properties": {
                "town": city.title, "town_id": t.town_id, "source_row": row_index + 1,
                "layer": t.boundary.name, "edition": t.boundary.date, "url": t.boundary_archive.url,
                "archive_sha256": t.boundary_archive.sha256, "publisher": city.transit.boundary.publisher,
                "credit": t.boundary_credit, "license": city.transit.boundary.license,
                "coordinates": (f"Longitude and latitude reprojected by pyproj from {t.boundary.crs}, rounded to "
                                f"{PLACES} places. Read as WGS84, as the schedule feed is; the difference is about a metre."),
                "parts": len(parts), "area_sq_mi": round(shapely.area(geom) / 1609.347218694 ** 2, 5),
            },
            "geometry": {"type": "MultiPolygon", "coordinates": coords},
        }],
    }


def massgis_nodes(path):
    """MBTA_NODE station rows from the MassGIS rapid transit ZIP, in source metres."""
    from massgis import common
    with ZipFile(path) as z:
        files = {ext: z.read("MBTA_NODE" + ext) for ext in (".shp", ".shx", ".dbf")}
    r = common.reader(files)
    out = []
    for n, (rec, shape) in enumerate(zip(r.records(), r.iterShapes()), 1):
        (x, y), = shape.points
        out.append({"source_row": n, "name": rec["STATION"], "line": rec["LINE"], "route": rec["ROUTE"], "x": x, "y": y})
    return out


def test_points(city, geoms, rows, i, stations_path, massgis_zip):
    """Inside or outside the town polygon, with the distance to its line, for each station point."""
    from massgis import common
    import shapely
    geom = geoms[i]
    line = geom.boundary
    to_src = common.transformer("EPSG:4326", city.town.boundary.crs)

    def where(x, y):
        p = shapely.Point(x, y)
        hit = [rows[k]["TOWN"].title() for k, g in enumerate(geoms) if g.distance(p) < 1e-9 and g.contains(p)]
        d = line.distance(p)
        return {"inside": bool(geom.contains(p)), "distance_to_line_m": round(d, 1),
                "distance_to_line_ft": round(d * METRE_TO_US_FOOT, 1), "town_polygon": hit[0] if hit else None}

    graph = json.loads(stations_path.read_text())
    feed = []
    kinds = {"0": "platform or stop", "1": "station", "2": "entrance"}
    for sid, node in sorted(graph["nodes"].items()):
        if node["kind"] not in kinds or node["lon"] is None:
            continue
        station = node if node["kind"] == "1" else graph["nodes"].get(node["parent"] or "", {})
        if node["kind"] != "1" and station.get("kind") != "1":
            continue  # bus stops without a parent station are checked in stop-check.json
        x, y = to_src.transform(node["lon"], node["lat"])
        feed.append({"stop_id": sid, "kind": kinds[node["kind"]], "name": node["name"],
                     "station": station.get("name"), "platform": node["platform"],
                     "vehicle_type": node["vehicle_type"], "lon": node["lon"], "lat": node["lat"], **where(x, y)})
    nodes = [dict(n, **where(n["x"], n["y"])) for n in massgis_nodes(massgis_zip)
             if line.distance(shapely.Point(n["x"], n["y"])) <= NEAR_M or geom.contains(shapely.Point(n["x"], n["y"]))]
    for n in nodes:
        n["x"], n["y"] = round(n["x"], 1), round(n["y"], 1)
    return {
        "schema_version": 1,
        "layer": "station-boundary",
        "meaning": ("Each station, platform and entrance record of the schedule feed in a station the feed tags "
                    f"with {city.transit.municipality}, and each MassGIS rapid transit station node within "
                    f"{NEAR_M:.0f} m of the town line, tested against the MassGIS town polygon in its own coordinates. "
                    "town_polygon names the MassGIS town polygon that holds the point. The boundary is a cartographic "
                    "product, not a legal line, and a station point is a published reference point, not a survey."),
        "boundary": {"layer": city.town.boundary.name, "town_id": city.town.town_id, "edition": city.town.boundary.date,
                     "archive_sha256": city.town.boundary_archive.sha256, "crs": city.town.boundary.crs},
        "feed": graph["feed"],
        "massgis": {"file": "MBTA_NODE", "url": MASSGIS_URL, "edition": MASSGIS_EDITION,
                    "sha256": sha256(massgis_zip.read_bytes()).hexdigest()},
        "feed_points": feed,
        "massgis_nodes": nodes,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--stations", type=Path, help="mbta-stations.json from layers/mbta.py --graph "
                        "(default: in the layers folder)")
    parser.add_argument("--massgis", type=Path, help="Local mbta_rapid_transit.zip from MassGIS, for the station test")
    cities.add_argument(parser)
    args = parser.parse_args()
    city = cities.load(args.city)
    if city.transit is None:
        raise SystemExit(f"No transit values in the {city.name} profile.")
    out = layers_dir(city)
    geoms, rows, i = town_polygons(city)
    data = geojson(city, geoms[i], i)
    (out / "boundary.geojson").write_text(json.dumps(data, separators=(",", ":")) + "\n", encoding="utf-8")
    props = data["features"][0]["properties"]
    print(f"boundary.geojson: {props['town']} row {props['source_row']}, {props['parts']} parts, {props['area_sq_mi']} sq mi")
    stations = args.stations or out / "mbta-stations.json"
    if not stations.is_file() or not args.massgis:
        print("Station test skipped: give --massgis and write mbta-stations.json first.")
        return
    test = test_points(city, geoms, rows, i, stations, args.massgis)
    (out / "station-boundary.json").write_text(json.dumps(test, indent=1) + "\n", encoding="utf-8")
    for p in test["feed_points"]:
        if p["kind"] == "station":
            print(f"  {p['name']} (feed): {'inside' if p['inside'] else 'outside'}, {p['distance_to_line_m']} m from the line")
    for n in test["massgis_nodes"]:
        print(f"  {n['name']} {n['line']} (MassGIS node): {'inside' if n['inside'] else 'outside, in ' + str(n['town_polygon'])}, "
              f"{n['distance_to_line_m']} m from the line")


if __name__ == "__main__":
    cities.check_argv()
    main()
