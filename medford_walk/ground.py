"""Build data/medford/walk/ground/parcel-ground.json: which parcels the walk paves.

    python3 -m medford_walk.ground          # write the file
    python3 -m medford_walk.ground --check  # rebuild in memory and compare byte for byte

Medford maps no yard, lot or lawn surface. The illustrated street section (medford/walk/src/ground.mjs)
draws a lawn under ground nobody mapped, which is right for a house lot and wrong for the parking lot
of a store. This file lists the parcels whose assessed use is commercial, industrial or parking, read
from data/medford/assessor.csv (MassGIS standardized assessor table, joined by LOC_ID; rows are units,
so a parcel is paved when any of its rows is). The walk paves those lots in asphalt. That surface is
illustration; the use code is the record it is drawn from. Standard library only.
"""
import argparse
import csv
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSESSOR = ROOT / "data/medford/assessor.csv"
OUT = ROOT / "data/medford/walk/ground/parcel-ground.json"

# Massachusetts property class codes: 3xx commercial, 4xx industrial. Codes are written with a fourth
# character (1010 is class 101); a leading 0 marks a mixed-use class (0325 is mixed use, mostly retail).
PAVED_CLASS = re.compile(r"^0?[34]")
PAVED_WORDS = re.compile(r"parking|garage|gas station|service station|auto|car wash|warehouse|"
                         r"retail|store|shopping|office|bank|restaurant|commercial|industrial", re.I)
RULE = ("paved when any assessor row of the parcel has a commercial (3xx) or industrial (4xx) class code, "
        "or a use description naming parking, garages, auto service, warehouses, shops, offices, banks or "
        "restaurants")


def paved(code, desc):
    return bool(PAVED_CLASS.match(code or "")) or bool(PAVED_WORDS.search(desc or ""))


def build():
    raw = ASSESSOR.read_bytes()
    rows = list(csv.DictReader(raw.decode("utf-8").splitlines()))
    lots = sorted({r["loc_id"] for r in rows if r["loc_id"] and paved(r["use_code"], r["use_desc"])})
    doc = {
        "schema": 1,
        "what": "parcels the illustrated walk paves in asphalt (LOC_ID)",
        "illustration": "the lot surface is illustration; the assessed use is the record",
        "rule": RULE,
        "source": {"path": ASSESSOR.relative_to(ROOT).as_posix(), "sha256": hashlib.sha256(raw).hexdigest(),
                   "rows": len(rows)},
        "paved": lots,
    }
    return (json.dumps(doc, indent=0, sort_keys=True) + "\n").encode()


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args(argv)
    if not ASSESSOR.is_file():
        print(f"skip: {ASSESSOR.relative_to(ROOT)} is missing")
        return 0
    data = build()
    if a.check:
        if not OUT.is_file() or OUT.read_bytes() != data:
            print(f"FAIL {OUT.relative_to(ROOT)} differs from a rebuild; run python3 -m medford_walk.ground")
            return 1
        print(f"{OUT.relative_to(ROOT)} matches a rebuild")
        return 0
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_bytes(data)
    print(f"{OUT.relative_to(ROOT)}: {len(json.loads(data)['paved'])} paved parcels")
    return 0


if __name__ == "__main__":
    sys.exit(main())
