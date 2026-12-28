#!/usr/bin/env python3
"""Transcribe the City of Medford tree planting lists for 2020 to 2022.

Reads the owner-supplied documents in sources/medford/trees/ and writes
data/medford/tree-plantings.csv, one row per source entry, keeping the
location and species text as written. Nothing is geocoded.

Needs `pdftotext` (poppler) on PATH for the two PDF lists.
Usage: python3 medford/tree_plantings.py [--check]
"""
import csv
import html
import io
import re
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "sources" / "medford" / "trees"
OUT = ROOT / "data" / "medford" / "tree-plantings.csv"
F2020 = "Fall-2020-Tree-Planting-FINAL.pdf"
F2021 = "New-Trees-Planted-in-2021.pdf"
F2022 = "2022NewTreePlantings.xlsx"
STATED = {2020: 120, 2021: 209, 2022: 181}
FIELDS = ["year", "source_file", "entry", "location_text", "tree_count",
          "count_basis", "species_text"]


def pdf_lines(name):
    text = subprocess.run(["pdftotext", "-layout", str(SRC / name), "-"],
                          check=True, capture_output=True, text=True).stdout
    return text.replace("\f", "\n").split("\n")


def squash(text):
    return re.sub(r"\s+", " ", text).strip()


def list_count(text):
    """Sum counts written in a species cell: '(3) Red maple' or '4 Red maple'."""
    found = re.findall(r"\((\d+)\)|(?:^|,\s*)(\d+)\s+[A-Za-z]", text)
    if not found:
        return None
    return sum(int(x or y) for x, y in found)


def read_2020():
    rows, cur = [], None
    started = False
    for line in pdf_lines(F2020):
        if not started:
            started = line.strip().startswith("Location")
            continue
        if not line.strip():
            continue
        cols = re.split(r"\s{2,}", line.strip())
        indent = len(line) - len(line.lstrip())
        if indent > 20:                       # wrapped species cell
            cur["species_text"] += " " + line.strip()
            continue
        m = re.match(r"^(.*?\S)\s+(\d+)\s{2,}(\S.*)$", line.strip())
        if m and len(cols) >= 2:
            cur = {"location_text": m.group(1), "tree_count": int(m.group(2)),
                   "count_basis": "stated", "species_text": m.group(3)}
            rows.append(cur)
        elif len(cols) == 2:                  # no count printed
            cur = {"location_text": cols[0], "tree_count": 1,
                   "count_basis": "not printed, read as one",
                   "species_text": cols[1]}
            rows.append(cur)
        else:                                 # wrapped location cell
            cur["location_text"] += " " + line.strip()
    return rows


def read_2021():
    lines = pdf_lines(F2021)
    start = next(i for i, l in enumerate(lines) if "Street Number" in l)
    park = next(i for i, l in enumerate(lines) if l.strip() == "Public Spaces")
    rows = []
    for line in lines[start + 1:park]:
        if not line.strip():
            continue
        m = re.match(r"^\s*(\d+)\s{2,}(.*?\S)\s{2,}(\S.*)$", line)
        if not m:
            raise SystemExit(f"2021: cannot read line: {line!r}")
        species = m.group(3)
        c = re.match(r"\((\d+)\)\s*", species)
        rows.append({"location_text": f"{m.group(1)} {m.group(2)}",
                     "tree_count": int(c.group(1)) if c else 1,
                     "count_basis": "stated" if c else "one line, one tree",
                     "species_text": species})
    held = []
    for line in lines[park + 1:]:
        if not line.strip():
            continue
        body = line[5:] if line.startswith("     ") else line.lstrip()
        if line[5:6].strip():                 # a park name starts in column 6
            name, _, rest = body.partition("  ")
            held.append(rest.strip())
            species = squash(" ".join(held))
            count = list_count(species)
            if count is None:
                raise SystemExit(f"2021: cannot count {name}: {species!r}")
            rows.append({"location_text": name.strip(), "tree_count": count,
                         "count_basis": "sum of counts in the cell",
                         "species_text": species})
            held = []
        else:
            held.append(body.strip())
    if held:
        raise SystemExit(f"2021: unassigned text: {held!r}")
    return rows


def read_2022():
    z = zipfile.ZipFile(SRC / F2022)
    shared = [html.unescape("".join(re.findall(r"<t[^>]*>([^<]*)</t>", si)))
              for si in re.findall(r"<si>(.*?)</si>",
                                   z.read("xl/sharedStrings.xml").decode(), flags=re.S)]
    sheet = z.read("xl/worksheets/sheet1.xml").decode()
    rows, place = [], ""
    for n, body in re.findall(r'<row [^>]*?r="(\d+)"[^>]*>(.*?)</row>', sheet, flags=re.S):
        cells = {}
        for attrs, inner in re.findall(r"<c ([^>]*?)(?:/>|>(.*?)</c>)", body, flags=re.S):
            col = re.search(r'r="([A-Z]+)\d+"', attrs).group(1)
            v = re.search(r"<v>([^<]*)</v>", inner or "")
            if not v:
                continue
            cells[col] = (shared[int(v.group(1))] if 't="s"' in attrs
                          else html.unescape(v.group(1))).strip()
        if n == "1" or not any(cells.values()):
            continue
        a, b, c_note = cells.get("A", ""), cells.get("B", ""), cells.get("C", "")
        species = cells.get("E") or cells.get("D") or ""
        m = re.match(r"(\d+)\s+trees?$", c_note or b, flags=re.I)
        if m:                                   # a park block: name, then counts
            place = squash(f"{a} {b if c_note else ''}") or place
            row = {"location_text": place, "tree_count": int(m.group(1)),
                   "count_basis": "stated"}
        else:
            place = ""
            c = re.match(r"\((\d+)\)\s*", species)
            row = {"location_text": squash(f"{a} {b}"),
                   "tree_count": int(c.group(1)) if c else 1,
                   "count_basis": "stated" if c else "one line, one tree"}
            if c_note:
                row["location_text"] += f" ({c_note})"
        row["species_text"] = species
        rows.append(row)
    return rows


def build():
    out = io.StringIO()
    w = csv.DictWriter(out, FIELDS, lineterminator="\n")
    w.writeheader()
    totals = {}
    for year, name, reader in ((2020, F2020, read_2020), (2021, F2021, read_2021),
                               (2022, F2022, read_2022)):
        rows = reader()
        totals[year] = (len(rows), sum(r["tree_count"] for r in rows))
        for i, r in enumerate(rows, 1):
            w.writerow({"year": year, "source_file": name, "entry": i,
                        **{k: squash(str(v)) for k, v in r.items()}})
    return out.getvalue(), totals


def main():
    text, totals = build()
    for year, (rows, trees) in totals.items():
        diff = trees - STATED[year]
        print(f"{year}: {rows} entries, {trees} trees, document states {STATED[year]}"
              f" (difference {diff:+d})")
    if "--check" in sys.argv:
        if OUT.read_text(encoding="utf-8") != text:
            raise SystemExit("data/medford/tree-plantings.csv is out of date")
        print("tree-plantings.csv matches the sources")
    else:
        OUT.parent.mkdir(parents=True, exist_ok=True)
        OUT.write_text(text, encoding="utf-8")


if __name__ == "__main__":
    main()
