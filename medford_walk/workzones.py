"""Work zones for the Medford Walk, from City of Medford street-work permits.

    python3 -m medford_walk.workzones           # write data/medford/permits/workzones.json
    python3 -m medford_walk.workzones --check   # rebuild in memory and compare

Reads data/medford/permits/street-work.csv (permits transcribed from the City's public permit search;
its README has the source and limits) and places each permit marked work_zone=yes at the assessor
parcel with the same site address (data/medford/parcels.csv). Permits at one address make one zone.
A permit whose address matches no single parcel is listed under `unplaced` and draws nothing: no
location is guessed. Standard library only.
"""
import argparse
import csv
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PERMITS = ROOT / "data/medford/permits/street-work.csv"
PARCELS = ROOT / "data/medford/parcels.csv"
OUT = ROOT / "data/medford/permits/workzones.json"
ORIGIN = (763000, 2978000)  # the Walk's local origin, Massachusetts Mainland state plane feet
ACTIVE_DAYS = 60            # illustration: the search gives an issue date and no end date


def norm(address):
    return re.sub(r"\s+", " ", address.upper()).strip()


def build():
    places, ranges = {}, []
    with PARCELS.open(encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            key = norm(r["site_addr"])
            if key and r["x_ft"] and r["y_ft"]:
                at = (float(r["x_ft"]), float(r["y_ft"]))
                places.setdefault(key, []).append(at)
                # A lot the assessor lists by a range of numbers ("100-120 MAIN ST") holds each number in it.
                m = re.fullmatch(r"(\d+)-(\d+) (.+)", key)
                if m and int(m[1]) < int(m[2]):
                    ranges.append((int(m[1]), int(m[2]), m[3], at))

    def find(address):
        at = places.get(address, [])
        m = re.fullmatch(r"(\d+) (.+)", address)
        if not at and m:
            at = [p for lo, hi, street, p in ranges if street == m[2] and lo <= int(m[1]) <= hi]
        return sorted(set(at))
    zones, unplaced = {}, []
    with PERMITS.open(encoding="utf-8", newline="") as f:
        rows = list(csv.DictReader(f))
    for r in rows:
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", r["issue_date"]) or r["work_zone"] not in ("yes", "no"):
            raise SystemExit(f"{r['permit']}: bad issue_date or work_zone")
        if r["work_zone"] != "yes":
            continue
        # One address, one place: condominium units share a lot, so the same point may repeat.
        points = find(norm(r["address"]))
        if len(points) != 1:
            unplaced.append(dict(permit=r["permit"], address=r["address"],
                                 why="no parcel has this site address" if not points else "several parcels have this site address"))
            continue
        x, y = points[0]
        z = zones.setdefault(norm(r["address"]), dict(
            address=norm(r["address"]), x=round(x - ORIGIN[0], 1), y=round(y - ORIGIN[1], 1), permits=[]))
        z["permits"].append(dict(permit=r["permit"], type=r["permit_type"], work=r["work"], issued=r["issue_date"]))
    out = sorted(zones.values(), key=lambda z: z["address"])
    for z in out:
        z["permits"].sort(key=lambda p: (p["issued"], p["permit"]))
    return dict(
        source="data/medford/permits/street-work.csv",
        publisher="City of Medford, public permit search", observed="2026-12-30",
        notice="Where a permit was issued, not where work was seen. Each zone stands at its parcel's centre point.",
        unit="US survey foot", origin=list(ORIGIN), active_days=ACTIVE_DAYS,
        permits=len(rows), zones=out, unplaced=unplaced)


def text(doc):
    return json.dumps(doc, indent=1) + "\n"


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--check", action="store_true")
    args = ap.parse_args()
    doc = build()
    if args.check:
        if not OUT.is_file() or OUT.read_text(encoding="utf-8") != text(doc):
            sys.exit("data/medford/permits/workzones.json does not match a rebuild: run python3 -m medford_walk.workzones")
        print(f"work zones: {len(doc['zones'])} zones from {doc['permits']} permits, {len(doc['unplaced'])} unplaced, matches a rebuild")
        return
    OUT.write_text(text(doc), encoding="utf-8", newline="\n")
    print(f"{OUT.relative_to(ROOT)}: {len(doc['zones'])} zones from {doc['permits']} permits")
    for u in doc["unplaced"]:
        print("  unplaced:", u["permit"], u["address"], "-", u["why"])


if __name__ == "__main__":
    main()
