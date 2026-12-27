"""Build a town's building and parcel overlap table.

Writes, under the profile's output folder:
  building-parcel-overlaps.csv  every positive-area intersection of a footprint and a tax
                                parcel, so one structure can match several parcels or none.
                                No overlap is chosen as the only match.
  overlaps-validation.json      counts and the output digest

    python3 -m massgis.overlaps --city medford
"""
import argparse
from collections import Counter
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import cities  # noqa: E402


def table(footprints, fgeoms, parcels, pgeoms, snapshot):
    """One row per positive-area overlap, ordered by footprint, then by overlap area, largest first."""
    import numpy as np
    from build import cross  # the same rule as the Cambridge overlap table
    hits = cross(np.asarray(fgeoms, dtype=object), np.asarray(pgeoms, dtype=object))
    rows = []
    for f, g, edges in zip(footprints, fgeoms, hits):
        for rank, (j, piece, sq) in enumerate(edges, 1):
            p = parcels[j]
            rows.append(dict(
                snapshot=snapshot, source_row=f["source_row"], struct_id=f["struct_id"],
                parcel_source_row=p["source_row"], loc_id=p["loc_id"], rank=rank,
                intersection_sqft=f"{sq:.4f}", footprint_share_pct=f"{100 * sq / g.area:.4f}",
                parcel_share_pct=f"{100 * sq / pgeoms[j].area:.4f}",
                parcels_touched=len(edges),
            ))
    return rows, hits


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    cities.add_argument(parser)
    name = parser.parse_args().city
    cities.check_argv()
    import massgis
    city, town = massgis.town(name)
    from massgis import common, structures
    _, footprints, _, fgeoms = structures.load(city, town)
    bundle = common.archive(town.parcel_archive)
    r = common.reader(common.members(bundle, town.parcels))
    pgeoms, _ = common.shapes(r, town.parcels, city.grid)
    parcels = [dict(source_row=n, loc_id=str(rec["LOC_ID"]).strip())
               for n, rec in enumerate(r.iterRecords(fields=["LOC_ID"]), 1)]
    rows, hits = table(footprints, fgeoms, parcels, pgeoms, town.snapshot)
    out = common.out_dir(town)
    digest = common.write_csv(out / "building-parcel-overlaps.csv", rows)
    touched = Counter(len(h) for h in hits)
    top = [h[0][2] / g.area for h, g in zip(hits, fgeoms) if h]
    checks = dict(
        snapshot=town.snapshot, footprints=len(footprints), overlap_rows=len(rows),
        footprints_by_parcels_touched={str(k): v for k, v in sorted(touched.items())},
        footprints_with_no_overlap=touched.get(0, 0),
        footprints_with_largest_share_under_90pct=sum(s < 0.9 for s in top),
        footprints_with_second_share_5pct_or_more=sum(len(h) > 1 and h[1][2] / g.area >= 0.05
                                                      for h, g in zip(hits, fgeoms)),
        rule="Every positive-area intersection of a footprint and a tax parcel polygon, slivers included. "
             "Line and point contacts are left out.",
        file_sha256={"building-parcel-overlaps.csv": digest},
    )
    common.write_json(out / "overlaps-validation.json", checks)
    print(checks)


if __name__ == "__main__":
    main()
