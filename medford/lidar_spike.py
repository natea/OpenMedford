#!/usr/bin/env python3
"""Stage 5 spike and accuracy gate: building heights and roof shapes for
named Medford blocks from the 2021 USGS 3DEP lidar point cloud.

Spike block (the default run): the street block bounded by Salem Street,
Court Street, Tainter Street and Park Street (the Milton Fuller Roberts
school block), taken as the OpenStreetMap street face that holds its seed
point. Gate blocks (--gate): the five blocks in GATE_BLOCKS, each one or
more street faces named by seed points; see docs/medford/lidar-gate.md.

Reads (never writes):
  sources/medford/lidar/USGS_LPC_MA_CentralEastern_2021_B21_*.laz
    (only the tiles whose extent meets a block's box plus 15 m)
  sources/medford/buildings/extract/structures_poly_176.shp (MassGIS, EPSG 26986)
  sources/medford/streets/medford-osm-raw.json (OpenStreetMap)
  sources/medford/city-gis/data/structures.geojson (City AxisGIS layer 5)

Writes data/medford/lidar-spike.csv (default) or data/medford/lidar-gate.csv
(--gate) and prints a summary. The gate file has three more columns than
the spike file: height_p99_m, diff_p99_vs_city_m and tiles.

Needs laspy 2.7.0 with lazrs 0.8.2, numpy, pyshp, shapely and pyproj.
They live in a virtual environment outside the repository:
  uv venv -p 3.13 ~/.venvs/medford-lidar
  VIRTUAL_ENV=~/.venvs/medford-lidar uv pip install 'laspy[lazrs]==2.7.0' \
      lazrs==0.8.2 numpy==2.5.5 pyshp==3.2.0 shapely==2.2.0 pyproj==3.8.0
Usage: ~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py
       ~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py --gate
       ~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py --revised
       ~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py --gate2

The default and --gate use the spike's original method. --revised (the
spike and gate 1 blocks, print only) and --gate2 (five fresh blocks,
writes data/medford/lidar-gate2.csv) use the revised method: each block's
registration shift is applied to the MassGIS outlines, the published
height is the 99th percentile of building returns, and each tile read must
match its register row.
"""
import csv
import hashlib
import json
import math
import sys
import time
from pathlib import Path

import laspy
import numpy as np
import shapefile
import shapely
import shapely.affinity
from pyproj import Transformer
from shapely.geometry import LineString, Point, shape
from shapely.ops import polygonize, unary_union

ROOT = Path(__file__).resolve().parent.parent
TILE_DIR = ROOT / "sources/medford/lidar"
TILE_GLOB = "USGS_LPC_MA_CentralEastern_2021_B21_*.laz"
MASSGIS = ROOT / "sources/medford/buildings/extract/structures_poly_176"
OSM = ROOT / "sources/medford/streets/medford-osm-raw.json"
CITY = ROOT / "sources/medford/city-gis/data/structures.geojson"
OUT = ROOT / "data/medford/lidar-spike.csv"
OUT_GATE = ROOT / "data/medford/lidar-gate.csv"

# Each block is one or more OpenStreetMap street faces, each named by a
# point inside it (lon, lat).
SPIKE_BLOCK = "salem-court-tainter-park"
BLOCKS = {
    "salem-court-tainter-park": [(-71.09933, 42.42155)],
    # Medford Square commercial core: the three faces between Salem Street
    # and Riverside Avenue from River Street to Clippership Drive, and the
    # face north of High Street and west of Forest Street.
    "medford-square-core": [(-71.10861, 42.41820), (-71.10720, 42.41804),
                            (-71.10588, 42.41797), (-71.10943, 42.41988)],
    "riverside-commercial-hall-blake": [(-71.08914, 42.40973)],   # large flat roofs
    "locust-riverside-freedom": [(-71.09482, 42.40969)],          # built after 2011
    "fulton-fellsview-wagner": [(-71.09968, 42.43034)],           # wooded edge
    "wellington-fellsway-middlesex": [(-71.08119, 42.40744)],     # Wellington
}
BLOCKS.update({
    # Gate 2, chosen before any gate 2 measurement.
    # West Medford Square: the two faces fronting High Street at Harvard
    # Avenue and at Playstead Road.
    "west-medford-square": [(-71.13504, 42.42092), (-71.13214, 42.42164)],
    "mystic-avenue-parkway": [(-71.10434, 42.40977)],             # large flat roofs
    "fulton-fellsway-west-navarro": [(-71.09848, 42.42656)],      # built after 2011
    # Tree-heavy streets off Grove Street, West Medford: three faces.
    "grove-norwich-terrier": [(-71.14307, 42.43346), (-71.14347, 42.43433),
                              (-71.14359, 42.43502)],
    "south-medford-main-marion": [(-71.10957, 42.40308)],         # South Medford
})
GATE_BLOCKS = ["medford-square-core", "riverside-commercial-hall-blake",
               "locust-riverside-freedom", "fulton-fellsview-wagner",
               "wellington-fellsway-middlesex"]
