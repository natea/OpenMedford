#!/usr/bin/env python3
"""Citywide LiDAR heights for every MassGIS Medford structure, measured
under the rules frozen for the second accuracy gate ("Frozen rules for
gate 2" in docs/medford/lidar-gate.md). The measurement itself is the code
in medford/lidar_spike.py; this script only runs it over the whole city.

What differs from the gate runs, and nothing else:
  - The registration unit is one 500 m grid cell of a lidar tile (design
    decision 10) where the gates used a street block.
  - The ground ring leaves out every other MassGIS outline nearby, moved by
    the same unit shift, whether or not it belongs to the unit.
  - A flat roof carries the label flat_roof_low_confidence (decision 14).
    The label changes no value.
  - A stop rule marks rows and the run goes on (decision 15): a structure
    the method stops on keeps its row, with stop_reason and no height.

Reads (never writes):
  sources/medford/lidar/USGS_LPC_MA_CentralEastern_2021_B21_*.laz
  sources/medford/buildings/extract/structures_poly_176.shp
  sources/medford/city-gis/data/structures.geojson
  data/medford/footprints.csv (snapshot and row of each structure)
  data/medford/source-dates.d/lidar.csv (each tile must match its row)

Writes data/medford/lidar-heights.csv. Finished tiles are kept as part
files under sources/medford/lidar/heights-parts/ (git-ignored), so a run
that dies loses only the tile in hand; run it again to carry on.

Usage (same environment as lidar_spike.py):
  ~/.venvs/medford-lidar/bin/python -I medford/lidar_heights.py
  ... --tiles 19TCG327698,19TCG324698   only these tiles, no final file
  ... --force                           measure again, ignore part files
  ... --assemble                        only join the part files
  ... --check                           check the final file
  ... --selftest                        re-measure the gate 2 blocks this
                                        script's way and compare with
                                        data/medford/lidar-gate2.csv
"""
import csv
import json
import math
import os
import resource
import sys
import time
from pathlib import Path

import numpy as np
import shapely
import shapely.affinity
from shapely.ops import unary_union

sys.path.insert(0, str(Path(__file__).resolve().parent))
import lidar_spike as S  # noqa: E402

ROOT = S.ROOT
FOOTPRINTS = ROOT / "data/medford/footprints.csv"
OUT = ROOT / "data/medford/lidar-heights.csv"
PARTS = S.TILE_DIR / "heights-parts"
CELL_M = 500.0          # registration unit: this grid cell of a tile
TILE_M = 1500.0
READ_BUFFER_M = 20.0    # points read this far around a unit's outlines
NEAR_M = 11.0           # outlines this close can touch the 10 m ground ring
UNIT_MIN_OUTLINES = 10  # usable-share rule needs this many outlines >= 60 m2
SHARE_MIN_CITY = 0.95

FIELDS = [
    "snapshot", "source_row", "struct_id", "tile", "unit", "source_tiles",
    "height_m", "height_ft", "height_statistic", "roof_class",
    "roof_slope_median_deg", "flat_roof_low_confidence",
    "shift_dx_m", "shift_dy_m", "shift_trusted",
    "in_usable_share", "unit_outlines_60m2", "unit_ok_60m2", "unit_usable_share",
    "status", "stop_reason", "no_city_reference", "flags",
    "sourcedate", "area_m2", "lon", "lat",
    "ground_navd88_m", "ground_points", "building_points",
    "height_p99_m", "height_p90_m", "height_building_max_m", "height_max_m",
    "city_fid", "city_type", "city_iou", "city_height_m", "diff_vs_city_m"]


def tile_id(path_or_name):
    return Path(path_or_name).name.rsplit("_", 1)[1].removesuffix(".laz")


def load_city():
    """All structures, each with its tile, unit and City match."""
    everything = shapely.box(-1e9, -1e9, 1e9, 1e9)
    mass = S.massgis_structures(everything)
    with FOOTPRINTS.open(newline="", encoding="utf-8") as fh:
        foot = list(csv.DictReader(fh))
    if [f["struct_id"] for f in foot] != [rec["STRUCT_ID"] for rec, _ in mass]:
        sys.exit("STOP: data/medford/footprints.csv and the MassGIS extract differ in rows or order")
    S.tiles_for((-1e9, -1e9, 1e9, 1e9))
    tiles = {}
    for path, mn, _ in S._cache["tiles"]:
        x0, y0 = (round(mn[0] / TILE_M) * TILE_M, round(mn[1] / TILE_M) * TILE_M)
        tiles[tile_id(path)] = (x0, y0, x0 + TILE_M, y0 + TILE_M)
    structs = []
    for f, (rec, g) in zip(foot, mass):
        cen = g.centroid
        tile = unit = ""
        for tid, (x0, y0, x1, y1) in tiles.items():
            if x0 <= cen.x < x1 and y0 <= cen.y < y1:
                tile = tid
                unit = f"{tid}-c{int((cen.x - x0) // CELL_M)}r{int((cen.y - y0) // CELL_M)}"
        structs.append({"snapshot": f["snapshot"], "source_row": int(f["source_row"]),
                        "rec": rec, "g": g, "tile": tile, "unit": unit})
    return structs, tiles


