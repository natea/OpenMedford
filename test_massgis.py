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


STRUCTURES = "sources/medford/buildings/structures_poly_176.zip"


class FootprintOutputs(unittest.TestCase):
    OUT = ROOT / "data" / "medford"

    def rows(self, name="footprints.csv"):
        import csv
        with (self.OUT / name).open(newline="") as f:
            return list(csv.DictReader(f))

    def test_row_count_and_identity(self):
        import cities
        town = cities.load("medford").town
        rows, excluded = self.rows(), self.rows("footprints-excluded.csv")
        self.assertEqual(len(rows), town.town_rows)
        self.assertEqual(len(excluded), town.structures.rows - town.town_rows)
        self.assertEqual({r["snapshot"] for r in rows + excluded}, {town.snapshot})
        self.assertEqual(len({int(r["source_row"]) for r in rows + excluded}), town.structures.rows)
        self.assertTrue(all(r["town_id"] == "176" for r in rows))
        self.assertTrue(all("176" in (r["town_id2"], r["town_id3"]) and r["town_id"] != "176" for r in excluded))
        self.assertEqual(len({r["struct_id"] for r in rows}), len(rows))

    def test_imagery_date_is_not_a_build_date(self):
        header = self.rows()[0].keys()
        self.assertIn("imagery_date", header)
        self.assertFalse({"year_built", "build_date", "construction_date", "sourcedate"} & set(header))

    @needs_libs
    def test_a_row_from_another_snapshot_is_rejected(self):
        from massgis.structures import lookup
        path = self.OUT / "footprints.csv"
        first = self.rows()[0]
        self.assertEqual(lookup(path, first["snapshot"], int(first["source_row"]))["struct_id"], first["struct_id"])
        with self.assertRaises(SystemExit) as stop:
            lookup(path, "cambridge-2026-12-23", int(first["source_row"]))
        self.assertIn("Rejected", str(stop.exception))

    def test_the_query_command_rejects_another_snapshot(self):
        import subprocess
        import sys
        done = subprocess.run([sys.executable, "-m", "massgis.structures", "--city", "medford", "--row", "1",
                               "--snapshot", "medford-1999-01-01"], cwd=ROOT, capture_output=True, text=True)
        self.assertNotEqual(done.returncode, 0)
        self.assertIn("Rejected", done.stderr + done.stdout)

    @needs_libs
    @source(STRUCTURES)
    def test_id_type_and_height_match_the_source_rows(self):
        import io
        import zipfile
        import shapefile
        from massgis.structures import HEIGHT_LIKE, imagery_date
        z = zipfile.ZipFile(ROOT / STRUCTURES)
        r = shapefile.Reader(dbf=io.BytesIO(z.read("structures_poly_176.dbf")))
        names = [f[0] for f in r.fields[1:]]
        self.assertFalse([n for n in names if any(h in n.upper() for h in HEIGHT_LIKE)])
        source = r.records()
        for row in self.rows():
            rec = source[int(row["source_row"]) - 1]
            self.assertEqual(row["struct_id"], rec["STRUCT_ID"].strip())
            self.assertEqual(row["source_type"], rec["SOURCETYPE"].strip())
            self.assertEqual(row["imagery_date"], imagery_date(rec["SOURCEDATE"]))
            if row["height_basis"].startswith("City of Medford"):
                continue  # a separate City height, checked by the height tests
            self.assertEqual((row["height_ft"], row["height_basis"], row["height_source_date"]), ("", "", ""))

    def test_imagery_date_forms(self):
        if not LIBS:
            self.skipTest("needs the build libraries")
        from massgis.structures import imagery_date
        self.assertEqual([imagery_date(v) for v in (20110000, 20130400, 20160511, 0)], ["2011", "2013-04", "2016-05-11", ""])