GATE_MEDIAN_M = 0.5     # gate: highest building return against City HEIGHT
GATE_P90_M = 1.0

# Revised method (--revised and --gate2). Tuned on the spike block and the
# five gate 1 blocks only, then frozen before gate 2; see "Frozen rules for
# gate 2" in docs/medford/lidar-gate.md. Do not change these values without
# a new gate.
SHIFT_SEARCH_M = 3.0    # registration search reaches this far each way
SHIFT_STEP_M = 0.25
SHIFT_MAX_M = 2.5       # a best shift longer than this is not trusted
PUBLISHED_STAT = {"flat": "height_p99_m", "pitched": "height_p99_m",
                  "unknown": "height_p99_m"}   # published height by roof class
SHARE_MIN_AREA_M2 = 60.0    # smaller outlines are left out of the usable share
SHARE_MIN_BLOCK = 0.90      # usable share needed in a block (outlines >= 60 m2)
LARGE_FLAT_M2 = 1000.0      # flat roofs this large carry a flag
FLIGHT_END = "20210409"     # last flight day in the Medford tiles read so far
KEEP_POINTS = False     # tuning only: keep each outline's roof heights
REGISTER = ROOT / "data/medford/source-dates.d/lidar.csv"
OUT_GATE2 = ROOT / "data/medford/lidar-gate2.csv"
GATE2_BLOCKS = ["west-medford-square", "mystic-avenue-parkway",
                "fulton-fellsway-west-navarro", "grove-norwich-terrier",
                "south-medford-main-marion"]
STREET_CLASSES = {"primary", "secondary", "tertiary", "residential",
                  "unclassified", "trunk", "living_street",
                  "primary_link", "secondary_link"}
SHRINK_M = 0.5          # outline shrunk by this much before roof statistics
GROUND_RING = (1.0, 5.0)  # ground ring, metres outside the outline
GROUND_RING_WIDE = (1.0, 10.0)
MIN_GROUND = 10         # ground points needed in the ring
MIN_ROOF = 20           # building-class points needed inside the outline
MATCH_IOU = 0.5         # outline overlap needed to call two outlines the same
M_PER_LEVEL = 3.0       # assumed storey height for the OSM level comparison
FT = 1200 / 3937        # US survey foot in metres
NOISE = {7, 18}         # low and high noise
GROUND = 2
BUILDING = 6
WATER = 9

to_utm = Transformer.from_crs(4326, 6348, always_xy=True)
mass_to_utm = Transformer.from_crs(26986, 6348, always_xy=True)
utm_to_ll = Transformer.from_crs(6348, 4326, always_xy=True)


def reproject(geom, tr):
    return shapely.transform(geom, lambda a: np.column_stack(tr.transform(a[:, 0], a[:, 1])))


_cache = {}


def cached(key, make):
    if key not in _cache:
        _cache[key] = make()
    return _cache[key]


def block_polygon(seeds):
    """The union of the OpenStreetMap street faces that hold the seed points,
    in EPSG 6348, with the names of the streets on the faces' edges."""
    data = cached("osm", lambda: json.loads(OSM.read_text()))
    faces, names = [], set()
    for seed_lonlat in seeds:
        face, face_names = street_face(data, seed_lonlat)
        faces.append(face)
        names.update(face_names)
    block = faces[0] if len(faces) == 1 else unary_union(faces)
    return block, sorted(names), data


def street_face(data, seed_lonlat):
    seed = Point(to_utm.transform(*seed_lonlat))
    lines = []
    for e in data["elements"]:
        tags = e.get("tags", {})
        if e["type"] == "way" and tags.get("highway") in STREET_CLASSES:
            pts = [to_utm.transform(p["lon"], p["lat"]) for p in e["geometry"]]
            line = LineString(pts)
            if line.distance(seed) < 1500:
                lines.append((tags.get("name", ""), line))
    for face in polygonize(unary_union([l for _, l in lines])):
        if face.contains(seed):
            edge = face.exterior.buffer(2)
            names = sorted({n for n, l in lines if l.intersection(edge).length > 15})
            return face, names
    sys.exit(f"seed point {seed_lonlat} is not inside any street face")


