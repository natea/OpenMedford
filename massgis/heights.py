"""Join a city's own structure outlines and their HEIGHT field to the MassGIS footprints.

The City layers state no license, so everything built from them stays in the profile's
city_structures.out folder (data/medford/city/) and a build without them still succeeds:

  heights.csv              one row per MassGIS footprint the rule matched, with both ids,
                           both overlap shares, the City HEIGHT and ELEV and the height carried
  heights-validation.json  match rate, rule, counts and 20 sample joins

The rule. For each MassGIS footprint, take the City outline typed building_type with the
largest overlap. Accept it when that overlap is more than min_share of the footprint's area
and more than min_share of the City outline's area. With min_share 0.5 no City outline can be
accepted for two footprints. A matched outline whose HEIGHT is not positive leaves the height
empty. Unmatched footprints keep an empty height.

Called by massgis.structures, which writes the heights into footprints.csv:

    python3 -m massgis.structures --city medford             # with City heights when the snapshot is present
    python3 -m massgis.structures --city medford --no-city   # heights empty, data/medford/city/ removed
"""
import argparse
from collections import Counter
import json
from pathlib import Path
import random
import sys

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import cities  # noqa: E402

OUTPUTS = ("heights.csv", "heights-validation.json")
SAMPLES = 20


def available(town):
    """The City structure snapshot section when the profile has one and its file is present."""
    cs = town.city_structures
    return cs if cs is not None and (ROOT / cs.path).is_file() else None


def remove(town):
    """Delete every file this module writes, so a build without City data leaves none behind."""
    cs = town.city_structures
    if cs is None:
        return []
    gone = []
    for name in OUTPUTS:
        path = ROOT / cs.out / name
        if path.is_file():
            path.unlink()
            gone.append(str(Path(cs.out) / name))
    return gone


def read_city(cs, grid):
    """Building outlines of the City snapshot in grid coordinates, with their kept attributes."""
    import numpy as np
    import shapely
    from shapely.geometry import shape
    from massgis import common
    data = (ROOT / cs.path).read_bytes()
    if common.sha256(data) != cs.sha256:
        raise SystemExit(f"{cs.path} differs from the profile. Review the new City snapshot before using it.")
    features = json.loads(data)["features"]
    assert len(features) == cs.rows, f"{len(features)} City features, the profile expects {cs.rows}"
    keep = [f for f in features if (f["properties"].get(cs.type_field) or "").strip() == cs.building_type
            and f["geometry"]]
    geoms = common.to_grid(np.asarray([shape(f["geometry"]) for f in keep], dtype=object), cs.crs, grid.crs)
    geoms = np.asarray([g if g.is_valid else shapely.make_valid(g) for g in geoms], dtype=object)
    return [{k: f["properties"].get(k) for k in cs.fields} for f in keep], geoms


def match(fgeoms, cgeoms, min_share):
    """For each footprint, (city index, overlap area, footprint share, city share) or None."""
    import shapely
    tree = shapely.STRtree(cgeoms)
    fi, ci = tree.query(fgeoms, predicate="intersects")
    areas = shapely.area(shapely.intersection(fgeoms[fi], cgeoms[ci]))
    best = {}
    for i, j, a in zip(fi, ci, areas):
        if a > 0 and (i not in best or a > best[i][1] or (a == best[i][1] and j < best[i][0])):
            best[int(i)] = (int(j), float(a))
    out = []
    for i, g in enumerate(fgeoms):
        if i not in best:
            out.append(None)
            continue
        j, a = best[i]
        fs, cs = a / g.area, a / cgeoms[j].area
        out.append((j, a, fs, cs) if fs > min_share and cs > min_share else None)
    return out, best


def number(value):
    try:
        v = float(value)
    except (TypeError, ValueError):
        return None
    return v if v == v and v not in (float("inf"), float("-inf")) else None


def join(city, town, footprints, fgeoms):
    """Fill height columns of footprint rows in place from the City snapshot. Returns validation extras."""
    from massgis import common
    cs = available(town)
    if cs is None:
        gone = remove(town)
        return dict(city_heights="not used: no City structure snapshot", city_files_removed=gone)
    attrs, cgeoms = read_city(cs, city.grid)
    matches, best = match(fgeoms, cgeoms, cs.min_share)
    rows, used = [], Counter()
    for f, m in zip(footprints, matches):
        if m is None:
            continue
        j, a, fs, share = m
        used[j] += 1
        h = number(attrs[j][cs.height_field])
        if h is not None and h > 0:
            f["height_ft"] = f"{h:.2f}"
            f["height_units"] = "not stated by the City; read as feet"
            f["height_basis"] = cs.basis
            f["height_source_date"] = ""
        rows.append(dict(
            snapshot=town.snapshot, source_row=f["source_row"], struct_id=f["struct_id"],
            **{"city_" + k.lower(): "" if attrs[j][k] is None else str(attrs[j][k]).strip() for k in cs.fields},
            overlap_sqft=f"{a:.2f}", footprint_share_pct=f"{100 * fs:.2f}", city_share_pct=f"{100 * share:.2f}",
            height_ft=f["height_ft"],
        ))
    assert all(v == 1 for v in used.values()), "a City outline was matched to two footprints"
    out = common.out_dir(town, *Path(cs.out).relative_to(town.out).parts)
    digest = common.write_csv(out / "heights.csv", rows)
    heights = [float(r["height_ft"]) for r in rows if r["height_ft"]]
    near_misses = sum(1 for i, m in enumerate(matches) if m is None and i in best)
    pick = sorted(random.Random(town.town_id).sample(range(len(rows)), min(SAMPLES, len(rows))))
    checks = dict(
        snapshot=town.snapshot, city_source=cs.url, city_sha256=cs.sha256, city_retrieved=cs.retrieved,
        city_credit=cs.credit, city_terms=cs.terms, basis=cs.basis,
        rule=(f"Largest overlap with a City outline typed {cs.building_type}; accepted when the overlap is more "
              f"than {cs.min_share:.0%} of the MassGIS footprint and more than {cs.min_share:.0%} of the City outline."),
        city_buildings=len(attrs),
        city_buildings_with_positive_height=sum((number(a[cs.height_field]) or 0) > 0 for a in attrs),
        footprints=len(footprints), matched=len(rows), match_rate_pct=round(100 * len(rows) / len(footprints), 2),
        matched_with_height=len(heights),
        footprints_touching_a_city_building_but_not_matched=near_misses,
        footprints_touching_no_city_building=len(footprints) - len(best),
        city_buildings_matched=len(used), city_buildings_unmatched=len(attrs) - len(used),
        height_min=min(heights) if heights else None, height_max=max(heights) if heights else None,
        samples=[{k: rows[i][k] for k in ("source_row", "struct_id", "city_fid", "footprint_share_pct",
                                          "city_share_pct", "height_ft")} for i in pick],
        file_sha256={"heights.csv": digest},
    )
    common.write_json(out / "heights-validation.json", checks)
    return dict(city_heights=f"{len(heights)} heights from {cs.path}",
                city_match_rate_pct=checks["match_rate_pct"])

