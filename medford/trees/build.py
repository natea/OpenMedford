"""Build the Medford tree finder data from the City tree inventory snapshot. No network access.

Reads the City of Medford GIS snapshot (task 3.11) and the MassGIS town boundary named in the
profile, and writes a compact projection for medford/trees/:

    data/medford/city/trees.json.gz          tree records, base map and the 2020 to 2022 planting lists
    data/medford/city/trees-validation.json  counts the finder and its tests check against

Usage, from the repository root:

    python3 medford/trees/build.py            # write both files
    python3 medford/trees/build.py --check    # rebuild in memory and compare, byte for byte
    python3 medford/trees/build.py --no-city  # remove both files (the City layer switch)

The City layers state no license, so every output is labelled "reuse terms unconfirmed" and lives
under data/medford/city/. A build with the City snapshot absent removes the two files and the page
says the inventory is not in this build. --check skips, and says so, when the snapshot or the build
libraries (numpy, pyshp, Shapely, pyproj) are absent.

Free-text notes fields (Notes, Additional_Notes) were dropped when the snapshot was taken. This
script stops if either appears. It keeps only the fields listed in FIELDS.
"""
import argparse
import csv
import gzip
import hashlib
import json
import math
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
SNAPSHOT = ROOT / "sources/medford/city-gis/data"
OUT = ROOT / "data/medford/city"
DEST = OUT / "trees.json.gz"
REPORT = OUT / "trees-validation.json"
PLANTINGS = ROOT / "data/medford/tree-plantings.csv"

# The City tree inventory as saved on 2026-12-27 (docs/medford/audit/city-snapshot.md).
INVENTORY = dict(key="tree-inventory", rows=10151,
                 sha256="36038abfcb347cc5eaa5d4af3cb1ba8639349a6882598b45ec73e795da60c673")
# The inventory equals these five layers, row for row, apart from OBJECTID. Checked when present.
PARTS = ("davey-trees", "planted-2022", "planted-2023", "planted-2024", "planted-2025")
BASE = (("road-centerlines", "Road centerlines"), ("ponds", "Ponds"), ("mystic-river", "Mystic River"))
SNAPSHOT_DATE = "2026-12-27"
NOTICE = "City of Medford GIS: reuse terms unconfirmed"
CREDIT = "City of Medford GIS (AxisGIS, CAI Technologies)"
DROPPED = ("Notes", "Additional_Notes")
# Kept fields, in record order after the row, east and north. Strings go through one shared table.
FIELDS = ("Common_Name", "Scientific_Name", "Newly_Planted_Trees_Species", "Newly_Planted_Trees_Latin_Name",
          "City_Wide_Tree_Species", "Diameter_at_Breast_Height", "Condition", "Location_or_Address",
          "Street_Name", "Park_Name", "inspect_dt", "inv_date", "Newly_Planted_Trees_Year")
NUMBERS = ("Diameter_at_Breast_Height", "Newly_Planted_Trees_Year")
STATED = {"2020": 120, "2021": 209, "2022": 181}  # totals printed in the planting documents
SIMPLIFY_FT = 1.0
CLOSE_FT = 3.0


def libraries():
    try:
        import numpy, pyproj, shapefile, shapely  # noqa: F401
    except ImportError as error:
        return str(error)
    return None


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def features(key):
    data = json.loads((SNAPSHOT / f"{key}.geojson").read_bytes())
    return data["features"]


def manifest():
    layers = json.loads((SNAPSHOT / "manifest.json").read_text(encoding="utf-8"))["layers"]
    return {layer["key"]: layer for layer in layers}


def source(entry, label):
    return dict(key=entry["key"], label=label, url=entry["url"], rows=entry["feature_count"],
                retrieved=entry["retrieved_utc"], edited=entry["last_edit_utc"], sha256=entry["geojson_sha256"],
                publisher="City of Medford", credit=CREDIT, terms="No license stated. Reuse terms unconfirmed.")


def tenths(value):
    return int(round(value * 10))


