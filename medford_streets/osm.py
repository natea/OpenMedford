"""Build the OpenStreetMap layer set for Medford from the registered extract (tasks 4.1, 4.2, 4.6, 4.7).

    python3 -m medford_streets.osm

Reads sources/medford/streets/medford-osm-raw.json, checks its SHA-256 against the register, and
writes data/medford/osm/: one gzip JSON file per layer, places.json and manifest.json. Every
element that matches a layer's selector is written, with its OpenStreetMap type and id, so each
layer's feature count equals the extract's count for that selector. Nothing is inferred: a
sidewalk is written only where OpenStreetMap maps a sidewalk way.
"""
import json
from collections import Counter

from medford_streets import OSM_ATTRIBUTION, OSM_NOTICE, OSM_OUT, ROOT
from medford_streets import common, sources

# Road classes. Every other highway way is a path, a sidewalk or a crossing.
STREET_CLASSES = {
    "motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street",
    "motorway_link", "trunk_link", "primary_link", "secondary_link", "tertiary_link",
}
ROAD_CLASSES = STREET_CLASSES | {"service", "track", "construction", "road", "busway", "raceway", "proposed"}
PARK_LEISURE = ("park", "playground", "pitch", "nature_reserve")

# Tags copied into the outputs. Everything else (notes, fixme, contact details, websites,
# import bookkeeping) is left out.
KEEP = {
    "name", "alt_name", "official_name", "old_name", "short_name", "ref", "highway", "oneway", "lanes",
    "maxspeed", "surface", "width", "bridge", "tunnel", "layer", "access", "foot", "bicycle", "service",
    "junction", "leisure", "sport", "boundary", "protect_class", "landuse", "natural", "water", "waterway",
    "place", "amenity", "wikidata", "button_operated", "kerb", "tactile_paving", "lit",
}
KEEP_PREFIX = ("sidewalk", "cycleway", "crossing", "footway")

# Each layer: file stem, plain description, element selector. The selector is the contract the
# check recounts against the extract.
def _t(e):
    return e.get("tags", {})


def is_sidewalk(e):
    return e["type"] == "way" and _t(e).get("footway") == "sidewalk" and _t(e).get("highway") in ("footway", "path")


def is_crossing_way(e):
    return e["type"] == "way" and _t(e).get("footway") == "crossing"


def is_street(e):
    t = _t(e)
    return (e["type"] == "way" and t.get("highway") in ROAD_CLASSES
            and not is_sidewalk(e) and not is_crossing_way(e))


def is_path(e):
    t = _t(e)
    return (e["type"] == "way" and "highway" in t and t["highway"] not in ROAD_CLASSES
            and not is_sidewalk(e) and not is_crossing_way(e))


LAYERS = (
    ("streets", "Street and service ways", "way with highway in " + ", ".join(sorted(ROAD_CLASSES))
     + ", not footway=sidewalk or footway=crossing", is_street),
    ("paths", "Footpaths, paths, cycleways and steps",
     "way with any other highway value, not footway=sidewalk or footway=crossing", is_path),
    ("sidewalks", "Mapped sidewalks", "way with highway=footway or highway=path and footway=sidewalk", is_sidewalk),
    ("crossings", "Mapped crossings", "way with footway=crossing, or node with highway=crossing",
     lambda e: is_crossing_way(e) or (e["type"] == "node" and _t(e).get("highway") == "crossing")),
    ("signals", "Traffic signals", "node with highway=traffic_signals",
     lambda e: e["type"] == "node" and _t(e).get("highway") == "traffic_signals"),
    ("parks", "Parks, playgrounds, pitches and reservations",
     "any element with leisure in " + ", ".join(PARK_LEISURE) + ", or boundary=protected_area",
     lambda e: _t(e).get("leisure") in PARK_LEISURE or _t(e).get("boundary") == "protected_area"),
    ("water", "Water areas and waterways, for context",
     "way or relation with natural=water, or way with waterway in river, stream, canal, riverbank",
     lambda e: e["type"] in ("way", "relation") and (_t(e).get("natural") == "water"
               or (e["type"] == "way" and _t(e).get("waterway") in ("river", "stream", "canal", "riverbank")))),
    ("pools", "Outdoor swimming pools",
     "way or relation with leisure=swimming_pool, not location=indoor",
     lambda e: e["type"] in ("way", "relation") and _t(e).get("leisure") == "swimming_pool"
               and _t(e).get("location") != "indoor"),
    ("sand", "Sand areas, such as ball-field infields", "way or relation with natural=sand",
     lambda e: e["type"] in ("way", "relation") and _t(e).get("natural") == "sand"),
    ("beaches", "Beaches", "way or relation with natural=beach",
     lambda e: e["type"] in ("way", "relation") and _t(e).get("natural") == "beach"),
    ("boundary", "Medford boundary as mapped in OpenStreetMap", f"relation {sources.OSM_BOUNDARY_RELATION}",
     lambda e: e["type"] == "relation" and e["id"] == sources.OSM_BOUNDARY_RELATION),
)
AREA_LAYERS = {"parks", "water", "pools", "sand", "beaches", "boundary"}

