"""Check data/medford/walk/ and the files it names. Standard library only.

    python3 -m medford_walk.check

Fails, naming the file, when:
  - a tile's SHA-256 or size differs from the manifest, or a tile on disk is not listed;
  - the structures in the tiles are not exactly the rows of data/medford/footprints.csv, each once,
    with the same STRUCT_ID, imagery and source type;
  - a parcel LOC_ID of data/medford/parcels.csv is in no tile, or a tile holds one that is not there;
  - a file the view reads from another folder (OpenStreetMap, City of Medford GIS, terrain, transit)
    is missing or its SHA-256 differs from the manifest, so the manifest is stale;
  - an OpenStreetMap file lacks its attribution, or a City file lacks its reuse notice;
  - the counts in the manifest differ from their sources' own counts;
  - the City set is named and a no-city build is expected, or the reverse (--no-city).
"""
import argparse
import csv
import gzip
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from medford_walk import CITY_LAYERS, CITY_NOTICE, OSM_ATTRIBUTION, OSM_LAYERS, OUT, SCHEMA, TILE_FT  # noqa: E402

# Field names a walk file may never hold (personal or sale data).
FORBIDDEN = ("owner", "sale_price", "sale_date", "ls_price", "ls_date", "phone", "notes", "comments")


def fail(msg):
    raise SystemExit(f"FAIL {msg}")


