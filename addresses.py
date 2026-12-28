"""Link a city's master address list to parcels for the street viewer's search. Cambridge by default."""
import argparse
import base64
from collections import Counter
import csv
import gzip
import hashlib
import json
from math import cos, pi, radians, sin, sqrt, tan, log
from pathlib import Path
import re
from urllib.parse import urlencode
from urllib.request import urlopen

import cities

ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT / "walk/addresses.json.gz"
BUNDLE, WALK = ROOT / "walk/app.js", ROOT / "walk.html"


def use(city):
    """Point the module at one city's address list, parcel table, atlas page and origin."""
    global CITY, SOURCE, FIELDS, TABLE, PARCELS, ATLAS, ORIGIN
    if city.addresses is None:
        raise SystemExit(f"No address list in the {city.name} profile.")
    if city.grid.crs != "EPSG:2249":
        raise SystemExit("local() converts to EPSG 2249 only. Add the projection for " + city.grid.crs)
    CITY = city
    SOURCE, FIELDS = city.addresses.url, list(city.addresses.fields)
    TABLE, PARCELS = ROOT / "data" / city.addresses.table, ROOT / "data" / city.parcels.table
    ATLAS = ROOT / city.atlas
    ORIGIN = city.grid.origin  # Same local origin as atlas.py


use(cities.load())

# NAD83 Massachusetts Mainland State Plane (EPSG 2249), US survey feet.
AXIS, FLAT, FOOT = 6378137.0, 1 / 298.257222101, 1200 / 3937
ECC = sqrt(2 * FLAT - FLAT ** 2)


def _t(lat):
    return tan(pi / 4 - lat / 2) / ((1 - ECC * sin(lat)) / (1 + ECC * sin(lat))) ** (ECC / 2)


def _m(lat):
    return cos(lat) / sqrt(1 - (ECC * sin(lat)) ** 2)


SOUTH, NORTH, BASE = radians(41 + 43 / 60), radians(42 + 41 / 60), radians(41)
CONE = log(_m(SOUTH) / _m(NORTH)) / log(_t(SOUTH) / _t(NORTH))
SCALE = AXIS * _m(SOUTH) / (CONE * _t(SOUTH) ** CONE)


def local(lat, lon):
    """Convert degrees to feet east and north of the viewer's origin."""
    r, turn = SCALE * _t(radians(lat)) ** CONE, CONE * radians(lon + 71.5)
    x = (200000 + r * sin(turn)) / FOOT
    y = (750000 + SCALE * _t(BASE) ** CONE - r * cos(turn)) / FOOT
    return round(x - ORIGIN[0], 1), round(y - ORIGIN[1], 1)


def rows(path):
    with path.open(encoding="utf-8", newline="") as stream:
        return list(csv.DictReader(stream))


def fetch():
    query = urlencode({"$select": ",".join(FIELDS), "$order": "address_id", "$limit": 100000})
    with urlopen(f"{SOURCE}?{query}", timeout=90) as res:
        found = list(csv.DictReader(res.read().decode("utf-8-sig").splitlines()))
    if len(found) < CITY.addresses.min_rows or list(found[0]) != FIELDS:
        raise SystemExit("The address list changed shape. Review the source before updating.")
    # A City export that lost rows should stop here, not empty the search.
    if TABLE.is_file() and len(found) < 0.98 * len(rows(TABLE)):
        raise SystemExit(f"Only {len(found)} addresses. Review the source before updating.")
    found.sort(key=lambda r: int(r["address_id"]))
    with TABLE.open("w", encoding="utf-8", newline="") as stream:
        out = csv.DictWriter(stream, FIELDS, lineterminator="\n")
        out.writeheader()
        out.writerows(found)


def link(addresses, parcels):
    """Link an address to a lot only when its map-lot names exactly one parcel.

    Placeholder codes such as --RR mark railroad land, not a numbered lot. Every
    other address keeps the City's own point and no lot. Most stand in a street."""
    count = Counter(p["ml"] for p in parcels)
    lots = {p["ml"]: p["loc_id"] for p in parcels
            if count[p["ml"]] == 1 and "nonstandard_ml" not in p["flags"].split("|")}
    linked = [[a["full_addr"], lots[a["maplot"]], a["building_id"]]
              for a in addresses if a["maplot"] in lots]
    points = [[a["full_addr"], "", a["building_id"], *local(float(a["latitude"]), float(a["longitude"]))]
              for a in addresses if a["maplot"] not in lots and a["latitude"] and a["longitude"]]
    return linked, points, len(addresses) - len(linked) - len(points)


def embed(write=True):
    """Place the linked file in the built atlas and walk. The code in them stays the same,
    so this matches a rebuild with atlas.py and street_build.py. Return stale file names."""
    stale = []

    def put(path, pattern, value):
        old = path.read_bytes()
        new, n = re.subn(pattern, lambda m: m[1] + value.encode(), old)
        if n != 1:
            raise SystemExit(f"Expected one embedded reference in {path.name}, found {n}")
        if new != old:
            stale.append(path.name)
            if write:
                path.write_bytes(new)

    data = OUTPUT.read_bytes()
    put(ATLAS, rb'(id="addresses">)[^<]*', base64.b64encode(data).decode())
    put(BUNDLE, rb"(addresses\.json\.gz\?v=)[0-9a-f]{12}", hashlib.sha256(data).hexdigest()[:12])
    # A City address change can also move a permit linked by its street address.
    permits = (ROOT / "walk/permits.json.gz").read_bytes()
    put(ATLAS, rb'(id="permits">)[^<]*', base64.b64encode(permits).decode())
    put(BUNDLE, rb"(permits\.json\.gz\?v=)[0-9a-f]{12}", hashlib.sha256(permits).hexdigest()[:12])
    put(WALK, rb"(walk/app\.js\?v=)[0-9a-f]{10}", hashlib.sha256(BUNDLE.read_bytes()).hexdigest()[:10])
    return stale


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fetch", action="store_true", help="Download a new edition of data/addresses.csv first")
    parser.add_argument("--check", action="store_true", help="Compare the viewer files with the tables. Write nothing")
    cities.add_argument(parser)
    args = parser.parse_args()
    use(cities.load(args.city))
    if args.fetch and args.check:
        parser.error("Choose --fetch or --check")
    if args.fetch:
        fetch()
    linked, points, skipped = link(rows(TABLE), rows(PARCELS))
    current = OUTPUT.is_file() and json.loads(gzip.decompress(OUTPUT.read_bytes())) == linked + points
    if args.check:
        stale = embed(write=False) if current else [OUTPUT.name]
        if stale:
            raise SystemExit(f"Stale: {', '.join(stale)}. Run python3 addresses.py")
    else:
        # Compressed bytes vary between zlib versions. Keep the file when its contents match.
        if not current:
            raw = json.dumps(linked + points, separators=(",", ":"), ensure_ascii=False).encode()
            OUTPUT.write_bytes(gzip.compress(raw, compresslevel=9, mtime=0))
        embed()
    print(f"{len(linked)} addresses linked to a parcel, {len(points)} placed by point, {skipped} without a location.")


if __name__ == "__main__":
    main()
