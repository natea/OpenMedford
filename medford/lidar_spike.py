#!/usr/bin/env python3
"""Stage 5 spike: building heights and roof shapes for one Medford block
from the 2021 USGS 3DEP lidar point cloud.

Block: the street block bounded by Salem Street, Court Street, Tainter
Street and Park Street (the Milton Fuller Roberts school block), taken as
the OpenStreetMap street face that holds SEED_LONLAT.

Reads (never writes):
  sources/medford/lidar/USGS_LPC_MA_CentralEastern_2021_B21_19TCG327698.laz
  sources/medford/buildings/extract/structures_poly_176.shp (MassGIS, EPSG 26986)
  sources/medford/streets/medford-osm-raw.json (OpenStreetMap)
  sources/medford/city-gis/data/structures.geojson (City AxisGIS layer 5)

Writes data/medford/lidar-spike.csv and prints a summary.

Needs laspy 2.7.0 with lazrs 0.8.2, numpy, pyshp, shapely and pyproj.
They live in a virtual environment outside the repository:
  uv venv -p 3.13 ~/.venvs/medford-lidar
  VIRTUAL_ENV=~/.venvs/medford-lidar uv pip install 'laspy[lazrs]==2.7.0' \
      lazrs==0.8.2 numpy==2.5.5 pyshp==3.2.0 shapely==2.2.0 pyproj==3.8.0
Usage: ~/.venvs/medford-lidar/bin/python -I medford/lidar_spike.py
"""
import csv
import json
import math
import sys
import time
from pathlib import Path

import laspy
import numpy as np
import shapefile
import shapely
from pyproj import Transformer
from shapely.geometry import LineString, Point, shape
from shapely.ops import polygonize, unary_union

ROOT = Path(__file__).resolve().parent.parent
TILES = [ROOT / "sources/medford/lidar/USGS_LPC_MA_CentralEastern_2021_B21_19TCG327698.laz"]
MASSGIS = ROOT / "sources/medford/buildings/extract/structures_poly_176"
OSM = ROOT / "sources/medford/streets/medford-osm-raw.json"
CITY = ROOT / "sources/medford/city-gis/data/structures.geojson"
OUT = ROOT / "data/medford/lidar-spike.csv"

SEED_LONLAT = (-71.09933, 42.42155)    # a point inside the chosen block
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


def block_polygon():
    """The OpenStreetMap street face that holds SEED_LONLAT, in EPSG 6348."""
    data = json.loads(OSM.read_text())
    seed = Point(to_utm.transform(*SEED_LONLAT))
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
            return face, names, data
    sys.exit("seed point is not inside any street face")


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
    out = []
    data = json.loads(CITY.read_text())
    for f in data["features"]:
        if not f.get("geometry"):
            continue
        g = reproject(shape(f["geometry"]), to_utm)
        g = shapely.make_valid(g)
        if block.intersects(g):
            out.append((f["properties"], g))
    return out


def massgis_structures(block):
    out = []
    r = shapefile.Reader(str(MASSGIS))
    for sr in r.iterShapeRecords():
        if sr.record["TOWN_ID"] != 176:
            continue
        g = reproject(shape(sr.shape.__geo_interface__), mass_to_utm)
        g = shapely.make_valid(g)
        if block.contains(g.centroid):
            out.append((sr.record.as_dict(), g))
    return out


def read_points(bounds):
    """x, y, z, class, return number for points inside bounds, all tiles."""
    xs, ys, zs, cs, rn = [], [], [], [], []
    headers = []
    for tile in TILES:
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
    return shapely.contains_xy(poly, x, y)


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


