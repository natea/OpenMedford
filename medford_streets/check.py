"""Check the street map outputs against their manifests and, when present, their sources.

    python3 -m medford_streets.check

Standard library only. For each OpenStreetMap layer: the file's SHA-256 and size equal the
manifest, the feature count equals the manifest and the header, every id is unique and keeps
its OpenStreetMap type and id, and the ODbL notice and extract timestamp are in the file. When
the registered extract is present, each layer's selector is recounted in it and must equal the
count written, and every id must be an element of the extract.

For the City set: the same file checks, the reuse notice and credit in every file, and, when
the snapshot is present, each count equals the snapshot manifest. When the City set is absent
(a --no-city build), the check confirms that no City file is left behind and that nothing in
data/medford/osm/ holds a City value.
"""
import json
import re
import sys

from medford_streets import CITY_CREDIT, CITY_NOTICE, CITY_OUT, OSM_ATTRIBUTION, OSM_NOTICE, OSM_OUT
from medford_streets import common, sources

ID = re.compile(r"^(node|way|relation)/[0-9]+$")


def fail(msg):
    raise SystemExit(f"FAIL {msg}")


def check_file(folder, entry):
    path = folder / entry["file"]
    if not path.is_file():
        fail(f"{path} is listed in the manifest but missing")
    if common.sha256_file(path) != entry["sha256"] or path.stat().st_size != entry["bytes"]:
        fail(f"{path} differs from its manifest entry; rebuild it")
    return common.read_gz(path)


def check_osm():
    manifest = json.loads((OSM_OUT / "manifest.json").read_text())
    assert manifest["extract_timestamp"] == sources.OSM_TIMESTAMP
    assert manifest["attribution"] == OSM_ATTRIBUTION and manifest["notice"] == OSM_NOTICE
    from medford_streets import osm
    selectors = {stem: sel for stem, _, _, sel in osm.LAYERS}
    raw = None
    if sources.OSM_RAW.is_file():
        _, els = osm.load_extract()
        raw = {(e["type"], e["id"]): e for e in els}
    lines = []
    for entry in manifest["layers"]:
        data = check_file(OSM_OUT, entry)
        feats = data["features"]
        for key in ("notice", "attribution", "extract_timestamp", "license"):
            if data.get(key) != manifest[key]:
                fail(f"{entry['file']} lacks the {key} line")
        ids = [f["id"] for f in feats]
        if len(ids) != entry["count"] or data["count"] != entry["count"]:
            fail(f"{entry['file']} has {len(ids)} features, manifest {entry['count']}")
        if len(set(ids)) != len(ids) or not all(ID.match(i) for i in ids):
            fail(f"{entry['file']} has a repeated or malformed OpenStreetMap id")
        note = "extract not present, recount skipped"
        if raw is not None:
            n = sum(1 for e in raw.values() if selectors[entry["layer"]](e))
            if n != len(ids) or n != entry["extract_count"]:
                fail(f"{entry['layer']}: extract has {n} matching elements, {len(ids)} written")
            for i in ids:
                typ, oid = i.split("/")
                if (typ, int(oid)) not in raw:
                    fail(f"{i} in {entry['file']} is not in the extract")
            note = f"equals the extract's {n}"
        lines.append(f"osm  {entry['layer']:<10} {len(ids):>6} features, {note}")
    hw = manifest["highway_ways"]
    if hw["extract"] != hw["written"]:
        fail(f"{hw['written']} of {hw['extract']} highway ways written")
    lines.append(f"osm  highway ways {hw['written']} of {hw['extract']} written")
    places = json.loads((OSM_OUT / "places.json").read_text())
    if places["notice"] != OSM_NOTICE or len(places["places"]) != manifest["places"]["count"]:
        fail("places.json lacks the notice or its count")
    for p in places["places"]:
        if not p["source"] or not all(s["url"].startswith("https://www.openstreetmap.org/") for s in p["source"]):
            fail(f"place {p['name']} has no public source")
    lines.append(f"osm  places {len(places['places'])}, each with an OpenStreetMap source link")
    # Nothing from the City set may sit in the OpenStreetMap folder.
    for path in OSM_OUT.iterdir():
        if path.name == "README.md":
            continue
        text = path.read_bytes()
        if path.suffix == ".gz":
            import gzip
            text = gzip.decompress(text)
        if b"City of Medford" in text or b"services5.arcgis.com" in text:
            fail(f"{path.name} holds a City of Medford value")
    return lines


def check_city():
    mpath = CITY_OUT / "manifest.json"
    if not mpath.is_file():
        left = sorted(p.name for p in CITY_OUT.glob("*")) if CITY_OUT.is_dir() else []
        if left:
            fail(f"no City manifest but files remain in {CITY_OUT}: {left}")
        return ["city absent (a --no-city build): no City streetscape file present"]
    manifest = json.loads(mpath.read_text())
    if manifest["notice"] != CITY_NOTICE or manifest["credit"] != CITY_CREDIT:
        fail("City manifest lacks the reuse notice or the credit")
    snap = None
    if (sources.CITY_DIR / "manifest.json").is_file():
        snap = {x["key"]: x for x in json.loads((sources.CITY_DIR / "manifest.json").read_text())["layers"]}
    listed = {e["file"] for e in manifest["layers"]} | {"manifest.json"}
    extra = sorted(p.name for p in CITY_OUT.iterdir() if p.name not in listed)
    if extra:
        fail(f"unlisted files in {CITY_OUT}: {extra}")
    lines = []
    for entry in manifest["layers"]:
        data = check_file(CITY_OUT, entry)
        if data.get("notice") != CITY_NOTICE or data.get("credit") != CITY_CREDIT:
            fail(f"{entry['file']} lacks the reuse notice or credit")
        feats = data["features"]
        ids = [f["id"] for f in feats]
        if len(ids) != entry["count"] or len(set(ids)) != len(ids):
            fail(f"{entry['file']}: {len(ids)} features, manifest {entry['count']}, or repeated ids")
        note = "snapshot not present, recount skipped"
        if snap is not None:
            want = snap[entry["key"]]["feature_count"]
            if want != len(ids) or entry["source_sha256"] != snap[entry["key"]]["geojson_sha256"]:
                fail(f"{entry['key']}: snapshot has {want}, {len(ids)} written")
            note = f"equals the snapshot's {want}"
        lines.append(f"city {entry['key']:<16} {len(ids):>6} features, {note}")
    return lines


def main():
    lines = check_osm() + check_city()
    print("\n".join(lines))
    print("Medford street map outputs check passed.")


if __name__ == "__main__":
    try:
        main()
    except AssertionError as e:
        sys.exit(f"FAIL {e}")
