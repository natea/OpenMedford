"""Build the City of Medford streetscape layer set (task 4.9).

    python3 -m medford_streets.city             # build from the City snapshot when it is present
    python3 -m medford_streets.city --no-city   # remove every City streetscape file

Reads the City GIS snapshot (sources/medford/city-gis/data/, docs/medford/audit/city-snapshot.md),
checks each layer's SHA-256 and count against the snapshot manifest, and writes one gzip JSON file
per layer to data/medford/city/streetscape/ with manifest.json. Each file carries the City credit
and the notice "City of Medford GIS: reuse terms unconfirmed".

This set is the one switch of design decision 13. With --no-city, or when the snapshot is not
present, every file this module writes is deleted and nothing else changes: the OpenStreetMap set,
the MassGIS tables and the page still build and work, and the page shows no City feature.
"""
import argparse
import json

from medford_streets import CITY_CREDIT, CITY_NOTICE, CITY_OUT, ROOT
from medford_streets import common, sources

TERMS = ("No license is stated on any City layer, and the City's viewer says its data is for planning and "
         "informational purposes only. Used as a separate, removable layer set by owner decision of 2026-12-27 "
         "(design decision 13). Remove this folder if the City asks.")


def remove():
    """Delete every file this module writes. Returns the paths removed."""
    gone = []
    if CITY_OUT.is_dir():
        for path in sorted(CITY_OUT.iterdir()):
            if path.name == "manifest.json" or path.name.endswith(".json.gz"):
                path.unlink()
                gone.append(path.name)
        if not any(CITY_OUT.iterdir()):
            CITY_OUT.rmdir()
    return gone


def snapshot():
    mpath = sources.CITY_DIR / "manifest.json"
    if not mpath.is_file():
        return None
    return {x["key"]: x for x in json.loads(mpath.read_text())["layers"]}


def flat_rings(proj, geom):
    if geom["type"] == "Polygon":
        polys = [geom["coordinates"]]
    elif geom["type"] == "MultiPolygon":
        polys = geom["coordinates"]
    else:
        raise ValueError(geom["type"])
    return [proj.flat([tuple(p[:2]) for p in ring]) for poly in polys for ring in poly]


def flat_lines(proj, geom):
    if geom["type"] == "LineString":
        lines = [geom["coordinates"]]
    elif geom["type"] == "MultiLineString":
        lines = geom["coordinates"]
    else:
        raise ValueError(geom["type"])
    return [proj.flat([tuple(p[:2]) for p in line]) for line in lines]


def build_layer(proj, layer, meta):
    path = sources.CITY_DIR / f"{layer.key}.geojson"
    digest = common.sha256_file(path)
    if digest != meta["geojson_sha256"]:
        raise SystemExit(f"{path.name} has SHA-256 {digest}, the snapshot manifest says {meta['geojson_sha256']}.")
    data = json.loads(path.read_text(encoding="utf-8"))
    feats = []
    for f in data["features"]:
        props = f["properties"]
        missing = set(props) - set(meta["fields_kept"])
        if missing:
            raise SystemExit(f"{layer.key}: fields {sorted(missing)} are not in the snapshot's kept list")
        g = (flat_rings if layer.kind == "polygon" else flat_lines)(proj, f["geometry"])
        feats.append(dict(id=props["OBJECTID"], p={k: props[k] for k in layer.fields if k != "OBJECTID"
                                                    and props.get(k) not in (None, "")}, g=g))
    if len(feats) != meta["feature_count"]:
        raise SystemExit(f"{layer.key}: {len(feats)} features, the snapshot manifest says {meta['feature_count']}.")
    head = common.header(
        source=f"{sources.CITY_SNAPSHOT}-{layer.key}", publisher="City of Medford", credit=CITY_CREDIT,
        notice=CITY_NOTICE, terms=TERMS, url=meta["url"], last_edit=meta["last_edit_utc"],
        retrieved=meta["retrieved_utc"], source_sha256=digest, source_crs="EPSG:4326")
    out = common.write_gz(CITY_OUT / f"{layer.key}.json.gz", dict(
        head, layer=layer.key, group=layer.group, label=layer.label, kind=layer.kind,
        fields=[k for k in layer.fields if k != "OBJECTID"], count=len(feats), features=feats))
    return dict(key=layer.key, group=layer.group, label=layer.label, kind=layer.kind, file=out.name,
                url=meta["url"], last_edit=meta["last_edit_utc"], retrieved=meta["retrieved_utc"],
                source_sha256=digest, count=len(feats), sha256=common.sha256_file(out), bytes=out.stat().st_size)


def build(no_city=False):
    snap = None if no_city else snapshot()
    if snap is None:
        gone = remove()
        why = "--no-city" if no_city else f"no snapshot at {sources.CITY_DIR}"
        print(f"City streetscape set not built ({why}). Removed {len(gone)} files.")
        return None
    remove()
    proj = common.Projector()
    layers = []
    for layer in sources.CITY_LAYERS:
        entry = build_layer(proj, layer, snap[layer.key])
        layers.append(entry)
        print(f"{layer.key:<17} {entry['count']:>6} features  {entry['bytes']:>9} bytes")
    manifest = common.header(snapshot=sources.CITY_SNAPSHOT, publisher="City of Medford", credit=CITY_CREDIT,
                             notice=CITY_NOTICE, terms=TERMS, layers=layers)
    common.write_json(CITY_OUT / "manifest.json", manifest)
    return manifest


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--no-city", action="store_true", help="remove the City streetscape set instead of building it")
    args = parser.parse_args()
    build(no_city=args.no_city)


if __name__ == "__main__":
    main()