# Places for the map's search (task 4.7). Each names the OpenStreetMap element whose position is
# used, so the source of every location is public and checkable.
PLACES = (
    ("medford-square", "Medford Square", [("node", 11243935818)]),
    ("west-medford", "West Medford", [("node", 158806802)]),
    ("south-medford", "South Medford", [("node", 11243973161)]),
    ("wellington", "Wellington", [("node", 158915947)]),
    ("tufts", "Tufts University", [("relation", 3567946)]),
    ("hillside", "Hillside", [("node", 158855075)]),
    ("mystic-lakes", "The Mystic Lakes", [("relation", 1810515), ("relation", 1810477)]),
    ("the-fells", "The Fells (Middlesex Fells Reservation)", [("relation", 64823)]),
)


def load_extract(path=sources.OSM_RAW):
    if not path.is_file():
        raise SystemExit(f"Missing {path.relative_to(ROOT)}. Copy the registered extract there "
                         f"(register row {sources.OSM_SOURCE_ID}).")
    digest = common.sha256_file(path)
    if digest != sources.OSM_SHA256:
        raise SystemExit(f"{path.name} has SHA-256 {digest}, the register says {sources.OSM_SHA256}.")
    data = json.loads(path.read_text(encoding="utf-8"))
    ts = data["osm3s"]["timestamp_osm_base"]
    if ts != sources.OSM_TIMESTAMP:
        raise SystemExit(f"Extract timestamp {ts} differs from the register's {sources.OSM_TIMESTAMP}.")
    seen, els = set(), []
    for e in data["elements"]:
        key = (e["type"], e["id"])
        if key not in seen:
            seen.add(key)
            els.append(e)
    if len(els) != sources.OSM_ELEMENTS:
        raise SystemExit(f"Extract has {len(els)} unique elements, the register says {sources.OSM_ELEMENTS}.")
    return data, els


# ---------- geometry ----------
def runs(points):
    """Split a geometry list at missing points into runs of (lon, lat)."""
    out, cur = [], []
    for p in points or []:
        if p:
            cur.append((p["lon"], p["lat"]))
        elif cur:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return out


def join_rings(parts):
    """Join way runs end to end into rings. Returns (closed rings, runs left open)."""
    parts = [list(p) for p in parts if len(p) >= 2]
    rings, open_ = [], []
    while parts:
        cur = parts.pop(0)
        changed = True
        while cur[0] != cur[-1] and changed:
            changed = False
            for i, p in enumerate(parts):
                if p[0] == cur[-1]:
                    cur += p[1:]
                elif p[-1] == cur[-1]:
                    cur += p[::-1][1:]
                elif p[-1] == cur[0]:
                    cur = p[:-1] + cur
                elif p[0] == cur[0]:
                    cur = p[::-1][:-1] + cur
                else:
                    continue
                parts.pop(i)
                changed = True
                break
        (rings if cur[0] == cur[-1] and len(cur) >= 4 else open_).append(cur)
    return rings, open_


