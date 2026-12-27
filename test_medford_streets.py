"""Medford street map: OpenStreetMap layers, sidewalk coverage, parks comparison, City set, page.

Standard library only. Tests that read the raw extract or the City snapshot skip when the local
copies under sources/ are missing; the rest read the committed outputs.
"""
import gzip
import importlib.util
import json
import math
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
import unittest

ROOT = Path(__file__).resolve().parent
OSM = ROOT / "data" / "medford" / "osm"
CITY = ROOT / "data" / "medford" / "city" / "streetscape"
PAGE = ROOT / "medford" / "streets"
RAW = ROOT / "sources" / "medford" / "streets" / "medford-osm-raw.json"
SNAP = ROOT / "sources" / "medford" / "city-gis" / "data" / "manifest.json"
PYPROJ = importlib.util.find_spec("pyproj") is not None


def layer(folder, stem):
    with gzip.open(folder / f"{stem}.json.gz", "rt", encoding="utf-8") as f:
        return json.load(f)


def seg_dist(px, py, x1, y1, x2, y2):
    dx, dy = x2 - x1, y2 - y1
    L2 = dx * dx + dy * dy
    u = 0.0 if L2 == 0 else max(0.0, min(1.0, ((px - x1) * dx + (py - y1) * dy) / L2))
    return math.hypot(px - (x1 + u * dx), py - (y1 + u * dy))


class OpenStreetMapLayers(unittest.TestCase):
    def test_check_passes(self):
        from medford_streets import check
        lines = check.check_osm()
        self.assertTrue(any("sidewalks" in x for x in lines))

    def test_every_file_carries_the_odbl_notice_and_timestamp(self):
        manifest = json.loads((OSM / "manifest.json").read_text())
        for entry in manifest["layers"]:
            data = layer(OSM, entry["layer"])
            self.assertIn("OpenStreetMap contributors", data["notice"])
            self.assertIn("ODbL", data["notice"])
            self.assertEqual(data["extract_timestamp"], "2026-12-27T03:01:32Z")
            self.assertEqual(data["count"], len(data["features"]))

    def test_counts_equal_the_stage_1_audit(self):
        # docs/medford/osm-coverage.md, area scope
        m = {e["layer"]: e for e in json.loads((OSM / "manifest.json").read_text())["layers"]}
        self.assertEqual(m["sidewalks"]["count"], 1573)
        self.assertEqual(m["signals"]["count"], 125)
        self.assertEqual(m["crossings"]["kinds"], {"line": 1086, "point": 1291})
        streets = layer(OSM, "streets")["features"]
        classes = {"motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential",
                   "living_street", "motorway_link", "trunk_link", "primary_link", "secondary_link", "tertiary_link"}
        self.assertEqual(sum(f["tags"].get("highway") in classes for f in streets), 1561)

    def test_places_list_names_each_place_and_its_public_source(self):
        places = json.loads((OSM / "places.json").read_text())["places"]
        names = " ".join(p["name"] for p in places)
        for want in ("Medford Square", "West Medford", "South Medford", "Wellington", "Tufts", "Hillside",
                     "Mystic Lakes", "Fells"):
            self.assertIn(want, names)
        for p in places:
            self.assertTrue(p["source"])
            for s in p["source"]:
                self.assertRegex(s["url"], r"^https://www\.openstreetmap\.org/(node|way|relation)/\d+$")

    def test_no_personal_or_note_tags(self):
        bad = re.compile(r"^(note|fixme|description|phone|email|contact|website|operator|user)", re.I)
        for stem in ("streets", "paths", "sidewalks", "crossings", "signals", "parks", "water"):
            for f in layer(OSM, stem)["features"]:
                for k in f["tags"]:
                    self.assertIsNone(bad.match(k), (stem, f["id"], k))

    def test_gzip_writer_is_deterministic(self):
        from medford_streets import common
        with tempfile.TemporaryDirectory() as d:
            a = common.write_gz(Path(d) / "a.json.gz", {"x": [1, 2]}).read_bytes()
            b = common.write_gz(Path(d) / "b.json.gz", {"x": [1, 2]}).read_bytes()
        self.assertEqual(a, b)


