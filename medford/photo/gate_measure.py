"""Measure street-photo coverage of Medford for the photo-facades gate (tasks 1.3 and 1.4).

    .venv/bin/python -I medford/photo/gate_measure.py --mapillary RAW.json --kartaview RAW.json [--out SUMMARY.json]
    .venv/bin/python -I medford/photo/gate_measure.py --mapillary RAW.json --kartaview RAW.json --check docs/medford/photo-facades-gate.json

Reads only saved API responses (written by fetch_mapillary.py and fetch_kartaview.py) and files
already in the repository. Makes no network request. Needs pyproj (requirements.txt) to put photo
positions on the Medford grid; everything else is the standard library.

Inputs from the repository:
  data/medford/osm/streets.json.gz      OSM street centrelines (EPSG 2249, tenths of a US survey foot)
  data/medford/osm/boundary.json.gz     OSM relation 1931997, the Medford boundary
  data/medford/walk/tiles/*.json.gz     MassGIS structure outlines (key "b"), same grid

Definitions (stated in docs/medford/photo-facades-gate.md):

Street length (1.3). Each street way is cut into pieces of at most PIECE_M metres. A piece counts
when its midpoint lies inside the Medford boundary. A piece is covered when a photo lies within
COVER_M metres of its midpoint. "Public streets" are the streets layer without highway=service,
track, construction, proposed and raceway. Year: a piece is covered in year Y when a photo taken in
Y lies within COVER_M.

Street-facing edge (1.4). An edge of a structure's outer ring, at least MIN_EDGE_M long. From its
midpoint, three rays go outward (along the outward normal and RAY_SPREAD_DEG either side). The edge
is street-facing when any ray meets a public street centreline within RAY_M metres before it meets
the outline of any structure (including its own).

Faces (1.4). A photo faces an edge when (a) it lies within FACE_M metres of the edge segment,
(b) it stands on the outward side of the edge, (c) for a non-panorama, the edge's angular span as
seen from the photo overlaps the camera's view, taken as compass angle +/- HALF_FOV_DEG, and
(d) the sight line from the photo to the nearest point of the edge crosses no structure outline.
A panorama (Mapillary is_pano or camera_type equirectangular/spherical; KartaView projection
SPHERE) passes (c) for every edge. Counts are also given without (d).

Strict faces. As above, and also (e) the line from the photo to the edge midpoint is within
HALF_FOV_DEG of the compass angle (not just some part of the edge), and (f) that line meets the
edge at most MAX_OBLIQUE_DEG away from the edge's outward normal, so the front is seen from in
front rather than along the street. Panoramas pass (e) but not (f) automatically.
"""
import argparse
import datetime
import glob
import gzip
import json
import math
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
FT_PER_M = 1 / 0.3048006096  # US survey foot
U_PER_M = FT_PER_M * 10      # grid units (tenths of a US survey foot) per metre
ORIGIN = (763000, 2978000)

PIECE_M = 10.0
COVER_M = 25.0
MIN_EDGE_M = 3.0
RAY_M = 50.0
RAY_SPREAD_DEG = 25.0
FACE_M = 40.0
HALF_FOV_DEG = 45.0
MAX_OBLIQUE_DEG = 60.0
DATED_BEFORE = 2019
NON_PUBLIC = {"service", "track", "construction", "proposed", "raceway"}


def read_gz(rel):
    return json.load(gzip.open(ROOT / rel))


def pairs(flat):
    return [(flat[i], flat[i + 1]) for i in range(0, len(flat), 2)]


def inside(x, y, ring):
    c = False
    for i in range(len(ring)):
        x1, y1 = ring[i - 1]
        x2, y2 = ring[i]
        if (y1 > y) != (y2 > y) and x < (x2 - x1) * (y - y1) / (y2 - y1) + x1:
            c = not c
    return c


class Grid:
    """Bucket items by cell for nearby lookups."""

    def __init__(self, size):
        self.size = size
        self.cells = defaultdict(list)

    def key(self, x, y):
        return (math.floor(x / self.size), math.floor(y / self.size))

    def add_point(self, x, y, item):
        self.cells[self.key(x, y)].append(item)

    def add_segment(self, a, b, item):
        (x0, y0), (x1, y1) = a, b
        i0, j0 = self.key(min(x0, x1), min(y0, y1))
        i1, j1 = self.key(max(x0, x1), max(y0, y1))
        for i in range(i0, i1 + 1):
            for j in range(j0, j1 + 1):
                self.cells[(i, j)].append(item)

    def near(self, x, y, r):
        i0, j0 = self.key(x - r, y - r)
        i1, j1 = self.key(x + r, y + r)
        for i in range(i0, i1 + 1):
            for j in range(j0, j1 + 1):
                yield from self.cells.get((i, j), ())

    def along(self, a, b):
        """Items in cells the box of segment ab touches (a superset of cells it crosses)."""
        (x0, y0), (x1, y1) = a, b
        i0, j0 = self.key(min(x0, x1), min(y0, y1))
        i1, j1 = self.key(max(x0, x1), max(y0, y1))
        seen = set()
        for i in range(i0, i1 + 1):
            for j in range(j0, j1 + 1):
                for it in self.cells.get((i, j), ()):
                    if id(it) not in seen:
                        seen.add(id(it))
                        yield it