def main():
    t0 = time.time()
    block, streets, osm = block_polygon()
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
    print("points in block bbox + 15 m:", len(x))
    classes, counts = np.unique(c, return_counts=True)
    print("classes:", dict(zip(classes.tolist(), counts.tolist())))
    area = (b[2] - b[0]) * (b[3] - b[1])
    print("density, all returns per m2:", round(len(x) / area, 1),
          " first returns per m2:", round(int((rn == 1).sum()) / area, 1))

    # Registration check: building points captured by all outlines at offsets.
    allmass = unary_union([g for _, g in mass])
    bm = c == BUILDING
    bx, by = x[bm], y[bm]
    best = (0, 0, -1)
    for dx in np.arange(-2, 2.01, 0.25):
        for dy in np.arange(-2, 2.01, 0.25):
            n = int(shapely.contains_xy(allmass, bx - dx, by - dy).sum())
            if n > best[2]:
                best = (dx, dy, n)
    n0 = int(shapely.contains_xy(allmass, bx, by).sum())
    print(f"registration: building points inside outlines {n0} at no shift, "
          f"best {best[2]} at shift dx={best[0]:+.2f} dy={best[1]:+.2f} m (not applied)")

    ground = c == GROUND
    nonground = ~np.isin(c, list(NOISE | {GROUND, WATER}))
    notnoise = ~np.isin(c, list(NOISE))

    def measure(g, neighbours):
        """LiDAR metrics for one outline g (EPSG 6348)."""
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
             "height_building_max_m": None, "height_nonground_p90_m": None,
             "height_max_m": None, "roof_shape": "unknown", "roof_slope_median_deg": None}
        if gz is not None and nb >= MIN_ROOF:
            zb = z[bmask]
            m["height_p50_m"] = float(np.percentile(zb, 50)) - gz
            m["height_p90_m"] = float(np.percentile(zb, 90)) - gz
            m["height_p95_m"] = float(np.percentile(zb, 95)) - gz
            m["roof_shape"], m["roof_slope_median_deg"] = roof_shape(x[bmask], y[bmask], zb)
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

    def compare_values(m, oid, oiou, olev, oh, cfid, ctype, ciou, ch, ce):
        hp90, hp95, hbmax, gz = (m["height_p90_m"], m["height_p95_m"],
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
            "diff_bmax_vs_city_m": d(hbmax, chm),
            "diff_ground_vs_city_m": d(gz, (ce - ch) * FT if (ce and ch is not None) else None),
        }

    rows = []
    mass_geoms = [g for _, g in mass]
    for rec, g in mass:
        cen = g.centroid
        clon, clat = utm_to_ll.transform(cen.x, cen.y)
        m = measure(g, [o for o in mass_geoms if o is not g])
        row = {"block": "salem-court-tainter-park", "outline_source": "massgis",
               "outline_id": rec["STRUCT_ID"], "sourcetype": rec["SOURCETYPE"],
               "sourcedate": rec["SOURCEDATE"], "area_m2": g.area,
               "lon": clon, "lat": clat}
        row.update(m)
        row.update(compare(m, g))
        rows.append(row)

    # City outlines (BUILDING, OUT BUILDING) with no MassGIS match: sheds and
    # outlines the City splits where MassGIS has one. Measured on the City
    # outline itself and compared with its own HEIGHT.
    extra = []
    if city:
        for p, g in city:
            if p["TYPE"] not in ("BUILDING", "OUT BUILDING") or not block.contains(g.centroid):
                continue
            if best_match(g, [(None, mg) for mg in mass_geoms])[0]:
                continue
            cen = g.centroid
            clon, clat = utm_to_ll.transform(cen.x, cen.y)
            m = measure(g, mass_geoms)
            row = {"block": "salem-court-tainter-park", "outline_source": "city",
                   "outline_id": f"FID {p['FID']}", "sourcetype": p["TYPE"],
                   "sourcedate": "", "area_m2": g.area, "lon": clon, "lat": clat}
            row.update(m)
            row.update(compare_values(m, "", None, None, None, p["FID"], p["TYPE"], 1.0,
                                      p["HEIGHT"], p["ELEV"]))
            extra.append(row)
    t3 = time.time()

    def fmt(v):
        if isinstance(v, float):
            return round(v, 3)
        return "" if v is None else v
    OUT.parent.mkdir(parents=True, exist_ok=True)
    with OUT.open("w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0]))
        w.writeheader()
        for rw in rows + extra:
            out = {k: fmt(v) for k, v in rw.items()}
            out["lon"], out["lat"] = round(rw["lon"], 6), round(rw["lat"], 6)
            w.writerow(out)

    def stats(rs, key):
        v = np.array([rw[key] for rw in rs if rw[key] is not None and rw["status"] == "ok"])
        if len(v) == 0:
            return "n=0"
        a = np.abs(v)
        return (f"n={len(v)} abs median={np.median(a):.2f} abs p90={np.percentile(a, 90):.2f} "
                f"abs max={a.max():.2f} signed mean={v.mean():+.2f} signed median={np.median(v):+.2f} m")
    ok = sum(rw["status"] == "ok" for rw in rows)
    print(f"MassGIS buildings {len(rows)}, status ok {ok} ({100 * ok / len(rows):.0f}%)")
    print("status counts:", {s: sum(rw['status'] == s for rw in rows) for s in sorted({rw['status'] for rw in rows})})
    print("roof shapes:", {s: sum(rw['roof_shape'] == s for rw in rows) for s in sorted({rw['roof_shape'] for rw in rows})})
    for key in ("diff_p90_vs_osm_levels_m", "diff_p90_vs_osm_height_m", "diff_p90_vs_city_m",
                "diff_p95_vs_city_m", "diff_bmax_vs_city_m", "diff_ground_vs_city_m"):
        print(f"MassGIS outlines, {key}:", stats(rows, key))
    print(f"City-only outlines {len(extra)}:",
          {s: sum(rw['status'] == s for rw in extra) for s in sorted({rw['status'] for rw in extra})})
    for key in ("diff_p90_vs_city_m", "diff_bmax_vs_city_m"):
        print(f"City-only outlines, {key}:", stats(extra, key))
    print(f"time: setup {t1 - t0:.1f} s, read tile {t2 - t1:.1f} s, per-building {t3 - t2:.1f} s, "
          f"total {time.time() - t0:.1f} s")
    print("wrote", OUT.relative_to(ROOT), len(rows) + len(extra), "rows")


if __name__ == "__main__":
    main()
