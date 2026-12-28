"""Compare OpenStreetMap park names with the City of Medford's park names (task 4.6).

    python3 -m medford_streets.parks

Writes docs/medford/parks.md. Standard library only. Reads the raw extract and the City snapshot
under sources/; stops if either is missing. The two sources are compared, never merged: the
OpenStreetMap parks layer and the City parks layer stay in their own folders, and this page only
records how their names line up.

For each City park name:

- matched: an OpenStreetMap park, playground, pitch or reservation has the same name, after
  folding case and apostrophes.
- renamed: no exact match, but an OpenStreetMap feature shares the distinctive part of the name
  (the name without words such as Park, Field, Memorial or St) or has it as alt_name or
  old_name, and that feature lies inside or within 150 m of the City outline.
- missing: neither. OpenStreetMap features that lie inside the City outline under another name
  are listed as leads for a person to check.

When the City's 24-park list page is saved under sources/medford/parks/, its entries are compared
with OpenStreetMap the same way, using the City GIS outline of the same name for the distance test,
and the page records which list names the GIS layer lacks. Only park names and streets are taken
from that page.
"""
import hashlib
import html
import json
import math
import re
from collections import defaultdict

from medford_streets import CITY_CREDIT, CITY_NOTICE, OSM_NOTICE, ROOT
from medford_streets import osm, sources

DOC = ROOT / "docs" / "medford" / "parks.md"
GENERIC = {"park", "parks", "playground", "field", "fields", "memorial", "the", "st", "street", "reservation",
           "state", "of", "at", "and"}
NEAR_M = 150.0
LAT0 = 42.42
KX, KY = 111320.0 * math.cos(math.radians(LAT0)), 110540.0


def norm(name):
    s = name.casefold().replace("\u2019", "'").replace("'", "")
    return " ".join(re.findall(r"[a-z0-9]+", s))


def core(name):
    return " ".join(w for w in norm(name).split() if w not in GENERIC)


def xy(lon, lat):
    return (lon * KX, lat * KY)


def rings_of(geom):
    if geom["type"] == "Polygon":
        return [[xy(*p) for p in r] for r in geom["coordinates"]]
    return [[xy(*p) for p in r] for poly in geom["coordinates"] for r in poly]


def inside_rings(pt, rings):
    x, y = pt
    c = False
    for r in rings:
        for (x1, y1), (x2, y2) in zip(r, r[1:]):
            if (y1 > y) != (y2 > y) and x1 + (y - y1) * (x2 - x1) / (y2 - y1) > x:
                c = not c
    return c


def dist_rings(pt, rings):
    if inside_rings(pt, rings):
        return 0.0
    x, y = pt
    best = float("inf")
    for r in rings:
        for (x1, y1), (x2, y2) in zip(r, r[1:]):
            dx, dy = x2 - x1, y2 - y1
            L2 = dx * dx + dy * dy
            u = 0.0 if L2 == 0 else max(0.0, min(1.0, ((x - x1) * dx + (y - y1) * dy) / L2))
            best = min(best, math.hypot(x - x1 - u * dx, y - y1 - u * dy))
    return best


def city_parks():
    key, field = sources.CITY_PARK_NAMES
    path = sources.CITY_DIR / f"{key}.geojson"
    if not path.is_file():
        raise SystemExit(f"Missing {path.relative_to(ROOT)}. Copy the City snapshot there first.")
    meta = next(x for x in json.loads((sources.CITY_DIR / "manifest.json").read_text())["layers"] if x["key"] == key)
    data = json.loads(path.read_text())
    by_name = defaultdict(lambda: dict(rings=[], ids=[]))
    unnamed = 0
    for f in data["features"]:
        name = (f["properties"].get(field) or "").strip()
        if not name:
            unnamed += 1
            continue
        by_name[name]["rings"] += rings_of(f["geometry"])
        by_name[name]["ids"].append(f["properties"]["OBJECTID"])
    return meta, len(data["features"]), unnamed, dict(sorted(by_name.items()))


