"""Shared helpers: file writing, checksums and the projection to the Medford grid.

Coordinates in every output are integers: tenths of a US survey foot east and north of the
Medford origin in the profile (cities/medford.py), in the profile's grid system (EPSG 2249).
pyproj is imported only when a builder projects, so the check runs without build libraries.
"""
import gzip
import hashlib
import io
import json

import cities

SCALE = 10  # stored units per foot


def grid():
    return cities.load("medford").grid


def sha256_file(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def dumps(obj):
    return json.dumps(obj, ensure_ascii=False, separators=(",", ":"), sort_keys=False)


def write_gz(path, obj):
    """Gzip JSON with a fixed header, so the same input always writes the same bytes."""
    path.parent.mkdir(parents=True, exist_ok=True)
    buf = io.BytesIO()
    with gzip.GzipFile(filename="", mode="wb", fileobj=buf, mtime=0, compresslevel=9) as z:
        z.write(dumps(obj).encode("utf-8"))
    path.write_bytes(buf.getvalue())
    return path


def read_gz(path):
    with gzip.open(path, "rt", encoding="utf-8") as f:
        return json.load(f)


def write_json(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return path


class Projector:
    """Longitude and latitude (EPSG 4326) to integer tenths of a foot on the Medford grid."""

    def __init__(self, source="EPSG:4326"):
        from pyproj import Transformer
        g = grid()
        self.crs, self.origin = g.crs, g.origin
        self.t = Transformer.from_crs(source, g.crs, always_xy=True)

    def flat(self, lonlat):
        """[(lon, lat), ...] to a flat list [x0, y0, x1, y1, ...]; repeated points dropped."""
        if not lonlat:
            return []
        xs, ys = self.t.transform([p[0] for p in lonlat], [p[1] for p in lonlat])
        ox, oy = self.origin
        out = []
        for x, y in zip(xs, ys):
            px, py = round((x - ox) * SCALE), round((y - oy) * SCALE)
            if len(out) >= 2 and out[-2] == px and out[-1] == py:
                continue
            out += [px, py]
        return out

    def point(self, lon, lat):
        return self.flat([(lon, lat)])


def header(**kw):
    g = grid()
    base = dict(crs=g.crs, origin=list(g.origin), unit=f"0.1 {g.unit}",
                coordinates="integers: tenths of a foot east and north of origin")
    base.update(kw)
    return base
