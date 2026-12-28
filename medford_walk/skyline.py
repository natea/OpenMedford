"""Build data/medford/walk/skyline/boxes.gz: every structure outline simplified to one turned box.

    python3 -m medford_walk.skyline            # write the file
    python3 -m medford_walk.skyline --check    # rebuild in memory and compare byte for byte

The Medford Walk draws structures in full only within its loading range (about 1,500 ft). Beyond it,
the light module draws the distant skyline from this file: each MassGIS outline in the committed walk
tiles reduced to its smallest enclosing rectangle, as an illustration of the far roofline. Heights are
not written here. The view joins them by source row from data/medford/city/heights.csv, so the City
switch removes the skyline's heights with everything else, and a structure without a recorded height
is left out. Standard library only: the input is data/medford/walk/tiles/, already in the repository.

Rows: [source_row, tile_i, tile_j, east, north, half_length, half_width, turn] with positions and
half sizes in feet east and north of the Medford origin, the turn in degrees of the long side from
east (0 to 179). Outlines under MIN_SQFT are left out: a shed cannot be seen from a quarter mile.
"""
import argparse
import gzip
import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from medford_walk import OUT, SCHEMA  # noqa: E402

DEST = OUT / "skyline" / "boxes.gz"
MIN_SQFT = 450


def hull(points):
    """Convex hull, counter-clockwise (monotone chain)."""
    pts = sorted(set(points))
    if len(pts) < 3:
        return pts
    cross = lambda o, a, b: (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])  # noqa: E731
    lower, upper = [], []
    for p in pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    for p in reversed(pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]


def area(ring):
    return abs(sum(ring[i][0] * ring[i - 1][1] - ring[i - 1][0] * ring[i][1] for i in range(len(ring)))) / 2


def box(points):
    """Smallest-area enclosing rectangle by hull edge directions: (cx, cy, half_long, half_short, turn_deg).

    Edge directions come from sqrt and division only, which IEEE 754 rounds the same way on every
    platform, so the file rebuilds byte for byte on macOS and Linux. Trig (libm) differs between
    platforms in the last bit, so it is used once, for the reported angle, after rounding.
    """
    h = hull(points)
    if len(h) < 3:
        return None
    best = None
    for i in range(len(h)):
        (x0, y0), (x1, y1) = h[i - 1], h[i]
        dx, dy = x1 - x0, y1 - y0
        n = math.sqrt(dx * dx + dy * dy)
        if n == 0:
            continue
        c, s = dx / n, dy / n
        us = [x * c + y * s for x, y in h]
        vs = [-x * s + y * c for x, y in h]
        u0, u1, v0, v1 = min(us), max(us), min(vs), max(vs)
        size = (u1 - u0) * (v1 - v0)
        if best is None or size < best[0] - 1e-9:
            best = (size, c, s, u0, u1, v0, v1)
    _, c, s, u0, u1, v0, v1 = best
    um, vm = (u0 + u1) / 2, (v0 + v1) / 2
    cx, cy = um * c - vm * s, um * s + vm * c
    hl, hw = (u1 - u0) / 2, (v1 - v0) / 2
    if hw > hl:
        hl, hw, c, s = hw, hl, -s, c
    return cx, cy, hl, hw, round(math.degrees(math.atan2(s, c)), 6) % 180


def assemble():
    manifest = json.loads((OUT / "manifest.json").read_text())
    rows, skipped = [], 0
    for entry in manifest["tiles"]:
        i, j = entry["tile"]
        tile = json.loads(gzip.decompress((OUT / entry["file"]).read_bytes()))
        for b in tile["b"]:
            polys = b[5]
            outer = [[(ring[k] / 10, ring[k + 1] / 10) for k in range(0, len(ring), 2)] for ring in (p[0] for p in polys)]
            sqft = sum(area(r) for r in outer)
            if sqft < MIN_SQFT:
                skipped += 1
                continue
            r = box([pt for ring in outer for pt in ring])
            if not r:
                continue
            cx, cy, hl, hw, turn = r
            rows.append([b[0], i, j, round(cx), round(cy), round(hl, 1), round(hw, 1), round(turn)])
    rows.sort()
    doc = dict(schema=SCHEMA, snapshot=manifest["snapshot"],
               what="MassGIS structure outlines from data/medford/walk/tiles, each simplified to its smallest "
                    "enclosing rectangle for the distant skyline. Illustration: the shape is simplified and "
                    "heights come from the City layer at view time.",
               min_sqft=MIN_SQFT, left_out_small=skipped,
               fields=["source_row", "tile_i", "tile_j", "east_ft", "north_ft", "half_length_ft", "half_width_ft",
                       "turn_deg"],
               rows=rows)
    text = json.dumps(doc, separators=(",", ":")).encode()
    return gzip.compress(text, compresslevel=9, mtime=0)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="rebuild in memory and compare with the file")
    args = parser.parse_args(argv)
    data = assemble()
    rel = DEST.relative_to(ROOT).as_posix()
    if args.check:
        if not DEST.is_file() or DEST.read_bytes() != data:
            raise SystemExit(f"FAIL {rel} differs from a rebuild; run python3 -m medford_walk.skyline")
        print(f"{rel} matches a rebuild")
        return 0
    DEST.parent.mkdir(parents=True, exist_ok=True)
    DEST.write_bytes(data)
    n = len(json.loads(gzip.decompress(data))["rows"])
    print(f"{rel}: {n} boxes, {len(data)} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