def match_city(structs):
    city = S.city_structures(shapely.box(-1e9, -1e9, 1e9, 1e9)) or []
    tree = shapely.STRtree([g for _, g in city])
    for s in structs:
        cand = [city[i] for i in tree.query(s["g"])]
        s["city"] = S.best_match(s["g"], cand)


class Points:
    """Points sorted by x so a box is cut out fast."""

    def __init__(self, x, y, z, c):
        order = np.argsort(x, kind="stable")
        self.x, self.y, self.z, self.c = x[order], y[order], z[order], c[order]

    def box(self, b):
        i0 = np.searchsorted(self.x, b[0], side="left")
        i1 = np.searchsorted(self.x, b[2], side="right")
        y = self.y[i0:i1]
        m = (y >= b[1]) & (y <= b[3])
        return self.x[i0:i1][m], y[m], self.z[i0:i1][m], self.c[i0:i1][m]


def measure_unit(members, neighbours_of, pts, shift=None):
    """Rows for the structures of one registration unit.
    members: the unit's structures. neighbours_of(s): the outlines (as
    mapped) whose 0.5 m margin is left out of s's ground ring. pts: Points
    covering the unit's outlines and READ_BUFFER_M around them. shift: use
    this shift and skip the search (self-test only)."""
    allmass = unary_union([s["g"] for s in members])
    if shift is None:
        b = allmass.buffer(READ_BUFFER_M).bounds
        x, y, _, c = pts.box(b)
        best, n0 = S.best_shift(allmass, x, y, c, S.SHIFT_SEARCH_M)
        shift = (float(best[0]), float(best[1]))
        reg = {"n0": n0, "best": int(best[2])}
    else:
        reg = {}
    shift_ok = math.hypot(*shift) <= S.SHIFT_MAX_M
    moved = {}

    def move(g):
        key = id(g)
        if key not in moved:
            moved[key] = shapely.affinity.translate(g, *shift)
        return moved[key]

    rows = []
    for s in members:
        g, rec = s["g"], s["rec"]
        gm = move(g)
        bb = gm.bounds
        x, y, z, c = pts.box((bb[0] - NEAR_M, bb[1] - NEAR_M, bb[2] + NEAR_M, bb[3] + NEAR_M))
        m = S.measure_outline(gm, [move(o) for o in neighbours_of(s)], x, y, z, c)
        cen = g.centroid
        lon, lat = S.utm_to_ll.transform(cen.x, cen.y)
        row = {"snapshot": s["snapshot"], "source_row": s["source_row"],
               "struct_id": rec["STRUCT_ID"], "tile": s["tile"], "unit": s["unit"],
               "sourcedate": rec["SOURCEDATE"], "area_m2": g.area, "lon": lon, "lat": lat}
        row.update(m)
        cm, ciou = s["city"]
        if cm:
            row.update(S.compare_values(m, "", None, None, None, cm[0]["FID"], cm[0]["TYPE"],
                                        ciou, cm[0]["HEIGHT"], cm[0]["ELEV"]))
        else:
            row.update(S.compare_values(m, "", None, None, None, "", "", None, None, None))
        row.update(S.revise(row, shift, shift_ok))
        row["_gm"] = gm
        rows.append(row)
    return rows, shift, reg