def seg_hit(p, r, a, b):
    """Parameter t in [0, 1] along p + t*r where it meets segment ab, or None."""
    sx, sy = b[0] - a[0], b[1] - a[1]
    den = r[0] * sy - r[1] * sx
    if den == 0:
        return None
    qx, qy = a[0] - p[0], a[1] - p[1]
    t = (qx * sy - qy * sx) / den
    u = (qx * r[1] - qy * r[0]) / den
    if 0 <= t <= 1 and 0 <= u <= 1:
        return t
    return None


def point_seg(px, py, a, b):
    """Nearest point on ab to p and its distance."""
    ax, ay = a
    dx, dy = b[0] - ax, b[1] - ay
    L2 = dx * dx + dy * dy
    t = 0.0 if L2 == 0 else max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / L2))
    nx, ny = ax + t * dx, ay + t * dy
    return (nx, ny), math.hypot(px - nx, py - ny)


def bearing(dx, dy):
    """Compass bearing in degrees (0 north, 90 east) of a grid vector (x east, y north)."""
    return math.degrees(math.atan2(dx, dy)) % 360


def angdiff(a, b):
    return (a - b + 180) % 360 - 180


# ---------- inputs ----------

def load_boundary():
    f = read_gz("data/medford/osm/boundary.json.gz")["features"][0]
    return [pairs(r) for r in f["g"]]


def in_medford(x, y, rings):
    return inside(x, y, rings[0]) and not any(inside(x, y, h) for h in rings[1:])


def load_streets():
    out = []
    for f in read_gz("data/medford/osm/streets.json.gz")["features"]:
        hw = f["tags"].get("highway")
        for flat in f["g"]:
            out.append((f["id"], hw, hw not in NON_PUBLIC, pairs(flat)))
    return out


def load_structures():
    out = []
    for path in sorted(glob.glob(str(ROOT / "data/medford/walk/tiles/*.json.gz"))):
        for b in json.load(gzip.open(path))["b"]:
            rings = [pairs(poly[0]) for poly in b[5]]  # outer ring of each part
            out.append((b[0], b[1], rings))
    out.sort(key=lambda s: s[0])
    return out


def projector():
    from pyproj import Transformer
    t = Transformer.from_crs("EPSG:4326", "EPSG:2249", always_xy=True)

    def proj(lons, lats):
        xs, ys = t.transform(lons, lats)
        return [((x - ORIGIN[0]) * 10, (y - ORIGIN[1]) * 10) for x, y in zip(xs, ys)]
    return proj


def load_mapillary(path, proj):
    doc = json.load(open(path))
    seen = {}
    for resp in doc["responses"]:
        for d in resp["data"]:
            seen.setdefault(d["id"], d)
    ids = sorted(seen)
    lons, lats, angles, raw = [], [], [], []
    for i in ids:
        d = seen[i]
        g = d.get("computed_geometry") or d["geometry"]
        ang = d.get("computed_compass_angle")
        if ang is None:
            ang = d.get("compass_angle")
        lons.append(g["coordinates"][0])
        lats.append(g["coordinates"][1])
        angles.append(ang)
        raw.append(d)
    xy = proj(lons, lats)
    photos = []
    for i, d, (x, y), ang in zip(ids, raw, xy, angles):
        year = datetime.datetime.fromtimestamp(d["captured_at"] / 1000, datetime.UTC).year
        pano = bool(d.get("is_pano")) or d.get("camera_type") in ("equirectangular", "spherical")
        photos.append({"id": i, "x": x, "y": y, "angle": ang, "year": year, "pano": pano,
                       "seq": d.get("sequence"), "t": d["captured_at"]})
    meta = {"responses": len(doc["responses"]), "capped_unsplit": sum(1 for r in doc["responses"] if r["capped"] and not r["split"]),
            "stopped": doc.get("stopped"), "errors": len(doc.get("errors", [])),
            "started_utc": doc.get("started_utc"), "finished_utc": doc.get("finished_utc")}
    return photos, meta


