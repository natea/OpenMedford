"""Build data/medford/walk/feel/: the address list the Medford Walk search reads.

    python3 -m medford_walk.feel            # write data/medford/walk/feel/addresses.json.gz
    python3 -m medford_walk.feel --check    # rebuild in memory and compare byte for byte

Standard library only. Reads data/medford/parcels.csv (MassGIS parcels joined to the assessor
table, already in the repository) and keeps, for each parcel with a numbered site address, the
address as recorded, the parcel LOC_ID and the MassGIS label point in local tenths of a foot.
Addresses are parcel records, not people: no owner, value or other assessor field is copied.
A search result moves the walker to the nearest mapped street and faces the label point; the
point is MassGIS's, not a surveyed door.
"""
import argparse
import csv
import gzip
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from medford_walk import OUT  # noqa: E402

FEEL = OUT / "feel"
PARCELS = ROOT / "data/medford/parcels.csv"
SCHEMA = 1


def title(addr):
    """'80  AQUAVIA RD' -> '80 Aquavia Rd'. Words are kept as recorded, only spacing and case change."""
    words = re.sub(r"\s+", " ", addr.strip()).split(" ")
    return " ".join(w if re.match(r"^\d", w) else w[:1].upper() + w[1:].lower() for w in words)


def assemble():
    manifest = json.loads((OUT / "manifest.json").read_text())
    ox, oy = manifest["origin"]
    rows, seen = [], set()
    raw = PARCELS.read_bytes()
    for r in csv.DictReader(raw.decode().splitlines()):
        addr = r["site_addr"].strip()
        if not re.match(r"^[1-9]\d*[A-Z]?(-\d+[A-Z]?)?\s+\S", addr):
            continue  # no street number: a lot, a right of way or a blank
        label = title(addr)
        key = (label, r["loc_id"])
        if key in seen:
            continue
        seen.add(key)
        x, y = float(r["x_ft"]), float(r["y_ft"])
        rows.append([label, round((x - ox) * 10), round((y - oy) * 10), r["loc_id"]])
    rows.sort(key=lambda a: (a[0].split(" ", 1)[-1], int(re.match(r"\d+", a[0]).group()), a[0], a[3]))
    doc = dict(
        schema=SCHEMA,
        snapshot=manifest["snapshot"],
        source=dict(path=PARCELS.relative_to(ROOT).as_posix(), sha256=hashlib.sha256(raw).hexdigest()),
        fields=["site address as recorded, case changed", "east, local tenths of a foot",
                "north, local tenths of a foot", "MassGIS parcel LOC_ID"],
        note="MassGIS parcel label point, not a surveyed door. Parcel lines are for planning only.",
        addresses=rows,
    )
    data = json.dumps(doc, separators=(",", ":"), sort_keys=True, ensure_ascii=False).encode()
    return {"addresses.json.gz": gzip.compress(data, compresslevel=9, mtime=0)}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="rebuild in memory and compare")
    args = parser.parse_args(argv)
    files = assemble()
    if args.check:
        bad = [n for n, d in files.items() if not (FEEL / n).is_file() or (FEEL / n).read_bytes() != d]
        extra = sorted({p.name for p in FEEL.glob("*") if p.is_file() and p.name != "README.md"} - set(files))
        if bad or extra:
            raise SystemExit(f"FAIL data/medford/walk/feel/ differs from a rebuild: {', '.join(bad + extra)}. "
                             "Run python3 -m medford_walk.feel")
        print(f"data/medford/walk/feel/ matches a rebuild: {len(files)} file")
        return 0
    FEEL.mkdir(parents=True, exist_ok=True)
    for name, data in files.items():
        (FEEL / name).write_bytes(data)
    n = len(json.loads(gzip.decompress(files["addresses.json.gz"]))["addresses"])
    print(f"data/medford/walk/feel/addresses.json.gz: {n} addresses")
    return 0


if __name__ == "__main__":
    sys.exit(main())