def build():
    import numpy as np
    import shapely
    import shapely.geometry
    from pyproj import Transformer
    from massgis import common, town as profile

    city, town = profile("medford")
    ox, oy = city.grid.origin
    to_grid = Transformer.from_crs("EPSG:4326", city.grid.crs, always_xy=True)

    def grid(geometry):
        return shapely.transform(geometry, lambda xy: np.column_stack(to_grid.transform(xy[:, 0], xy[:, 1])))

    def path(coords):
        out = []
        for x, y in coords:
            out += [tenths(x - ox), tenths(y - oy)]
        return out

    raw = (SNAPSHOT / f"{INVENTORY['key']}.geojson").read_bytes()
    if sha256(raw) != INVENTORY["sha256"]:
        raise SystemExit("The City tree inventory file differs from the 2026-12-27 snapshot. Review it first.")
    inventory = json.loads(raw)["features"]
    meta = manifest()
    entry = meta[INVENTORY["key"]]
    if not (len(inventory) == INVENTORY["rows"] == entry["feature_count"] == entry["live_count_before"]
            == entry["live_count_after"]):
        raise SystemExit("Tree inventory counts differ from the snapshot manifest.")

    # Rows, in file order. OBJECTID is the source row and equals Tree_ID throughout this snapshot.
    strings, index = [], {}

    def code(value):
        if value is None:
            return None
        if value not in index:
            index[value] = len(strings)
            strings.append(value)
        return index[value]

    lon_lat = np.array([f["geometry"]["coordinates"] for f in inventory], dtype=float)
    east, north = to_grid.transform(lon_lat[:, 0], lon_lat[:, 1])
    trees, seen = [], set()
    for f, x, y in zip(inventory, east, north):
        p = f["properties"]
        if f["geometry"]["type"] != "Point":
            raise SystemExit(f"Row {p['OBJECTID']} is not a point.")
        if any(name in p for name in DROPPED):
            raise SystemExit("A free-text notes field is present in the snapshot. It must stay out.")
        if p["OBJECTID"] in seen or p["Tree_ID"] != p["OBJECTID"]:
            raise SystemExit(f"Row {p['OBJECTID']}: OBJECTID repeats or differs from Tree_ID.")
        if p["Forestry_Mun_Tree_Date"] is not None:
            raise SystemExit("Forestry_Mun_Tree_Date now holds values. Decide how to show it.")
        seen.add(p["OBJECTID"])
        record = [p["OBJECTID"], tenths(x - ox), tenths(y - oy)]
        for name in FIELDS:
            value = p[name]
            if name in NUMBERS:
                if value is not None and value != int(value):
                    raise SystemExit(f"Row {p['OBJECTID']}: {name} is not a whole number.")
                record.append(None if value is None else int(value))
            else:
                record.append(code(value))
        trees.append(record)

    # The five parts, when present, must equal the inventory apart from OBJECTID.
    def key(f):
        return json.dumps([f["geometry"]["coordinates"],
                           {k: v for k, v in f["properties"].items() if k != "OBJECTID"}], sort_keys=True)
    parts = {}
    if all((SNAPSHOT / f"{name}.geojson").is_file() for name in PARTS):
        whole = Counter(key(f) for f in inventory)
        rest = Counter(whole)
        for name in PARTS:
            rows = features(name)
            part = Counter(key(f) for f in rows)
            matched = sum((part & whole).values())
            if matched != len(rows) or len(rows) != meta[name]["feature_count"]:
                raise SystemExit(f"{name} no longer matches the inventory row for row.")
            rest -= part
            parts[name] = len(rows)
        if sum(rest.values()):
            raise SystemExit("The inventory holds rows that are in none of its five parts.")

    # Base map: MassGIS town outline, City water polygons and City road centerlines.
    br = common.reader(common.members(common.archive(town.boundary_archive), town.boundary))
    ids = [rec["TOWN_ID"] for rec in br.iterRecords(fields=["TOWN_ID"])]
    if ids.count(town.town_id) != 1:
        raise SystemExit("Expected one boundary row for the town.")
    boundary = common.shapes(br, town.boundary, city.grid)[0][ids.index(town.town_id)]
    outline = [path(ring.coords) for poly in getattr(boundary, "geoms", [boundary])
               for ring in (poly.exterior, *poly.interiors)]

    def simple(g):
        return shapely.simplify(grid(g), SIMPLIFY_FT, preserve_topology=True)

    water = []
    for name in ("ponds", "mystic-river"):
        for f in features(name):
            g = simple(shapely.geometry.shape(f["geometry"]))
            for poly in getattr(g, "geoms", [g]):
                water.append([path(ring.coords) for ring in (poly.exterior, *poly.interiors)])
    streets = []
    for f in features("road-centerlines"):
        g = simple(shapely.geometry.shape(f["geometry"]))
        lines = [path(line.coords) for line in getattr(g, "geoms", [g])]
        streets.append([f["properties"]["ROAD_NAME"] or "", lines])

    # The City's 2020 to 2022 planting lists. Text as written, never placed on the map.
    with PLANTINGS.open(encoding="utf-8", newline="") as stream:
        listed = list(csv.DictReader(stream))
    plantings = [[r["year"], r["source_file"], int(r["entry"]), r["location_text"],
                  int(r["tree_count"]), r["count_basis"], r["species_text"]] for r in listed]

    sources = [source(entry, "Municipal tree inventory")]
    sources += [source(meta[k], label) for k, label in BASE]
    a = town.boundary_archive
    sources.append(dict(key="boundary", label=a.title, url=a.url, rows=town.boundary.rows, retrieved=a.retrieved,
                        edited=town.boundary.date, sha256=a.sha256, publisher="MassGIS", credit=town.boundary_credit,
                        terms="MassGIS public data"))
    data = dict(
        title=city.title, snapshot=town.snapshot, date=SNAPSHOT_DATE, notice=NOTICE, credit=CREDIT,
        crs=city.grid.crs, unit=city.grid.unit, origin=list(city.grid.origin), sources=sources,
        fields=["OBJECTID", "east", "north", *FIELDS], strings=strings, trees=trees,
        outline=outline, water=water, streets=streets,
        plantings=dict(source="data/medford/tree-plantings.csv", stated=STATED, rows=plantings),
    )
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False).encode("utf-8")

    # Counts the page and its tests rely on.
    props = [f["properties"] for f in inventory]
    points = Counter((t[1], t[2]) for t in trees)
    cells = {}
    for i, t in enumerate(trees):
        cells.setdefault((t[1] // 50, t[2] // 50), []).append(i)
    close = 0
    for i, t in enumerate(trees):
        cx, cy = t[1] // 50, t[2] // 50
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                for j in cells.get((cx + dx, cy + dy), ()):
                    u = trees[j]
                    if j > i and math.hypot(u[1] - t[1], u[2] - t[2]) <= CLOSE_FT * 10:
                        close += 1
    inside = shapely.contains_xy(boundary, np.asarray(east), np.asarray(north))
    names = Counter(p["Common_Name"] for p in props)
    by_year = Counter(str(p["Newly_Planted_Trees_Year"]) for p in props if p["Newly_Planted_Trees_Year"])
    listed_trees = Counter()
    for r in listed:
        listed_trees[r["year"]] += int(r["tree_count"])
    report = dict(
        snapshot=town.snapshot, date=SNAPSHOT_DATE, notice=NOTICE, source=entry["url"],
        retrieved=entry["retrieved_utc"], last_edit=entry["last_edit_utc"], sha256=entry["geojson_sha256"],
        rows=len(trees), manifest_rows=entry["feature_count"], live_counts=[entry["live_count_before"],
                                                                            entry["live_count_after"]],
        parts=parts or "not checked: part layers absent",
        planting_year_rows=dict(sorted(by_year.items())), no_planting_year=sum(1 for p in props
                                                                              if not p["Newly_Planted_Trees_Year"]),
        common_names=len([n for n in names if n is not None]), blank_common_name=names[None],
        vacant_site=sum(v for n, v in names.items() if n and n.startswith("Vacant site")), stump=names["Stump"],
        unknown_tree=names["Tree, Unknown"],
        condition=dict(sorted((str(k), v) for k, v in Counter(p["Condition"] for p in props).items())),
        park_named=sum(1 for p in props if p["Park_Name"] not in (None, "N/A")),
        park_na=sum(1 for p in props if p["Park_Name"] == "N/A"), park_blank=sum(1 for p in props if p["Park_Name"] is None),
        parks=len({p["Park_Name"] for p in props} - {None, "N/A"}),
        street_names=len({p["Street_Name"] for p in props} - {None}),
        blank_street=sum(1 for p in props if p["Street_Name"] is None),
        dbh_blank=sum(1 for p in props if p["Diameter_at_Breast_Height"] is None),
        dbh_zero=sum(1 for p in props if p["Diameter_at_Breast_Height"] == 0),
        distinct_points=len(points), shared_points=sum(1 for v in points.values() if v > 1),
        pairs_within_3_ft=close, outside_massgis_boundary=int((~inside).sum()),
        road_centerlines=len(streets), water_polygons=len(water), outline_rings=len(outline),
        plantings=dict(entries=dict(sorted(Counter(r["year"] for r in listed).items())),
                       trees=dict(sorted(listed_trees.items())), stated=STATED),
        payload_bytes=len(payload),
    )
    return payload, report


def remove():
    gone = [p.relative_to(ROOT).as_posix() for p in (DEST, REPORT) if p.is_file()]
    for name in gone:
        (ROOT / name).unlink()
    return gone


def report_bytes(report):
    return (json.dumps(report, indent=2, ensure_ascii=False, sort_keys=True) + "\n").encode("utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true", help="Compare with the committed files")
    parser.add_argument("--no-city", action="store_true", help="Remove the City tree files")
    args = parser.parse_args()
    present = (SNAPSHOT / f"{INVENTORY['key']}.geojson").is_file()
    if args.check:
        missing = libraries()
        if missing or not present:
            print("Medford tree check skipped:", missing or "the City snapshot is absent (sources/medford/city-gis/).")
            return
        payload, report = build()
        if not DEST.is_file() or gzip.decompress(DEST.read_bytes()) != payload:
            raise SystemExit("Medford tree data is stale. Run python3 medford/trees/build.py.")
        if not REPORT.is_file() or REPORT.read_bytes() != report_bytes(report):
            raise SystemExit("Medford tree validation is stale. Run python3 medford/trees/build.py.")
        print(f"Medford tree data matches the City snapshot: {report['rows']:,} records.")
        return
    if args.no_city or not present:
        why = "--no-city" if args.no_city else "the City snapshot is absent"
        print(f"City tree files removed ({why}):", ", ".join(remove()) or "none present")
        return
    payload, report = build()
    OUT.mkdir(parents=True, exist_ok=True)
    DEST.write_bytes(gzip.compress(payload, compresslevel=9, mtime=0))
    REPORT.write_bytes(report_bytes(report))
    print(f"{report['rows']:,} tree records, {report['road_centerlines']} road centerlines, "
          f"{report['water_polygons']} water polygons")
    print(f"{DEST.relative_to(ROOT)}: {DEST.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
