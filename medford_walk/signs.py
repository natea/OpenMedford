"""Build data/medford/walk/fronts/signs.json.gz: business names OpenStreetMap records, for sign boards.

    python3 -m medford_walk.signs           # write the file (needs the registered OSM extract and pyproj)
    python3 -m medford_walk.signs --check   # rebuild and compare when the extract is in place; otherwise
                                            # check the file names the registered extract and is well formed

Reads sources/medford/streets/medford-osm-raw.json, the registered Overpass extract
(osm-medford-overpass-20261227; medford_streets.osm.load_extract checks its SHA-256, timestamp and count).
Keeps each node, way or relation with a `name` and a shop, office, craft or a storefront kind of amenity,
tourism or leisure tag, at its representative point on the Medford grid (tenths of a foot).

The Walk letters a sign board on a shop or office frontage with the recorded name nearest to it. The
name is a record (Map data (c) OpenStreetMap contributors, ODbL); the board, typeface and colours are
illustration. No name is invented and nothing is read from the assessor table.
"""
import argparse
import gzip
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data/medford/walk/fronts/signs.json.gz"
SCHEMA = 1
AMENITY = {"restaurant", "cafe", "bar", "pub", "fast_food", "ice_cream", "bank", "pharmacy", "clinic", "dentist",
           "doctors", "veterinary", "post_office", "library", "theatre", "cinema", "community_centre",
           "childcare", "car_rental", "car_wash", "fuel", "nightclub", "arts_centre", "bureau_de_change",
           "money_transfer", "driving_school", "music_school", "language_school", "townhall", "courthouse"}
TOURISM = {"hotel", "motel", "guest_house", "museum", "gallery"}
LEISURE = {"fitness_centre", "sports_centre", "dance", "bowling_alley", "amusement_arcade"}


def kind(t):
    for k in ("shop", "office", "craft"):
        if t.get(k):
            return f"{k}={t[k]}"
    if t.get("amenity") in AMENITY:
        return "amenity=" + t["amenity"]
    if t.get("tourism") in TOURISM:
        return "tourism=" + t["tourism"]
    if t.get("leisure") in LEISURE:
        return "leisure=" + t["leisure"]
    return None


def assemble():
    from medford_streets import common, sources
    from medford_streets.osm import load_extract, rep_point
    _, els = load_extract()
    proj = common.Projector()
    signs = []
    for e in els:
        t = e.get("tags", {})
        name = " ".join(str(t.get("name", "")).split())
        k = kind(t)
        if not name or not k:
            continue
        rp = rep_point(e)
        if not rp:
            continue
        x, y = proj.point(rp[1], rp[0])
        signs.append([x, y, name, k, f"{e['type']}/{e['id']}"])
    signs.sort(key=lambda s: s[4])
    doc = dict(schema=SCHEMA, source=sources.OSM_SOURCE_ID, extract_sha256=sources.OSM_SHA256,
               attribution="Map data (c) OpenStreetMap contributors, ODbL 1.0",
               about="Business names recorded in OpenStreetMap with a storefront kind of tag, at the element's "
                     "representative point. The Walk letters the nearest shop or office sign board with one; "
                     "the board, typeface and colours are illustration.",
               fields=["x", "y", "name", "tag", "osm"], signs=signs)
    raw = json.dumps(doc, separators=(",", ":"), ensure_ascii=False, allow_nan=False).encode()
    return gzip.compress(raw, compresslevel=9, mtime=0)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args(argv)
    rel = OUT.relative_to(ROOT).as_posix()
    from medford_streets import sources
    if args.check:
        if not OUT.is_file():
            raise SystemExit(f"FAIL {rel} is missing; run python3 -m medford_walk.signs")
        doc = json.loads(gzip.decompress(OUT.read_bytes()))
        if doc.get("source") != sources.OSM_SOURCE_ID or doc.get("extract_sha256") != sources.OSM_SHA256:
            raise SystemExit(f"FAIL {rel} does not name the registered OSM extract")
        for s in doc["signs"]:
            if not (len(s) == 5 and all(isinstance(v, int) for v in s[:2]) and s[2] and "=" in s[3]):
                raise SystemExit(f"FAIL {rel} has a malformed sign {s!r}")
        try:
            import pyproj  # noqa: F401
            have = sources.OSM_RAW.is_file()
        except ImportError:
            have = False
        if have and OUT.read_bytes() != assemble():
            raise SystemExit(f"FAIL {rel} differs from a rebuild; run python3 -m medford_walk.signs")
        print(f"{rel} {'matches a rebuild' if have else 'names the registered extract (no extract here to rebuild)'}:"
              f" {len(doc['signs'])} names")
        return 0
    data = assemble()
    OUT.write_bytes(data)
    print(f"{rel} {len(data):,} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