def osm_parks(els):
    out = []
    for e in els:
        t = e.get("tags", {})
        if not (t.get("leisure") in osm.PARK_LEISURE or t.get("boundary") == "protected_area"):
            continue
        rp = osm.rep_point(e)
        out.append(dict(id=f"{e['type']}/{e['id']}", name=t.get("name"), alt=[t[k] for k in ("alt_name", "old_name",
                        "official_name") if k in t], kind=t.get("leisure") or t.get("boundary"),
                        pt=xy(rp[1], rp[0]) if rp else None))
    return out


def compare(city, parks):
    rows = []
    for name, c in city.items():
        exact = [p for p in parks if p["name"] and norm(p["name"]) == norm(name)]
        near = lambda p: p["pt"] is not None and dist_rings(p["pt"], c["rings"]) <= NEAR_M
        if exact:
            status, hits = "matched", exact
            note = "same name"
        else:
            cn = core(name)
            hits = [p for p in parks if near(p) and cn and (
                (p["name"] and core(p["name"]) == cn) or any(core(a) == cn or norm(a) == norm(name) for a in p["alt"]))]
            status = "renamed" if hits else "missing"
            note = (f"shares the name part \"{cn.title()}\"; inside or within {NEAR_M:.0f} m of the City outline"
                    if hits else "no OpenStreetMap park, playground, pitch or reservation with this name")
        leads = [] if hits else [p for p in parks if p["pt"] is not None and inside_rings(p["pt"], c["rings"])]
        dist = [round(dist_rings(p["pt"], c["rings"])) if p["pt"] else None for p in hits]
        rows.append(dict(name=name, ids=c["ids"], status=status, hits=hits, dist=dist, note=note, leads=leads))
    return rows


def one_edit(a, b):
    """True when a and b differ by at most one inserted, deleted or changed letter."""
    if abs(len(a) - len(b)) > 1:
        return False
    if len(a) > len(b):
        a, b = b, a
    i = 0
    while i < len(a) and a[i] == b[i]:
        i += 1
    return a[i + (len(a) == len(b)):] == b[i + 1:]


def close(cn, other):
    """True when the first distinctive word of a name is within one letter of a distinctive word of other."""
    first = cn.split()[0] if cn else ""
    return len(first) >= 4 and any(one_edit(first, w) for w in core(other).split())


def page_parks():
    """Return [(entry, street)] from the saved City list page, or None when it is not saved."""
    path = sources.CITY_PARKS_PAGE
    if not path.is_file():
        return None
    raw = path.read_bytes()
    if hashlib.sha256(raw).hexdigest() != sources.CITY_PARKS_PAGE_SHA256:
        raise SystemExit(f"{path.name} differs from the registered copy ({sources.CITY_PARKS_PAGE_ID}).")
    text = re.sub(r"<(script|style|nav|header|footer)[^>]*>.*?</\1>", "", raw.decode("utf-8"), flags=re.S | re.I)
    lines = [l.strip() for l in html.unescape(re.sub(r"<[^>]+>", "\n", text)).splitlines() if l.strip()]
    out = [(lines[i - 1], lines[i + 1]) for i, l in enumerate(lines) if l in ("is located on", "are located on")]
    if len(out) != 24:
        raise SystemExit(f"Expected 24 parks on the City list page, found {len(out)}.")
    return out


def compare_list(entries, city, gis_rows, parks):
    """Compare each name on the City list with OpenStreetMap, one row per named place."""
    by_gis = {r["name"]: r for r in gis_rows}
    rows = []
    for n, (entry, street) in enumerate(entries, 1):
        for part in entry.split(" and "):
            cn = core(part)
            gis = [g for g in city if norm(g) == norm(part)] or [g for g in city if cn and core(g) == cn]
            exact = [p for p in parks if p["name"] and norm(p["name"]) == norm(part)]
            if exact:
                status, hits, how = "matched", exact, "same name"
            elif gis and by_gis[gis[0]]["hits"]:
                status, hits = "renamed", by_gis[gis[0]]["hits"]
                how = f"same feature as the City GIS name \"{gis[0]}\" above"
            else:
                hits = [p for p in parks if cn and p["name"] and core(p["name"]) == cn]
                status = "renamed" if hits else "missing"
                how = (f"shares the name part \"{cn.title()}\"; no City outline to check the location"
                       if hits else "no OpenStreetMap park, playground, pitch or reservation with this name")
            leads = [] if hits else [p for p in parks if p["name"] and close(cn, p["name"])]
            rows.append(dict(n=n, entry=entry, part=part, street=street, gis=gis[0] if gis else "",
                             status=status, hits=hits, how=how, leads=leads))
    return rows