def rep_point(e):
    """Mean of the element's vertices, as in sources/medford/streets/count.py (lat, lon)."""
    pts = []
    if e["type"] == "node":
        return (e["lat"], e["lon"])
    if e["type"] == "way":
        pts = [(p["lat"], p["lon"]) for p in e.get("geometry", []) if p]
    else:
        for m in e.get("members", []):
            if m.get("type") == "node" and "lat" in m:
                pts.append((m["lat"], m["lon"]))
            pts += [(p["lat"], p["lon"]) for p in m.get("geometry", []) or [] if p]
    if not pts:
        return None
    return (sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts))


def boundary_segments(els):
    rel = next(e for e in els if e["type"] == "relation" and e["id"] == sources.OSM_BOUNDARY_RELATION)
    segs = []
    for m in rel["members"]:
        if m.get("type") == "way" and m.get("role") in ("outer", "inner"):
            g = [(p["lat"], p["lon"]) for p in m.get("geometry", []) if p]
            segs.extend(zip(g, g[1:]))
    return segs


def inside(pt, segs):
    y, x = pt
    c = False
    for (y1, x1), (y2, x2) in segs:
        if (y1 > y) != (y2 > y) and x1 + (y - y1) * (x2 - x1) / (y2 - y1) > x:
            c = not c
    return c


def tags(e):
    return {k: v for k, v in sorted(_t(e).items()) if k in KEEP or k.split(":")[0] in KEEP_PREFIX}


def feature(e, layer, proj, segs):
    rp = rep_point(e)
    f = {"id": f"{e['type']}/{e['id']}", "tags": tags(e), "in": int(bool(rp and inside(rp, segs)))}
    if e["type"] == "node":
        f["kind"], f["g"] = "point", proj.point(e["lon"], e["lat"])
        return f
    if e["type"] == "way":
        parts = runs(e.get("geometry"))
        closed = len(parts) == 1 and len(parts[0]) >= 4 and e["nodes"][0] == e["nodes"][-1]
        if layer in AREA_LAYERS and closed and _t(e).get("waterway") not in ("river", "stream", "canal"):
            f["kind"], f["g"] = "area", [proj.flat(parts[0])]
        else:
            f["kind"], f["g"] = "line", [proj.flat(p) for p in parts]
        return f
    # relation: outer and inner rings joined from member ways; node members as points
    outer = [r for m in e.get("members", []) if m.get("type") == "way" and m.get("role") in ("outer", "")
             for r in runs(m.get("geometry"))]
    inner = [r for m in e.get("members", []) if m.get("type") == "way" and m.get("role") == "inner"
             for r in runs(m.get("geometry"))]
    o_rings, o_open = join_rings(outer)
    i_rings, i_open = join_rings(inner)
    if o_rings:
        f["kind"], f["g"] = "area", [proj.flat(r) for r in o_rings + i_rings]
        if o_open or i_open:
            f["open"] = [proj.flat(r) for r in o_open + i_open]
    else:
        f["kind"], f["g"] = "line", [proj.flat(r) for r in o_open + i_open]
        nodes = [m for m in e.get("members", []) if m.get("type") == "node" and "lat" in m]
        if not f["g"] and nodes:
            f["kind"], f["g"] = "point", proj.point(nodes[0]["lon"], nodes[0]["lat"])
    return f


def bbox(flat_lists):
    xs = [v for fl in flat_lists for v in fl[0::2]]
    ys = [v for fl in flat_lists for v in fl[1::2]]
    return [min(xs), min(ys), max(xs), max(ys)]