def load_kartaview(path, proj):
    doc = json.load(open(path))
    seen = {}
    for p in doc["points"]:
        for d in p["photos"]:
            seen.setdefault(str(d["id"]), d)
    ids = sorted(seen, key=int)
    xy = proj([float(seen[i]["lng"]) for i in ids], [float(seen[i]["lat"]) for i in ids])
    photos = []
    for i, (x, y) in zip(ids, xy):
        d = seen[i]
        h = d.get("heading")
        photos.append({"id": i, "x": x, "y": y, "angle": None if h in (None, "") else float(h),
                       "year": int(d["shotDate"][:4]), "pano": d.get("projection") == "SPHERE",
                       "seq": d.get("sequenceId")})
    meta = {"points": len(doc["points"]), "points_more_left": sum(1 for p in doc["points"] if p["more_left"]),
            "spacing_m": doc["spacing_m"], "radius_m": doc["radius_m"],
            "api_codes": dict(Counter(str(c) for p in doc["points"] for c in p["api_codes"])),
            "retrieved_utc": doc.get("retrieved_utc")}
    return photos, meta


# ---------- 1.3 street length ----------

def street_pieces(streets, boundary):
    step = PIECE_M * U_PER_M
    pieces = []  # (x, y, length_m, public)
    for _id, _hw, public, pts in streets:
        for a, b in zip(pts, pts[1:]):
            L = math.hypot(b[0] - a[0], b[1] - a[1])
            if L == 0:
                continue
            n = max(1, math.ceil(L / step))
            for k in range(n):
                t = (k + 0.5) / n
                x, y = a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])
                if in_medford(x, y, boundary):
                    pieces.append((x, y, L / n / U_PER_M, public))
    return pieces


def street_coverage(pieces, photos):
    r = COVER_M * U_PER_M
    g = Grid(r)
    for p in photos:
        g.add_point(p["x"], p["y"], p)
    out = {}
    for label, sel in (("public", lambda pc: pc[3]), ("all", lambda pc: True)):
        total = covered = 0.0
        by_year = Counter()
        newest = Counter()
        for pc in pieces:
            if not sel(pc):
                continue
            total += pc[2]
            years = {p["year"] for p in g.near(pc[0], pc[1], r) if math.hypot(p["x"] - pc[0], p["y"] - pc[1]) <= r}
            if years:
                covered += pc[2]
                newest[max(years)] += pc[2]
                for y in years:
                    by_year[y] += pc[2]
        out[label] = {
            "length_km": round(total / 1000, 2), "covered_km": round(covered / 1000, 2),
            "share": round(covered / total, 3) if total else None,
            "share_by_capture_year": {str(y): round(v / total, 3) for y, v in sorted(by_year.items())},
            "share_by_newest_year": {str(y): round(v / total, 3) for y, v in sorted(newest.items())},
            "share_newest_2019_or_later": round(sum(v for y, v in newest.items() if y >= DATED_BEFORE) / total, 3) if total else None,
        }
    return out


# ---------- 1.4 street-facing edges ----------

def ring_area2(ring):
    return sum(ring[i - 1][0] * ring[i][1] - ring[i][0] * ring[i - 1][1] for i in range(len(ring)))


def structure_edges(structures):
    """Every outer-ring edge, with outward unit normal; plus a grid of all structure segments."""
    seg_grid = Grid(20 * U_PER_M)
    edges = []
    for row, sid, rings in structures:
        for ring in rings:
            if len(ring) > 1 and ring[0] == ring[-1]:
                ring = ring[:-1]
            if len(ring) < 3:
                continue
            ccw = ring_area2(ring) > 0
            for i in range(len(ring)):
                a, b = ring[i], ring[(i + 1) % len(ring)]
                seg = (a, b, row)
                seg_grid.add_segment(a, b, seg)
                dx, dy = b[0] - a[0], b[1] - a[1]
                L = math.hypot(dx, dy)
                if L / U_PER_M < MIN_EDGE_M:
                    continue
                # outward normal: right of travel for a counter-clockwise ring
                nx, ny = (dy / L, -dx / L) if ccw else (-dy / L, dx / L)
                edges.append({"row": row, "a": a, "b": b, "n": (nx, ny), "len_m": L / U_PER_M})
    return edges, seg_grid