class SidewalkCoverage(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.cov = json.loads((OSM / "sidewalk-coverage.json").read_text())

    def test_every_name_has_one_status_and_the_groups_add_up(self):
        s = self.cov["summary"]
        self.assertEqual(s["names"], len(self.cov["streets"]))
        self.assertEqual(s["mapped"] + s["tagged_no"] + s["not_mapped"], s["names"])
        self.assertEqual((s["names"], s["mapped"], s["not_mapped"]), (671, 393, 270))

    def test_an_unmapped_street_draws_no_sidewalk_and_is_counted(self):
        streets = {f["id"]: f for f in layer(OSM, "streets")["features"]}
        walks = [g for f in layer(OSM, "sidewalks")["features"] for g in f["g"]]
        segs = [(g[i], g[i + 1], g[i + 2], g[i + 3]) for g in walks for i in range(0, len(g) - 2, 2)]
        unmapped = [s for s in self.cov["streets"] if s["status"] == "none"]
        doc = (ROOT / "docs" / "medford" / "sidewalk-coverage.md").read_text()
        self.assertEqual(len(unmapped), self.cov["summary"]["not_mapped"])
        trim = 20 / 0.3048006 * 10  # 20 m in stored tenths of a foot
        for s in unmapped[:60]:
            self.assertIn(f"| {s['name'].replace('|', '/')} | not mapped |", doc)
            for wid in s["ways"]:
                g = streets[wid]["g"][0]
                pts = list(zip(g[0::2], g[1::2]))
                run = 0.0
                for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
                    run += math.hypot(x2 - x1, y2 - y1)
                total = run
                run = 0.0
                for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
                    L = math.hypot(x2 - x1, y2 - y1)
                    for k in range(0, int(L // 50) + 1):
                        at = run + k * 50
                        if trim + 30 <= at <= total - trim - 30:
                            f = (k * 50) / L if L else 0
                            px, py = x1 + f * (x2 - x1), y1 + f * (y2 - y1)
                            near = min((seg_dist(px, py, *sg) for sg in segs
                                        if min(sg[0], sg[2]) - 2000 < px < max(sg[0], sg[2]) + 2000
                                        and min(sg[1], sg[3]) - 2000 < py < max(sg[1], sg[3]) + 2000), default=1e9)
                            self.assertGreater(near, trim * 0.97, (s["name"], wid))
                    run += L


class ParksComparison(unittest.TestCase):
    DOC = ROOT / "docs" / "medford" / "parks.md"

    def rows(self):
        out = {}
        for line in self.DOC.read_text().splitlines():
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if len(cells) == 7 and cells[2] in ("matched", "renamed", "missing"):
                out[cells[0]] = cells[2]
        return out

    def test_every_city_park_is_marked_matched_renamed_or_missing(self):
        rows = self.rows()
        self.assertEqual(len(rows), 23)
        text = self.DOC.read_text()
        for status in ("matched", "renamed", "missing"):
            n = sum(v == status for v in rows.values())
            self.assertIn(f"| {status.capitalize() if status != 'missing' else 'Missing from OpenStreetMap'} | {n} |", text)

    @unittest.skipUnless(SNAP.is_file() and RAW.is_file(), "needs the City snapshot and the raw extract")
    def test_names_equal_the_city_layer_and_rebuild_is_stable(self):
        from medford_streets import parks
        _, total, unnamed, city = parks.city_parks()
        self.assertEqual(set(city), set(self.rows()))
        before = self.DOC.read_bytes()
        parks.build()
        self.assertEqual(self.DOC.read_bytes(), before)

    def test_page_says_the_24_park_list_is_not_held(self):
        self.assertIn("24 passive and active parks", self.DOC.read_text())
        self.assertIn("not held", self.DOC.read_text())


if __name__ == "__main__":
    unittest.main()
