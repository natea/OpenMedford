"""Check the drawn stations and bus stops against the published stop list.

The published list is the MBTA schedule feed's stops.txt: every stop record whose municipality
is the city's tag. The drawn lists are the stations in service-shapes.json and the stops in
bus-routes.json, which keep stops inside the boundary file. This script lists the records the
two agree on and every difference, with the reason each one differs and its distance from the
boundary line. An optional MBTA V3 API response saved earlier is compared too.

    python3 -m layers.stopcheck FEED BOUNDARY SHAPES BUS [--v3 stops.json] --city medford [--write out.json]

Standard library only. No requests.
"""
import argparse
from collections import defaultdict
import json
import math
from pathlib import Path
from zipfile import ZipFile

import cities
from layers import shapes
from layers.mbta import records
from layers.shapes import Parts, inside, load_boundary, local


def line_distance(p, ring):
    """Distance in feet from a point to the nearest edge of the boundary."""
    rings = ring if isinstance(ring, Parts) else [ring]
    best = math.inf
    for r in rings:
        for (a, b), (c, d) in zip(r, r[1:]):
            dx, dy = c - a, d - b
            k = max(0.0, min(1.0, ((p[0] - a) * dx + (p[1] - b) * dy) / (dx * dx + dy * dy or 1.0)))
            best = min(best, math.hypot(a + k * dx - p[0], b + k * dy - p[1]))
    return best


def bus_served(archive, routes):
    """Stop ids on the representative trip of each bus route pattern the bus layer reads."""
    patterns = {p["route_pattern_id"]: p for p in records(archive, "route_patterns")
                if p["route_id"] in routes and p["route_pattern_typicality"] in ("1", "2", "3")}
    rep = {p["representative_trip_id"]: pid for pid, p in patterns.items()}
    served = defaultdict(set)
    for row in records(archive, "stop_times"):
        if row["trip_id"] in rep:
            served[row["stop_id"]].add(patterns[rep[row["trip_id"]]]["route_id"])
    return served


def build(feed, boundary, shapes_path, bus_path, v3=None):
    ring, digest = load_boundary(boundary)
    tag = shapes.CITY.transit.municipality
    drawn_shapes = json.loads(shapes_path.read_text())
    drawn_bus = json.loads(bus_path.read_text())
    with ZipFile(feed) as archive:
        stops = {s["stop_id"]: s for s in records(archive, "stops")}
        routes = {r["route_id"] for r in records(archive, "routes")
                  if r["route_type"] == "3" and not r["route_id"].startswith("Shuttle")}
        served = bus_served(archive, routes)

    def where(sid):
        s = stops[sid]
        p = local(float(s["stop_lon"]), float(s["stop_lat"]))
        return {"id": sid, "name": s["stop_name"], "municipality": s.get("municipality") or None,
                "inside_boundary": inside(p, ring), "distance_to_line_ft": round(line_distance(p, ring), 1)}

    # Stations: parent records tagged with the city that serve one of the drawn rail routes.
    tagged_stations = sorted(k for k, s in stops.items() if s.get("location_type") == "1" and s.get("municipality") == tag)
    drawn_stations = sorted(s["id"] for s in drawn_shapes["stations"])
    stations = {
        "published": [where(k) for k in tagged_stations],
        "drawn": drawn_stations,
        "in_both": sorted(set(tagged_stations) & set(drawn_stations)),
        "published_not_drawn": [where(k) for k in sorted(set(tagged_stations) - set(drawn_stations))],
        "drawn_not_published": [where(k) for k in sorted(set(drawn_stations) - set(tagged_stations))],
    }
    # Bus stops: boarding records tagged with the city on a route pattern the bus layer reads.
    drawn_routes = {r["id"] for r in drawn_bus["routes"]}
    published = sorted(k for k, s in stops.items() if s.get("municipality") == tag
                       and s.get("location_type") in ("", "0") and served.get(k, set()) & drawn_routes)
    drawn = sorted(s["id"] for s in drawn_bus["stops"])
    only_pub = [dict(where(k), reason="outside the boundary file" if not where(k)["inside_boundary"] else "not kept")
                for k in sorted(set(published) - set(drawn))]
    only_drawn = [dict(where(k), reason=f"inside the boundary file, tagged {stops[k].get('municipality') or 'with no town'}")
                  for k in sorted(set(drawn) - set(published))]
    bus = {"published": len(published), "drawn": len(drawn), "in_both": len(set(published) & set(drawn)),
           "published_not_drawn": only_pub, "drawn_not_published": only_drawn}
    out = {
        "schema_version": 1,
        "layer": "stop-check",
        "meaning": (f"Drawn stations and bus stops compared with the stop records the schedule feed tags "
                    f"municipality = {tag}. The tag is the publisher's; the boundary is the MassGIS town polygon. "
                    "A difference is listed with its reason and its distance from the boundary line. Neither list is "
                    "a survey or a statement about service on a given day."),
        "feed": drawn_bus["feed"],
        "boundary_sha256": digest,
        "stations": stations,
        "bus_stops": bus,
    }
    if v3:
        api = json.loads(Path(v3).read_text())
        hits = sorted(x["id"] for x in api["data"] if x["attributes"].get("municipality") == tag)
        out["v3_api"] = {"file": Path(v3).name, "records": len(api["data"]), "tagged": hits,
                         "matches_drawn_stations": hits == drawn_stations}
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("feed", type=Path)
    parser.add_argument("boundary", type=Path)
    parser.add_argument("shapes", type=Path, help="service-shapes.json")
    parser.add_argument("bus", type=Path, help="bus-routes.json")
    parser.add_argument("--v3", type=Path, help="Saved MBTA V3 /stops response for the rail routes")
    parser.add_argument("--write", type=Path)
    cities.add_argument(parser)
    args = parser.parse_args()
    shapes.use(cities.load(args.city))
    data = build(args.feed, args.boundary, args.shapes, args.bus, args.v3)
    if args.write:
        args.write.write_text(json.dumps(data, indent=1) + "\n")
    s, b = data["stations"], data["bus_stops"]
    print(f"Stations: {len(s['published'])} published, {len(s['drawn'])} drawn, {len(s['in_both'])} in both")
    print(f"Bus stops: {b['published']} published, {b['drawn']} drawn, {b['in_both']} in both")
    for x in b["published_not_drawn"] + b["drawn_not_published"]:
        print(f"  {x['id']} {x['name']} ({x['municipality']}): {x['reason']}, {x['distance_to_line_ft']} ft from the line")
    if "v3_api" in data:
        print(f"V3 API: {data['v3_api']['tagged']} match drawn stations: {data['v3_api']['matches_drawn_stations']}")


if __name__ == "__main__":
    main()
