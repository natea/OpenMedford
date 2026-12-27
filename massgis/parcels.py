"""Build a town's parcel inventory from its MassGIS Level 3 package.

Writes, under the profile's output folder:
  parcels.csv             one row per tax parcel polygon, keyed by LOC_ID as text
  assessor.csv            one row per assessor record, keyed by LOC_ID and PROP_ID
  parcels-validation.json counts, flags and output digests

Owner names, owner addresses, sale prices, sale dates, deed book and page and REG_ID are never
read from the assessor table, so they cannot reach an output. Assessed values are left out too,
pending a project decision (docs/medford/audit/parcels.md).

    python3 -m massgis.parcels --city medford
"""
import argparse
from collections import Counter, defaultdict
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import cities  # noqa: E402

# Level 3 standard field names. Only these assessor fields are read.
ASSESSOR_FIELDS = ["PROP_ID", "LOC_ID", "CAMA_ID", "FY", "SITE_ADDR", "ADDR_NUM", "FULL_STR", "LOCATION",
                   "CITY", "ZIP", "USE_CODE", "STYLE", "STORIES", "YEAR_BUILT", "UNITS", "BLD_AREA", "RES_AREA",
                   "NUM_ROOMS", "LOT_SIZE", "LOT_UNITS", "ZONING"]
NEVER = {"OWNER1", "OWN_CO", "OWN_ADDR", "OWN_CITY", "OWN_STATE", "OWN_ZIP", "LS_PRICE", "LS_DATE", "LS_BOOK",
         "LS_PAGE", "REG_ID", "BLDG_VAL", "LAND_VAL", "OTHER_VAL", "TOTAL_VAL"}
PARCEL_FIELDS = ["LOC_ID", "MAP_PAR_ID", "POLY_TYPE", "MAP_NO", "SOURCE", "LAST_EDIT", "NO_MATCH", "TOWN_ID"]
# Carried onto the parcel row when the parcel has exactly one assessor record.
CARRIED = ["PROP_ID", "SITE_ADDR", "USE_CODE", "STYLE", "STORIES", "YEAR_BUILT", "UNITS", "BLD_AREA", "RES_AREA", "ZONING"]
ROW_OR_WATER = {"ROW", "RAIL_ROW", "PRIV_ROW", "WATER"}
SQFT_PER_ACRE = 43560  # US survey square feet per acre
AREA_TOLERANCE = 0.05


def text(value):
    """A source value as text, with surrounding blanks removed. Numbers keep their published form."""
    if value is None:
        return ""
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value).strip()


def lot_area(rows):
    """The assessor-recorded lot size of one parcel: (size, units, flag). Empty when absent or ambiguous."""
    sizes = {(float(r["LOT_SIZE"]), text(r["LOT_UNITS"])) for r in rows if r["LOT_SIZE"] and float(r["LOT_SIZE"]) > 0}
    if not sizes:
        return None, "", "no_recorded_area"
    if len(sizes) > 1:
        return None, "", "lot_size_differs_across_rows"
    size, units = sizes.pop()
    return size, units, ""


def table(parcels, shapes, repaired, assessor, use_desc, snapshot, fiscal_year):
    """Parcel rows in source order. parcels and assessor hold Level 3 records as dicts, shapes the grid polygons."""
    by_loc = defaultdict(list)
    for a in assessor:
        by_loc[text(a["LOC_ID"])].append(a)
    seen = Counter(text(p["LOC_ID"]) for p in parcels)
    out, flags_seen = [], Counter()
    for n, (p, g, bad) in enumerate(zip(parcels, shapes, repaired), 1):
        loc = text(p["LOC_ID"])
        rows = by_loc.get(loc, []) if loc else []
        flags = []
        if bad:
            flags.append("geometry_repaired")
        if g.geom_type != "Polygon":
            flags.append("multipart")
        if not loc:
            flags.append("blank_loc_id")
        elif seen[loc] > 1:
            flags.append("duplicate_loc_id")
        if text(p["POLY_TYPE"]) in ROW_OR_WATER:
            flags.append("row_or_water")
        if not rows:
            flags.append("no_assessor_row")
        elif len(rows) > 1:
            flags.append("multiple_assessor_rows")
        size, units, why = lot_area(rows) if rows else (None, "", "no_recorded_area")
        if why:
            flags.append(why)
        area = g.area
        recorded_sqft = None
        if size is not None:
            if units == "A":
                recorded_sqft = size * SQFT_PER_ACRE
                if abs(area - recorded_sqft) > AREA_TOLERANCE * recorded_sqft:
                    flags.append("area_diff_over_5pct")
            else:
                flags.append("lot_units_not_A")
        one = rows[0] if len(rows) == 1 else {}
        point = g.representative_point()
        row = dict(
            snapshot=snapshot, source_row=n, loc_id=loc, map_par_id=text(p["MAP_PAR_ID"]),
            poly_type=text(p["POLY_TYPE"]), map_no=text(p["MAP_NO"]), parcel_source=text(p["SOURCE"]),
            last_edit=text(p["LAST_EDIT"]), x_ft=f"{point.x:.2f}", y_ft=f"{point.y:.2f}",
            gis_area_sqft=f"{area:.2f}", recorded_lot_size="" if size is None else text(size),
            recorded_lot_units=units,
            recorded_area_sqft="" if recorded_sqft is None else f"{recorded_sqft:.2f}",
            assessor_rows=len(rows), fiscal_year=fiscal_year if rows else "",
            **{k.lower(): text(one.get(k)) for k in CARRIED},
            use_desc=use_desc.get(text(one.get("USE_CODE")), "") if one else "",
            flags="|".join(sorted(set(flags))),
        )
        flags_seen.update(set(flags))
        out.append(row)
    return out, flags_seen


