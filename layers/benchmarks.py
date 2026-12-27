"""Check the shipped terrain grid against survey marks with published heights.

Reads a hand-copied list of marks (benchmarks.json in the city's layers folder: NGS marks with an
adjusted NAVD 88 height and the stated height of the mark above the ground) and compares the
ground height at each mark with:

- the shipped terrain grid (terrain.json), read the way the viewer reads it, and
- optionally, the saved 10 ft raster the grid was built from: the value at the mark and the
  lowest and highest value within the mark's stated horizontal uncertainty.

    python3 -m layers.benchmarks --city medford [--raster sources/medford/lidar/medford-dem-10ft.bsq] [--write]

The grid comparison needs only the standard library. The raster comparison needs numpy.
A difference is reported, never corrected.
"""
import argparse
import json
import math
from pathlib import Path

import cities
from layers import shapes, terrain

RADIUS_FT = 10 * 3937 / 1200   # the datasheets' +/- 10 m hand-held position


def folder(city):
    return terrain.ROOT / city.town.out / "layers"


def ground(mark):
    """Published ground height at the mark, or None where the datasheet gives no offset."""
    if mark["above_ground_ft"] is None:
        return None
    return round(mark["navd88_ft"] - mark["above_ground_ft"], 2)


def raster_values(raw):
    import numpy as np
    return terrain.read_raster(raw), np


def compare(city, marks, grid, raster=None):
    shapes.use(city)
    terrain.use(city)
    out = []
    if raster is not None:
        values, np = raster_values(raster)
        r = terrain.RASTER
    for m in marks:
        east, north = shapes.local(m["lon"], m["lat"])
        g = ground(m)
        row = {"pid": m["pid"], "designation": m["designation"], "east_ft": round(east, 1), "north_ft": round(north, 1),
               "ground_ft": g, "grid_ft": round(terrain.elevation(grid, east, north), 2)}
        row["grid_minus_ground_ft"] = None if g is None else round(row["grid_ft"] - g, 2)
        if raster is not None:
            u, v = (east - r["west"]) / r["step"], (r["north"] - north) / r["step"]
            i, j = int(u), int(v)
            fu, fv = u - i, v - j
            a, b, c, d = values[j, i], values[j, i + 1], values[j + 1, i], values[j + 1, i + 1]
            at = (a * (1 - fu) + b * fu) * (1 - fv) + (c * (1 - fu) + d * fu) * fv
            k = math.ceil(RADIUS_FT / r["step"])
            jj, ii = np.mgrid[j - k:j + k + 2, i - k:i + k + 2]
            de = r["west"] + ii * r["step"] - east
            dn = r["north"] - jj * r["step"] - north
            near = values[jj, ii][np.hypot(de, dn) <= RADIUS_FT]
            row.update(raster_ft=round(float(at), 2), raster_min_ft=round(float(near.min()), 2),
                       raster_max_ft=round(float(near.max()), 2), raster_points=int(near.size))
            row["raster_minus_ground_ft"] = None if g is None else round(row["raster_ft"] - g, 2)
            row["ground_within_raster_range"] = None if g is None else bool(row["raster_min_ft"] <= g <= row["raster_max_ft"])
        out.append(row)
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--raster", type=Path, help="The saved 10 ft raster terrain.json was built from")
    parser.add_argument("--write", action="store_true", help="Write terrain-check.json in the layers folder")
    cities.add_argument(parser)
    args = parser.parse_args()
    city = cities.load(args.city)
    if city.town is None or city.terrain is None:
        raise SystemExit(f"City {city.name!r} needs a town section and terrain values for this check.")
    terrain.use(city)
    here = folder(city)
    marks = json.loads((here / "benchmarks.json").read_text())
    grid = json.loads((here / "terrain.json").read_text())
    terrain.validate(grid)
    raw = args.raster.read_bytes() if args.raster else None
    if raw is not None:
        from hashlib import sha256
        if sha256(raw).hexdigest() != grid["source"]["sha256"]:
            raise SystemExit("That raster is not the one terrain.json was built from.")
    rows = compare(city, marks["marks"], grid, raw)
    for r in rows:
        line = f"{r['pid']} {r['designation']}: ground {r['ground_ft']} ft, grid {r['grid_ft']} ft"
        if r["grid_minus_ground_ft"] is not None:
            line += f" ({r['grid_minus_ground_ft']:+.2f})"
        if "raster_ft" in r:
            line += (f", raster {r['raster_ft']} ft, {r['raster_min_ft']} to {r['raster_max_ft']} ft within "
                     f"{RADIUS_FT:.1f} ft")
        print(line)
    if args.write:
        data = {
            "schema_version": 1, "layer": "terrain-check",
            "meaning": ("Ground height at survey marks from benchmarks.json compared with terrain.json (bilinear, as the "
                        "viewer reads it) and with the 10 ft raster it was built from. The raster range covers every "
                        f"raster point within {RADIUS_FT:.1f} ft, the stated horizontal uncertainty of the mark positions. "
                        "Differences are reported, never corrected. The grid averages about 90 ft of ground around each "
                        "point, so it smooths banks and cuts."),
            "terrain_sha256": grid["source"]["sha256"], "benchmarks": "benchmarks.json", "chosen": marks["chosen"],
            "radius_ft": round(RADIUS_FT, 1), "results": rows,
        }
        (here / "terrain-check.json").write_text(json.dumps(data, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
