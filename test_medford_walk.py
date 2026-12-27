"""Tests for the Medford Walk data (port-to-medford task 4.5). Standard library; the rebuild tests skip
without the build libraries or the MassGIS archives."""
import gzip
import json
import shutil
import tempfile
import unittest
from pathlib import Path

from medford_walk import CITY_NOTICE, OSM_ATTRIBUTION, OUT, build, check

ROOT = Path(__file__).resolve().parent


class CommittedWalk(unittest.TestCase):
    def test_counts_equal_sources(self):
        s = check.check()
        manifest = json.loads((OUT / "manifest.json").read_text())
        self.assertEqual(s["buildings"], 17942)
        self.assertEqual(s["parcels"], 14823)
        self.assertEqual(s["tiles"], manifest["counts"]["tiles"])
        self.assertEqual(manifest["osm"]["attribution"], OSM_ATTRIBUTION)
        if manifest["city"]:
            self.assertEqual(manifest["city"]["notice"], CITY_NOTICE)

    def test_tiles_hold_no_city_or_osm_value(self):
        for t in json.loads((OUT / "manifest.json").read_text())["tiles"]:
            d = json.loads(gzip.decompress((OUT / t["file"]).read_bytes()))
            self.assertEqual(sorted(d), ["b", "p", "schema", "tile"])
            for b in d["b"]:
                self.assertEqual(len(b), 6)  # row, STRUCT_ID, imagery date, imagery, type, outline: no height

    def copy(self):
        tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, tmp)
        shutil.copytree(OUT, tmp / "walk")
        return tmp / "walk"

    def test_a_changed_tile_fails(self):
        out = self.copy()
        m = json.loads((out / "manifest.json").read_text())
        path = out / m["tiles"][0]["file"]
        d = json.loads(gzip.decompress(path.read_bytes()))
        d["b"] = d["b"][1:]
        path.write_bytes(gzip.compress(json.dumps(d).encode(), mtime=0))
        with self.assertRaises(SystemExit):
            check.check(out=out)

    def test_a_stale_reference_fails(self):
        out = self.copy()
        m = json.loads((out / "manifest.json").read_text())
        m["osm"]["layers"][0]["sha256"] = "0" * 64
        (out / "manifest.json").write_text(json.dumps(m))
        with self.assertRaises(SystemExit):
            check.check(out=out)

    def test_no_city_manifest_names_no_city_file(self):
        out = self.copy()
        m = json.loads((out / "manifest.json").read_text())
        m["city"] = None
        (out / "manifest.json").write_text(json.dumps(m))
        s = check.check(out=out, expect_city=False)
        self.assertEqual(s["city_files"], 0)
        self.assertNotIn("data/medford/city", (out / "manifest.json").read_text())
        with self.assertRaises(SystemExit):
            check.check(out=out, expect_city=True)


@unittest.skipIf(build.available(), "rebuild needs the build libraries and the MassGIS archives")
class Rebuild(unittest.TestCase):
    def test_rebuild_matches_and_no_city_changes_only_the_manifest(self):
        with_city = build.assemble(city_on=True)
        without = build.assemble(city_on=False)
        self.assertEqual(set(with_city), set(without))
        for name in with_city:
            if name != "manifest.json":
                self.assertEqual(with_city[name], without[name], name)
        m = json.loads(without["manifest.json"])
        self.assertIsNone(m["city"])
        self.assertNotIn("data/medford/city", without["manifest.json"].decode())
        committed = json.loads((OUT / "manifest.json").read_text())
        same = with_city if committed["city"] else without
        for name, data in same.items():
            self.assertEqual((OUT / name).read_bytes(), data, name)


class CheckSkips(unittest.TestCase):
    def test_check_mode_runs_or_skips(self):
        self.assertEqual(build.main(["--check"]), 0)


if __name__ == "__main__":
    unittest.main()
