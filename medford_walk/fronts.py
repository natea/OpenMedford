"""Build data/medford/walk/fronts/fronts.json.gz: the assessor record each Medford structure is drawn from.

    python3 -m medford_walk.fronts           # write data/medford/walk/fronts/fronts.json.gz
    python3 -m medford_walk.fronts --check   # rebuild in memory and compare byte for byte

Standard library only. Reads three committed tables:
  data/medford/footprints.csv               MassGIS structures, one row each (source_row)
  data/medford/building-parcel-overlaps.csv the parcel each structure overlaps most (rank 1)
  data/medford/parcels.csv                  MassGIS Level 3 parcels with the assessor style, storeys,
                                            year built, units and use code joined per parcel

For each structure the file gives its primary parcel (the rank 1 overlap), whether it is the largest
structure on that parcel, and the share of its footprint inside it. For each parcel that holds a
structure it gives the LOC_ID, use code, assessor style, storeys, year built, units and the front
class the Walk draws it with. Nothing here is a record of a facade: the Walk draws wall finishes,
windows, doors, shopfronts and roof forms as illustration, chosen from these fields (FRONTS below).
A parcel describes a lot, not a wing, so only the largest structure on a lot takes its storeys.
No owner, sale or personal field is read or written.
"""
import argparse
import csv
import gzip
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data/medford/walk/fronts/fronts.json.gz"
SOURCES = ("data/medford/footprints.csv", "data/medford/building-parcel-overlaps.csv", "data/medford/parcels.csv")
SCHEMA = 1

# How the Walk draws a parcel's main structure. Illustration chosen from the assessor use code and style.
# shop: a retail, restaurant, bank or mixed-use record, the only class that may get a shopfront.
FRONTS = ("house", "threedecker", "apartment", "shop", "office", "industrial", "civic", "outbuilding", "other")
SHOP_STYLES = {"Store", "Restaurant", "Fast Food Rest", "Convenience Store", "Pharmacy", "Branch Bank",
               "Retail Condo", "Shop Center LO", "Shop Center RE", "Shop Center NB", "Mixed Use Comm",
               "Mixed Use Res", "Gas Mart"}
OFFICE_STYLES = {"Office Bldg", "Profess. Bldg", "Condo Office", "Medical Office", "Office/Warehs"}
INDUSTRIAL_STYLES = {"Warehouse", "Light Indust", "Indust Condo", "Service Shop", "Self Storage",
                     "Auto Sales Rpr", "Serv Sta 2-bay", "Mini Lube", "Car Wash", "Heavy Indust"}
APARTMENT_STYLES = {"4-8 Family", "Apartments", "Condo Mid/Hi Rise", "Condo Garden to 3 St", "Dormitory",
                    "Condo Conv 4 - 12 Fa", "Condo Conv School", "Nursing Home", "Hotel"}
CIVIC_STYLES = {"Churches", "School/College", "Clubs/Lodges", "Municipal", "Library", "Fire Station"}


def front_class(use_code, style):
    """The front class for a parcel's main structure, from its assessor use code and style."""
    u = use_code or ""
    if style == "Outbuildings":
        return "outbuilding"
    if style in SHOP_STYLES or u == "3410" or u[:3] in ("322", "323", "325", "326"):
        return "shop"
    if u[:1] == "0" and style.startswith("Mixed Use"):
        return "shop"
    if style in OFFICE_STYLES or u[:2] == "34":
        return "office"
    if style in INDUSTRIAL_STYLES or u[:1] == "4" or u[:2] in ("31", "33"):
        return "industrial"
    if style == "3 Family" or u in ("1050", "0105"):
        return "threedecker"
    if style in APARTMENT_STYLES or u[:3] in ("111", "112") or u in ("0111", "0112"):
        return "apartment"
    if style in CIVIC_STYLES or u[:1] == "9" or u[:2] in ("30", "35", "36", "37", "38"):
        return "civic"
    if u[:1] == "1" or u[:2] == "01":
        return "house"
    return "other"


