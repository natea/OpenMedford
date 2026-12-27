"""Pack the transit layer files of a town-section city into the data file of its transit page.

Reads the layer files written by layers/boundary.py, shapes.py, bus.py, underground.py and
stopcheck.py, and the town's MassGIS parcel polygons for the faint parcel outline. Writes
<town page folder>/transit/data.js (medford/transit/data.js for Medford). The page itself,
index.html and app.js beside it, is static and reads only that file.

    python3 -m layers.transit_page --city medford

Needs pyshp, Shapely and pyproj for the parcel outline (requirements.txt). No requests.
Coordinates are whole local feet on the city grid, each ring as a start point then steps.
"""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import cities  # noqa: E402

PARCEL_SIMPLIFY_FT = 2.0
FILES = ("boundary.geojson", "service-shapes.json", "bus-routes.json", "rail-depth.json", "stop-check.json",
         "station-boundary.json", "mbta-stations.json")


def delta(points):
    """[x0, y0, dx1, dy1, ...] in whole feet, repeated points dropped."""
    pts = [(round(x), round(y)) for x, y in points]
    out, last = [], None
    for p in pts:
        if p == last:
            continue
        if last is None:
            out += [p[0], p[1]]
        else:
            out += [p[0] - last[0], p[1] - last[1]]
        last = p
    return out


def parcels(city):
    from massgis import common
    t = city.town
    geoms, _ = common.shapes(common.reader(common.members(common.archive(t.parcel_archive), t.parcels)), t.parcels,
                             city.grid)
    ox, oy = city.grid.origin
    rings = []
    for g in geoms:
        g = g.simplify(PARCEL_SIMPLIFY_FT)
        for part in getattr(g, "geoms", [g]):
            ring = delta([(x - ox, y - oy) for x, y in part.exterior.coords[:-1]])
            if len(ring) >= 6:
                rings.append(ring)
    return rings, len(geoms)


def build(city):
    from layers import shapes
    shapes.use(city)
    here = ROOT / city.town.out / "layers"
    files = {name: (here / name).read_bytes() for name in FILES}
    load = {name: json.loads(raw) for name, raw in files.items()}
    ring, _ = shapes.load_boundary(here / "boundary.geojson")
    boundary = [delta(r) for r in (ring if isinstance(ring, shapes.Parts) else [ring])]
    svc, bus, depth = load["service-shapes.json"], load["bus-routes.json"], load["rail-depth.json"]
    grade_of = {s["id"]: s["grade"] for s in depth["shapes"]}
    rail = []
    for route in svc["routes"]:
        rail.append({**route, "shapes": [
            {"id": s["id"], "direction": s["direction"], "length_ft": s["length_ft"], "line": delta(s["line"]),
             "grade": grade_of.get(s["id"])} for s in svc["shapes"] if s["route"] == route["id"]]})
    tests = {p["stop_id"]: p for p in load["station-boundary.json"]["feed_points"]}
    graph = load["mbta-stations.json"]["nodes"]
    stations = []
    for s in svc["stations"]:
        children = [dict(id=k, kind=n["kind"], name=n["name"], platform=n["platform"],
                         inside=tests[k]["inside"], town=tests[k]["town_polygon"], line_m=tests[k]["distance_to_line_m"])
                    for k, n in sorted(graph.items()) if n["parent"] == s["id"] and k in tests]
        t = tests[s["id"]]
        stations.append({**s, "inside": t["inside"], "town": t["town_polygon"], "line_m": t["distance_to_line_m"],
                         "parts": children})
    nodes = [{k: n[k] for k in ("name", "line", "inside", "town_polygon", "distance_to_line_m")}
             for n in load["station-boundary.json"]["massgis_nodes"]]
    routes = []
    for r in bus["routes"]:
        routes.append({k: r[k] for k in ("id", "name", "long_name", "color")} | {"patterns": [
            {k: p[k] for k in ("id", "name", "direction_name", "toward", "typicality", "when", "days", "stops")}
            | {"line": delta(p["line"])} for p in r["patterns"]]})
    t, b = city.town, city.transit.boundary
    parcel_rings, parcel_count = parcels(city)
    check = load["stop-check.json"]
    meta = {
        "title": city.title, "snapshot": t.snapshot, "crs": city.grid.crs, "unit": city.grid.unit,
        "origin": list(city.grid.origin),
        "feed": {**svc["feed"], "service_date": svc["service_date"]},
        "shapes_meaning": svc["meaning"], "bus_meaning": bus["meaning"], "depth_meaning": depth["meaning"],
        "massgis": depth["sources"]["massgis"],
        "boundary": {"publisher": b.publisher, "license": b.license, "url": b.url, "layer": t.boundary.name,
                     "edition": t.boundary.date, "credit": t.boundary_credit,
                     "retrieved": t.boundary_archive.retrieved[:10], "margin_ft": svc["boundary"]["margin_ft"]},
        "parcels": {"title": t.parcel_archive.title, "url": t.parcel_archive.url, "credit": t.parcel_credit,
                    "edition": t.parcels.date, "retrieved": t.parcel_archive.retrieved[:10], "count": parcel_count,
                    "simplify_ft": PARCEL_SIMPLIFY_FT},
        "check": {"stations": {k: (len(v) if isinstance(v, list) else v) for k, v in check["stations"].items()},
                  "bus": {k: (len(v) if isinstance(v, list) else v) for k, v in check["bus_stops"].items()},
                  "v3": check.get("v3_api")},
        "files": {name: {"path": f"{t.out}/layers/{name}", "sha256": sha256(raw).hexdigest()} for name, raw in files.items()},
    }
    return {"meta": meta, "boundary": boundary, "parcels": parcel_rings, "rail": rail, "stations": stations,
            "massgis_nodes": nodes, "bus": routes, "stops": [{**s, "point": [round(v) for v in s["point"]]}
                                                             for s in bus["stops"]]}


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    cities.add_argument(parser)
    city = cities.load(parser.parse_args().city)
    if city.town is None or city.transit is None:
        raise SystemExit(f"City {city.name!r} needs a town section and transit values for this page.")
    data = build(city)
    out = ROOT / Path(city.town.page).parent / "transit" / "data.js"
    out.parent.mkdir(parents=True, exist_ok=True)
    text = ("// Generated by python3 -m layers.transit_page. Edit the layer files, not this file.\n"
            "window.TRANSIT = " + json.dumps(data, separators=(",", ":"), ensure_ascii=False) + ";\n")
    out.write_text(text, encoding="utf-8")
    print(f"{out.relative_to(ROOT)}: {len(text):,} bytes, {len(data['rail'])} rail routes, "
          f"{len(data['stations'])} stations, {len(data['bus'])} bus routes, {len(data['stops'])} bus stops, "
          f"{len(data['parcels']):,} parcel rings")


if __name__ == "__main__":
    cities.check_argv()
    main()
