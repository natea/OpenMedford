"""Build a town's single-file 3D atlas: parcels, structures and the town outline, offline.

Reads the tables the other massgis builders wrote and the source archives they verified, and
writes the profile's page (medford/atlas.html for Medford). The page embeds its data and its
script, so it opens from a local file with no network request. Structures with a height are
extruded and name the height basis; structures without one are drawn flat.

    python3 -m massgis.atlas --city medford
"""
import argparse
import base64
from collections import defaultdict
import gzip
import json
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import cities  # noqa: E402

VIEWER = ROOT / "viewer"
# Assessor fields that describe a property, not a person, in the order the page reads them.
ASSESSOR = ("prop_id", "site_addr", "use_code", "use_desc", "style", "stories", "year_built", "units",
            "bld_area", "res_area", "num_rooms", "lot_size", "lot_units", "zoning", "fy")
PERSONAL = ("owner", "own_", "ls_price", "ls_date", "sale", "price", "book", "page", "phone", "note", "comment")
NOTICE = ("An independent open-records project. Not produced or endorsed by the City of {title} or MassGIS. "
          "Parcel lines are for planning, not legal or surveyed boundaries.")


def rings(geometry, origin):
    """Polygon rings as flat lists of local tenths of a foot, without the closing vertex."""
    parts = geometry.geoms if geometry.geom_type == "MultiPolygon" else [geometry]
    out = []
    for part in parts:
        poly = []
        for ring in [part.exterior, *part.interiors]:
            flat, last = [], None
            for x, y in list(ring.coords)[:-1]:
                pt = (round((x - origin[0]) * 10), round((y - origin[1]) * 10))
                if pt != last:
                    flat.extend(pt)
                    last = pt
            if len(flat) >= 6:
                poly.append(flat)
        if poly:
            out.append(poly)
    return out


def number(text):
    return float(text) if text not in ("", None) else None


