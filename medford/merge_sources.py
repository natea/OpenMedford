#!/usr/bin/env python3
"""Merge the Medford Stage 1 lane registers into one source register.

Reads every data/medford/source-dates.d/<lane>.csv, checks that each file
has the shared header and that every row has the same number of fields,
rejects a blank or repeated source_id, and writes
data/medford/source-dates.csv sorted by source_id with a leading `lane`
column (the lane file name without .csv). Lane files are never edited.

Usage: python3 medford/merge_sources.py [--check]
  --check  build the register in memory and fail if the file on disk differs.
Standard library only.
"""
import argparse
import collections
import csv
import hashlib
import io
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LANES = ROOT / "data" / "medford" / "source-dates.d"
OUT = ROOT / "data" / "medford" / "source-dates.csv"
HEADER = ["source_id", "publisher", "title", "url", "layer", "edition",
          "retrieved_utc", "feature_count", "crs", "license", "sha256",
          "local_path", "notes"]


class MergeError(Exception):
    pass


def read_lane(path):
    with path.open(newline="", encoding="utf-8") as handle:
        rows = list(csv.reader(handle))
    if not rows:
        raise MergeError(f"{path.relative_to(ROOT)}: empty file")
    if rows[0] != HEADER:
        raise MergeError(f"{path.relative_to(ROOT)}: header differs from the shared header: {rows[0]}")
    body = []
    for number, row in enumerate(rows[1:], start=2):
        if not any(cell.strip() for cell in row):
            raise MergeError(f"{path.relative_to(ROOT)}:{number}: blank row")
        if len(row) != len(HEADER):
            raise MergeError(f"{path.relative_to(ROOT)}:{number}: {len(row)} fields, expected {len(HEADER)}")
        if not row[0].strip():
            raise MergeError(f"{path.relative_to(ROOT)}:{number}: blank source_id")
        body.append((number, row))
    return body


def build():
    files = sorted(LANES.glob("*.csv"))
    if not files:
        raise MergeError(f"no lane files in {LANES.relative_to(ROOT)}")
    seen = {}
    merged = []
    per_lane = collections.Counter()
    for path in files:
        lane = path.stem
        for number, row in read_lane(path):
            where = f"{path.relative_to(ROOT)}:{number}"
            if row[0] in seen:
                raise MergeError(f"duplicate source_id {row[0]!r} at {where} and {seen[row[0]]}")
            seen[row[0]] = where
            merged.append([lane] + row)
            per_lane[lane] += 1
    merged.sort(key=lambda r: r[1])
    buffer = io.StringIO()
    writer = csv.writer(buffer, lineterminator="\n")
    writer.writerow(["lane"] + HEADER)
    writer.writerows(merged)
    return buffer.getvalue().encode("utf-8"), per_lane, len(files)


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true", help="fail if the register on disk is out of date")
    args = parser.parse_args()
    try:
        data, per_lane, file_count = build()
    except MergeError as exc:
        print(f"merge_sources: FAIL: {exc}", file=sys.stderr)
        return 1
    rows = sum(per_lane.values())
    digest = hashlib.sha256(data).hexdigest()
    print(f"lane files {file_count}, rows {rows}, fields per row {len(HEADER) + 1}, duplicate source_id 0")
    for lane in sorted(per_lane):
        print(f"  {lane:<15} {per_lane[lane]:>4}")
    if args.check:
        current = OUT.read_bytes() if OUT.exists() else b""
        if current != data:
            print(f"merge_sources: FAIL: {OUT.relative_to(ROOT)} is out of date; run python3 medford/merge_sources.py",
                  file=sys.stderr)
            return 1
        print(f"{OUT.relative_to(ROOT)} up to date, sha256 {digest}")
        return 0
    OUT.write_bytes(data)
    print(f"wrote {OUT.relative_to(ROOT)}, sha256 {digest}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
