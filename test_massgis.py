"""MassGIS town builders: reprojection, parcels, footprints, overlaps and City heights.

Tests that need the build libraries skip when requirements.txt is not installed. Tests that
read the source archives skip when the local copies under sources/ are missing.
"""
import importlib.util
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parent
LIBS = all(importlib.util.find_spec(m) for m in ("numpy", "shapely", "shapefile", "pyproj"))
needs_libs = unittest.skipUnless(LIBS, "needs the build libraries in requirements.txt")
FIXTURE = ROOT / "massgis" / "fixtures" / "medford-reprojection.json"


def source(path):
    return unittest.skipUnless((ROOT / path).is_file(), f"needs the local copy {path}")


@needs_libs
class Reprojection(unittest.TestCase):
    TOLERANCE_FT = 0.01

    def test_sampled_vertices_match_the_publishers_epsg_2249_output(self):
        from massgis import common
        sample = json.loads(FIXTURE.read_text())
        t = common.transformer(sample["native_crs"], sample["grid_crs"])
        worst, count = 0.0, 0
        for sid in sample["struct_ids"]:
            native, grid = sample["native"][sid], sample["grid"][sid]
            self.assertEqual([len(r) for r in native], [len(r) for r in grid], sid)
            for ring_m, ring_ft in zip(native, grid):
                for (x, y), (e, n) in zip(ring_m, ring_ft):
                    px, py = t.transform(x, y)
                    worst = max(worst, abs(px - e), abs(py - n))
                    count += 1
        self.assertGreater(count, 50)
        self.assertLessEqual(worst, self.TOLERANCE_FT, f"worst vertex differs by {worst:.6f} ft")

    def test_a_metre_is_a_us_survey_foot_conversion(self):
        # One metre east near Medford is 1200/3937 ft per US survey foot, so about 3.2808 ft.
        from massgis import common
        t = common.transformer("EPSG:26986", "EPSG:2249")
        (x0, x1), (y0, y1) = t.transform([232000.0, 232001.0], [908000.0, 908000.0])
        self.assertAlmostEqual(((x1 - x0) ** 2 + (y1 - y0) ** 2) ** 0.5, 3937 / 1200, delta=0.001)

    def test_pyproj_is_pinned(self):
        lines = (ROOT / "requirements.txt").read_text().split()
        self.assertTrue(any(l.startswith("pyproj==") for l in lines), lines)


def l3_reader(polygons, records):
    """An in-memory Level 3 tax parcel shapefile with the given rings and records."""
    import io
    import shapefile
    shp, shx, dbf = io.BytesIO(), io.BytesIO(), io.BytesIO()
    w = shapefile.Writer(shp=shp, shx=shx, dbf=dbf, shapeType=shapefile.POLYGON)
    from massgis.parcels import PARCEL_FIELDS
    for f in PARCEL_FIELDS:
        w.field(f, "N" if f in ("LAST_EDIT", "TOWN_ID") else "C", 20)
    for rings, rec in zip(polygons, records):
        w.poly(rings)
        w.record(**rec)
    w.close()
    for b in (shp, shx, dbf):
        b.seek(0)
    return shapefile.Reader(shp=shp, shx=shx, dbf=dbf)


def parcel(loc, **kw):
    return dict(LOC_ID=loc, MAP_PAR_ID="1-1", POLY_TYPE="FEE", MAP_NO="1", SOURCE="ASSESS", LAST_EDIT=20260101,
                NO_MATCH="N", TOWN_ID=176) | kw


def record(loc, **kw):
    base = {k: "" for k in ("PROP_ID", "SITE_ADDR", "ADDR_NUM", "FULL_STR", "LOCATION", "CITY", "ZIP", "USE_CODE",
                            "STYLE", "STORIES", "ZONING", "LOT_UNITS")}
    return base | dict(LOC_ID=loc, CAMA_ID=1, FY=2026, YEAR_BUILT=1920, UNITS=0, BLD_AREA=1000, RES_AREA=900,
                       NUM_ROOMS=5, LOT_SIZE=0.0) | kw


