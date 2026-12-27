"""Build data/medford/walk/green/canopy.json.gz: tree crowns detected in the 2021 USGS LiDAR.

    ~/.venvs/medford-lidar/bin/python -m medford_walk.canopy            # write the file (minutes)
    python3 -m medford_walk.canopy --check                               # check the committed file

The City tree inventory covers street and park trees the City maintains. Most trees on private lots and
many on residential streets are not in it, so streets without inventory trees look bare in the Walk. The
USGS 3DEP lidar flown over eastern Massachusetts in March 2021 (project MA_CentralEastern_2021_B21, leaf
off) records them: its returns of classes 3 to 5 are vegetation. This builder turns those returns into one
row per detected crown, with the position, height and crown width the returns show.

Method, per 1.5 km USGS tile:
  1. Ground: the mean of class 2 returns in 2 m cells; empty cells (under buildings) are filled from
     their neighbours.
  2. Canopy height: the highest class 3 to 5 return above that ground in each 1 m cell. Cells inside a
     MassGIS structure outline grown by 1 m are cleared, so roofs and overhanging eaves are left out.
     Returns more than 45 m above ground are discarded as noise. Leaf-off returns leave gaps inside a
     crown, so the grid is closed with a 3 by 3 maximum and smoothed with a 3 by 3 mean.
  3. Tree tops: cells at least MIN_H high that are the highest within a window that grows with height
     (2 m radius under 8 m tall, 3 m under 14 m, 4 m under 20 m, 5 m above).
  4. Crown width: along eight directions from each top, the distance to where the canopy falls below
     half the top's height (and at least 2 m), or starts rising again toward a neighbour; the mean of the
     eight, doubled.
  5. Tops outside the Medford outline are dropped. A top with a City inventory tree within its crown
     radius (at most 20 ft) is linked to the nearest such tree by OBJECTID: the Walk draws that tree from
     the City record with its species, not a second time.
  6. A top with fewer than 30 vegetation returns more than 2 m up within 2 m of it is dropped: crowns
     hold hundreds even leaf off, while overhead wires, signal arms, poles and roof edges classed as
     vegetation hold a handful (along High Street in Medford Square they were most of the tops).
  7. Clearance: the distance from each top, and from each City tree, to the nearest MassGIS structure
     outline, so the Walk can keep a drawn crown out of a wall.

Rows: [east, north, height, crown, city, clear] with east and north in tenths of a foot from the Medford
origin (EPSG 2249), height (top above ground), crown (diameter) and clear (to the nearest structure, up to
60 ft) in tenths of a foot, and city the linked OBJECTID or 0. city_clear lists [OBJECTID, clear] for City
trees within 60 ft of a structure. Species and branching are not in the lidar: the Walk draws them as labelled illustration.

Only tiles whose download completed (listed ok in fetch18.log with the size in tiles18.tsv) are read.
Tiles not yet downloaded are named under "missing" and nothing is drawn there.

--check needs only the standard library: it checks the file's header, the row ranges and that the counts
agree. Rebuilding needs laspy, lazrs, numpy, shapely, pyproj and pyshp (see docs/medford/lidar-spike.md).
"""
import argparse
import gzip
import json
import math
import os
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from medford_walk import OUT  # noqa: E402

DEST = OUT / "green" / "canopy.json.gz"
LIDAR = Path(os.environ.get("MEDFORD_LIDAR", ROOT / "sources" / "medford" / "lidar"))
STRUCTURES = ROOT / "sources" / "medford" / "buildings" / "extract" / "structures_poly_176.shp"
TREES = ROOT / "data" / "medford" / "city" / "trees.json.gz"
ORIGIN = (763000, 2978000)
PROJECT = "MA_CentralEastern_2021_B21"
MIN_H = 4.0          # metres: lower tops are shrubs, hedges, cars misclassified or noise
MAX_H = 45.0         # metres above ground: higher vegetation returns are birds or noise
CELL = 1.0           # metres, canopy grid
GCELL = 2.0          # metres, ground grid
LINK_FT = 20.0       # a City tree further than this from a top is never linked to it
FT = 3.28083333      # US survey feet per metre
FIELDS = ["east", "north", "height", "crown", "city", "clear"]
MIN_SUPPORT = 30     # vegetation returns more than 2 m up within 2 m of a top; fewer is a wire or an edge
CLEAR_MAX = 60.0     # ft: clearance is written up to this distance