def finish_unit(rows, tiles):
    """Unit usable share, stop reasons, labels and the published height."""
    big = [r for r in rows if r["in_usable_share"] == "yes"]
    okb = sum(r["status"] == "ok" for r in big)
    share = okb / len(big) if big else None
    low = len(big) >= UNIT_MIN_OUTLINES and share < S.SHARE_MIN_BLOCK
    for r in rows:
        r["unit_outlines_60m2"], r["unit_ok_60m2"], r["unit_usable_share"] = len(big), okb, share
        r["roof_class"] = r["roof_shape"]
        flags = [f for f in (r["flags"].split(";") + r["revised_flags"].split(";")) if f]
        flat = r["roof_shape"] == "flat"
        if flat:
            flags.append("flat_roof_low_confidence")
        r["flat_roof_low_confidence"] = "yes" if flat else "no"
        r["no_city_reference"] = "yes" if r["city_reference"] == "none" else "no"
        r["flags"] = ";".join(flags)
        if r["status"] != "ok":
            r["stop_reason"] = r["status"]
        elif low:
            r["stop_reason"] = "unit_usable_share_under_90pct"
        else:
            r["stop_reason"] = ""
        pub = r["height_published_m"] if not r["stop_reason"] else None
        r["height_m"] = pub
        r["height_ft"] = pub / S.FT if pub is not None else None
        r["height_statistic"] = r["published_stat"] if pub is not None else ""
        r["diff_vs_city_m"] = (pub - r["city_height_m"]
                               if pub is not None and r["city_height_m"] is not None else None)
        reach = r.pop("_gm").buffer(10.0)
        r["source_tiles"] = ";".join(t for t, b in tiles.items() if reach.intersects(shapely.box(*b)))


def fmt(v):
    if isinstance(v, float):
        return round(v, 3)
    return "" if v is None else v


def write_rows(path, rows):
    tmp = path.with_suffix(path.suffix + ".tmp")
    with tmp.open("w", newline="") as fh:
        w = csv.DictWriter(fh, fieldnames=FIELDS, extrasaction="ignore")
        w.writeheader()
        for r in rows:
            out = {k: fmt(r.get(k)) for k in FIELDS}
            if not isinstance(r["lon"], str):
                out["lon"], out["lat"] = round(r["lon"], 6), round(r["lat"], 6)
            w.writerow(out)
    os.replace(tmp, path)


def run_tile(tid, structs, tiles, tree, allg):
    t0 = time.time()
    mine = [s for s in structs if s["tile"] == tid]
    units = {}
    for s in mine:
        units.setdefault(s["unit"], []).append(s)
    b = unary_union([s["g"] for s in mine]).buffer(READ_BUFFER_M + S.SHIFT_SEARCH_M).bounds
    x, y, z, c, _, headers = S.read_points(b)
    S.verify_tiles(headers)
    t1 = time.time()
    pts = Points(x, y, z, c)
    del x, y, z, c
    rows, unit_log = [], []

    def neighbours_of(s):
        return [allg[i] for i in tree.query(s["g"].buffer(NEAR_M), predicate="intersects")
                if allg[i] is not s["g"]]

    for unit in sorted(units):
        tu = time.time()
        urows, shift, reg = measure_unit(units[unit], neighbours_of, pts)
        finish_unit(urows, tiles)
        rows += urows
        unit_log.append({"unit": unit, "structures": len(urows), "shift": shift,
                         "points_inside_no_shift": reg["n0"], "points_inside_best": reg["best"],
                         "seconds": round(time.time() - tu, 1)})
        print(f"  {unit}: {len(urows)} structures, shift {shift[0]:+.2f} {shift[1]:+.2f} m, "
              f"ok {sum(r['status'] == 'ok' for r in urows)}, {time.time() - tu:.0f} s", flush=True)
    rows.sort(key=lambda r: r["source_row"])
    PARTS.mkdir(parents=True, exist_ok=True)
    write_rows(PARTS / f"{tid}.csv", rows)
    info = {"tile": tid, "structures": len(rows), "points_read": int(len(pts.x)),
            "tiles_read": [h["tile"] for h in headers],
            "read_seconds": round(t1 - t0, 1), "wall_seconds": round(time.time() - t0, 1),
            "peak_rss_bytes": resource.getrusage(resource.RUSAGE_SELF).ru_maxrss,
            "finished_utc": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "units": unit_log}
    (PARTS / f"{tid}.json").write_text(json.dumps(info, indent=1))
    print(f"tile {tid}: {len(rows)} structures, {info['wall_seconds']} s, "
          f"peak memory {info['peak_rss_bytes'] / 2**30:.2f} GB", flush=True)


def assemble(structs):
    rows = []
    for part in sorted(PARTS.glob("*.csv")):
        with part.open(newline="") as fh:
            rows += list(csv.DictReader(fh))
    have = {int(r["source_row"]) for r in rows}
    for s in structs:      # a structure in no tile on disk still gets its row
        if s["source_row"] not in have and not s["tile"]:
            cen = s["g"].centroid
            lon, lat = S.utm_to_ll.transform(cen.x, cen.y)
            rows.append({"snapshot": s["snapshot"], "source_row": s["source_row"],
                         "struct_id": s["rec"]["STRUCT_ID"], "status": "no_tile",
                         "stop_reason": "no_tile", "sourcedate": s["rec"]["SOURCEDATE"],
                         "area_m2": s["g"].area, "lon": lon, "lat": lat,
                         "flat_roof_low_confidence": "no", "roof_class": "unknown"})
    rows.sort(key=lambda r: int(r["source_row"]))
    write_rows(OUT, rows)
    print("wrote", OUT.relative_to(ROOT), len(rows), "rows")
    return check(len(structs))