@needs_libs
class Parcels(unittest.TestCase):
    def build(self, polygons, parcels, assessor):
        import cities
        from massgis import common
        from massgis.parcels import table
        r = l3_reader(polygons, parcels)
        records = [rec.as_dict() for rec in r.iterRecords()]
        town = cities.load("medford").town
        geoms, repaired = common.shapes(r, town.parcels, cities.load("medford").grid)
        rows, flags = table(records, geoms, repaired, assessor, {"1010": "Single Family Residential"}, "test-snap", 2026)
        return rows, flags

    # Metre squares near Medford. Rings run clockwise, as shapefiles store outer rings.
    SQUARE = [[[232000, 908000], [232000, 908030], [232030, 908030], [232030, 908000], [232000, 908000]]]
    BOWTIE = [[[232100, 908000], [232100, 908030], [232130, 908000], [232130, 908030], [232100, 908000]]]

    def test_duplicate_identifiers_keep_both_rows_with_a_flag(self):
        acres = 30 * 30 * (3937 / 1200) ** 2 / 43560
        rows, flags = self.build([self.SQUARE, self.SQUARE], [parcel("F_1_1"), parcel("F_1_1")],
                                 [record("F_1_1", LOT_SIZE=acres, LOT_UNITS="A", USE_CODE="1010", PROP_ID="1")])
        self.assertEqual(len(rows), 2)
        self.assertEqual([r["source_row"] for r in rows], [1, 2])
        for r in rows:
            self.assertIn("duplicate_loc_id", r["flags"].split("|"))
            self.assertEqual(r["loc_id"], "F_1_1")
            self.assertNotIn("area_diff_over_5pct", r["flags"])
            self.assertEqual(r["use_desc"], "Single Family Residential")
        self.assertEqual(flags["duplicate_loc_id"], 2)

    def test_repaired_geometry_is_kept_and_flagged(self):
        rows, _ = self.build([self.BOWTIE, self.SQUARE], [parcel("F_2_2"), parcel("F_3_3")],
                             [record("F_2_2"), record("F_3_3")])
        self.assertEqual(len(rows), 2)
        self.assertIn("geometry_repaired", rows[0]["flags"].split("|"))
        self.assertGreater(float(rows[0]["gis_area_sqft"]), 0)
        self.assertNotIn("geometry_repaired", rows[1]["flags"])

    def test_two_area_measures_stay_separate(self):
        rows, _ = self.build([self.SQUARE, self.SQUARE], [parcel("F_4_4"), parcel("F_5_5")],
                             [record("F_4_4", LOT_SIZE=1.0, LOT_UNITS="A")])
        measured = 30 * 30 * (3937 / 1200) ** 2
        self.assertAlmostEqual(float(rows[0]["gis_area_sqft"]), measured, delta=0.05)
        self.assertEqual(rows[0]["recorded_area_sqft"], "43560.00")
        self.assertIn("area_diff_over_5pct", rows[0]["flags"])
        # No assessor record: the recorded area is empty and the measured area is still there.
        self.assertEqual(rows[1]["recorded_area_sqft"], "")
        self.assertAlmostEqual(float(rows[1]["gis_area_sqft"]), measured, delta=0.05)
        self.assertIn("no_assessor_row", rows[1]["flags"])

    def test_several_assessor_records_fill_no_parcel_fields(self):
        rows, _ = self.build([self.SQUARE], [parcel("F_6_6")],
                             [record("F_6_6", PROP_ID="a", STYLE="Condo"), record("F_6_6", PROP_ID="b", STYLE="Condo")])
        self.assertEqual(rows[0]["assessor_rows"], 2)
        self.assertEqual((rows[0]["prop_id"], rows[0]["style"]), ("", ""))
        self.assertIn("multiple_assessor_rows", rows[0]["flags"])


class ParcelOutputs(unittest.TestCase):
    OUT = ROOT / "data" / "medford"

    def test_row_count_equals_the_registered_source_count(self):
        import csv
        with (self.OUT / "source-dates.csv").open(newline="") as f:
            register = {r["source_id"]: r for r in csv.DictReader(f)}
        with (self.OUT / "parcels.csv").open(newline="") as f:
            rows = list(csv.DictReader(f))
        self.assertEqual(len(rows), int(register["massgis-l3-m176-taxpar"]["feature_count"]))
        self.assertEqual(len({r["loc_id"] for r in rows}), len(rows))
        self.assertTrue(all(r["loc_id"].startswith(("F_", "M_")) for r in rows))
        with (self.OUT / "assessor.csv").open(newline="") as f:
            self.assertEqual(sum(1 for _ in csv.DictReader(f)), int(register["massgis-l3-m176-assess"]["feature_count"]))

    def test_no_personal_or_sale_field_is_written(self):
        banned = {"owner1", "own_co", "own_addr", "own_city", "own_state", "own_zip", "ls_price", "ls_date",
                  "ls_book", "ls_page", "reg_id", "owner", "sale_price", "sale_date"}
        for name in ("parcels.csv", "assessor.csv"):
            with (self.OUT / name).open() as f:
                header = f.readline().strip().split(",")
            self.assertFalse(banned & set(header), name)


if __name__ == "__main__":
    unittest.main()
