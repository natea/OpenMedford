"""Tests for the Medford pages: the parcel map data and helpers, and the page link check.

Run with the other root tests by `python3 -m unittest discover -s .`. Tests that need Node, the
build libraries or the ignored source archives skip when those are missing.
"""
import importlib.util
from pathlib import Path
import shutil
import subprocess
import sys
import unittest

ROOT = Path(__file__).resolve().parent
MAP = ROOT / "medford" / "map"


def has_build_libs():
    return all(importlib.util.find_spec(m) for m in ("numpy", "shapefile", "shapely", "pyproj"))


def has_sources():
    import cities
    town = cities.load("medford").town
    return all((ROOT / a.path).is_file() for a in (town.parcel_archive, town.structure_archive, town.boundary_archive))


class ParcelMap(unittest.TestCase):
    def test_page_reads_only_local_files(self):
        html = (MAP / "index.html").read_text()
        for src in ("data.js", "logic.js", "map.js", "map.css"):
            self.assertIn(f'"{src}"', html)
        self.assertNotIn("http://", html)
        self.assertNotIn("https://", html)
        self.assertIn("default-src 'none'", html)

    def test_data_file_is_written_and_names_its_counts(self):
        head = (MAP / "data.js").read_text(encoding="utf-8")[:400]
        self.assertIn("medford/map/build.py", head)
        self.assertIn('"parcels": 14823', head)
        self.assertIn('"structures": 17942', head)

    def test_builder_carries_no_personal_field(self):
        import ast
        tree = ast.parse((MAP / "build.py").read_text())
        fields = next(ast.literal_eval(n.value) for n in tree.body
                      if isinstance(n, ast.Assign) and getattr(n.targets[0], "id", "") == "ASSESSOR")
        for field in fields:
            for word in ("owner", "price", "sale", "ls_", "val", "name", "phone", "note"):
                self.assertNotIn(word, field)

    @unittest.skipUnless(shutil.which("node"), "Node is not installed")
    def test_search_and_link_helpers(self):
        subprocess.run(["node", "--test", str(MAP / "logic.test.cjs")], cwd=ROOT, check=True,
                       stdout=subprocess.DEVNULL)

    @unittest.skipUnless(has_build_libs(), "build libraries are not installed")
    def test_data_file_is_current(self):
        if not has_sources():
            self.skipTest("the MassGIS source archives are not in sources/medford/")
        subprocess.run([sys.executable, str(MAP / "build.py"), "--check"], cwd=ROOT, check=True,
                       stdout=subprocess.DEVNULL)


if __name__ == "__main__":
    unittest.main()