def osm_buildings(data, block):
    out = []
    for e in data["elements"]:
        tags = e.get("tags", {})
        if e["type"] != "way" or "building" not in tags or "geometry" not in e:
            continue
        pts = [to_utm.transform(p["lon"], p["lat"]) for p in e["geometry"]]
        if len(pts) < 4:
            continue
        g = shapely.make_valid(shapely.Polygon(pts))
        if block.contains(g.centroid):
            out.append((e["id"], tags, g))
    return out


def city_structures(block):
    if not CITY.exists():
        return None

    def load():
        allc = []
        for f in json.loads(CITY.read_text())["features"]:
            if not f.get("geometry"):
                continue
            g = reproject(shape(f["geometry"]), to_utm)
            allc.append((f["properties"], shapely.make_valid(g)))
        return allc
    return [(p, g) for p, g in cached("city", load) if block.intersects(g)]


def massgis_structures(block):
    def load():
        allm = []
        r = shapefile.Reader(str(MASSGIS))
        for sr in r.iterShapeRecords():
            if sr.record["TOWN_ID"] != 176:
                continue
            g = reproject(shape(sr.shape.__geo_interface__), mass_to_utm)
            allm.append((sr.record.as_dict(), shapely.make_valid(g)))
        return allm
    return [(rec, g) for rec, g in cached("massgis", load) if block.contains(g.centroid)]


def tiles_for(bounds):
    """Local tiles whose header extent meets bounds, in file name order."""
    def load():
        ext = []
        for tile in sorted(TILE_DIR.glob(TILE_GLOB)):
            with laspy.open(tile) as f:
                ext.append((tile, f.header.mins, f.header.maxs))
        return ext
    return [t for t, mn, mx in cached("tiles", load)
            if mn[0] <= bounds[2] and mx[0] >= bounds[0]
            and mn[1] <= bounds[3] and mx[1] >= bounds[1]]


def read_points(bounds):
    """x, y, z, class, return number for points inside bounds, all tiles."""
    xs, ys, zs, cs, rn = [], [], [], [], []
    headers = []
    tiles = tiles_for(bounds)
    if not tiles:
        sys.exit(f"no local lidar tile covers {bounds}")
    for tile in tiles:
        with laspy.open(tile) as f:
            h = f.header
            headers.append({
                "tile": tile.name, "points": h.point_count,
                "format": h.point_format.id, "version": str(h.version),
                "mins": list(h.mins), "maxs": list(h.maxs),
                "crs": (h.parse_crs().name if h.parse_crs() else None),
            })
            for chunk in f.chunk_iterator(2_000_000):
                x, y = chunk.x, chunk.y
                m = (x >= bounds[0]) & (x <= bounds[2]) & (y >= bounds[1]) & (y <= bounds[3])
                if m.any():
                    xs.append(np.asarray(x[m])); ys.append(np.asarray(y[m]))
                    zs.append(np.asarray(chunk.z[m]))
                    cs.append(np.asarray(chunk.classification[m]))
                    rn.append(np.asarray(chunk.return_number[m]))
    cat = lambda a: np.concatenate(a) if a else np.array([])
    return cat(xs), cat(ys), cat(zs), cat(cs), cat(rn), headers


def inside(poly, x, y):
    if poly.is_empty or len(x) == 0:
        return np.zeros(len(x), bool)
    # Test only the points in the polygon's box; the answer is the same.
    x0, y0, x1, y1 = poly.bounds
    out = (x >= x0) & (x <= x1) & (y >= y0) & (y <= y1)
    idx = np.flatnonzero(out)
    out[idx] = shapely.contains_xy(poly, x[idx], y[idx])
    return out


def roof_shape(x, y, z):
    """Classify from building-class points: median slope of a 1 m max-z grid.
    flat if median slope < 10 degrees, pitched if >= 20, else unknown."""
    if len(z) < MIN_ROOF:
        return "unknown", None
    ix = np.floor(x - x.min()).astype(int)
    iy = np.floor(y - y.min()).astype(int)
    grid = np.full((ix.max() + 1, iy.max() + 1), np.nan)
    for a, b, c in zip(ix, iy, z):
        if not (grid[a, b] >= c):
            grid[a, b] = c
    gx = (grid[2:, 1:-1] - grid[:-2, 1:-1]) / 2.0
    gy = (grid[1:-1, 2:] - grid[1:-1, :-2]) / 2.0
    s = np.degrees(np.arctan(np.hypot(gx, gy)))
    s = s[np.isfinite(s)]
    if len(s) < 10:
        return "unknown", None
    med = float(np.median(s))
    if med < 10:
        return "flat", med
    if med >= 20:
        return "pitched", med
    return "unknown", med