def tile_list():
    """[(name, expected_bytes, path, complete)] for every tile in tiles18.tsv."""
    ok = set()
    log = LIDAR / "fetch18.log"
    if log.is_file():
        for line in log.read_text().splitlines():
            parts = line.split()
            if len(parts) >= 4 and parts[1] == "ok":
                ok.add((parts[2], int(parts[3])))
    out = []
    for line in (LIDAR / "tiles18.tsv").read_text().splitlines():
        url, size = line.split("\t")[:2]
        name = url.rsplit("/", 1)[1]
        path = LIDAR / name
        done = (name, int(size)) in ok and path.is_file() and path.stat().st_size == int(size)
        out.append((name, int(size), path, done))
    return out


def gps_date(t):
    """Adjusted standard GPS time (seconds minus 1e9) to a UTC date string, leap seconds ignored."""
    return (datetime(1980, 1, 6, tzinfo=timezone.utc) + timedelta(seconds=float(t) + 1e9)).date().isoformat()


def window_max(a, r):
    """Maximum over a (2r+1) square window, edges padded with -inf. Separable, numpy only."""
    import numpy as np
    p = np.pad(a, r, constant_values=-np.inf)
    rows = p[:, : p.shape[1] - 2 * r].copy()
    for k in range(1, 2 * r + 1):
        np.maximum(rows, p[:, k : k + rows.shape[1]], out=rows)
    out = rows[: rows.shape[0] - 2 * r].copy()
    for k in range(1, 2 * r + 1):
        np.maximum(out, rows[k : k + out.shape[0]], out=out)
    return out


def window_mean(a):
    import numpy as np
    p = np.pad(a, 1, mode="edge")
    s = sum(p[i : i + a.shape[0], j : j + a.shape[1]] for i in range(3) for j in range(3))
    return s / 9.0


def fill(grid):
    """Fill NaN cells from the mean of filled neighbours, repeatedly; the rest from the grid median."""
    import numpy as np
    g = grid.copy()
    for _ in range(40):
        holes = np.isnan(g)
        if not holes.any():
            break
        p = np.pad(g, 1, constant_values=np.nan)
        stack = np.stack([p[i : i + g.shape[0], j : j + g.shape[1]] for i in range(3) for j in range(3)])
        with np.errstate(all="ignore"):
            m = np.nanmean(stack, axis=0)
        g[holes] = m[holes]
    if np.isnan(g).any():
        g[np.isnan(g)] = np.nanmedian(g) if np.isfinite(g).any() else 0.0
    return g