@needs_libs
@source(STRUCTURES)
class HostedGeometry(unittest.TestCase):
    def test_download_vertices_match_the_hosted_layer(self):
        # The reprojection sample came from the hosted layer. The build reads the download.
        import cities
        from massgis import common
        town = cities.load("medford").town
        sample = json.loads(FIXTURE.read_text())
        r = common.reader(common.members(common.archive(town.structure_archive), town.structures))
        ids = {rec["STRUCT_ID"]: i for i, rec in enumerate(r.iterRecords(fields=["STRUCT_ID"]))}
        worst = 0.0
        for sid in sample["struct_ids"]:
            pts = r.shape(ids[sid]).points
            hosted = [p for ring in sample["native"][sid] for p in ring]
            self.assertEqual(len(pts), len(hosted), sid)
            worst = max([worst] + [abs(a - b) for p, q in zip(pts, hosted) for a, b in zip(p, q)])
        self.assertLess(worst, 0.001, f"{worst} m")



class Overlaps(unittest.TestCase):
    @needs_libs
    def test_a_structure_crossing_two_parcels_lists_both(self):
        from shapely.geometry import box
        from massgis.overlaps import table
        parcels = [dict(source_row=1, loc_id="F_A"), dict(source_row=2, loc_id="F_B"), dict(source_row=3, loc_id="F_C")]
        pgeoms = [box(0, 0, 50, 100), box(50, 0, 100, 100), box(200, 0, 300, 100)]
        footprints = [dict(source_row=7, struct_id="S7"), dict(source_row=8, struct_id="S8")]
        fgeoms = [box(30, 10, 60, 40), box(400, 0, 410, 10)]  # 2/3 on F_A, 1/3 on F_B; the second on nothing
        rows, _ = table(footprints, fgeoms, parcels, pgeoms, "test-snap")
        self.assertEqual([(r["struct_id"], r["loc_id"], r["rank"]) for r in rows], [("S7", "F_A", 1), ("S7", "F_B", 2)])
        self.assertEqual([float(r["intersection_sqft"]) for r in rows], [600.0, 300.0])
        self.assertAlmostEqual(sum(float(r["footprint_share_pct"]) for r in rows), 100.0, places=3)
        self.assertTrue(all(r["parcels_touched"] == 2 for r in rows))

    def test_shipped_table_keeps_every_parcel_a_structure_crosses(self):
        import csv
        from collections import defaultdict
        with (ROOT / "data" / "medford" / "building-parcel-overlaps.csv").open(newline="") as f:
            rows = list(csv.DictReader(f))
        by = defaultdict(list)
        for r in rows:
            by[r["source_row"]].append(r)
        split = [v for v in by.values() if len(v) >= 2 and float(v[1]["footprint_share_pct"]) >= 20]
        self.assertTrue(split)
        for v in split:
            self.assertEqual([int(r["rank"]) for r in v], list(range(1, len(v) + 1)))
            self.assertEqual({int(r["parcels_touched"]) for r in v}, {len(v)})
            self.assertEqual(len({r["loc_id"] for r in v}), len(v))
            self.assertLessEqual(sum(float(r["footprint_share_pct"]) for r in v), 100.01)



