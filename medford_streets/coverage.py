"""Sidewalk coverage by street name, from the registered OpenStreetMap extract (task 4.2).

    python3 -m medford_streets.coverage

Writes docs/medford/sidewalk-coverage.md, data/medford/osm/sidewalk-coverage.csv and
data/medford/osm/sidewalk-coverage.json. Standard library only.

The method is the one in docs/medford/osm-coverage.md (sources/medford/streets/count.py), so the
totals can be compared line for line:

1. Street ways in the inside scope (representative point inside OSM relation 1931997), street
   classes without motorways, with a name, grouped by exact name.
2. Tag test: any way of the name has sidewalk, sidewalk:both, sidewalk:left or sidewalk:right
   set to both, left, right, yes or separate.
3. Geometry test: each way is sampled every 5 m, skipping 20 m at each end; a sample is covered
   when a segment of a mapped sidewalk way (area scope) lies within 20 m.
4. A name is mapped when either test passes. "Tagged no" means every way says no or none.
   Everything else is "not mapped": OpenStreetMap holds no sidewalk for it, which says nothing
   about the ground.
"""
import csv
import io
import json
import math
from collections import defaultdict

from medford_streets import OSM_NOTICE, OSM_OUT, ROOT
from medford_streets import osm, sources

SIDEWALK_KEYS = ("sidewalk", "sidewalk:both", "sidewalk:left", "sidewalk:right")
PRESENT = {"both", "left", "right", "yes", "separate"}
CANDIDATE = osm.STREET_CLASSES - {"motorway", "motorway_link"}
NEAR_M, STEP_M, TRIM_M = 20.0, 5.0, 20.0
LAT0 = 42.42
KX, KY = 111320.0 * math.cos(math.radians(LAT0)), 110540.0
DOC = ROOT / "docs" / "medford" / "sidewalk-coverage.md"

STATUS = {
    "both": "mapped: tag and sidewalk way",
    "way": "mapped: sidewalk way",
    "tag": "mapped: tag only",
    "no": "tagged no sidewalk",
    "none": "not mapped",
}


def t(e):
    return e.get("tags", {})


def present(e):
    return any(t(e).get(k) in PRESENT for k in SIDEWALK_KEYS)


def tagged(e):
    return any(k in t(e) for k in SIDEWALK_KEYS)


def xy(p):
    return (p[1] * KX, p[0] * KY)


def coords(e):
    return [(p["lat"], p["lon"]) for p in e.get("geometry", []) if p]


def length_m(e):
    g = coords(e)
    total = 0.0
    for (a1, o1), (a2, o2) in zip(g, g[1:]):
        p1, p2 = math.radians(a1), math.radians(a2)
        h = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(o2 - o1) / 2) ** 2
        total += 2 * 6371008.8 * math.asin(math.sqrt(h))
    return total


