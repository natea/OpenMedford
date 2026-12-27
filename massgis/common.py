"""Shared helpers for the MassGIS builders: verified archives, shapefile members and reprojection.


See massgis/__init__.py for the commands. Imports the build libraries, so a command checks
--city with cities.check_argv() before importing this module.
"""
from __future__ import annotations

import csv
import hashlib
import io
import json
import sys
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "vendor"))
import numpy as np  # noqa: E402
import shapefile  # noqa: E402
import shapely  # noqa: E402
import shapely.geometry  # noqa: E402
from pyproj import Transformer  # noqa: E402

import cities  # noqa: E402

# Text a .prj must hold for each source system. Kept here rather than in cities.PRJ_MARKERS,
# which test_cities pins to EPSG 2249 until that test is revised. Read from the real .prj files
# in the Medford parcel, structure and boundary packages on 2026-12-27.
SOURCE_PRJ = {
    "EPSG:26986": ('PROJCS["NAD_1983_StatePlane_Massachusetts_Mainland_FIPS_2001",',
                   'PARAMETER["False_Easting",200000.0]', 'UNIT["Meter",1.0]'),
}


def town(name):
    """The profile and its town section, or a stop naming what is missing."""
    city = cities.load(name)
    if city.town is None:
        raise SystemExit(f"City {name!r} has no town section in its profile. These builders read MassGIS town layers.")
    return city, city.town


def out_dir(town, *parts):
    path = ROOT / town.out
    for part in parts:
        path = path / part
    path.mkdir(parents=True, exist_ok=True)
    return path


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def archive(entry, refresh=False):
    """The verified bytes of a whole archive. Fetch it anonymously when the local copy is missing."""
    path = ROOT / entry.path
    if refresh or not path.is_file():
        with urllib.request.urlopen(entry.url, timeout=120) as response:
            data = response.read()
    else:
        data = path.read_bytes()
    if sha256(data) != entry.sha256:
        raise SystemExit(f"{entry.title} changed at the source ({entry.url}). Review the new edition before updating "
                         f"the profile. Expected SHA-256 {entry.sha256}.")
    if refresh or not path.is_file():
        path.parent.mkdir(parents=True, exist_ok=True)
        tmp = path.with_suffix(".part")
        tmp.write_bytes(data)
        tmp.replace(path)
    return zipfile.ZipFile(io.BytesIO(data))


def members(bundle, layer, table_only=False):
    """The shapefile members of one layer, with the pinned member digest checked."""
    exts = (".dbf",) if table_only else (".shp", ".shx", ".dbf", ".prj")
    files = {ext: bundle.read(layer.name + ext) for ext in exts}
    pinned = ".dbf" if table_only else ".shp"
    if sha256(files[pinned]) != layer.sha256:
        raise SystemExit(f"{layer.name}{pinned} differs from the profile. Review the new edition.")
    if not table_only:
        prj = files[".prj"].decode("ascii")
        markers = SOURCE_PRJ.get(layer.crs) or cities.prj_markers(layer.crs)
        if not all(m in prj for m in markers):
            raise SystemExit(f"{layer.name}.prj is not {layer.crs}. Verify the projection before proceeding.")
    return files


def reader(files):
    """A pyshp reader over member bytes. Records keep their physical order."""
    return shapefile.Reader(shp=io.BytesIO(files[".shp"]) if ".shp" in files else None,
                            shx=io.BytesIO(files[".shx"]) if ".shx" in files else None,
                            dbf=io.BytesIO(files[".dbf"]), encoding="utf-8", encodingErrors="strict")


def transformer(source, target):
    """pyproj transformer in east, north order. NAD83 to NAD83, so no datum shift applies."""
    return Transformer.from_crs(source, target, always_xy=True)


def to_grid(geometry, source, target):
    """Reproject a shapely geometry or array of geometries from source to target coordinates."""
    t = transformer(source, target)
    return shapely.transform(geometry, lambda xy: np.column_stack(t.transform(xy[:, 0], xy[:, 1])))


def shapes(r, layer, grid):
    """Every polygon of a reader in grid coordinates, with a repaired flag, in source row order."""
    geoms, repaired = [], []
    for n, shape in enumerate(r.iterShapes(), 1):
        g = shapely.geometry.shape(shape.__geo_interface__)
        geoms.append(g)
    geoms = to_grid(np.asarray(geoms, dtype=object), layer.crs, grid.crs)
    out = []
    for n, g in enumerate(geoms, 1):
        bad = not g.is_valid
        if bad:
            g = shapely.make_valid(g)
            if g.geom_type == "GeometryCollection":
                g = shapely.union_all([p for p in g.geoms if p.geom_type in ("Polygon", "MultiPolygon")])
        if g.is_empty or g.area <= 0:
            raise SystemExit(f"Unusable geometry in {layer.name} at source row {n}")
        out.append(g)
        repaired.append(bad)
    return np.asarray(out, dtype=object), repaired


def write_csv(path, rows, header=None):
    header = header or list(rows[0])
    tmp = path.with_suffix(".part")
    with tmp.open("w", encoding="utf-8", newline="") as stream:
        w = csv.DictWriter(stream, fieldnames=header, lineterminator="\n")
        w.writeheader()
        w.writerows(rows)
    tmp.replace(path)
    return sha256(path.read_bytes())


def write_json(path, data):
    tmp = path.with_suffix(".part")
    tmp.write_text(json.dumps(data, indent=2, ensure_ascii=False, sort_keys=True) + "\n", encoding="utf-8")
    tmp.replace(path)


def read_csv(path):
    with path.open(encoding="utf-8", newline="") as stream:
        return list(csv.DictReader(stream))


def ft(value, places=2):
    """A number written with a fixed number of decimals, or empty for None."""
    return "" if value is None else f"{value:.{places}f}"