def list_section(entries, rows, city):
    count = lambda s: sum(r["status"] == s for r in rows)
    on_list = {r["gis"] for r in rows if r["gis"]}
    gis_only = [g for g in city if g not in on_list]
    out = [f"""
## The City's 24-park list

Source: City of Medford, "Parks and Playgrounds" ({sources.CITY_PARKS_PAGE_URL}, linked as `/fs/pages/580` from the Recreation page). Scripts are refused, so the project owner saved the page in a browser on {sources.CITY_PARKS_PAGE_SAVED[:10]}. Register row `{sources.CITY_PARKS_PAGE_ID}`, SHA-256 `{sources.CITY_PARKS_PAGE_SHA256[:16]}`. Only each park's name and street are used here.

The page has {len(entries)} entries. One entry names two places, so there are {len(rows)} names. Each name is compared with OpenStreetMap as above. When the City GIS layer has an outline with the same name, or the same distinctive part of the name, its OpenStreetMap match is used. Otherwise a shared name part counts as renamed without a location check.

| Status | Names on the City list |
| --- | ---: |
| Matched | {count('matched')} |
| Renamed | {count('renamed')} |
| Missing from OpenStreetMap | {count('missing')} |
| Total | {len(rows)} |

| No. | City list name | Street | City GIS name | Status | OpenStreetMap feature | OpenStreetMap name | Note |
| ---: | --- | --- | --- | --- | --- | --- | --- |
"""]
    for r in rows:
        name = r["part"] if r["part"] == r["entry"] else f"{r['part']} (entry: {r['entry']})"
        feats = "; ".join(f"{osm_link(p)} ({p['kind']})" for p in r["hits"]) or "none"
        names = "; ".join(sorted({p["name"] for p in r["hits"]})) or ""
        note = r["how"] + "."
        if r["leads"]:
            note += " Lead for a person to check: " + "; ".join(f"{osm_link(p)} {p['name']}" for p in r["leads"]) + "."
        out.append(f"| {r['n']} | {name} | {r['street']} | {r['gis'] or 'none'} | {r['status']} | {feats} | {names} | {note} |\n")
    list_only = [r["part"] for r in rows if not r["gis"]]
    pairs = [(a, g) for a in list_only for g in gis_only if close(core(a), g)]
    out.append(f"""
### The two City sources

City list names with no City GIS name: {", ".join(list_only) or "none"}. City GIS park names that are not on the City list: {", ".join(gis_only) or "none"}.

""")
    out += [f"- \"{a}\" on the list and \"{g}\" in the GIS layer differ by one letter. They may be the same park. A City document or a visit would settle it.\n"
            for a, g in pairs]
    out.append("""
The two City sources are not merged and neither spelling is corrected. A list name with no GIS outline has no location in this project, so its OpenStreetMap leads are found by name alone.
""")
    return "".join(out)


def osm_link(p):
    return f"[{p['id']}](https://www.openstreetmap.org/{p['id']})"


