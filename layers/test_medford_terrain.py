"""Checks of the Medford terrain grid and its benchmark comparison (task 4.4). Standard library only."""
import json
from pathlib import Path
import unittest

import cities
from layers import benchmarks, terrain

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data/medford/layers"


class MedfordTerrainTests(unittest.TestCase):
    def setUp(self):
        self.city = cities.load("medford")
        terrain.use(self.city)
        self.addCleanup(terrain.use, cities.load())
        self.data = json.loads((OUT / "terrain.json").read_text(encoding="utf-8"))

    def test_grid_is_valid_and_on_the_medford_grid(self):
        terrain.validate(self.data)
        self.assertEqual(terrain.OUTPUT, OUT / "terrain.json")
        self.assertEqual(self.data["source"]["project"], "MA_CentralEastern_2021_B21")
        self.assertEqual(self.data["processing"]["pit_points_filled"], 0)
        self.assertEqual((self.data["grid"]["cols"], self.data["grid"]["rows"]), (186, 183))
        self.assertEqual((OUT / "terrain.json").read_text(encoding="utf-8"), terrain.encode(self.data))

    def test_benchmarks_reproduce_and_agree(self):
        marks = json.loads((OUT / "benchmarks.json").read_text())
        stored = json.loads((OUT / "terrain-check.json").read_text())
        self.assertEqual(stored["terrain_sha256"], self.data["source"]["sha256"])
        rows = {r["pid"]: r for r in benchmarks.compare(self.city, marks["marks"], self.data)}
        for r in stored["results"]:
            self.assertEqual(rows[r["pid"]]["grid_ft"], r["grid_ft"])
        self.assertEqual(len(marks["chosen"]), 3)
        for pid in marks["chosen"]:
            r = next(x for x in stored["results"] if x["pid"] == pid)
            self.assertLess(abs(r["grid_minus_ground_ft"]), 2.0, pid)
            self.assertTrue(r["ground_within_raster_range"], pid)


if __name__ == "__main__":
    unittest.main()
