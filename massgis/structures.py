"""Build a town's footprint table from its MassGIS Building Structures extract.

Writes, under the profile's output folder:
  footprints.csv             one row per structure whose TOWN_ID is the town, identified by
                             snapshot and one-based source row, with STRUCT_ID kept as text
  footprints-excluded.csv    extract rows counted in a neighbouring town first (TOWN_ID is
                             another town, TOWN_ID2 or TOWN_ID3 is this one)
  footprints-validation.json counts and output digests

SOURCEDATE is the date of the imagery an outline was drawn from. It is written as imagery_date
and is never a construction or occupancy date. The extract has no height field, so height_ft
is empty unless a separate height source fills it, and its basis and date say where it came from.
The City structure heights are joined by massgis/heights.py when the City snapshot is present;
--no-city leaves them out.

    python3 -m massgis.structures --city medford
    python3 -m massgis.structures --city medford --no-city
    python3 -m massgis.structures --city medford --row 12 --snapshot medford-2026-12-27
"""
import argparse
from collections import Counter
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import cities  # noqa: E402

FIELDS = ["STRUCT_ID", "SOURCE", "SOURCETYPE", "SOURCEDATE", "SOURCEDATA", "MOVED", "AREA_SQ_FT",
          "TOWN_ID", "TOWN_ID2", "TOWN_ID3"]
HEIGHT_LIKE = ("HEIGHT", "HGT", "ROOF", "ELEV", "STOR", "FLOOR", "LIDAR", "TOP")
AREA_TOLERANCE = 0.01  # published AREA_SQ_FT against the measured area


def imagery_date(raw):
    """SOURCEDATE YYYYMMDD with 00 for an unknown month or day, as YYYY, YYYY-MM or YYYY-MM-DD."""
    s = str(int(raw)) if raw else ""
    if len(s) != 8:
        return ""
    y, m, d = s[:4], s[4:6], s[6:]
    return y if m == "00" else f"{y}-{m}" if d == "00" else f"{y}-{m}-{d}"


def read(city, town):
    """Every extract record and its grid polygon, in source order, with the extract's field names."""
    from massgis import common
    files = common.members(common.archive(town.structure_archive), town.structures)
    r = common.reader(files)
    assert len(r) == town.structures.rows, f"{len(r)} structure rows, the profile expects {town.structures.rows}"
    names = [f[0] for f in r.fields[1:]]
    records = [rec.as_dict() for rec in r.iterRecords(fields=FIELDS)]
    geoms, repaired = common.shapes(r, town.structures, city.grid)
    return names, records, geoms, repaired


def table(records, geoms, repaired, town_id, snapshot):
    """(kept rows, excluded rows) in source order. A row is kept when its TOWN_ID is town_id."""
    kept, excluded = [], []
    for n, (rec, g, bad) in enumerate(zip(records, geoms, repaired), 1):
        towns = [int(rec[k] or 0) for k in ("TOWN_ID", "TOWN_ID2", "TOWN_ID3")]
        sid = str(rec["STRUCT_ID"]).strip()
        if towns[0] != town_id:
            if town_id in towns[1:]:
                excluded.append(dict(snapshot=snapshot, source_row=n, struct_id=sid, town_id=towns[0],
                                     town_id2=towns[1], town_id3=towns[2], source_type=rec["SOURCETYPE"],
                                     imagery_date=imagery_date(rec["SOURCEDATE"]),
                                     reason="TOWN_ID is another town; this town is TOWN_ID2 or TOWN_ID3"))
            continue
        flags = []
        if bad:
            flags.append("geometry_repaired")
        if g.geom_type != "Polygon":
            flags.append("multipart")
        if any(towns[1:]):
            flags.append("crosses_town_line")
        published = float(rec["AREA_SQ_FT"] or 0)
        if published <= 0 or abs(g.area - published) > AREA_TOLERANCE * published:
            flags.append("area_differs_from_published")
        point = g.representative_point()
        kept.append(dict(
            snapshot=snapshot, source_row=n, struct_id=sid, source=rec["SOURCE"].strip(),
            source_type=rec["SOURCETYPE"].strip(), imagery_date=imagery_date(rec["SOURCEDATE"]),
            imagery=rec["SOURCEDATA"].strip(), moved=rec["MOVED"].strip(),
            published_area_sqft=f"{published:.2f}", gis_area_sqft=f"{g.area:.2f}",
            x_ft=f"{point.x:.2f}", y_ft=f"{point.y:.2f}",
            town_id=towns[0], town_id2=towns[1], town_id3=towns[2],
            height_ft="", height_units="", height_basis="", height_source_date="",
            flags="|".join(flags),
        ))
    return kept, excluded


