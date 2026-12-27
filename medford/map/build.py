"""Build the data file of the Medford parcel map (medford/map/data.js).

Reads the tables the MassGIS builders wrote under data/medford/ and the parcel, structure and
boundary archives they verified, and writes one packed file the page reads with a script tag,
so the map opens from a static server or a local file with no other request.

    python3 medford/map/build.py            # write medford/map/data.js
    python3 medford/map/build.py --check    # rebuild in memory and compare, write nothing
    python3 medford/map/build.py --no-city  # leave out every City of Medford GIS value

What goes in: for each tax parcel its LOC_ID, map-parcel id, site address, polygon type, the two
area measures, flags and the assessor fields that describe the property, not a person (use,
style, stories, year built, units, building and living area, zoning, lot size) with the fiscal
year. Owner names, values, sale prices and sale dates are not in data/medford/ and are not read.
For each structure its STRUCT_ID, source row, outline type, imagery date and imagery, and its
height with the height basis when the City snapshot was used. --no-city, or a build where
data/medford/city/heights-validation.json is absent, writes every height empty.
"""
import argparse
import base64
from collections import defaultdict
import gzip
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
import cities  # noqa: E402

OUT = ROOT / "medford" / "map" / "data.js"
CITY = "medford"
NOTICE = ("An independent open-records project. Not produced or endorsed by the City of Medford or MassGIS. "
          "Parcel lines are for planning, not legal or surveyed boundaries.")
CITY_NOTICE = "City of Medford GIS: reuse terms unconfirmed"
# Assessor fields that describe a property. The table holds no owner, value or sale fields.
ASSESSOR = ("prop_id", "site_addr", "use_code", "use_desc", "style", "stories", "year_built", "units",
            "bld_area", "res_area", "num_rooms", "lot_size", "lot_units", "zoning", "fy")
PERSONAL = ("owner", "own_", "ls_price", "ls_date", "sale", "price", "book", "page", "phone", "note", "comment")


def squash(text):
    return re.sub(r"\s+", " ", text or "").strip()


def number(text):
    return None if text in ("", None) else float(text)


def ring_codes(geometry, origin):
    """Polygons as rings of whole local feet, first vertex absolute and the rest as steps."""
    parts = geometry.geoms if geometry.geom_type == "MultiPolygon" else [geometry]
    out = []
    for part in parts:
        poly = []
        for ring in [part.exterior, *part.interiors]:
            pts, last = [], None
            for x, y in list(ring.coords)[:-1]:
                pt = (round(x - origin[0]), round(y - origin[1]))
                if pt != last:
                    pts.append(pt)
                    last = pt
            if len(pts) > 1 and pts[0] == pts[-1]:
                pts.pop()
            if len(pts) < 3:
                continue
            flat = [pts[0][0], pts[0][1]]
            for (ax, ay), (bx, by) in zip(pts, pts[1:]):
                flat += [bx - ax, by - ay]
            poly.append(flat)
        if poly:
            out.append(poly)
    return out