def assessor_table(assessor, use_desc, snapshot, parcel_locs):
    out = []
    for n, a in enumerate(assessor, 1):
        row = dict(snapshot=snapshot, source_row=n, **{k.lower(): text(a[k]) for k in ASSESSOR_FIELDS})
        row["fy"] = text(a["FY"])
        row["use_desc"] = use_desc.get(text(a["USE_CODE"]), "")
        row["on_tax_parcel"] = int(text(a["LOC_ID"]) in parcel_locs)
        out.append(row)
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    cities.add_argument(parser)
    name = parser.parse_args().city
    cities.check_argv()
    import massgis
    city, town = massgis.town(name)
    from massgis import common
    bundle = common.archive(town.parcel_archive)
    r = common.reader(common.members(bundle, town.parcels))
    assert len(r) == town.parcels.rows, f"{len(r)} parcel rows, the profile expects {town.parcels.rows}"
    parcels = [rec.as_dict() for rec in r.iterRecords(fields=PARCEL_FIELDS)]
    shapes, repaired = common.shapes(r, town.parcels, city.grid)
    ra = common.reader(common.members(bundle, town.assessor, table_only=True))
    assert len(ra) == town.assessor.rows, f"{len(ra)} assessor rows, the profile expects {town.assessor.rows}"
    assert not NEVER & set(ASSESSOR_FIELDS)
    assessor = [rec.as_dict() for rec in ra.iterRecords(fields=ASSESSOR_FIELDS)]
    fy = {text(a["FY"]) for a in assessor}
    assert fy == {str(town.fiscal_year)}, f"assessor fiscal years {fy}, the profile says {town.fiscal_year}"
    ru = common.reader(common.members(bundle, town.use_codes, table_only=True))
    assert len(ru) == town.use_codes.rows
    # Codes are unique in the table. Should one repeat, the town's own row wins over the statewide (0) row.
    use_desc = {}
    for rec in sorted(ru.iterRecords(fields=["TOWN_ID", "USE_CODE", "USE_DESC"]), key=lambda u: u["TOWN_ID"] != town.town_id):
        use_desc.setdefault(text(rec["USE_CODE"]), text(rec["USE_DESC"]))
    rows, flags = table(parcels, shapes, repaired, assessor, use_desc, town.snapshot, town.fiscal_year)
    assert len(rows) == town.parcels.rows
    locs = {row["loc_id"] for row in rows}
    records = assessor_table(assessor, use_desc, town.snapshot, locs)
    out = common.out_dir(town)
    digests = {"parcels.csv": common.write_csv(out / "parcels.csv", rows),
               "assessor.csv": common.write_csv(out / "assessor.csv", records)}
    checks = dict(
        snapshot=town.snapshot, source=town.parcel_archive.url, source_sha256=town.parcel_archive.sha256,
        fiscal_year=town.fiscal_year, crs=city.grid.crs, unit=city.grid.unit,
        parcel_rows=len(rows), distinct_loc_ids=len(locs), assessor_rows=len(records),
        assessor_rows_on_a_tax_parcel=sum(r["on_tax_parcel"] for r in records),
        assessor_rows_with_blank_loc_id=sum(not r["loc_id"] for r in records),
        parcels_with_assessor_rows=sum(int(r["assessor_rows"]) > 0 for r in rows),
        parcels_with_one_assessor_row=sum(int(r["assessor_rows"]) == 1 for r in rows),
        parcels_with_recorded_area=sum(bool(r["recorded_area_sqft"]) for r in rows),
        poly_types=dict(sorted(Counter(r["poly_type"] for r in rows).items())),
        geometry_repairs=sum(repaired), flags=dict(sorted(flags.items())),
        use_codes_without_description=sorted({r["use_code"] for r in records if not r["use_desc"]}),
        notes=["recorded_area_sqft is LOT_SIZE x 43,560, which assumes LOT_UNITS A means acres. "
               "The package does not define A; the MassGIS Level 3 standard would settle it.",
               "gis_area_sqft is measured from the polygon after reprojection, in US survey square feet.",
               "Parcel fields from the assessor table are filled only when the parcel has exactly one assessor "
               "record; every record is in assessor.csv."],
        file_sha256=digests,
    )
    common.write_json(out / "parcels-validation.json", checks)
    print({k: v for k, v in checks.items() if k not in ("notes", "use_codes_without_description")})


if __name__ == "__main__":
    main()