class CityHeights(unittest.TestCase):
    OUT = ROOT / "data" / "medford"

    @needs_libs
    def test_match_rule_needs_more_than_half_of_both_outlines(self):
        import numpy as np
        from shapely.geometry import box
        from massgis.heights import match
        f = np.asarray([box(0, 0, 10, 10), box(20, 0, 30, 10), box(40, 0, 50, 10), box(60, 0, 70, 10)], dtype=object)
        c = np.asarray([box(1, 0, 11, 10),      # 90% of both: matched
                        box(20, 0, 50, 10),     # all of footprint 2 but a third of this outline: refused
                        box(48, 0, 58, 10)],    # 20% of footprint 3: refused
                       dtype=object)
        out, best = match(f, c, 0.5)
        self.assertEqual(out[0][0], 0)
        self.assertIsNone(out[1])
        self.assertIsNone(out[2])
        self.assertIsNone(out[3])
        self.assertNotIn(3, best)

    @needs_libs
    def test_a_build_without_the_city_snapshot_leaves_heights_empty(self):
        import dataclasses
        import tempfile
        import cities
        from massgis.heights import join
        city = cities.load("medford")
        with tempfile.TemporaryDirectory() as tmp:
            (Path(tmp) / "heights.csv").write_text("old\n")
            cs = dataclasses.replace(city.town.city_structures, path="sources/nowhere/structures.geojson", out=tmp)
            town = dataclasses.replace(city.town, city_structures=cs)
            rows = [dict(source_row=1, struct_id="S", height_ft="", height_units="", height_basis="", height_source_date="")]
            extra = join(city, town, rows, [])
            self.assertTrue(extra["city_heights"].startswith("not used"))
            self.assertEqual(rows[0]["height_ft"], "")
            self.assertFalse(Path(tmp).exists() and any(Path(tmp).iterdir()))
            town = dataclasses.replace(city.town, city_structures=None)
            self.assertTrue(join(city, town, rows, [])["city_heights"].startswith("not used"))

    def test_shipped_heights_name_their_basis_and_both_ids(self):
        import csv
        import cities
        cs = cities.load("medford").town.city_structures
        with (self.OUT / "footprints.csv").open(newline="") as f:
            rows = {r["source_row"]: r for r in csv.DictReader(f)}
        joined_path = ROOT / cs.out / "heights.csv"
        if not joined_path.is_file():
            self.assertFalse(any(r["height_ft"] for r in rows.values()))
            return
        with joined_path.open(newline="") as f:
            joined = list(csv.DictReader(f))
        self.assertEqual(len({r["city_fid"] for r in joined}), len(joined))
        for j in joined:
            r = rows[j["source_row"]]
            self.assertEqual(r["struct_id"], j["struct_id"])
            self.assertEqual(r["height_ft"], j["height_ft"])
            self.assertGreater(float(j["footprint_share_pct"]), 50)
            self.assertGreater(float(j["city_share_pct"]), 50)
            if r["height_ft"]:
                self.assertEqual(r["height_basis"], cs.basis)
                self.assertGreater(float(r["height_ft"]), 0)
        matched = {j["source_row"] for j in joined}
        self.assertFalse([k for k, r in rows.items() if r["height_ft"] and k not in matched])
        report = json.loads((ROOT / cs.out / "heights-validation.json").read_text())
        self.assertEqual(report["matched"], len(joined))
        self.assertEqual(len(report["samples"]), 20)


class Atlas(unittest.TestCase):
    """The shipped Medford atlas: one file, no network, every structure and its height basis."""
    PAGE = ROOT / "medford" / "atlas.html"

    @unittest.skipUnless(PAGE.is_file(), "needs medford/atlas.html")
    def test_page_is_self_contained(self):
        import re
        html = self.PAGE.read_text()
        self.assertIn("default-src 'none'", html)
        self.assertNotRegex(html, r"https?://")
        self.assertIsNone(re.search(r"<(script|link|img)[^>]+(src|href)=", html))
        self.assertNotIn("XMLHttpRequest", html)
        self.assertIsNone(re.search(r"\bfetch\(", html))

    @unittest.skipUnless(PAGE.is_file(), "needs medford/atlas.html")
    def test_embedded_data_counts(self):
        import base64, gzip, hashlib, re
        html = self.PAGE.read_text()
        report = json.loads((ROOT / "data" / "medford" / "atlas-validation.json").read_text())
        self.assertEqual(report["page_sha256"], hashlib.sha256(self.PAGE.read_bytes()).hexdigest())
        blob = max(re.findall(r"[A-Za-z0-9+/=]{100000,}", html), key=len)
        data = json.loads(gzip.decompress(base64.b64decode(blob)))
        self.assertEqual(len(data["b"]), 17942)
        self.assertEqual(len(data["p"]), 14823)
        heights = [b for b in data["b"] if b[2] is not None]
        self.assertEqual(len(heights), report["counts"]["heights"])
        self.assertTrue(all(h[2] > 0 for h in heights))
        self.assertIn("method and date not stated", json.dumps(data["meta"]))


if __name__ == "__main__":
    unittest.main()