def check(expected):
    with OUT.open(newline="") as fh:
        rows = list(csv.DictReader(fh))
    ids = [(r["snapshot"], r["source_row"]) for r in rows]
    problems = []
    if len(rows) != expected:
        problems.append(f"{len(rows)} rows, expected {expected}")
    if len(set(ids)) != len(ids):
        problems.append("repeated snapshot and row")
    if len({r["struct_id"] for r in rows}) != len(rows):
        problems.append("repeated struct_id")
    for r in rows:
        if bool(r["height_m"]) == bool(r["stop_reason"]):
            problems.append(f"row {r['source_row']}: height and stop reason must be one or the other")
            break
        if (r["roof_class"] == "flat") != (r["flat_roof_low_confidence"] == "yes"):
            problems.append(f"row {r['source_row']}: flat flag does not follow the roof class")
            break
    print("check:", "; ".join(problems) if problems else f"ok, {len(rows)} rows, one per structure")
    return not problems


def selftest(structs, tiles, tree, allg):
    """The gate 2 blocks again, cut out and measured this script's way with
    each block's own shift and the block's own outlines as neighbours. Every
    value must equal data/medford/lidar-gate2.csv."""
    with S.OUT_GATE2.open(newline="") as fh:
        gate = {r["outline_id"]: r for r in csv.DictReader(fh) if r["outline_source"] == "massgis"}
    by_id = {s["rec"]["STRUCT_ID"]: s for s in structs}
    bad = n = 0
    for block_id in S.GATE2_BLOCKS:
        ids = [k for k, r in gate.items() if r["block"] == block_id]
        members = [by_id[k] for k in ids]
        shift = (float(gate[ids[0]]["shift_dx_m"]), float(gate[ids[0]]["shift_dy_m"]))
        b = unary_union([s["g"] for s in members]).buffer(READ_BUFFER_M).bounds
        x, y, z, c, _, _ = S.read_points(b)
        pts = Points(x, y, z, c)
        gs = [s["g"] for s in members]
        rows, _, _ = measure_unit(members, lambda s: [o for o in gs if o is not s["g"]], pts, shift)
        for r in rows:
            g = gate[r["struct_id"]]
            n += 1
            for k in ("status", "roof_shape", "building_points", "ground_navd88_m", "height_p99_m",
                      "height_published_m", "height_building_max_m", "city_fid",
                      "diff_published_vs_city_m", "revised_flags"):
                if str(fmt(r[k])) != g[k]:
                    bad += 1
                    print("DIFFERS", block_id, r["struct_id"], k, fmt(r[k]), g[k])
    print(f"selftest: {n} gate 2 outlines, {bad} values differ")
    return bad == 0


def main():
    args = sys.argv[1:]
    force = "--force" in args
    only = None
    if "--tiles" in args:
        only = args[args.index("--tiles") + 1].split(",")
    t0 = time.time()
    structs, tiles = load_city()
    if "--check" in args:
        sys.exit(0 if check(len(structs)) else 1)
    match_city(structs)
    allg = [s["g"] for s in structs]
    tree = shapely.STRtree(allg)
    print(f"{len(structs)} structures, {len(tiles)} tiles on disk, setup {time.time() - t0:.0f} s", flush=True)
    if "--selftest" in args:
        sys.exit(0 if selftest(structs, tiles, tree, allg) else 1)
    if "--assemble" not in args:
        counts = {}
        for s in structs:
            counts[s["tile"]] = counts.get(s["tile"], 0) + 1
        for tid in sorted(t for t in counts if t):
            if only and tid not in only:
                continue
            if (PARTS / f"{tid}.csv").exists() and (PARTS / f"{tid}.json").exists() and not force:
                print(f"tile {tid}: part file kept", flush=True)
                continue
            print(f"tile {tid}: {counts[tid]} structures", flush=True)
            run_tile(tid, structs, tiles, tree, allg)
    if only:
        return
    ok = assemble(structs)
    print(f"total {time.time() - t0:.0f} s")
    sys.exit(0 if ok else 1)


if __name__ == "__main__":
    main()
