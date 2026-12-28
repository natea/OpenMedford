"""Count rows in a Medford table, so every number in the Medford docs comes from a command.

Standard library only. Used by data/medford/README.md and the Medford section of BASELINE.md;
medford/check_pages.py --docs reruns every command in those files and compares the output.

    python3 medford/counts.py data/medford/parcels.csv                  # rows
    python3 medford/counts.py data/medford/parcels.csv --by poly_type   # rows per value
    python3 medford/counts.py data/medford/parcels.csv --split flags    # rows per "|"-separated flag
    python3 medford/counts.py data/medford/parcels.csv --distinct loc_id
    python3 medford/counts.py data/medford/parcels.csv --blank map_par_id
    python3 medford/counts.py data/medford/footprints.csv --filled height_ft
    python3 medford/counts.py data/medford/city/heights-validation.json --key matched
"""
import argparse
from collections import Counter
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("path", help="A CSV table, or a JSON file with --key")
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--by", metavar="COLUMN", help="Rows per value, most first")
    group.add_argument("--split", metavar="COLUMN", help="Rows per '|'-separated value, most first")
    group.add_argument("--distinct", metavar="COLUMN", help="Distinct non-blank values")
    group.add_argument("--blank", metavar="COLUMN", help="Rows where the column is blank")
    group.add_argument("--filled", metavar="COLUMN", help="Rows where the column is not blank")
    group.add_argument("--key", metavar="KEY", help="A value from a JSON file; dots reach into objects")
    args = parser.parse_args()
    path = ROOT / args.path
    if args.key:
        value = json.loads(path.read_text(encoding="utf-8"))
        for part in args.key.split("."):
            value = value[part]
        print(value)
        return
    with open(path, encoding="utf-8", newline="") as stream:
        rows = list(csv.DictReader(stream))
    if args.by or args.split:
        col = args.by or args.split
        counts = Counter(v for r in rows for v in ((r[col].split("|") if r[col] else []) if args.split else [r[col]]))
        for value, n in sorted(counts.items(), key=lambda kv: (-kv[1], kv[0])):
            print(value or "(blank)", n)
    elif args.distinct:
        print(len({r[args.distinct] for r in rows if r[args.distinct]}), "distinct", args.distinct)
    elif args.blank:
        print(sum(1 for r in rows if not r[args.blank]), "blank", args.blank)
    elif args.filled:
        print(sum(1 for r in rows if r[args.filled]), "with", args.filled)
    else:
        print(len(rows), "rows")


if __name__ == "__main__":
    main()
