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


if __name__ == "__main__":
    unittest.main()