def best_match(g, candidates):
    best, score = None, 0.0
    for c in candidates:
        cg = c[-1]
        if not g.intersects(cg):
            continue
        iou = g.intersection(cg).area / g.union(cg).area
        if iou > score:
            best, score = c, iou
    return (best, score) if score >= MATCH_IOU else (None, score)


def num(v):
    try:
        return float(str(v).replace("m", "").strip())
    except ValueError:
        return None


def r(v, n=2):
    return "" if v is None else round(v, n)


SPIKE_FIELDS = [
    "block", "outline_source", "outline_id", "sourcetype", "sourcedate", "area_m2",
    "lon", "lat", "points_in_outline", "building_points", "nonground_points",
    "building_share", "ground_navd88_m", "ground_points", "height_p50_m",
    "height_p90_m", "height_p95_m", "height_building_max_m",
    "height_nonground_p90_m", "height_max_m", "roof_shape",
    "roof_slope_median_deg", "status", "flags", "osm_way", "osm_iou",
    "osm_levels", "osm_height_m", "osm_levels_x3_m", "diff_p90_vs_osm_levels_m",
    "diff_p90_vs_osm_height_m", "city_fid", "city_type", "city_iou",
    "city_height_ft", "city_elev_ft", "city_height_m", "diff_p90_vs_city_m",
    "diff_p95_vs_city_m", "diff_bmax_vs_city_m", "diff_ground_vs_city_m"]
GATE_FIELDS = SPIKE_FIELDS + ["height_p99_m", "diff_p99_vs_city_m", "tiles"]


def stats(rs, key):
    v = np.array([rw[key] for rw in rs if rw[key] is not None and rw["status"] == "ok"])
    if len(v) == 0:
        return "n=0"
    a = np.abs(v)
    return (f"n={len(v)} abs median={np.median(a):.2f} abs p90={np.percentile(a, 90):.2f} "
            f"abs max={a.max():.2f} signed mean={v.mean():+.2f} signed median={np.median(v):+.2f} m")


def best_shift(allmass, x, y, c, search):
    """The shift (dx, dy, count) of up to `search` metres each way, in
    SHIFT_STEP_M steps, that puts the most building-class points inside
    allmass, and the count at no shift. The first shift in search order
    wins a tie."""
    bm = c == BUILDING
    near = inside(allmass.buffer(search * 1.5), x[bm], y[bm])
    bx, by = x[bm][near], y[bm][near]
    shapely.prepare(allmass)
    best = (0, 0, -1)
    for dx in np.arange(-search, search + 0.01, SHIFT_STEP_M):
        for dy in np.arange(-search, search + 0.01, SHIFT_STEP_M):
            n = int(shapely.contains_xy(allmass, bx - dx, by - dy).sum())
            if n > best[2]:
                best = (dx, dy, n)
    return best, int(shapely.contains_xy(allmass, bx, by).sum())