def places(index, written):
    out = []
    for key, name, refs in PLACES:
        geoms = []
        for typ, oid in refs:
            e = index[(typ, oid)]
            f = written.get(f"{typ}/{oid}")
            if f is None:
                f = feature(e, "parks", PROJ, SEGS)
            g = f["g"]
            geoms += [g] if f["kind"] == "point" else g
        box = bbox(geoms)
        out.append(dict(
            key=key, name=name,
            point=[round((box[0] + box[2]) / 2), round((box[1] + box[3]) / 2)], bbox=box,
            source=[dict(id=f"{t}/{i}", osm_name=_t(index[(t, i)]).get("name"),
                         place=_t(index[(t, i)]).get("place") or _t(index[(t, i)]).get("leisure")
                         or _t(index[(t, i)]).get("amenity") or _t(index[(t, i)]).get("natural"),
                         url=f"https://www.openstreetmap.org/{t}/{i}") for t, i in refs],
            position="centre of the bounding box of the source elements" if len(refs) > 1
                     or refs[0][0] != "node" else "the source node",
        ))
    return out


PROJ = SEGS = None


def build():
    global PROJ, SEGS
    data, els = load_extract()
    PROJ = common.Projector()
    SEGS = boundary_segments(els)
    index = {(e["type"], e["id"]): e for e in els}
    meta = common.header(
        source=sources.OSM_SOURCE_ID, publisher="OpenStreetMap contributors via the Overpass API",
        extract_timestamp=sources.OSM_TIMESTAMP, retrieved=sources.OSM_RETRIEVED,
        extract_sha256=sources.OSM_SHA256, query=sources.OSM_QUERY,
        license="ODbL 1.0", license_url="https://opendatacommons.org/licenses/odbl/1-0/",
        attribution=OSM_ATTRIBUTION, notice=OSM_NOTICE, copyright_url="https://www.openstreetmap.org/copyright",
    )
    manifest = dict(meta, layers=[])
    written = {}
    OSM_OUT.mkdir(parents=True, exist_ok=True)
    for stem, label, selector, sel in LAYERS:
        chosen = [e for e in els if sel(e)]
        feats = [feature(e, stem, PROJ, SEGS) for e in chosen]
        ids = [f["id"] for f in feats]
        assert len(set(ids)) == len(ids), stem
        for f in feats:
            written.setdefault(f["id"], f)
        path = common.write_gz(OSM_OUT / f"{stem}.json.gz", dict(meta, layer=stem, label=label, selector=selector,
                                                                 count=len(feats), features=feats))
        kinds = Counter(f["kind"] for f in feats)
        manifest["layers"].append(dict(
            layer=stem, label=label, file=path.name, selector=selector, extract_count=len(chosen),
            count=len(feats), inside=sum(f["in"] for f in feats), kinds=dict(sorted(kinds.items())),
            sha256=common.sha256_file(path), bytes=path.stat().st_size))
        print(f"{stem:<10} {len(feats):>6} features  {path.stat().st_size:>9} bytes  {dict(kinds)}")
    hw = [e for e in els if e["type"] == "way" and "highway" in _t(e)]
    parts = sum(1 for e in hw if is_street(e) or is_path(e) or is_sidewalk(e) or is_crossing_way(e))
    assert parts == len(hw), (parts, len(hw))
    manifest["highway_ways"] = dict(
        extract=len(hw), written=sum(1 for e in hw if f"way/{e['id']}" in written),
        note="every way with a highway tag is in exactly one of streets, paths, sidewalks or crossings")
    pl = places(index, written)
    common.write_json(OSM_OUT / "places.json", dict(meta, layer="places", count=len(pl), places=pl))
    manifest["places"] = dict(file="places.json", count=len(pl),
                              sha256=common.sha256_file(OSM_OUT / "places.json"))
    common.write_json(OSM_OUT / "manifest.json", manifest)
    print(f"places     {len(pl):>6}")
    print(f"highway ways {len(hw)} in the extract, {manifest['highway_ways']['written']} written")
    return manifest


if __name__ == "__main__":
    build()