def street_facing(edges, seg_grid, streets):
    st_grid = Grid(20 * U_PER_M)
    for _id, _hw, public, pts in streets:
        if not public:
            continue
        for a, b in zip(pts, pts[1:]):
            st_grid.add_segment(a, b, (a, b))
    R = RAY_M * U_PER_M
    eps = 0.05 * U_PER_M
    out = []
    for e in edges:
        mx, my = (e["a"][0] + e["b"][0]) / 2, (e["a"][1] + e["b"][1]) / 2
        nx, ny = e["n"]
        hit = False
        for d in (0.0, RAY_SPREAD_DEG, -RAY_SPREAD_DEG):
            c, s = math.cos(math.radians(d)), math.sin(math.radians(d))
            rx, ry = (nx * c - ny * s) * R, (nx * s + ny * c) * R
            p = (mx + nx * eps, my + ny * eps)
            q = (p[0] + rx, p[1] + ry)
            t_street = min((t for a, b in st_grid.along(p, q) if (t := seg_hit(p, (rx, ry), a, b)) is not None), default=None)
            if t_street is None:
                continue
            t_struct = min((t for a, b, _r in seg_grid.along(p, q) if (t := seg_hit(p, (rx, ry), a, b)) is not None), default=None)
            if t_struct is None or t_street < t_struct:
                hit = True
                break
        if hit:
            out.append(e)
    return out


def faces(e, p, seg_grid, occlusion, strict=False):
    (nx, ny) = e["n"]
    a, b = e["a"], e["b"]
    near, dist = point_seg(p["x"], p["y"], a, b)
    if dist > FACE_M * U_PER_M:
        return False
    mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
    if (p["x"] - mx) * nx + (p["y"] - my) * ny <= 0:
        return False
    if strict:
        to_mid = bearing(mx - p["x"], my - p["y"])
        if not p["pano"] and (p["angle"] is None or abs(angdiff(to_mid, p["angle"])) > HALF_FOV_DEG):
            return False
        # angle between the line of sight (photo to midpoint, reversed) and the outward normal
        if abs(angdiff(bearing(p["x"] - mx, p["y"] - my), bearing(nx, ny))) > MAX_OBLIQUE_DEG:
            return False
    if not p["pano"]:
        if p["angle"] is None:
            return False
        ba = bearing(a[0] - p["x"], a[1] - p["y"])
        bb = bearing(b[0] - p["x"], b[1] - p["y"])
        span = angdiff(bb, ba)
        lo = ba if span >= 0 else bb
        width = abs(span)
        # does [lo, lo+width] overlap [angle-H, angle+H]?
        off = angdiff(p["angle"], lo)
        if not (-HALF_FOV_DEG <= off <= width + HALF_FOV_DEG):
            return False
    if occlusion:
        # sight line to a point just in front of the nearest point of the edge
        tx, ty = near[0] + nx * 0.1 * U_PER_M, near[1] + ny * 0.1 * U_PER_M
        src = (p["x"], p["y"])
        r = (tx - src[0], ty - src[1])
        for sa, sb, _row in seg_grid.along(src, (tx, ty)):
            if seg_hit(src, r, sa, sb) is not None:
                return False
    return True


def faced(street_edges, photos, seg_grid, n_structures, variants=((True, False), (False, False), (True, True))):
    R = FACE_M * U_PER_M
    g = Grid(R)
    for p in photos:
        g.add_point(p["x"], p["y"], p)
    res = {}
    for occl, strict in variants:
        rows, rows_recent, rows_two = set(), set(), set()
        edges_faced = 0
        year_newest = Counter()
        for e in street_edges:
            mx, my = (e["a"][0] + e["b"][0]) / 2, (e["a"][1] + e["b"][1]) / 2
            reach = R + e["len_m"] * U_PER_M / 2
            cands = [p for p in g.near(mx, my, reach) if faces(e, p, seg_grid, occl, strict)]
            if not cands:
                continue
            edges_faced += 1
            rows.add(e["row"])
            newest = max(p["year"] for p in cands)
            year_newest[newest] += 1
            if newest >= DATED_BEFORE:
                rows_recent.add(e["row"])
            if len(cands) >= 2:
                rows_two.add(e["row"])
        key = ("strict_" if strict else "") + ("with_occlusion" if occl else "without_occlusion")
        res[key] = {
            "structures_faced": len(rows),
            "share_of_all_structures": round(len(rows) / n_structures, 3),
            "structures_faced_newest_2019_or_later": len(rows_recent),
            "structures_with_an_edge_faced_by_two_or_more_photos": len(rows_two),
            "street_facing_edges_faced": edges_faced,
            "edges_by_newest_photo_year": {str(y): v for y, v in sorted(year_newest.items())},
        }
    return res