def measure_outline(g, neighbours, x, y, z, c, ground=None, nonground=None, notnoise=None):
    """LiDAR metrics for one outline g (EPSG 6348) from the points x, y, z
    with classes c. The points need only cover g and 10 m around it. The
    three masks are worked out from c when not given."""
    if ground is None:
        ground = c == GROUND
        nonground = ~np.isin(c, list(NOISE | {GROUND, WATER}))
        notnoise = ~np.isin(c, list(NOISE))
    others = unary_union(neighbours) if neighbours else shapely.Polygon()
    flags, gz, gn = [], None, 0
    for ring in (GROUND_RING, GROUND_RING_WIDE):
        ringp = g.buffer(ring[1]).difference(g.buffer(ring[0])).difference(others.buffer(0.5))
        gm = ground & inside(ringp, x, y)
        gn = int(gm.sum())
        if gn >= MIN_GROUND:
            gz = float(np.median(z[gm]))
            if ring is GROUND_RING_WIDE:
                flags.append("ground_ring_10m")
            break
    inner = g.buffer(-SHRINK_M)
    if inner.is_empty or inner.area < 4:
        inner = g
        flags.append("not_shrunk_small")
    im = inside(inner, x, y)
    allin = inside(g, x, y)
    bmask = im & (c == BUILDING)
    ngmask = im & nonground
    nb, nng = int(bmask.sum()), int(ngmask.sum())
    m = {"points_in_outline": int(allin.sum()), "building_points": nb,
         "nonground_points": nng, "building_share": nb / nng if nng else None,
         "ground_navd88_m": gz, "ground_points": gn,
         "height_p50_m": None, "height_p90_m": None, "height_p95_m": None,
         "height_p99_m": None,
         "height_building_max_m": None, "height_nonground_p90_m": None,
         "height_max_m": None, "roof_shape": "unknown", "roof_slope_median_deg": None}
    if gz is not None and nb >= MIN_ROOF:
        zb = z[bmask]
        m["height_p50_m"] = float(np.percentile(zb, 50)) - gz
        m["height_p90_m"] = float(np.percentile(zb, 90)) - gz
        m["height_p95_m"] = float(np.percentile(zb, 95)) - gz
        m["height_p99_m"] = float(np.percentile(zb, 99)) - gz
        m["roof_shape"], m["roof_slope_median_deg"] = roof_shape(x[bmask], y[bmask], zb)
        if KEEP_POINTS:
            m["_zb"] = zb - gz
            core = g.buffer(-2.0)
            m["_zcore"] = (z[inside(core, x, y) & (c == BUILDING)] - gz
                           if not core.is_empty else np.array([]))
    if gz is not None and nb:
        m["height_building_max_m"] = float(z[allin & (c == BUILDING)].max()) - gz
    if gz is not None and nng >= MIN_ROOF:
        m["height_nonground_p90_m"] = float(np.percentile(z[ngmask], 90)) - gz
    if gz is not None and (allin & notnoise).any():
        m["height_max_m"] = float(z[allin & notnoise].max()) - gz
    if gz is None:
        status = "no_ground"
    elif nb < MIN_ROOF:
        status = "few_building_points"
    elif m["height_p90_m"] < 2.0:
        status = "below_2m"
    else:
        status = "ok"
    if m["building_share"] is not None and m["building_share"] < 0.8:
        flags.append("nonbuilding_returns_over_20pct")
    if m["height_max_m"] is not None and m["height_building_max_m"] is not None \
            and m["height_max_m"] - m["height_building_max_m"] > 1.0:
        flags.append("nonbuilding_return_above_roof")
    m["status"], m["flags"] = status, ";".join(flags)
    return m


def compare_values(m, oid, oiou, olev, oh, cfid, ctype, ciou, ch, ce):
    hp90, hp95, hp99, hbmax, gz = (m["height_p90_m"], m["height_p95_m"], m["height_p99_m"],
                                   m["height_building_max_m"], m["ground_navd88_m"])
    chm = ch * FT if ch else None
    d = lambda a, b: (a - b) if (a is not None and b is not None) else None
    return {
        "osm_way": oid, "osm_iou": oiou, "osm_levels": olev, "osm_height_m": oh,
        "osm_levels_x3_m": olev * M_PER_LEVEL if olev else None,
        "diff_p90_vs_osm_levels_m": d(hp90, olev * M_PER_LEVEL if olev else None),
        "diff_p90_vs_osm_height_m": d(hp90, oh),
        "city_fid": cfid, "city_type": ctype, "city_iou": ciou,
        "city_height_ft": ch, "city_elev_ft": ce, "city_height_m": chm,
        "diff_p90_vs_city_m": d(hp90, chm),
        "diff_p95_vs_city_m": d(hp95, chm),
        "diff_p99_vs_city_m": d(hp99, chm),
        "diff_bmax_vs_city_m": d(hbmax, chm),
        "diff_ground_vs_city_m": d(gz, (ce - ch) * FT if (ce and ch is not None) else None),
    }