def assemble(no_city=False):
    import massgis
    from massgis import common, structures
    city, town = massgis.town(CITY)
    out = ROOT / town.out
    origin = city.grid.origin
    parcel_rows = common.read_csv(out / "parcels.csv")
    header = list(parcel_rows[0]) + list(common.read_csv(out / "assessor.csv")[0])
    leaked = [h for h in header if any(p in h.lower() for p in PERSONAL)]
    assert not leaked, f"personal fields in the Medford tables: {leaked}"
    bundle = common.archive(town.parcel_archive)
    pgeoms, _ = common.shapes(common.reader(common.members(bundle, town.parcels)), town.parcels, city.grid)
    assert len(pgeoms) == len(parcel_rows) == town.parcels.rows
    index = {r["loc_id"]: i for i, r in enumerate(parcel_rows)}
    records = defaultdict(list)
    for a in common.read_csv(out / "assessor.csv"):
        if a["loc_id"] in index:
            records[index[a["loc_id"]]].append([squash(a[k]) if k == "site_addr" else a[k] for k in ASSESSOR])
    p = []
    for i, (r, g) in enumerate(zip(parcel_rows, pgeoms)):
        p.append([r["loc_id"], r["map_par_id"], squash(r["site_addr"]), r["poly_type"],
                  number(r["gis_area_sqft"]), number(r["recorded_area_sqft"]), r["flags"], int(r["assessor_rows"]),
                  int(r["source_row"]), ring_codes(g, origin), records.get(i, [])])
    use_city = not no_city and town.city_structures and (ROOT / town.city_structures.out / "heights-validation.json").is_file()
    foot_rows = {r["source_row"]: r for r in common.read_csv(out / "footprints.csv")}
    _, kept, _, fgeoms = structures.load(city, town)
    assert len(kept) == len(foot_rows) == town.town_rows
    overlaps = defaultdict(list)
    for o in common.read_csv(out / "building-parcel-overlaps.csv"):
        overlaps[o["source_row"]].append([index[o["loc_id"]], round(float(o["footprint_share_pct"]), 1)])
    b = []
    for k, g in zip(kept, fgeoms):
        r = foot_rows[str(k["source_row"])]
        assert r["struct_id"] == k["struct_id"]
        h = number(r["height_ft"]) if use_city else None
        b.append([int(r["source_row"]), r["struct_id"], r["source_type"], r["imagery_date"], r["imagery"],
                  h, r["flags"], ring_codes(g, origin), overlaps[r["source_row"]]])
    br = common.reader(common.members(common.archive(town.boundary_archive), town.boundary))
    ids = [rec["TOWN_ID"] for rec in br.iterRecords(fields=["TOWN_ID"])]
    bgeoms, _ = common.shapes(br, town.boundary, city.grid)
    line = ring_codes(bgeoms[ids.index(town.town_id)], origin)
    heights = None
    if use_city:
        h = json.loads((ROOT / town.city_structures.out / "heights-validation.json").read_text())
        heights = dict(basis=h["basis"], notice=CITY_NOTICE, credit=h["city_credit"], terms=h["city_terms"],
                       rule=h["rule"], matched=h["matched"], with_height=h["matched_with_height"],
                       rate=h["match_rate_pct"], retrieved=h["city_retrieved"][:10], url=h["city_source"],
                       units="not stated by the City; read as feet")
    sources = [dict(name=a.title, url=a.url, modified=a.modified[:10], retrieved=a.retrieved[:10], credit=c)
               for a, c in ((town.parcel_archive, town.parcel_credit), (town.structure_archive, town.structure_credit),
                            (town.boundary_archive, town.boundary_credit))]
    meta = dict(title=city.title, snapshot=town.snapshot, fiscal_year=town.fiscal_year, notice=NOTICE,
                origin=list(origin), crs=city.grid.crs, unit=city.grid.unit, assessor_fields=list(ASSESSOR),
                sources=sources, heights=heights,
                counts=dict(parcels=len(p), structures=len(b), heights=sum(x[5] is not None for x in b),
                            assessor=sum(len(x[10]) for x in p)))
    return dict(meta=meta, p=p, b=b, line=line)


def pack(data):
    raw = json.dumps(data, separators=(",", ":"), ensure_ascii=False, allow_nan=False).encode()
    packed = base64.b64encode(gzip.compress(raw, compresslevel=9, mtime=0)).decode()
    text = ("// Medford parcel map data, written by medford/map/build.py. Do not edit by hand.\n"
            f"// Snapshot {data['meta']['snapshot']}: {json.dumps(data['meta']['counts'])}\n"
            f'window.MEDFORD_MAP = "{packed}";\n')
    return text, len(raw)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="Rebuild in memory and compare with the file")
    parser.add_argument("--no-city", action="store_true", help="Leave out every City of Medford GIS value")
    args = parser.parse_args()
    data = assemble(args.no_city)
    text, raw = pack(data)
    if args.check:
        if not OUT.is_file() or OUT.read_text(encoding="utf-8") != text:
            raise SystemExit(f"{OUT.relative_to(ROOT)} is out of date. Run python3 medford/map/build.py")
        print(OUT.relative_to(ROOT), "is current", data["meta"]["counts"])
        return
    OUT.write_text(text, encoding="utf-8")
    print(OUT.relative_to(ROOT), len(text.encode()), "bytes,", raw, "bytes unpacked", data["meta"]["counts"])


if __name__ == "__main__":
    main()