def read_csv(rel):
    with open(ROOT / rel, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def num(s, cast=float):
    try:
        return cast(s)
    except (TypeError, ValueError):
        return 0


def assemble():
    """The file as bytes."""
    foot = read_csv(SOURCES[0])
    overlaps = [r for r in read_csv(SOURCES[1]) if r["rank"] == "1"]
    parcels = {r["source_row"]: r for r in read_csv(SOURCES[2])}
    snapshot = foot[0]["snapshot"]
    assert len(overlaps) == len(foot), "every structure has one rank 1 parcel"
    assert {r["snapshot"] for r in foot + overlaps} | {r["snapshot"] for r in parcels.values()} == {snapshot}

    # The largest structure on each parcel takes the parcel's storeys.
    largest = {}
    for r in overlaps:
        p, a = r["parcel_source_row"], float(r["intersection_sqft"])
        if p not in largest or a > largest[p][0]:
            largest[p] = (a, r["source_row"])

    styles, uses, index = [], [], {}
    parcel_rows, structures = [], []

    def idx(table, value):
        if value not in table:
            table.append(value)
        return table.index(value)

    for r in sorted(overlaps, key=lambda r: int(r["source_row"])):
        p = parcels[r["parcel_source_row"]]
        if p["loc_id"] != r["loc_id"]:
            raise SystemExit(f"FAIL overlap row {r['source_row']} names {r['loc_id']}, parcels.csv has {p['loc_id']}")
        if r["parcel_source_row"] not in index:
            index[r["parcel_source_row"]] = len(parcel_rows)
            year = num(p["year_built"], int)
            parcel_rows.append([p["loc_id"], p["use_code"], idx(styles, p["style"]), num(p["stories"]),
                                year if 1600 < year < 2100 else 0, num(p["units"], int),
                                FRONTS.index(front_class(p["use_code"], p["style"])), idx(uses, p["use_desc"]),
                                " ".join(p["site_addr"].split())])
        main = largest[r["parcel_source_row"]][1] == r["source_row"]
        structures.append([int(r["source_row"]), index[r["parcel_source_row"]], int(main),
                           round(float(r["footprint_share_pct"]))])

    def ref(rel):
        data = (ROOT / rel).read_bytes()
        return dict(path=rel, sha256=hashlib.sha256(data).hexdigest(), bytes=len(data))

    doc = dict(
        schema=SCHEMA, snapshot=snapshot,
        about="Assessor fields per MassGIS structure, joined through its rank 1 parcel overlap. The Walk draws "
              "wall finishes, windows, doors, shopfronts and roof forms from them as illustration; none is a "
              "record of a facade. Only the largest structure on a parcel (main = 1) takes the parcel's storeys.",
        sources=[ref(s) for s in SOURCES],
        fronts=list(FRONTS), styles=styles, uses=uses,
        parcel_fields=["loc_id", "use_code", "style", "stories", "year_built", "units", "front", "use", "site_addr"],
        parcels=parcel_rows,
        structure_fields=["source_row", "parcel", "main", "footprint_share_pct"],
        structures=structures,
    )
    raw = json.dumps(doc, separators=(",", ":"), ensure_ascii=False, allow_nan=False).encode()
    return gzip.compress(raw, compresslevel=9, mtime=0)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="rebuild in memory and compare")
    args = parser.parse_args(argv)
    data = assemble()
    rel = OUT.relative_to(ROOT).as_posix()
    if args.check:
        if not OUT.is_file() or OUT.read_bytes() != data:
            raise SystemExit(f"FAIL {rel} differs from a rebuild; run python3 -m medford_walk.fronts")
        doc = json.loads(gzip.decompress(data))
        print(f"{rel} matches a rebuild: {len(doc['structures'])} structures, {len(doc['parcels'])} parcels")
        return 0
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_bytes(data)
    print(f"{rel} {len(data):,} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