def markdown(meta, total, unnamed, rows, parks, listed=""):
    count = lambda s: sum(r["status"] == s for r in rows)
    used = {p["id"] for r in rows for p in r["hits"]}
    named = [p for p in parks if p["name"]]
    lines = [f"""# Parks in Medford: OpenStreetMap and City names

Task 4.6 of the OpenSpec change `port-to-medford`. Built by `python3 -m medford_streets.parks`. This page compares names only. The two sources stay in their own layers: OpenStreetMap parks in [data/medford/osm/parks.json.gz](../../data/medford/osm/README.md) and City parks in [data/medford/city/streetscape/](../../data/medford/city/streetscape/README.md). Nothing here moves a name or an outline from one source into the other.

- OpenStreetMap: extract `{sources.OSM_SOURCE_ID}`, data timestamp {sources.OSM_TIMESTAMP}. {OSM_NOTICE}
- City: {CITY_CREDIT}, layer `{meta['layer_name']}` ({meta['url']}), {total} features, last edited {meta['last_edit_utc']}, retrieved {meta['retrieved_utc']}. {CITY_NOTICE}.

## Which City list

The City's Recreation page says it links "a list of all the 24 passive and active parks in Medford" (Wayback copy of 2026-08-19, register row `wayback-medford-recreation`). That list page (`/fs/pages/580`) is refused to scripts and has no Wayback copy. {"The project owner saved it in a browser, and it is compared below under The City's 24-park list." if listed else "Its names are not held. It was tried again on 2026-12-27 and refused (HTTP 403)."}

The first comparison uses the City's park names from its Parks and Recreation GIS layer, because that layer has outlines: {len(rows)} distinct names on {total - unnamed} of its {total} outlines. The other {unnamed} outlines have no name.{"" if listed else " When the owner saves the 24-park page in a browser, compare its names the same way and record any park this layer lacks."}

## Result

| Status | City park names |
| --- | ---: |
| Matched | {count('matched')} |
| Renamed | {count('renamed')} |
| Missing from OpenStreetMap | {count('missing')} |
| Total | {len(rows)} |

Matched means the same name after folding case and apostrophes. Renamed means no exact match, but an OpenStreetMap feature inside or within {NEAR_M:.0f} m of the City outline has the same distinctive part of the name (the name without Park, Field, Memorial, St and similar words), or has it as `alt_name` or `old_name`. Missing means neither. Missing says OpenStreetMap does not map the park under that name. It does not say the park is gone.

| City park name | City OBJECTID | Status | OpenStreetMap feature | OpenStreetMap name | Distance to City outline | Note |
| --- | --- | --- | --- | --- | ---: | --- |
"""]
    for r in rows:
        ids = ", ".join(map(str, r["ids"]))
        if r["hits"]:
            for i, (p, d) in enumerate(zip(r["hits"], r["dist"])):
                first = i == 0
                lines.append(f"| {r['name'] if first else ''} | {ids if first else ''} | {r['status'] if first else ''} | "
                             f"{osm_link(p)} ({p['kind']}) | {p['name']} | {d} m | {r['note'] if first else ''} |\n")
        else:
            lead = "; ".join(f"{osm_link(p)} {p['name'] or 'unnamed'} ({p['kind']}) lies inside the City outline"
                             for p in r["leads"])
            lines.append(f"| {r['name']} | {ids} | missing | none | | | {r['note']}."
                         f"{' Lead for a person to check: ' + lead + '.' if lead else ''} |\n")
    lines.append(listed)
    others = sorted((p for p in named if p["id"] not in used), key=lambda p: (p["name"].casefold(), p["id"]))
    lines.append(f"""
## OpenStreetMap parks with no City name here

OpenStreetMap has {len(named)} named parks, playgrounds, pitches and reservations in the extract and {len(parks) - len(named)} unnamed ones. These {len(others)} named features match no City park name above. They include reservations, named sports pitches and small squares.

| OpenStreetMap feature | Name | Class |
| --- | --- | --- |
""")
    lines += [f"| {osm_link(p)} | {p['name']} | {p['kind']} |\n" for p in others]
    lines.append(("""
## What would settle the open rows

""" + ("" if listed else """- The City's 24-park list page, saved with its date. It would show whether the City counts parks this GIS layer does not name, and the City's own spelling of each.
""") + """- For a renamed row, a sign or a City document naming the park. OpenStreetMap names such as "Gillis Field" and City names such as "Gillis Park" may both be in use.
- For a missing row, a visit or a City document giving the park's location, so a mapper can add it to OpenStreetMap with a source note. This project does not edit OpenStreetMap.
"""))
    return "".join(lines)


def build(verbose=True):
    _, els = osm.load_extract()
    meta, total, unnamed, city = city_parks()
    parks = osm_parks(els)
    rows = compare(city, parks)
    entries = page_parks()
    listed = list_section(entries, compare_list(entries, city, rows, parks), city) if entries else ""
    DOC.write_text(markdown(meta, total, unnamed, rows, parks, listed), encoding="utf-8")
    for r in rows if verbose else ():
        print(f"{r['status']:<8} {r['name']:<24} {', '.join(p['name'] or '' for p in r['hits'])}"
              f"{' leads: ' + ', '.join(p['name'] or p['id'] for p in r['leads']) if r['leads'] else ''}")
    return rows


if __name__ == "__main__":
    build()
