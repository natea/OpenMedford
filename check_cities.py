"""Fail when a shared build script holds a value that belongs in a city profile.

Scans the scripts in SHARED for every city's URLs and their hosts, layer names, SHA-256 and
commit digests, map origins and expected counts of 1,000 or more. Smaller counts are too
common in code to scan for. Cambridge-only modules are not in SHARED; see cities/README.md.
"""
import argparse
from dataclasses import fields, is_dataclass
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit

import cities

ROOT = Path(__file__).resolve().parent
SHARED = [
    "build.py", "buildings.py", "atlas.py", "streets.py", "street_build.py", "addresses.py", "baseline.py",
    "check_project.py", "check_streets.py", "walk/make_meshes.py",
    "layers/check.py", "layers/scene.py", "layers/glb.py", "layers/terrain.py", "layers/shapes.py",
    "layers/mbta.py", "layers/bus.py", "layers/history.py", "layers/underground.py",
    "layers/boundary.py", "layers/stopcheck.py", "layers/transit_page.py", "layers/benchmarks.py",
    "massgis/__init__.py", "massgis/common.py", "massgis/sample_reprojection.py",
    "massgis/parcels.py", "massgis/structures.py", "massgis/overlaps.py", "massgis/heights.py",
    "massgis/atlas.py", "massgis/build.py",
]
# Hosts that serve many cities or the project itself. A URL on one of them is still scanned in full.
# s3.us-east-1.amazonaws.com is the MassGIS statewide download bucket, shared by every town.
COMMON_HOSTS = {"raw.githubusercontent.com", "opendatacommons.org", "github.com", "s3.us-east-1.amazonaws.com"}


def values(obj, field=""):
    """Every (field name, value) pair inside a profile, depth first."""
    if is_dataclass(obj):
        for f in fields(obj):
            yield from values(getattr(obj, f.name), f.name)
    elif isinstance(obj, dict):
        for key, value in obj.items():
            yield from values(value, field)
    elif isinstance(obj, (list, tuple)):
        for value in obj:
            yield from values(value, field)
    else:
        yield field, obj


def known(profile):
    """Literal strings and numbers from one profile that shared scripts must not contain."""
    found = {}
    for field, value in values(profile):
        if isinstance(value, str):
            if value.startswith(("http://", "https://")):
                found[value] = "URL"
                url = value.split("{")[0]
                host = urlsplit(url).hostname
                if host and host not in COMMON_HOSTS:
                    found[host] = "URL host"
            elif re.fullmatch(r"[0-9a-f]{64}|[0-9a-f]{40}", value):
                found[value] = "digest"
            elif field == "name" and "_" in value:
                found[value] = "layer name"
        elif isinstance(value, int) and not isinstance(value, bool):
            if field in ("origin", "obj_origin"):
                found[str(value)] = "origin coordinate"
            elif value >= 1000 and field in ("rows", "min_rows", "buildings", "models", "town_rows"):
                found[str(value)] = "expected count"
    return found


def scan(paths, table):
    """Return (path, line number, kind, value) for each known value found in the given files."""
    hits = []
    for path in paths:
        for n, line in enumerate(Path(path).read_text(encoding="utf-8").splitlines(), 1):
            for value, kind in table.items():
                # Numbers must stand alone so that 2963000 does not match inside 12963000.
                pattern = rf"(?<![\w.]){re.escape(value)}(?![\w])" if value.isdigit() else re.escape(value)
                if re.search(pattern, line):
                    hits.append((path, n, kind, value))
    return hits


def table_for(names):
    table = {}
    for name in names:
        for value, kind in known(cities.load(name)).items():
            table.setdefault(value, f"{name} {kind}")
    return table


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("paths", nargs="*", type=Path, help="Files to scan (default: the shared scripts)")
    args = parser.parse_args()
    paths = args.paths or [ROOT / p for p in SHARED]
    table = table_for(cities.available())
    hits = scan(paths, table)
    for path, n, kind, value in hits:
        print(f"{Path(path).relative_to(ROOT) if Path(path).is_relative_to(ROOT) else path}:{n}: {kind} {value}")
    if hits:
        sys.exit(f"{len(hits)} city values found in shared scripts. Move them into cities/<name>.py.")
    print(f"No city values in {len(paths)} shared scripts ({len(table)} values from {len(cities.available())} profiles).")


if __name__ == "__main__":
    main()