def run_block(block_id, revised=False):
    """Measure one block. Returns (MassGIS rows, City-only rows).
    revised=False is the spike's original method. revised=True applies the
    block's registration shift to the MassGIS outlines before measuring and
    adds the revised fields (see REVISED_FIELDS)."""
    t0 = time.time()
    block, streets, osm = block_polygon(BLOCKS[block_id])
    print("block:", block_id)
    print("block streets:", ", ".join(streets))
    print("block area m2:", round(block.area))
    lon0, lat0, lon1, lat1 = (*utm_to_ll.transform(*block.bounds[:2]),
                              *utm_to_ll.transform(*block.bounds[2:]))
    print(f"block bounds lon/lat: {lon0:.5f} {lat0:.5f} {lon1:.5f} {lat1:.5f}")
    mass = massgis_structures(block)
    osmb = osm_buildings(osm, block)
    city = city_structures(block)
    print("MassGIS structures in block:", len(mass), " OSM buildings:", len(osmb),
          " City outlines touching block:", "absent" if city is None else len(city))

    b = block.buffer(15).bounds
    t1 = time.time()
    x, y, z, c, rn, headers = read_points(b)
    t2 = time.time()
    for h in headers:
        print("tile", json.dumps(h))
    tile_ids = ";".join(h["tile"].rsplit("_", 1)[1].removesuffix(".laz") for h in headers)
    print("points in block bbox + 15 m:", len(x))
    classes, counts = np.unique(c, return_counts=True)
    print("classes:", dict(zip(classes.tolist(), counts.tolist())))
    area = (b[2] - b[0]) * (b[3] - b[1])
    print("density, all returns per m2:", round(len(x) / area, 1),
          " first returns per m2:", round(int((rn == 1).sum()) / area, 1))

    # Registration check: building points captured by all outlines at offsets.
    # Only points within 3 m of an outline can be captured by a shift of up
    # to 2 m each way, so the others are dropped first; counts are unchanged.
    allmass = unary_union([g for _, g in mass])
    search = SHIFT_SEARCH_M if revised else 2.0
    if revised:
        verify_tiles(headers)
    best, n0 = best_shift(allmass, x, y, c, search)
    print(f"registration: building points inside outlines {n0} at no shift, "
          f"best {best[2]} at shift dx={best[0]:+.2f} dy={best[1]:+.2f} m "
          f"({'applied' if revised else 'not applied'})")
    shift = (float(best[0]), float(best[1])) if revised else (0.0, 0.0)
    shift_ok = math.hypot(*shift) <= SHIFT_MAX_M
    if revised and not shift_ok:
        print(f"registration: shift over {SHIFT_MAX_M} m, not trusted; block gets no heights")

    ground = c == GROUND
    nonground = ~np.isin(c, list(NOISE | {GROUND, WATER}))
    notnoise = ~np.isin(c, list(NOISE))

    def measure(g, neighbours):
        return measure_outline(g, neighbours, x, y, z, c, ground, nonground, notnoise)

    def compare(m, g):
        om, oiou = best_match(g, osmb)
        olev = oh = None
        oid = ""
        if om:
            oid, tags = om[0], om[1]
            olev = num(tags.get("building:levels", ""))
            oh = num(tags.get("height", ""))
        cm, ciou = best_match(g, city) if city else (None, 0.0)
        cfid = ctype = ""
        ch = ce = None
        if cm:
            cfid, ctype = cm[0]["FID"], cm[0]["TYPE"]
            ch, ce = cm[0]["HEIGHT"], cm[0]["ELEV"]
        return compare_values(m, oid, oiou if om else None, olev, oh,
                              cfid, ctype, ciou if cm else None, ch, ce)

    rows = []
    # Revised method: measure on the outline moved by the block's shift.
    # Matching to City and OpenStreetMap outlines uses the outline as mapped.
    mass_geoms = [shapely.affinity.translate(g, *shift) if revised else g for _, g in mass]
    for (rec, g), gm in zip(mass, mass_geoms):
        cen = g.centroid
        clon, clat = utm_to_ll.transform(cen.x, cen.y)
        m = measure(gm, [o for o in mass_geoms if o is not gm])
        row = {"block": block_id, "outline_source": "massgis",
               "outline_id": rec["STRUCT_ID"], "sourcetype": rec["SOURCETYPE"],
               "sourcedate": rec["SOURCEDATE"], "area_m2": g.area,
               "lon": clon, "lat": clat, "tiles": tile_ids}
        row.update(m)
        row.update(compare(m, g))
        if revised:
            row.update(revise(row, shift, shift_ok))
        rows.append(row)

    # City outlines (BUILDING, OUT BUILDING) with no MassGIS match: sheds and
    # outlines the City splits where MassGIS has one. Measured on the City
    # outline itself and compared with its own HEIGHT.
    extra = []
    if city:
        for p, g in city:
            if p["TYPE"] not in ("BUILDING", "OUT BUILDING") or not block.contains(g.centroid):
                continue
            if best_match(g, [(None, mg) for _, mg in mass])[0]:
                continue
            cen = g.centroid
            clon, clat = utm_to_ll.transform(cen.x, cen.y)
            m = measure(g, mass_geoms)
            row = {"block": block_id, "outline_source": "city",
                   "outline_id": f"FID {p['FID']}", "sourcetype": p["TYPE"],
                   "sourcedate": "", "area_m2": g.area, "lon": clon, "lat": clat,
                   "tiles": tile_ids}
            row.update(m)
            row.update(compare_values(m, "", None, None, None, p["FID"], p["TYPE"], 1.0,
                                      p["HEIGHT"], p["ELEV"]))
            extra.append(row)
    t3 = time.time()

    ok = sum(rw["status"] == "ok" for rw in rows)
    print(f"MassGIS buildings {len(rows)}, status ok {ok} ({100 * ok / len(rows):.0f}%)")
    print("status counts:", {s: sum(rw['status'] == s for rw in rows) for s in sorted({rw['status'] for rw in rows})})
    print("roof shapes:", {s: sum(rw['roof_shape'] == s for rw in rows) for s in sorted({rw['roof_shape'] for rw in rows})})
    for key in ("diff_p90_vs_osm_levels_m", "diff_p90_vs_osm_height_m", "diff_p90_vs_city_m",
                "diff_p95_vs_city_m", "diff_p99_vs_city_m", "diff_bmax_vs_city_m",
                "diff_ground_vs_city_m"):
        print(f"MassGIS outlines, {key}:", stats(rows, key))
    print(f"City-only outlines {len(extra)}:",
          {s: sum(rw['status'] == s for rw in extra) for s in sorted({rw['status'] for rw in extra})})
    for key in ("diff_p90_vs_city_m", "diff_p99_vs_city_m", "diff_bmax_vs_city_m"):
        print(f"City-only outlines, {key}:", stats(extra, key))
    print(f"time: setup {t1 - t0:.1f} s, read tiles {t2 - t1:.1f} s, per-building {t3 - t2:.1f} s, "
          f"total {time.time() - t0:.1f} s")
    return rows, extra