def digest(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def read_csv(path):
    with open(path, newline="", encoding="utf-8") as f:
        return list(csv.DictReader(f))


def check_ref(ref):
    path = ROOT / ref["path"]
    if not path.is_file():
        fail(f"{ref['path']} is named in data/medford/walk/manifest.json but missing")
    if digest(path) != ref["sha256"] or path.stat().st_size != ref["bytes"]:
        fail(f"{ref['path']} changed since data/medford/walk/ was built; run python3 -m medford_walk.build")
    return path


def check(out=OUT, expect_city=None):
    """A summary dict, or SystemExit naming the first problem."""
    mpath = Path(out) / "manifest.json"
    if not mpath.is_file():
        fail(f"{mpath} is missing; run python3 -m medford_walk.build")
    m = json.loads(mpath.read_text())
    if m.get("schema") != SCHEMA or m.get("tile_ft") != TILE_FT:
        fail("manifest schema or tile size differs from medford_walk")
    listed = {t["file"] for t in m["tiles"]}
    on_disk = {p.relative_to(out).as_posix() for p in Path(out).rglob("*.json.gz")}
    # --- gauntlet pieces (walk-feel): data/medford/walk/<piece>/ folders are checked by their own builders.
    on_disk = {n for n in on_disk if "/" not in n or n.startswith("tiles/")}
    # --- end gauntlet pieces
    if on_disk - listed:
        fail(f"tile files not in the manifest: {sorted(on_disk - listed)[:5]}")

    foot = {r["source_row"]: r for r in read_csv(ROOT / m["massgis"]["footprints"]["path"])}
    parcels = {r["loc_id"] for r in read_csv(ROOT / m["massgis"]["parcels_table"]["path"])}
    check_ref(m["massgis"]["footprints"])
    check_ref(m["massgis"]["parcels_table"])
    seen_rows, seen_lots, parts = set(), set(), 0
    for t in m["tiles"]:
        path = Path(out) / t["file"]
        if not path.is_file():
            fail(f"{path} is listed but missing")
        if digest(path) != t["sha256"] or path.stat().st_size != t["bytes"]:
            fail(f"{path} differs from its manifest entry; rebuild it")
        raw = gzip.decompress(path.read_bytes())
        low = raw.decode().lower()
        for word in FORBIDDEN:
            if f'"{word}' in low:
                fail(f"{path} holds a forbidden field {word!r}")
        d = json.loads(raw)
        if d["tile"] != t["tile"] or len(d["b"]) != t["buildings"] or len(d["p"]) != t["parcels"]:
            fail(f"{path} does not match its manifest counts")
        i, j = t["tile"]
        for row, struct_id, imagery_date, imagery, source_type, rings in d["b"]:
            r = foot.get(str(row))
            if r is None or row in seen_rows:
                fail(f"{path}: structure row {row} is not in footprints.csv or is drawn twice")
            if (r["struct_id"], r["imagery_date"], r["imagery"], r["source_type"]) != (
                    struct_id, imagery_date, imagery, source_type):
                fail(f"{path}: row {row} does not match footprints.csv")
            if not rings or any(len(ring) < 6 or len(ring) % 2 for poly in rings for ring in poly):
                fail(f"{path}: row {row} has no outline")
            seen_rows.add(row)
        lo_x, lo_y, hi_x, hi_y = i * TILE_FT * 10, j * TILE_FT * 10, (i + 1) * TILE_FT * 10, (j + 1) * TILE_FT * 10
        for loc_id, _addr, _poly_type, rings in d["p"]:
            if loc_id not in parcels:
                fail(f"{path}: parcel {loc_id} is not in parcels.csv")
            for poly in rings:
                for ring in poly:
                    xs, ys = ring[0::2], ring[1::2]
                    if min(xs) < lo_x - 1 or max(xs) > hi_x + 1 or min(ys) < lo_y - 1 or max(ys) > hi_y + 1:
                        fail(f"{path}: parcel {loc_id} reaches outside its tile")
            seen_lots.add(loc_id)
            parts += 1
    if len(seen_rows) != len(foot) or m["counts"]["buildings"] != len(foot):
        fail(f"tiles hold {len(seen_rows)} structures, footprints.csv has {len(foot)}")
    if seen_lots != parcels or m["counts"]["parcels"] != len(parcels) or m["counts"]["parcel_parts"] != parts:
        fail(f"tiles hold {len(seen_lots)} parcels, parcels.csv has {len(parcels)}")

    osm = m["osm"]
    if osm["attribution"] != OSM_ATTRIBUTION or [r["key"] for r in osm["layers"]] != list(OSM_LAYERS):
        fail("the OpenStreetMap attribution or layer list in the manifest is wrong")
    om = json.loads(check_ref(osm["manifest"]).read_text())
    check_ref(osm["places"])
    counts = {e["layer"]: e["count"] for e in om["layers"]}
    for ref in osm["layers"]:
        text = gzip.decompress(check_ref(ref).read_bytes()).decode()
        if OSM_ATTRIBUTION not in text or ref["count"] != counts[ref["key"]]:
            fail(f"{ref['path']} lacks the OpenStreetMap attribution or its count changed")
    for ref in m["layers"]:
        check_ref(ref)

    city = m["city"]
    if expect_city is not None and (city is not None) != expect_city:
        fail("the City set is " + ("named" if city else "not named") + " in the manifest")
    city_files = 0
    if city is not None:
        if city["notice"] != CITY_NOTICE or [r["key"] for r in city["layers"]] != list(CITY_LAYERS):
            fail("the City notice or layer list in the manifest is wrong")
        sm = json.loads(check_ref(city["streetscape"]).read_text())
        scount = {e["key"]: e["count"] for e in sm["layers"]}
        for ref in city["layers"]:
            text = gzip.decompress(check_ref(ref).read_bytes()).decode()
            if CITY_NOTICE not in text or ref["count"] != scount[ref["key"]]:
                fail(f"{ref['path']} lacks the City notice or its count changed")
            city_files += 1
        hv = json.loads(check_ref(city["heights_validation"]).read_text())
        heights = read_csv(check_ref(city["heights"]))
        with_height = [h for h in heights if h["height_ft"]]
        if len(with_height) != hv["matched_with_height"] or city["heights"]["count"] != len(with_height):
            fail("City heights count differs from heights-validation.json")
        for h in heights:
            if foot.get(h["source_row"], {}).get("struct_id") != h["struct_id"]:
                fail(f"City height row {h['source_row']} names a structure that is not in footprints.csv")
        trees = json.loads(gzip.decompress(check_ref(city["trees"]).read_bytes()))
        if trees["notice"] != CITY_NOTICE or len(trees["trees"]) != city["trees"]["count"]:
            fail("City tree inventory notice or count differs")
        city_files += 3
    return dict(tiles=len(m["tiles"]), buildings=len(seen_rows), parcels=len(seen_lots), parcel_parts=parts,
                osm_layers=len(osm["layers"]), city_files=city_files)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--no-city", action="store_true", help="expect a build that names no City file")
    args = parser.parse_args(argv)
    s = check(expect_city=False if args.no_city else None)
    print(f"Medford Walk: {s['tiles']} tiles, {s['buildings']} structures, {s['parcels']} parcels in "
          f"{s['parcel_parts']} parts, {s['osm_layers']} OpenStreetMap layers, "
          + (f"{s['city_files']} City files" if s["city_files"] else "no City files"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
