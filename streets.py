"""Rebuild compact street surfaces and navigation from a city's GIS layers. Cambridge by default."""
import argparse
import collections
import gzip
import hashlib
import io
import json
import math
from pathlib import Path
import sys
import urllib.request
import zipfile

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "vendor"))
import cities
if __name__ == "__main__":
    cities.check_argv()
import numpy as np
import shapefile
import shapely as geom
from shapely.geometry import shape

import cities

GRID = 0.1
TILE = 500


def use(city):
    """Point the module at one city. LAYER and SLIM stay keyed by the publisher's layer names."""
    global CITY, ORIGIN, N, BY_NAME, LAYER, SLIM
    CITY = city
    ORIGIN = city.grid.origin
    N = {role: layer.name for role, layer in city.streets.items()}
    BY_NAME = {layer.name: layer for layer in city.streets.values()}
    LAYER = {l.name: (l.date, l.rows, l.sha256) for l in city.streets.values()}
    # Optional geometry-preserving projections of the DBF attributes produced by
    # make_cache.py. Only these archives and the City's full snapshots are accepted.
    SLIM = {l.name: l.slim_sha256 for l in city.streets.values() if l.slim_sha256}


use(cities.load())

PAINT_WIDTH = {"PM-CROSSWALK": .65, "PM-STOPLINE": 1.1, "PM-RAISE-CW": .65,
               "PM-DIRECTIONAL": .4, "PM-LANEMARKER": .38, "PM-YIELD": .4,
               "PM-PARKING": .32, "PM-BUFFER": .4, "PM-BIKE": .35}
POLYGONS = ("roads", "islands", "walks", "parking", "drives", "footpaths", "markings")


def source(folder, name, download):
    path = folder / (name + ".shp.zip")
    if not path.is_file():
        if not download:
            raise FileNotFoundError(f"Missing {path.name}. Use --fetch to download missing City sources.")
        with urllib.request.urlopen(BY_NAME[name].download, timeout=90) as response:
            raw = io.BytesIO(response.read())
    else:
        raw = path
    with zipfile.ZipFile(raw) as z:
        files = {name + ext: z.read(name + ext)
                 for ext in (".cpg", ".dbf", ".prj", ".shp", ".shx")}
    if hashlib.sha256(b"".join(files.values())).hexdigest() not in (LAYER[name][2], SLIM.get(name)):
        raise ValueError(name + " differs from this snapshot. Review its date and provenance.")
    crs = files[name + ".prj"]
    if not all(marker.encode() in crs for marker in cities.prj_markers(BY_NAME[name].crs)):
        raise ValueError("Unexpected CRS for " + name)
    if not path.is_file():
        folder.mkdir(parents=True, exist_ok=True)
        tmp = path.with_suffix(".part")
        with zipfile.ZipFile(tmp, "w") as out:
            for key, data in files.items():
                out.writestr(zipfile.ZipInfo(key), data, compress_type=zipfile.ZIP_DEFLATED)
        tmp.replace(path)
    return path


def read(path, fields, stats):
    name = path.name.split(".")[0]
    with shapefile.Reader(str(path)) as r:
        if len(r) != LAYER[name][1]:
            raise ValueError("Unexpected row count for " + name)
        for record in r.iterRecords(fields=fields):
            try:
                obj = r.shape(record.oid)
            except shapefile.ShapefileException as err:
                if "non-empty" not in str(err):
                    raise
                obj = None
            if not obj or not obj.points:
                stats["empty_shapes"] += 1
                continue
            yield record, obj


def xy(x, y):
    return [round((x - ORIGIN[0]) * 10), round((y - ORIGIN[1]) * 10)]


def lines(s):
    for start, stop in zip(s.parts, [*s.parts[1:], len(s.points)]):
        p = s.points[start:stop]
        if len(p) >= 2:
            yield p


def flatline(points, tolerance=0):
    if tolerance and len(points) > 2:
        points = geom.LineString(points).simplify(tolerance).coords
    out = []
    for p in points:
        point = xy(*p[:2])
        if point != out[-2:]:
            out.extend(point)
    return out