def tile_tops(path, structures):
    """(tops [(x_utm, y_utm, h_m, crown_m)], info) for one tile."""
    import laspy
    import numpy as np
    import shapely
    with laspy.open(path) as f:
        h = f.header
        x0, y0 = math.floor(h.mins[0]), math.floor(h.mins[1])
        nx, ny = int(math.ceil(h.maxs[0] - x0)) + 1, int(math.ceil(h.maxs[1] - y0)) + 1
        gsum = np.zeros((ny // 2 + 1, nx // 2 + 1)); gcnt = np.zeros_like(gsum)
        vx, vy, vz = [], [], []
        tmin, tmax, points, veg = math.inf, -math.inf, h.point_count, 0
        for c in f.chunk_iterator(4_000_000):
            cls = np.asarray(c.classification)
            t = np.asarray(c.gps_time)
            if len(t):
                tmin, tmax = min(tmin, float(t.min())), max(tmax, float(t.max()))
            x, y, z = np.asarray(c.x), np.asarray(c.y), np.asarray(c.z)
            g = cls == 2
            gi = ((y[g] - y0) // GCELL).astype(int); gj = ((x[g] - x0) // GCELL).astype(int)
            np.add.at(gsum, (gi, gj), z[g]); np.add.at(gcnt, (gi, gj), 1)
            v = (cls >= 3) & (cls <= 5)
            veg += int(v.sum())
            vx.append(x[v]); vy.append(y[v]); vz.append(z[v])
    with np.errstate(all="ignore"):
        ground = fill(np.where(gcnt > 0, gsum / np.maximum(gcnt, 1), np.nan))
    vx, vy, vz = np.concatenate(vx), np.concatenate(vy), np.concatenate(vz)
    ci = ((vy - y0) // CELL).astype(int); cj = ((vx - x0) // CELL).astype(int)
    hz = vz - ground[np.minimum(ci // 2, ground.shape[0] - 1), np.minimum(cj // 2, ground.shape[1] - 1)]
    keep = (hz > 0.5) & (hz < MAX_H)
    chm = np.full((ny, nx), 0.0)
    np.maximum.at(chm, (ci[keep], cj[keep]), hz[keep])
    # Returns more than 2 m up, per cell: a crown holds many, a wire, sign or roof edge a few.
    cnt = np.zeros((ny, nx))
    up = keep & (hz > 2.0)
    np.add.at(cnt, (ci[up], cj[up]), 1)

    # Clear cells inside structure outlines grown by 1 m.
    box = shapely.box(x0, y0, x0 + nx * CELL, y0 + ny * CELL)
    near = [s for s in structures.query(box, predicate="intersects")]
    for k in near:
        poly = structures.geometries[k].buffer(1.0)
        bx0, by0, bx1, by1 = poly.bounds
        j0, j1 = max(0, int((bx0 - x0) // CELL)), min(nx, int((bx1 - x0) // CELL) + 1)
        i0, i1 = max(0, int((by0 - y0) // CELL)), min(ny, int((by1 - y0) // CELL) + 1)
        if j0 >= j1 or i0 >= i1:
            continue
        jj, ii = np.meshgrid(np.arange(j0, j1), np.arange(i0, i1))
        inside = shapely.contains_xy(poly, x0 + (jj + 0.5) * CELL, y0 + (ii + 0.5) * CELL)
        chm[i0:i1, j0:j1][inside] = 0.0

    smooth = window_mean(window_max(chm, 1))
    smooth[chm == 0] = np.minimum(smooth[chm == 0], window_max(chm, 1)[chm == 0])
    top = np.zeros_like(smooth, dtype=bool)
    for r, lo, hi in ((2, MIN_H, 8.0), (3, 8.0, 14.0), (4, 14.0, 20.0), (5, 20.0, 99.0)):
        band = (smooth >= lo) & (smooth < hi)
        top |= band & (smooth >= window_max(smooth, r))
    ti, tj = np.nonzero(top)
    # One top per plateau: keep the first of tops closer than 2 m.
    order = np.argsort(-smooth[ti, tj], kind="stable")
    ti, tj = ti[order], tj[order]
    taken = np.zeros_like(top)
    tops = []
    raw = window_max(chm, 1)
    for i, j in zip(ti.tolist(), tj.tolist()):
        if taken[max(0, i - 2) : i + 3, max(0, j - 2) : j + 3].any():
            continue
        taken[i, j] = True
        ht = float(raw[i, j])
        floor = max(2.0, 0.5 * ht)
        radii = []
        for di, dj in ((0, 1), (1, 1), (1, 0), (1, -1), (0, -1), (-1, -1), (-1, 0), (-1, 1)):
            step = math.hypot(di, dj) * CELL
            last, d = smooth[i, j], 0.0
            for k in range(1, 13):
                a, b = i + di * k, j + dj * k
                if not (0 <= a < ny and 0 <= b < nx):
                    break
                v = smooth[a, b]
                if v < floor or v > last + 0.6:
                    break
                last, d = min(last, v), k * step
            radii.append(d + 0.5 * CELL)
        crown = 2.0 * max(1.0, sum(radii) / 8.0)
        support = int(cnt[max(0, i - 2) : i + 3, max(0, j - 2) : j + 3].sum())
        tops.append((x0 + (j + 0.5) * CELL, y0 + (i + 0.5) * CELL, ht, crown, support))
    info = {"tile": path.name, "points": int(points), "vegetation_returns": veg,
            "flown": sorted({gps_date(tmin), gps_date(tmax)}) if tmin < math.inf else [],
            "tops": len(tops)}
    return tops, info


def city_trees():
    d = json.loads(gzip.decompress(TREES.read_bytes()))
    F = d["fields"]
    S = d["strings"]
    i, e, n, cn = (F.index(k) for k in ("OBJECTID", "east", "north", "Common_Name"))
    out = []
    for t in d["trees"]:
        name = "" if t[cn] is None else S[t[cn]]
        if name.lower().startswith(("vacant site", "stump")):
            continue
        out.append((t[i], t[e] / 10, t[n] / 10))
    return out, d["outline"]


def inside_ring(x, y, ring):
    """Even-odd test against a flat [x, y, x, y, ...] ring in feet."""
    hit, n = False, len(ring) // 2
    for k in range(n):
        ax, ay = ring[2 * k], ring[2 * k + 1]
        bx, by = ring[2 * ((k + 1) % n)], ring[2 * ((k + 1) % n) + 1]
        if (ay > y) != (by > y) and x < (bx - ax) * (y - ay) / (by - ay) + ax:
            hit = not hit
    return hit


def build(workers=4):
    import numpy as np
    import shapefile
    import shapely
    from concurrent.futures import ProcessPoolExecutor
    from pyproj import Transformer

    tiles = tile_list()
    have = [t for t in tiles if t[3]]
    mass_to_utm = Transformer.from_crs(26986, 6348, always_xy=True)
    utm_to_ft = Transformer.from_crs(6348, 2249, always_xy=True)
    polys = []
    for shp in shapefile.Reader(str(STRUCTURES)).shapes():
        pts = np.asarray(shp.points)
        if len(pts) < 3:
            continue
        ux, uy = mass_to_utm.transform(pts[:, 0], pts[:, 1])
        parts = list(shp.parts) + [len(pts)]
        rings = [list(zip(ux[a:b], uy[a:b])) for a, b in zip(parts[:-1], parts[1:]) if b - a >= 3]
        try:
            g = shapely.make_valid(shapely.Polygon(rings[0], rings[1:]))
        except Exception:
            continue
        if not g.is_empty:
            polys.append(g)
    global _TREE
    _TREE = shapely.STRtree(polys)
    infos, tops = [], []
    with ProcessPoolExecutor(workers, initializer=_init, initargs=(polys,)) as pool:
        for t, info in pool.map(_one, [str(p) for _, _, p, _ in have]):
            tops.extend(t)
            infos.append(info)
    trees, outline = city_trees()
    rings = [outline] if isinstance(outline[0], (int, float)) else outline
    cell = {}
    for oid, x, y in trees:
        cell.setdefault((int(x // 40), int(y // 40)), []).append((oid, x, y))
    # Too few returns around the top: a wire, a sign arm, a roof edge or a pole, not a crown.
    sparse = sum(1 for t in tops if t[4] < MIN_SUPPORT)
    tops = [t for t in tops if t[4] >= MIN_SUPPORT]
    # Clearance: how far each top, and each City tree, stands from the nearest structure outline.
    struct = shapely.STRtree(polys)
    def clearance(ux, uy):
        pts = shapely.points(np.asarray(ux), np.asarray(uy))
        idx, dist = struct.query_nearest(pts, max_distance=CLEAR_MAX / FT, return_distance=True, all_matches=False)
        out = np.full(len(pts), CLEAR_MAX)
        np.minimum.at(out, idx[0], dist * FT)
        return out
    top_clear = clearance([t[0] for t in tops], [t[1] for t in tops])
    rows = []
    xs, ys = utm_to_ft.transform([t[0] for t in tops], [t[1] for t in tops])
    for (_, _, hm, cm, _), fx, fy, cl in zip(tops, xs, ys, top_clear):
        ex, ny_ = fx - ORIGIN[0], fy - ORIGIN[1]
        if not any(inside_ring(ex, ny_, r) for r in rings):
            continue
        reach = min(LINK_FT, 0.5 * cm * FT)
        best, link = reach * reach, 0
        ci, cj = int(ex // 40), int(ny_ // 40)
        for a in (ci - 1, ci, ci + 1):
            for b in (cj - 1, cj, cj + 1):
                for oid, x, y in cell.get((a, b), ()):
                    d = (x - ex) ** 2 + (y - ny_) ** 2
                    if d <= best:
                        best, link = d, oid
        rows.append([round(ex * 10), round(ny_ * 10), round(hm * FT * 10), round(cm * FT * 10), link, round(cl * 10)])
    rows.sort()
    ft_to_utm = Transformer.from_crs(2249, 6348, always_xy=True)
    cux, cuy = ft_to_utm.transform([ORIGIN[0] + x for _, x, _ in trees], [ORIGIN[1] + y for _, _, y in trees])
    city_clear = sorted([oid, round(c * 10)] for (oid, _, _), c in zip(trees, clearance(cux, cuy)) if c < CLEAR_MAX)
    infos.sort(key=lambda i: i["tile"])
    flown = sorted({d for i in infos for d in i["flown"]})
    doc = {
        "title": "Medford tree crowns from the 2021 USGS lidar",
        "credit": "U.S. Geological Survey, 3D Elevation Program lidar point cloud, project " + PROJECT,
        "source": "https://rockyweb.usgs.gov/vdelivery/Datasets/Staged/Elevation/LPC/Projects/"
                  "MA_CentralEastern_2021_B21/MA_CentralEastern_1_2021/LAZ/",
        "license": "USGS 3DEP data are in the public domain",
        "flown": flown,
        "season": "leaf off",
        "crs": "EPSG:2249", "origin": list(ORIGIN), "unit": "0.1 US survey foot",
        "method": (__doc__.split("Method, per 1.5 km USGS tile:")[1].split("Rows:")[0]).strip(),
        "limits": ["Positions are cell centres of a 1 m grid; heights are the highest vegetation return "
                   "above a ground surface interpolated from class 2 returns.",
                   "Leaf-off returns under-record small and thin crowns; a crown is the width the March "
                   "returns show, not its summer spread.",
                   "Neighbouring crowns of similar height can merge into one top; one wide crown can "
                   "split into two.",
                   "Species, branching and leaf colour are not in the lidar."],
        "tiles": infos,
        "missing": [n for n, _, _, done in tiles if not done],
        "fields": FIELDS,
        "counts": {"crowns": len(rows), "linked_to_city": sum(1 for r in rows if r[4]), "dropped_sparse": sparse},
        "rows": rows,
        "city_clear_fields": ["OBJECTID", "clear"],
        "city_clear": city_clear,
    }
    return gzip.compress((json.dumps(doc, separators=(",", ":")) + "\n").encode(), mtime=0)


_TREE = None


def _init(polys):
    global _TREE
    import shapely
    _TREE = shapely.STRtree(polys)


def _one(path):
    return tile_tops(Path(path), _TREE)


def check(path=DEST):
    if not path.is_file():
        raise SystemExit(f"{path} is missing; run medford_walk.canopy in the lidar environment")
    d = json.loads(gzip.decompress(path.read_bytes()))
    if d.get("fields") != FIELDS or d.get("crs") != "EPSG:2249" or d.get("origin") != list(ORIGIN):
        raise SystemExit(f"{path}: header differs from medford_walk.canopy")
    rows = d["rows"]
    if d["counts"]["crowns"] != len(rows) or d["counts"]["linked_to_city"] != sum(1 for r in rows if r[4]):
        raise SystemExit(f"{path}: counts do not match its rows")
    if sum(t["tops"] for t in d["tiles"]) < len(rows):
        raise SystemExit(f"{path}: more rows than tops found in its tiles")
    for r in rows:
        if len(r) != 6 or not (0 <= r[5] <= CLEAR_MAX * 10) or not (MIN_H * FT * 10 - 1 <= r[2] <= MAX_H * FT * 10 + 1) or not (0 < r[3] < 1200):
            raise SystemExit(f"{path}: row out of range {r}")
    if not d["credit"].startswith("U.S. Geological Survey") or not d["flown"]:
        raise SystemExit(f"{path}: credit or flight dates missing")
    names = {t["tile"] for t in d["tiles"]}
    if names & set(d["missing"]):
        raise SystemExit(f"{path}: a tile is listed both read and missing")
    return len(rows), len(d["tiles"]), d["missing"]


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--check", action="store_true", help="check the committed file (standard library)")
    ap.add_argument("--workers", type=int, default=4)
    a = ap.parse_args(argv)
    if a.check:
        n, t, missing = check()
        print(f"canopy: {n} crowns from {t} lidar tiles" + (f"; {len(missing)} tiles missing" if missing else ""))
        return
    data = build(a.workers)
    DEST.parent.mkdir(parents=True, exist_ok=True)
    DEST.write_bytes(data)
    n, t, missing = check()
    print(f"wrote {DEST.relative_to(ROOT)}: {n} crowns from {t} tiles, {len(data)} bytes; missing {missing}")


if __name__ == "__main__":
    main()
