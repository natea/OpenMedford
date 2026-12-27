"""Checks of the Medford transit layer files (task 4.3). Standard library only, no network."""
from hashlib import sha256
import json
from pathlib import Path
import re
import tempfile
import unittest

import cities
from layers import shapes

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "data/medford/layers"
FEED = "9f5e3a6b599dfb446a2491711e000ac7cba736e47a892de255cdd7afcc126e01"


def load(name):
    return json.loads((OUT / name).read_text(encoding="utf-8"))


class PartsTests(unittest.TestCase):
    """A boundary with several parts and a hole, in invented coordinates."""

    def setUp(self):
        shapes.use(cities.load("medford"))
        self.addCleanup(shapes.use, cities.load())
        square = lambda x, y, s: [[x, y], [x + s, y], [x + s, y + s], [x, y + s], [x, y]]  # noqa: E731
        geo = {"type": "MultiPolygon", "coordinates": [
            [square(-71.12, 42.40, 0.02), square(-71.115, 42.405, 0.005)],   # a part with a hole
            [square(-71.09, 42.40, 0.002)],                                    # a small island
        ]}
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        path = Path(folder.name) / "b.geojson"
        path.write_text(json.dumps({"type": "FeatureCollection", "features": [{"type": "Feature", "geometry": geo}]}))
        self.ring, _ = shapes.load_boundary(path)

    def test_parts_hole_and_island(self):
        self.assertIsInstance(self.ring, shapes.Parts)
        self.assertEqual(len(self.ring), 3)
        self.assertTrue(shapes.inside(shapes.local(-71.118, 42.402), self.ring))
        self.assertFalse(shapes.inside(shapes.local(-71.1125, 42.4075), self.ring))   # in the hole
        self.assertTrue(shapes.inside(shapes.local(-71.089, 42.401), self.ring))       # on the island
        self.assertFalse(shapes.inside(shapes.local(-71.10, 42.41), self.ring))
        self.assertTrue(shapes.near(shapes.local(-71.1215, 42.41), self.ring))         # about 400 ft west


class MedfordLayerTests(unittest.TestCase):
    def test_profile_transit_block(self):
        city = cities.load("medford")
        self.assertEqual(city.transit.municipality, "Medford")
        self.assertEqual(city.transit.rail_routes, ("Green-E", "Orange", "CR-Lowell"))
        self.assertEqual(city.transit.boundary.commit, "")

    def test_feed_labels_and_boundary(self):
        for name in ("service-shapes.json", "bus-routes.json"):
            data = load(name)
            self.assertEqual(data["feed"]["sha256"], FEED)
            self.assertIn("MBTA", data["feed"]["publisher"])
            self.assertTrue(data["feed"]["alignment"].startswith("approximate"))
            self.assertNotIn("commit", data["boundary"])
            self.assertEqual(data["boundary"]["town_id"], 176)
            self.assertEqual(data["boundary"]["sha256"], sha256((OUT / "boundary.geojson").read_bytes()).hexdigest())
            self.assertEqual(data["grid"]["origin_east_north"], list(cities.load("medford").grid.origin))
            self.assertNotIn("Cambridge", json.dumps(data))
        self.assertIn("Approximate alignment", load("service-shapes.json")["meaning"])

    def test_counts_match_published_stop_list(self):
        shapes_ = load("service-shapes.json")
        self.assertEqual({s["name"] for s in shapes_["stations"]},
                         {"Medford/Tufts", "Ball Square", "Wellington", "West Medford"})
        bus = load("bus-routes.json")
        self.assertEqual(len(bus["routes"]), 14)
        self.assertEqual(len(bus["stops"]), 216)
        check = load("stop-check.json")
        self.assertEqual(check["stations"]["published_not_drawn"], [])
        self.assertEqual(check["stations"]["drawn_not_published"], [])
        self.assertEqual((check["bus_stops"]["published"], check["bus_stops"]["drawn"], check["bus_stops"]["in_both"]),
                         (216, 216, 216))
        self.assertTrue(check["v3_api"]["matches_drawn_stations"])

    def test_ball_square_result_is_recorded(self):
        test = load("station-boundary.json")
        points = {p["stop_id"]: p for p in test["feed_points"]}
        self.assertTrue(points["place-balsq"]["inside"])
        self.assertLess(points["place-balsq"]["distance_to_line_m"], 20)
        self.assertEqual(points["door-balsq-broadway"]["town_polygon"], "Somerville")
        node = next(n for n in test["massgis_nodes"] if n["name"] == "Ball Square")
        self.assertFalse(node["inside"])

    def test_rail_grade_for_rapid_transit_only(self):
        depth = load("rail-depth.json")
        for s in depth["shapes"]:
            if s["route"] == "CR-Lowell":
                self.assertIsNone(s["grade"])
            else:
                self.assertTrue(s["grade"])
        self.assertEqual(depth["sources"]["shapes"], "data/medford/layers/service-shapes.json")

    def test_page_data_matches_layer_files(self):
        text = (ROOT / "medford/transit/data.js").read_text(encoding="utf-8")
        data = json.loads(re.search(r"window\.TRANSIT = (.*);\n$", text, re.S).group(1))
        for name, entry in data["meta"]["files"].items():
            self.assertEqual(entry["sha256"], sha256((ROOT / entry["path"]).read_bytes()).hexdigest(), name)
        page = (ROOT / "medford/transit/index.html").read_text(encoding="utf-8")
        self.assertNotRegex(page, r"https?://")         # no third-party requests from the page
        self.assertIn("approximate", page)


if __name__ == "__main__":
    unittest.main()