def network(path, stats):
    nodes, rows = {}, []
    # Use matching endpoint coordinates instead of repeated municipal node numbers.
    for rec, s in read(path, ["Street", "MajorRoad"], stats):
        if not rec.Street.strip():
            stats["unnamed_segments"] += 1
            continue
        for points in lines(s):
            line = flatline(points)
            if len(line) < 4:
                raise ValueError("Unexpected collapsed centerline")
            a, b = tuple(line[:2]), tuple(line[-2:])
            rows.append([rec.Street, line, rec.MajorRoad, nodes.setdefault(a, len(nodes) + 1),
                         nodes.setdefault(b, len(nodes) + 1)])
    stats["nodes"] = len(nodes)
    return rows


def polys(g):
    if not g.is_empty:
        if g.geom_type == "Polygon":
            yield g
        elif g.geom_type in {"MultiPolygon", "GeometryCollection"}:
            for child in g.geoms:
                yield from polys(child)


def slices(g):
    # Divide long surfaces recursively so a local view need not triangulate the
    # entire city's connected pavement. Artificial seams must never be stroked.
    xmin, ymin, xmax, ymax = g.bounds
    if max(xmax - xmin, ymax - ymin) <= TILE:
        yield g
        return
    horizontal = xmax - xmin >= ymax - ymin
    a, b = (xmin, xmax) if horizontal else (ymin, ymax)
    mid = round((a + b) / 2)
    boxes = ((xmin - 1, ymin - 1, mid if horizontal else xmax + 1, ymax + 1 if horizontal else mid),
             (mid if horizontal else xmin - 1, ymin - 1 if horizontal else mid, xmax + 1, ymax + 1))
    for box in boxes:
        cut = geom.clip_by_rect(g, *box)
        if not cut.is_valid:
            cut = geom.make_valid(cut)
        for part in polys(cut):
            yield from slices(part)


def rings(g):
    return [[v for p in ring.coords[:-1] for v in xy(*p[:2])]
            for ring in (g.exterior, *g.interiors)]


def add_surface(g, tolerance, target, stats):
    if not g.is_valid:
        stats["source_repairs"] += 1
        g = geom.make_valid(g)
    # Preserve holes (e.g. islands and tree pits). Discard point/line debris.
    for original in polys(g):
        simple = original.simplify(tolerance, preserve_topology=True)
        for s in slices(simple):
            snapped = geom.set_precision(s, GRID)
            for part in polys(snapped):
                if part.area < .2:
                    stats["tiny_pieces"] += 1
                    continue
                if not part.is_valid:
                    raise ValueError("Invalid municipal surface after snapping")
                target.append(rings(part))


def paint(path, stats):
    shapes = []
    # Painted crosswalk stripes and stopping bars are mostly closed outlines.
    # Open features are strokes. The source supplies neither paint color nor width.
    for rec, s in read(path, ["TYPE"], stats):
        kind = rec.TYPE
        width = PAINT_WIDTH.get(kind)
        if not width:
            stats["omitted_types"] += 1
            continue
        for points in lines(s):
            line = geom.LineString(points)
            if line.length < .5 or (kind == "PM-BIKE" and line.length < 8):
                stats["small_strokes"] += 1
                continue
            if line.is_ring and len(points) > 3 and kind not in {"PM-BIKE", "PM-PARKING"}:
                polygon = geom.Polygon(points)
                if polygon.area <= 125:
                    shapes.append(polygon.simplify(.1))
                    continue
            shapes.append(line.simplify(.22).buffer(width / 2, cap_style="flat", join_style="mitre"))
    snapped = geom.set_precision(shapes, GRID)
    if not np.all(geom.is_valid(snapped)):
        raise ValueError("Invalid paint after snapping")
    return [rings(g) for multi in snapped for g in polys(multi) if g.area > .1]


def lawn_pieces(roads, water, stats):
    # The raised ground is a visual filler. Carve the mapped pavement and water
    # from it tile by tile. These pieces do not represent surveyed vegetation.
    def unpack(poly):
        outer, *holes = [np.asarray(r).reshape((-1,2)) / 10 + ORIGIN for r in poly]
        return geom.Polygon(outer, holes)
    footprints = [unpack(poly) for poly in roads]
    for rec, s in read(water, ["TYPE"], stats):
        if rec.TYPE in ("WETAREA", "FWETAREA"):
            stats["omitted_wetlands"] += 1
            continue
        waterbody = shape(s.__geo_interface__)
        if not waterbody.is_valid:
            waterbody = geom.make_valid(waterbody)
        footprints.extend(slices(geom.set_precision(waterbody, GRID)))
    tree = geom.STRtree(footprints)
    xmin, ymin, xmax, ymax = geom.total_bounds(footprints)
    for x in range(math.floor(xmin/TILE)*TILE - 1000, math.ceil(xmax) + 1000, TILE):
        for y in range(math.floor(ymin/TILE)*TILE - 1000, math.ceil(ymax) + 1000, TILE):
            tile = geom.box(x, y, x+TILE, y+TILE)
            cut = [footprints[i] for i in sorted(tree.query(tile))]
            land = geom.difference(tile, geom.union_all(cut, grid_size=GRID), grid_size=GRID) if cut else tile
            for p in polys(land):
                if p.area > .2:
                    yield rings(p)


