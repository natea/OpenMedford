"""City profiles: the default city, the loader's errors and --city on every build and check command."""
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

import cities

ROOT = Path(__file__).resolve().parent
MISSING = "/nonexistent/input"
# Every command that takes --city, with the other arguments it needs to reach the city lookup.
COMMANDS = [
    ["build.py"], ["buildings.py"], ["atlas.py"], ["atlas.py", "--ui-only"], ["streets.py", "--out", "{tmp}"],
    ["street_build.py"], ["addresses.py", "--check"], ["baseline.py", "--check"], ["envelopes.py", "--check"],
    ["check_streets.py"], ["check_project.py"], ["walk/check_meshes.py"], ["walk/check_facades.py"],
    ["walk/check_porches.py"], ["walk/make_meshes.py"], ["layers/check.py"], ["layers/terrain.py", "--check"],
    ["-m", "layers.scene", "--out", "{tmp}"], ["-m", "layers.mbta", MISSING],
    ["-m", "layers.shapes", MISSING, MISSING], ["-m", "layers.bus", MISSING, MISSING],
    ["-m", "layers.history", MISSING, MISSING], ["-m", "layers.underground", MISSING, MISSING],
    ["-m", "layers.storefronts", MISSING], ["-m", "layers.street_grid", "--work", MISSING],
]
# Checks that read the shipped Cambridge files and write nothing.
CHECKS = [["baseline.py", "--check"], ["addresses.py", "--check"], ["layers/check.py"],
          ["layers/terrain.py", "--check"], ["check_streets.py"]]


def run(argv, city, tmp):
    args = [a.replace("{tmp}", tmp) for a in argv]
    return subprocess.run([sys.executable, *args, "--city", city], cwd=ROOT, capture_output=True, text=True)


def stamps():
    """Modification times of every file a build could write, so a refused run can prove it wrote nothing."""
    paths = [p for folder in ("data", "walk", "layers", "grid") for p in (ROOT / folder).rglob("*") if p.is_file()]
    paths += [p for p in ROOT.glob("*") if p.is_file()]
    return {p: p.stat().st_mtime_ns for p in paths if "__pycache__" not in p.parts}


class Loader(unittest.TestCase):
    def test_default_is_cambridge(self):
        self.assertEqual(cities.DEFAULT, "cambridge")
        profile = cities.load()
        self.assertIsInstance(profile, cities.Profile)
        self.assertEqual(profile.name, "cambridge")
        self.assertIn("cambridge", cities.available())

    def test_unknown_city_lists_the_available_ones(self):
        with self.assertRaises(SystemExit) as stop:
            cities.load("nowhere")
        self.assertIn("Unknown city 'nowhere'", str(stop.exception))
        self.assertIn("Available cities: " + ", ".join(cities.available()), str(stop.exception))

    def test_command_limited_to_other_cities(self):
        with self.assertRaises(SystemExit) as stop:
            cities.load("cambridge", only=("somewhere",))
        self.assertIn("somewhere only", str(stop.exception))

    def test_profile_can_hold_a_metric_state_plane_source(self):
        # A second city may publish in EPSG 26986 and use its own origin. The types allow both.
        layer = cities.Layer(name="example", sha256="0" * 64, crs="EPSG:26986")
        grid = cities.Grid(crs="EPSG:2249", unit="US survey foot", origin=(0, 0))
        self.assertEqual((layer.crs, grid.origin), ("EPSG:26986", (0, 0)))
        with self.assertRaises(SystemExit):
            cities.prj_markers("EPSG:26986")  # no .prj check is recorded until a real file is seen


class CityArgument(unittest.TestCase):
    def test_unknown_city_stops_every_command_and_writes_nothing(self):
        before = stamps()
        with tempfile.TemporaryDirectory() as tmp:
            for argv in COMMANDS:
                with self.subTest(command=" ".join(argv)):
                    done = run(argv, "nowhere", tmp)
                    self.assertNotEqual(done.returncode, 0)
                    self.assertIn("Unknown city 'nowhere'. Available cities: cambridge", done.stderr)
            self.assertEqual(list(Path(tmp).iterdir()), [])
        self.assertEqual(stamps(), before)

    def test_named_default_city_passes_the_checks(self):
        with tempfile.TemporaryDirectory() as tmp:
            for argv in CHECKS:
                with self.subTest(command=" ".join(argv)):
                    done = run(argv, "cambridge", tmp)
                    self.assertEqual(done.returncode, 0, done.stderr)


if __name__ == "__main__":
    unittest.main()