def load(city, town):
    """Kept rows with their grid polygons, for the overlap, height and atlas builders."""
    import numpy as np
    names, records, geoms, repaired = read(city, town)
    kept, excluded = table(records, geoms, repaired, town.town_id, town.snapshot)
    return names, kept, excluded, np.asarray([geoms[r["source_row"] - 1] for r in kept], dtype=object)


def lookup(path, snapshot, row):
    """The footprint at one source row of one snapshot. Another snapshot's row is refused.

    Reads only the written table, with the standard library, so it runs without the build libraries."""
    import csv
    with open(path, encoding="utf-8", newline="") as stream:
        rows = list(csv.DictReader(stream))
    have = {r["snapshot"] for r in rows}
    if snapshot not in have:
        raise SystemExit(f"Rejected: this table is snapshot {', '.join(sorted(have))}, not {snapshot!r}. "
                         "A source row only identifies a footprint within its own snapshot.")
    for r in rows:
        if int(r["source_row"]) == row:
            return r
    raise SystemExit(f"No footprint at source row {row} of {snapshot}. The row may be excluded or out of range.")


def build(city, town, heights=None):
    from massgis import common
    names, kept, excluded, geoms = load(city, town)
    found = [n for n in names if any(h in n.upper() for h in HEIGHT_LIKE)]
    assert not found, f"The extract now has height-like fields {found}. Review before building."
    assert len(kept) == town.town_rows, f"{len(kept)} rows with TOWN_ID {town.town_id}, the profile expects {town.town_rows}"
    assert len(kept) + len(excluded) == town.structures.rows, "every extract row is either kept or excluded"
    assert len({r["struct_id"] for r in kept}) == len(kept), "STRUCT_ID repeats"
    if heights is None:
        from massgis.heights import remove
        extra = dict(city_heights="not used: --no-city", city_files_removed=remove(town))
    else:
        extra = heights(city, town, kept, geoms)
    out = common.out_dir(town)
    digests = {"footprints.csv": common.write_csv(out / "footprints.csv", kept),
               "footprints-excluded.csv": common.write_csv(out / "footprints-excluded.csv", excluded)}
    checks = dict(
        snapshot=town.snapshot, source=town.structure_archive.url, source_sha256=town.structure_archive.sha256,
        source_edition=town.structures.date, crs=city.grid.crs, unit=city.grid.unit,
        extract_rows=town.structures.rows, kept_rows=len(kept), excluded_rows=len(excluded),
        excluded_by_town=dict(sorted(Counter(str(r["town_id"]) for r in excluded).items())),
        source_types=dict(sorted(Counter(r["source_type"] for r in kept).items())),
        imagery_years=dict(sorted(Counter(r["imagery_date"][:4] for r in kept).items())),
        flags=dict(sorted(Counter(f for r in kept for f in r["flags"].split("|") if f).items())),
        rows_with_height=sum(bool(r["height_ft"]) for r in kept),
        notes=["imagery_date is SOURCEDATE, the date of the imagery the outline was drawn from. It is not a "
               "construction or occupancy date.",
               "The extract has no height field. height_ft is empty unless a separate height source fills it."],
        file_sha256=digests, **extra,
    )
    common.write_json(out / "footprints-validation.json", checks)
    print({k: v for k, v in checks.items() if k != "notes"})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    cities.add_argument(parser)
    parser.add_argument("--row", type=int, help="Print the footprint at this source row instead of building")
    parser.add_argument("--snapshot", help="Snapshot the --row belongs to (required with --row)")
    parser.add_argument("--no-city", action="store_true",
                        help="Leave out the City structure heights and remove the files built from them")
    args = parser.parse_args()
    cities.check_argv()
    if args.row is not None:
        if not args.snapshot:
            parser.error("--row needs --snapshot")
        town = cities.load(args.city).town
        if town is None:
            raise SystemExit(f"City {args.city!r} has no town section in its profile.")
        print(json.dumps(lookup(ROOT / town.out / "footprints.csv", args.snapshot, args.row), indent=2))
        return
    from massgis import common, heights
    city, town = common.town(args.city)
    build(city, town, heights=None if args.no_city else heights.join)


if __name__ == "__main__":
    main()