def assemble(city, town):
    from massgis import common, structures
    out = ROOT / town.out
    origin = city.grid.origin
    parcel_rows = common.read_csv(out / "parcels.csv")
    bundle = common.archive(town.parcel_archive)
    pgeoms, _ = common.shapes(common.reader(common.members(bundle, town.parcels)), town.parcels, city.grid)
    assert len(pgeoms) == len(parcel_rows)
    index = {r["loc_id"]: i for i, r in enumerate(parcel_rows)}
    squash = lambda s: re.sub(r"\s+", " ", s).strip()  # noqa: E731  display only; the tables keep the source text
    assessor = common.read_csv(out / "assessor.csv")
    leaked = [h for h in [*parcel_rows[0], *assessor[0]] if any(w in h.lower() for w in PERSONAL)]
    assert not leaked, f"personal fields in the {city.title} tables: {leaked}"
    # Each parcel's assessor records, so a PROP_ID finds its parcel and the card lists condominium units.
    records = defaultdict(list)
    for a in assessor:
        if a["loc_id"] in index:
            records[a["loc_id"]].append([squash(a[k]) if k == "site_addr" else a[k] for k in ASSESSOR])
    p = []
    for r, g in zip(parcel_rows, pgeoms):
        p.append([r["loc_id"], squash(r["site_addr"]), number(r["gis_area_sqft"]), number(r["recorded_area_sqft"]),
                  r["flags"], r["use_desc"], r["poly_type"], int(r["assessor_rows"]),
                  round((float(r["x_ft"]) - origin[0]) * 10), round((float(r["y_ft"]) - origin[1]) * 10),
                  rings(g, origin), r["map_par_id"], records[r["loc_id"]]])
    # Every assessor address leads to its parcel, so condominium units can be found too.
    seen, extra = set(), []
    for a in assessor:
        addr = squash(a["site_addr"])
        if addr and a["loc_id"] in index and (addr, a["loc_id"]) not in seen:
            seen.add((addr, a["loc_id"]))
            if addr != p[index[a["loc_id"]]][1]:
                extra.append([addr, index[a["loc_id"]]])
    foot_rows = {r["source_row"]: r for r in common.read_csv(out / "footprints.csv")}
    _, kept, _, fgeoms = structures.load(city, town)
    overlaps = defaultdict(list)
    for o in common.read_csv(out / "building-parcel-overlaps.csv"):
        overlaps[o["source_row"]].append([index[o["loc_id"]], round(float(o["footprint_share_pct"]), 2)])
    b = []
    for k, g in zip(kept, fgeoms):
        r = foot_rows[str(k["source_row"])]
        assert r["struct_id"] == k["struct_id"]
        b.append([int(r["source_row"]), r["struct_id"], number(r["height_ft"]), r["imagery_date"], r["source_type"],
                  rings(g, origin), overlaps[r["source_row"]], r["flags"], r["imagery"]])
    br = common.reader(common.members(common.archive(town.boundary_archive), town.boundary))
    assert len(br) == town.boundary.rows
    ids = [rec["TOWN_ID"] for rec in br.iterRecords(fields=["TOWN_ID"])]
    assert ids.count(town.town_id) == 1, "one boundary row per town"
    bgeoms, _ = common.shapes(br, town.boundary, city.grid)
    line = rings(bgeoms[ids.index(town.town_id)], origin)
    heights = None
    hv = ROOT / town.city_structures.out / "heights-validation.json" if town.city_structures else None
    if hv and hv.is_file() and any(x[2] for x in b):
        h = json.loads(hv.read_text())
        heights = dict(basis=h["basis"], terms=h["city_terms"], credit=h["city_credit"], rule=h["rule"],
                       matched=h["matched"], with_height=h["matched_with_height"], rate=h["match_rate_pct"],
                       retrieved=h["city_retrieved"][:10], url=h["city_source"])
    meta = dict(
        title=city.title, snapshot=town.snapshot, origin=list(origin), crs=city.grid.crs, unit=city.grid.unit,
        fiscal_year=town.fiscal_year, notice=NOTICE.format(title=city.title), assessor_fields=list(ASSESSOR),
        sources=[dict(name=a.title, url=a.url, modified=a.modified[:10], retrieved=a.retrieved[:10], credit=c)
                 for a, c in ((town.parcel_archive, town.parcel_credit), (town.structure_archive, town.structure_credit),
                              (town.boundary_archive, town.boundary_credit))],
        heights=heights,
        counts=dict(parcels=len(p), structures=len(b), heights=sum(x[2] is not None for x in b),
                    assessor=sum(len(x[12]) for x in p)),
    )
    # A Walk beside the page gets an "Open in the Walk" link on each selection.
    if (ROOT / town.page).parent.joinpath("walk", "index.html").is_file():
        meta["walk"] = "walk/"
    return dict(meta=meta, p=p, b=b, line=line, a=extra)


def page(data, town):
    raw = json.dumps(data, separators=(",", ":"), ensure_ascii=False, allow_nan=False).encode()
    packed = base64.b64encode(gzip.compress(raw, compresslevel=9, mtime=0)).decode()
    bundle = VIEWER / "city-atlas.bundle.js"
    subprocess.run([str(VIEWER / "node_modules/.bin/esbuild"), "city-atlas.js", "--bundle", "--minify",
                    "--format=iife", "--outfile=" + bundle.name], cwd=VIEWER, check=True)
    script = bundle.read_text().replace("</script", "<\\/script")
    bundle.unlink()
    lic = (VIEWER / "node_modules/earcut-atlas/LICENSE").read_text()
    html = (VIEWER / "city-atlas.html").read_text()
    for key, value in (("@@TITLE@@", data["meta"]["title"]), ("@@LICENSE@@", lic), ("@@B64@@", packed),
                       ("@@JS@@", script)):
        html = html.replace(key, value)
    path = ROOT / town.page
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".part")
    tmp.write_text(html, encoding="utf-8")
    tmp.replace(path)
    return path, len(raw)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    cities.add_argument(parser)
    name = parser.parse_args().city
    cities.check_argv()
    import massgis
    city, town = massgis.town(name)
    from massgis import common
    data = assemble(city, town)
    path, raw = page(data, town)
    common.write_json(ROOT / town.out / "atlas-validation.json", dict(
        snapshot=town.snapshot, page=town.page, counts=data["meta"]["counts"], extra_addresses=len(data["a"]),
        boundary_parts=len(data["line"]), data_bytes=raw, page_bytes=path.stat().st_size,
        page_sha256=common.sha256(path.read_bytes())))
    print(town.page, path.stat().st_size, "bytes", data["meta"]["counts"])


if __name__ == "__main__":
    main()