def main(argv=None):
    ap = argparse.ArgumentParser()
    ap.add_argument("--mapillary", required=True)
    ap.add_argument("--kartaview", required=True)
    ap.add_argument("--out", help="write the summary here")
    ap.add_argument("--check", help="fail unless the summary equals this committed file")
    a = ap.parse_args(argv)
    proj = projector()
    boundary = load_boundary()
    streets = load_streets()
    structures = load_structures()
    mly, mly_meta = load_mapillary(a.mapillary, proj)
    kv, kv_meta = load_kartaview(a.kartaview, proj)

    def summarize(photos):
        inside_m = [p for p in photos if in_medford(p["x"], p["y"], boundary)]
        return {"photos_distinct": len(photos), "photos_inside_boundary": len(inside_m),
                "sequences_inside_boundary": len({p["seq"] for p in inside_m}),
                "panoramas_inside_boundary": sum(p["pano"] for p in inside_m),
                "no_angle_inside_boundary": sum(1 for p in inside_m if p["angle"] is None and not p["pano"]),
                "photos_by_year_inside_boundary": {str(y): c for y, c in sorted(Counter(p["year"] for p in inside_m).items())}}

    pieces = street_pieces(streets, boundary)
    edges, seg_grid = structure_edges(structures)
    sf = street_facing(edges, seg_grid, streets)
    sf_rows = {e["row"] for e in sf}
    out = {
        "parameters": {"piece_m": PIECE_M, "cover_m": COVER_M, "min_edge_m": MIN_EDGE_M, "ray_m": RAY_M,
                       "ray_spread_deg": RAY_SPREAD_DEG, "face_m": FACE_M, "half_fov_deg": HALF_FOV_DEG, "max_oblique_deg": MAX_OBLIQUE_DEG,
                       "dated_before": DATED_BEFORE, "non_public_highway": sorted(NON_PUBLIC)},
        "structures": {"count": len(structures), "edges_min_length": len(edges),
                       "street_facing_edges": len(sf), "structures_with_street_facing_edge": len(sf_rows)},
        "mapillary": {"fetch": mly_meta, **summarize(mly), "streets": street_coverage(pieces, mly),
                      "faced": faced(sf, mly, seg_grid, len(structures))},
        "kartaview": {"fetch": kv_meta, **summarize(kv), "streets": street_coverage(pieces, kv),
                      "faced": faced(sf, kv, seg_grid, len(structures))},
    }
    # Diagnostic: in each sequence, compare the bearing from one non-panorama photo to the next
    # (at least 3 m on) with the first photo's compass angle. Small differences confirm that the
    # compass convention and the projection agree, and show which way cameras point.
    seqs = defaultdict(list)
    for p in mly:
        if not p["pano"]:
            seqs[p["seq"]].append(p)
    diffs = []
    for ps in seqs.values():
        ps.sort(key=lambda p: (p["t"], p["id"]))
        for p, q in zip(ps, ps[1:]):
            if math.hypot(q["x"] - p["x"], q["y"] - p["y"]) >= 3 * U_PER_M:
                diffs.append(abs(angdiff(bearing(q["x"] - p["x"], q["y"] - p["y"]), p["angle"])))
    diffs.sort()
    out["mapillary"]["travel_vs_compass_non_panoramas"] = {
        "pairs": len(diffs), "median_deg": round(diffs[len(diffs) // 2], 1),
        "share_within_45_deg": round(sum(d < 45 for d in diffs) / len(diffs), 3),
        "share_over_135_deg": round(sum(d > 135 for d in diffs) / len(diffs), 3)}
    # Diagnostic: turn every non-panorama Mapillary photo by 90 and 180 degrees. If the compass
    # test means anything, the strict count should fall when cameras point the wrong way.
    flat = [p for p in mly if not p["pano"]]
    out["mapillary"]["rotation_check_non_panoramas"] = {
        str(rot): {k: v["structures_faced"] for k, v in faced(
            sf, [dict(p, angle=(p["angle"] + rot) % 360) for p in flat], seg_grid, len(structures)).items()}
        for rot in (0, 90, 180)}
    both = mly + kv
    out["either"] = {"streets": street_coverage(pieces, both), "faced": faced(sf, both, seg_grid, len(structures))}
    text = json.dumps(out, indent=1, sort_keys=True) + "\n"
    if a.check:
        if Path(a.check).read_text() != text:
            print(f"{a.check}: differs from the summary computed from the saved responses", file=sys.stderr)
            return 1
        print(f"{a.check}: matches the saved responses")
        return 0
    print(text, end="")
    if a.out:
        Path(a.out).write_text(text)


if __name__ == "__main__":
    sys.exit(main())