def compile_data(paths):
    stats = {name: collections.Counter() for name in LAYER}
    street = {k: [] for k in ("paths", *POLYGONS, "curbs", "trees", "lights")}
    name = N["centerlines"]
    street["paths"] = network(paths[name], stats[name])
    name = N["trees"]
    for rec, point in read(paths[name], ["SiteType", "diameter"], stats[name]):
        if rec.SiteType == "Tree":
            street["trees"].append([*xy(*point.points[0]), round(rec.diameter or 0, 1)])
        else:
            stats[name]["excluded_sites"] += 1
    name = N["lights"]
    for rec, point in read(paths[name], ["NumLamps"], stats[name]):
        street["lights"].append(xy(*point.points[0]))
    name = N["curbs"]
    for rec, s in read(paths[name], ["TYPE"], stats[name]):
        for pts in lines(s):
            line = flatline(pts, .26)
            if len(line) >= 4:
                street["curbs"].append(line)
    print("Centerlines, trees, lights and curbs assembled.", flush=True)
    for name, key, tol in [
        (N["roads"], "roads", .28), (N["sidewalks"], "walks", .35),
        (N["parking"], "parking", .6), (N["driveways"], "drives", .45),
        (N["footpaths"], "footpaths", .5),
    ]:
        for rec, s in read(paths[name], ["TYPE"], stats[name]):
            if rec.TYPE == "TREE-WELL":
                stats[name]["excluded_tree_wells"] += 1
                continue
            bucket = "islands" if rec.TYPE == "RD-TRAF-ISLAND" else key
            add_surface(shape(s.__geo_interface__), tol, street[bucket], stats[name])
        print(name, len(street[key]), flush=True)
    name = N["markings"]
    street["markings"] = paint(paths[name], stats[name])
    name = N["water"]
    street["lawns"] = list(lawn_pieces(street["roads"], paths[name], stats[name]))
    return street, stats


def compact(obj):
    return json.dumps(obj, ensure_ascii=False, allow_nan=False, separators=(",", ":")).encode()


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--sources", type=Path, default=ROOT / "sources", help="City input archives (default sources/)")
    p.add_argument("--out", type=Path, default=ROOT / "walk", help="Output directory (default walk/)")
    p.add_argument("--fetch", action="store_true", help="Download missing City GIS archives")
    cities.add_argument(p)
    args = p.parse_args()
    use(cities.load(args.city))
    paths = {k: source(args.sources, k, args.fetch) for k in LAYER}
    data, stats = compile_data(paths)
    raw = compact(data)
    payload = gzip.compress(raw, compresslevel=6, mtime=0)
    counts = {k: len(v) for k, v in data.items()}
    manifest = dict(
        crs=CITY.grid.crs, origin_ft=ORIGIN, xy_units_per_us_survey_foot=10,
        source=CITY.street_publisher.name, retrieved=CITY.street_publisher.retrieved,
        license=CITY.street_publisher.license,
        digest_method="SHA-256 of uncompressed cpg, dbf, prj, shp, shx concatenated in that order",
        layers=[dict(layer=l.name, metadata=l.metadata,
                     download=l.download, city_last_modified=l.date, rows=l.rows,
                     sha256_selected_members=l.sha256, sha256_minimal_fields=l.slim_sha256 or l.sha256,
                     notes=stats[l.name]) for l in CITY.streets.values()],
        counts=counts, json_sha256=hashlib.sha256(raw).hexdigest(), gzip_size=len(payload),
    )
    args.out.mkdir(parents=True, exist_ok=True)
    (args.out / "streets.json.gz").write_bytes(payload)
    (args.out / "street-sources.json").write_text(json.dumps(manifest, indent=2) + "\n")
    print(counts, len(raw), len(payload))
    for name, values in data.items():
        print(name, len(values), len(gzip.compress(compact(values), compresslevel=6, mtime=0)))


if __name__ == "__main__":
    main()