class Near:
    """Grid of sidewalk segments in local metres, for the 20 m test."""
    CELL = 50.0

    def __init__(self, ways):
        self.grid = defaultdict(list)
        for e in ways:
            g = [xy(p) for p in coords(e)]
            for a, b in zip(g, g[1:]):
                for i in range(int(min(a[0], b[0]) // self.CELL), int(max(a[0], b[0]) // self.CELL) + 1):
                    for j in range(int(min(a[1], b[1]) // self.CELL), int(max(a[1], b[1]) // self.CELL) + 1):
                        self.grid[(i, j)].append((a, b))

    def __call__(self, x, y):
        ci, cj = int(x // self.CELL), int(y // self.CELL)
        for i in (ci - 1, ci, ci + 1):
            for j in (cj - 1, cj, cj + 1):
                for (x1, y1), (x2, y2) in self.grid.get((i, j), ()):
                    dx, dy = x2 - x1, y2 - y1
                    L2 = dx * dx + dy * dy
                    u = 0.0 if L2 == 0 else max(0.0, min(1.0, ((x - x1) * dx + (y - y1) * dy) / L2))
                    if math.hypot(x - (x1 + u * dx), y - (y1 + u * dy)) <= NEAR_M:
                        return True
        return False


def covered_m(e, near):
    g = [xy(p) for p in coords(e)]
    seglens = [math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(g, g[1:])]
    total = sum(seglens)
    got, pos = 0.0, 0.0
    for (a, b), L in zip(zip(g, g[1:]), seglens):
        d = (STEP_M - pos % STEP_M) % STEP_M
        while d <= L:
            if TRIM_M <= pos + d <= total - TRIM_M:
                f = d / L if L else 0.0
                if near(a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1])):
                    got += STEP_M
            d += STEP_M
        pos += L
    return got


def compute(els):
    segs = osm.boundary_segments(els)
    ins = lambda e: (rp := osm.rep_point(e)) is not None and osm.inside(rp, segs)
    cand = [e for e in els if e["type"] == "way" and t(e).get("highway") in CANDIDATE and ins(e) and "name" in t(e)]
    near = Near([e for e in els if osm.is_sidewalk(e)])
    by_name = defaultdict(list)
    for e in cand:
        by_name[t(e)["name"]].append(e)
    rows = []
    for name in sorted(by_name, key=lambda n: (n.casefold(), n)):
        ws = by_name[name]
        cov = {w["id"]: covered_m(w, near) for w in ws}
        tag = any(present(w) for w in ws)
        way = any(v > 0 for v in cov.values())
        no = all(tagged(w) and not present(w) for w in ws)
        status = "both" if tag and way else "way" if way else "tag" if tag else "no" if no else "none"
        rows.append(dict(
            name=name, status=status, ways=len(ws), length_m=round(sum(length_m(w) for w in ws)),
            near_m=round(sum(cov.values())), tag_ways=sum(present(w) for w in ws), all_no=no,
            mapped_way_m=round(sum(length_m(w) for w in ws if present(w) or cov[w["id"]] > 0)),
            way_ids=[w["id"] for w in sorted(ws, key=lambda w: w["id"])]))
    return rows


def summary(rows):
    n = len(rows)
    count = lambda *s: sum(r["status"] in s for r in rows)
    total = sum(r["length_m"] for r in rows)
    return dict(
        names=n, mapped=count("both", "way", "tag"), by_tag=count("both", "tag"), by_way=count("both", "way"),
        both=count("both"), tagged_no=count("no"), all_no=sum(r["all_no"] for r in rows),
        not_mapped=count("none"),
        length_km=round(total / 1000, 1), near_km=round(sum(r["near_m"] for r in rows) / 1000, 1),
        mapped_length_km=round(sum(r["mapped_way_m"] for r in rows) / 1000, 1))


# The Stage 1 figures in docs/medford/osm-coverage.md, from the same extract and method.
STAGE1 = dict(names=671, mapped=393, by_tag=171, by_way=380, both=158, all_no=10, not_mapped=270,
              length_km=230.9, mapped_length_km=155.8, near_km=84.0)


def stage1(s):
    diff = {k: (v, s[k]) for k, v in STAGE1.items() if s[k] != v}
    if not diff:
        return ("These totals equal the Stage 1 count in [osm-coverage.md](osm-coverage.md#sidewalk-coverage-by-street-name), "
                "which used the same extract and method.")
    return "These totals differ from the Stage 1 count in osm-coverage.md: " + ", ".join(
        f"{k} {a} there, {b} here" for k, (a, b) in diff.items()) + "."


def pct(a, b):
    return f"{100 * a / b:.1f}%"


def markdown(rows, s):
    m = {e["layer"]: e for e in json.loads((OSM_OUT / "manifest.json").read_text())["layers"]}
    xing_ways, xing_nodes = m["crossings"]["kinds"]["line"], m["crossings"]["kinds"]["point"]
    signals = m["signals"]["count"]
    head = f"""# Sidewalk coverage by street in Medford

Task 4.2 of the OpenSpec change `port-to-medford`. Built by `python3 -m medford_streets.coverage` from the registered OpenStreetMap extract `{sources.OSM_SOURCE_ID}` (data timestamp {sources.OSM_TIMESTAMP}, SHA-256 `{sources.OSM_SHA256[:16]}`). The same numbers are in [sidewalk-coverage.csv](../../data/medford/osm/sidewalk-coverage.csv).

{OSM_NOTICE}

This page says where OpenStreetMap maps a sidewalk. It does not say where sidewalks exist. "Not mapped" means the extract holds no sidewalk for that street. A walk or a photograph is needed to know what is on the ground. The street map at [medford/streets/](../../medford/streets/) draws a sidewalk only where a sidewalk way is mapped. A street that is not mapped draws no sidewalk.

## Totals

| Group | Street names | Share of {s['names']} |
| --- | ---: | ---: |
| Mapped by a sidewalk tag on the street | {s['by_tag']} | {pct(s['by_tag'], s['names'])} |
| Mapped by a sidewalk way within 20 m | {s['by_way']} | {pct(s['by_way'], s['names'])} |
| Mapped either way | {s['mapped']} | {pct(s['mapped'], s['names'])} |
| Mapped both ways | {s['both']} | |
| Every way tagged no sidewalk, and no sidewalk way near | {s['tagged_no']} | {pct(s['tagged_no'], s['names'])} |
| Not mapped | {s['not_mapped']} | {pct(s['not_mapped'], s['names'])} |

Every way of {s['all_no']} names is tagged no sidewalk. For {s['all_no'] - s['tagged_no']} of them a sidewalk way runs within 20 m, so they count as mapped by a way.

By length: the named streets total {s['length_km']} km. Ways with any mapped sidewalk (tag or way test) total {s['mapped_length_km']} km ({pct(s['mapped_length_km'], s['length_km'])}). Sampled point by point, {s['near_km']} km ({pct(s['near_km'], s['length_km'])}) has a mapped sidewalk way within 20 m on at least one side.

{stage1(s)}

## Crossings and signals

The map draws {xing_ways:,} mapped crossing ways, {xing_nodes:,} mapped crossing points and {signals} mapped traffic signals, every one the extract holds (see [data/medford/osm/manifest.json](../../data/medford/osm/manifest.json)). Crossing ways and crossing points describe the same crossings two ways and are not added together. OpenStreetMap gives no count of the crossings or signals on the ground, so no share is claimed. A crossing or signal that is not mapped is not drawn.

## Method

1. Take street ways whose mean vertex lies inside the OpenStreetMap Medford boundary (relation {sources.OSM_BOUNDARY_RELATION}). Keep trunk, primary, secondary, tertiary, unclassified, residential and living street ways and their links. Leave out motorways. Keep ways with a `name`. Group by exact name. A name is one street even when OpenStreetMap splits it into many ways.
2. **Tag test.** A name passes if any of its ways has `sidewalk`, `sidewalk:both`, `sidewalk:left` or `sidewalk:right` set to `both`, `left`, `right`, `yes` or `separate`.
3. **Way test.** Sample each street way every 5 m and skip 20 m at each end, so a cross street's sidewalk at a corner does not count. A sample passes if a segment of a mapped sidewalk way (`footway=sidewalk`) lies within 20 m. A name passes if any sample passes.
4. "Tagged no" means every way of the name says `no` or `none`. "Not mapped" means neither test passed and not every way says no.

Limits: a name shared by two separate streets is counted once. A sidewalk way within 20 m may belong to a parallel street. A street with a tag but no sidewalk way draws no sidewalk on the map, because the tag gives no position.

## By street

Columns: status, number of OpenStreetMap ways, street length in metres, length in metres within 20 m of a mapped sidewalk way, and ways whose tag says a sidewalk exists. Way ids are in the CSV.

| Street | Status | Ways | Length m | Near a sidewalk way m | Ways tagged yes |
| --- | --- | ---: | ---: | ---: | ---: |
"""
    body = "".join(f"| {r['name'].replace('|', '/')} | {STATUS[r['status']]} | {r['ways']} | {r['length_m']:,} | "
                   f"{r['near_m']:,} | {r['tag_ways']} |\n" for r in rows)
    return head + body


def build():
    _, els = osm.load_extract()
    rows = compute(els)
    s = summary(rows)
    OSM_OUT.mkdir(parents=True, exist_ok=True)
    buf = io.StringIO()
    w = csv.writer(buf, lineterminator="\n")
    w.writerow(["street", "status", "ways", "length_m", "near_sidewalk_m", "ways_tagged_yes", "osm_way_ids"])
    for r in rows:
        w.writerow([r["name"], STATUS[r["status"]], r["ways"], r["length_m"], r["near_m"], r["tag_ways"],
                    " ".join(f"way/{i}" for i in r["way_ids"])])
    (OSM_OUT / "sidewalk-coverage.csv").write_text(buf.getvalue(), encoding="utf-8")
    (OSM_OUT / "sidewalk-coverage.json").write_text(json.dumps(dict(
        source=sources.OSM_SOURCE_ID, extract_timestamp=sources.OSM_TIMESTAMP, notice=OSM_NOTICE,
        statuses=STATUS, summary=s,
        streets=[dict(name=r["name"], status=r["status"], ways=[f"way/{i}" for i in r["way_ids"]]) for r in rows],
    ), ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    DOC.write_text(markdown(rows, s), encoding="utf-8")
    print(json.dumps(s))
    return rows, s


if __name__ == "__main__":
    build()