def verify_tiles(headers):
    """Stop unless every tile read has a register row with the same SHA-256."""
    def load():
        with REGISTER.open(newline="", encoding="utf-8") as fh:
            return {Path(r["local_path"]).name: r["sha256"] for r in csv.DictReader(fh)}
    reg = cached("register", load)
    done = _cache.setdefault("verified", set())
    for h in headers:
        name = h["tile"]
        if name in done:
            continue
        if name not in reg:
            sys.exit(f"STOP: tile {name} has no row in {REGISTER.relative_to(ROOT)}")
        digest = hashlib.sha256()
        with (TILE_DIR / name).open("rb") as fh:
            for part in iter(lambda: fh.read(1 << 22), b""):
                digest.update(part)
        if digest.hexdigest() != reg[name]:
            sys.exit(f"STOP: tile {name} SHA-256 differs from its register row")
        print("tile matches its register row:", name)
        done.add(name)


REVISED_FIELDS = ["shift_dx_m", "shift_dy_m", "shift_trusted", "published_stat",
                  "height_published_m", "city_reference", "diff_published_vs_city_m",
                  "in_usable_share", "revised_flags"]


def revise(row, shift, shift_ok):
    """Revised fields for one MassGIS row."""
    if not shift_ok:
        row["status"] = "registration_untrusted"
    stat = PUBLISHED_STAT[row["roof_shape"]]
    pub = row[stat] if row["status"] == "ok" else None
    chm = row["city_height_m"]
    flags = []
    if chm is None:
        flags.append("no_city_reference")
    if not str(row["sourcedate"]).startswith("2011"):
        flags.append("outline_after_2011")
    if str(row["sourcedate"]) > FLIGHT_END:
        flags.append("outline_after_flight")
    if row["area_m2"] < SHARE_MIN_AREA_M2:
        flags.append("small_outline")
    if row["roof_shape"] == "flat" and row["area_m2"] >= LARGE_FLAT_M2:
        flags.append("large_flat_roof")
    return {"shift_dx_m": shift[0], "shift_dy_m": shift[1],
            "shift_trusted": "yes" if shift_ok else "no",
            "published_stat": stat.removeprefix("height_").removesuffix("_m") if pub is not None else "",
            "height_published_m": pub,
            "city_reference": "matched" if chm is not None else "none",
            "diff_published_vs_city_m": pub - chm if (pub is not None and chm is not None) else None,
            "in_usable_share": "yes" if row["area_m2"] >= SHARE_MIN_AREA_M2 else "no",
            "revised_flags": ";".join(flags)}


def revised_summary(label, rows):
    """Print the revised-rule numbers for a set of MassGIS rows; return the
    absolute differences of published height against City HEIGHT."""
    key = "diff_published_vs_city_m"
    print(f"{label}: published height vs City HEIGHT:", stats(rows, key))
    for shape in ("flat", "pitched", "unknown"):
        print(f"{label}:   roof {shape}:", stats([r for r in rows if r["roof_shape"] == shape], key))
    big = [r for r in rows if r["in_usable_share"] == "yes"]
    small = [r for r in rows if r["in_usable_share"] == "no"]
    okb = sum(r["status"] == "ok" for r in big)
    share = okb / len(big) if big else 0.0
    print(f"{label}:   usable share, outlines >= {SHARE_MIN_AREA_M2:.0f} m2: {okb} of {len(big)} "
          f"({100 * share:.1f}%){'' if share >= SHARE_MIN_BLOCK else '  UNDER ' + str(SHARE_MIN_BLOCK)}; "
          f"smaller outlines: {sum(r['status'] == 'ok' for r in small)} of {len(small)} usable")
    okr = [r for r in rows if r["status"] == "ok"]
    print(f"{label}:   usable with no City reference: {sum(r['city_reference'] == 'none' for r in okr)} of {len(okr)}; "
          f"outline dated after 2011: {sum('outline_after_2011' in r['revised_flags'] for r in okr)}; "
          f"large flat roofs: {sum('large_flat_roof' in r['revised_flags'] for r in okr)}")
    return np.abs([r[key] for r in rows if r[key] is not None and r["status"] == "ok"])


def run_revised(label, block_ids, out=None):
    allrows, allextra = [], []
    for block_id in block_ids:
        rows, extra = run_block(block_id, revised=True)
        revised_summary(block_id, rows)
        allrows += rows
        allextra += extra
        print()
    if out:
        write_csv(out, GATE_FIELDS + REVISED_FIELDS, allrows + allextra)
    v = revised_summary(label, allrows)
    if len(v) == 0:
        print(f"{label}: no compared buildings")
        return
    med, p90 = float(np.median(v)), float(np.percentile(v, 90))
    passed = med <= GATE_MEDIAN_M and p90 <= GATE_P90_M
    print(f"{label}: {'PASS' if passed else 'FAIL'}  n={len(v)}  abs median={med:.3f} m "
          f"(limit {GATE_MEDIAN_M})  abs p90={p90:.3f} m (limit {GATE_P90_M})")


def write_csv(path, fields, rows):
    def fmt(v):
        if isinstance(v, float):
            return round(v, 3)
        return "" if v is None else v
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=fields, extrasaction="ignore")
        w.writeheader()
        for rw in rows:
            out = {k: fmt(v) for k, v in rw.items()}
            out["lon"], out["lat"] = round(rw["lon"], 6), round(rw["lat"], 6)
            w.writerow(out)
    print("wrote", path.relative_to(ROOT), len(rows), "rows")


def gate_verdict(rows):
    """Gate over MassGIS outlines of all gate blocks with status ok and a
    matched City HEIGHT: highest building return minus City HEIGHT."""
    v = np.abs([rw["diff_bmax_vs_city_m"] for rw in rows
                if rw["diff_bmax_vs_city_m"] is not None and rw["status"] == "ok"])
    if len(v) == 0:
        print("GATE: FAIL, no matched buildings")
        return False
    med, p90 = float(np.median(v)), float(np.percentile(v, 90))
    passed = med <= GATE_MEDIAN_M and p90 <= GATE_P90_M
    print(f"GATE: {'PASS' if passed else 'FAIL'}  n={len(v)}  abs median={med:.3f} m "
          f"(limit {GATE_MEDIAN_M})  abs p90={p90:.3f} m (limit {GATE_P90_M})")
    return passed


def main():
    args = sys.argv[1:]
    if args not in ([], ["--gate"], ["--revised"], ["--gate2"]):
        sys.exit("usage: lidar_spike.py [--gate | --revised | --gate2]")
    if args == ["--revised"]:
        # Tuning set under the revised rules. Prints only; these numbers
        # tuned the rules and are not evidence for them.
        run_revised("TUNING SET (not evidence)", [SPIKE_BLOCK] + GATE_BLOCKS)
        return
    if args == ["--gate2"]:
        run_revised("GATE 2", GATE2_BLOCKS, OUT_GATE2)
        return
    t0 = time.time()
    if not args:
        rows, extra = run_block(SPIKE_BLOCK)
        write_csv(OUT, SPIKE_FIELDS, rows + extra)
        return
    allrows, allextra = [], []
    for block_id in GATE_BLOCKS:
        rows, extra = run_block(block_id)
        allrows += rows
        allextra += extra
        print()
    write_csv(OUT_GATE, GATE_FIELDS, allrows + allextra)
    print("all gate blocks, MassGIS outlines:", len(allrows),
          {s: sum(rw['status'] == s for rw in allrows) for s in sorted({rw['status'] for rw in allrows})})
    for key in ("diff_p90_vs_city_m", "diff_p95_vs_city_m", "diff_p99_vs_city_m",
                "diff_bmax_vs_city_m", "diff_ground_vs_city_m"):
        print(f"all gate blocks, MassGIS outlines, {key}:", stats(allrows, key))
    print(f"total time {time.time() - t0:.1f} s")
    gate_verdict(allrows)


if __name__ == "__main__":
    main()
