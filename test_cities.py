"""City profiles: the default city, the loader's errors and --city on every build and check command."""
import importlib.util
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

import check_cities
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
    ["layers/fetch_grid_streets.py", MISSING, "--offline"], ["layers/fetch_grid_water.py", MISSING],
]
# Checks that read the shipped Cambridge files and write nothing.
CHECKS = [["baseline.py", "--check"], ["addresses.py", "--check"], ["layers/check.py"],
          ["layers/terrain.py", "--check"], ["check_streets.py"]]
# Build dependencies a check needs beyond the standard library (requirements.txt).
NEEDS = {"check_streets.py": ("numpy", "shapely")}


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


class SharedScripts(unittest.TestCase):
    def test_shared_scripts_hold_no_city_values(self):
        table = check_cities.table_for(cities.available())
        self.assertEqual(check_cities.scan([ROOT / p for p in check_cities.SHARED], table), [])

    def test_a_planted_value_is_found(self):
        profile = cities.load()
        plants = {
            "URL": profile.addresses.url,
            "URL host": "https://" + profile.parcels.layers["parcels"].download.split("/")[2] + "/other",
            "layer name": profile.footprints.name,
            "digest": profile.footprints.sha256,
            "origin coordinate": str(profile.grid.origin[0]),
            "expected count": str(profile.parcels.layers["parcels"].rows),
        }
        table = check_cities.table_for(["cambridge"])
        with tempfile.TemporaryDirectory() as tmp:
            for kind, value in plants.items():
                with self.subTest(kind=kind):
                    script = Path(tmp) / "build.py"
                    script.write_text((ROOT / "build.py").read_text() + f"\nPLANTED = {value!r}\n")
                    hits = check_cities.scan([script], table)
                    self.assertTrue(hits, kind)
                    self.assertTrue(any(k.endswith(kind) for *_, k, _ in hits), hits)
                    done = subprocess.run([sys.executable, "check_cities.py", str(script)], cwd=ROOT,
                                          capture_output=True, text=True)
                    self.assertNotEqual(done.returncode, 0)
                    self.assertIn("city values found in shared scripts", done.stderr)

    def test_a_longer_number_is_not_an_origin(self):
        table = {"2963000": "cambridge origin coordinate"}
        with tempfile.TemporaryDirectory() as tmp:
            script = Path(tmp) / "x.py"
            script.write_text("A = 12963000\nB = 29630001\n")
            self.assertEqual(check_cities.scan([script], table), [])
            script.write_text("C = 2963000.0\n")  # a float origin is still the origin
            self.assertEqual(len(check_cities.scan([script], table)), 1)


class CityArgument(unittest.TestCase):
    def test_unknown_city_stops_every_command_and_writes_nothing(self):
        # Each command rejects the city before importing numpy, pyshp or Shapely, so this
        # also runs where requirements.txt is not installed, as in the contributor checks.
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
                    missing = [m for m in NEEDS.get(argv[0], ()) if importlib.util.find_spec(m) is None]
                    if missing:
                        self.skipTest(f"{argv[0]} needs {', '.join(missing)} (requirements.txt)")
                    done = run(argv, "cambridge", tmp)
                    self.assertEqual(done.returncode, 0, done.stderr)


# Medford cases. Medford is built from MassGIS town layers, so it has a town section and none
# of the Cambridge-shaped sections that the commands above read.
class Medford(unittest.TestCase):
    def test_profile_loads_with_its_own_origin(self):
        medford, cambridge = cities.load("medford"), cities.load("cambridge")
        self.assertEqual(medford.name, "medford")
        self.assertEqual(medford.grid.crs, "EPSG:2249")
        self.assertNotEqual(medford.grid.origin, cambridge.grid.origin)
        self.assertTrue(all(v % 1000 == 0 for v in medford.grid.origin))
        town = medford.town
        self.assertEqual((town.town_id, town.town_rows, town.parcels.rows), (176, 17942, 14823))
        self.assertEqual(town.parcels.crs, "EPSG:26986")
        self.assertTrue(town.snapshot.startswith("medford-"))
        self.assertIsNone(cambridge.town)

    def test_missing_section_stops_with_its_name(self):
        medford = cities.load("medford")
        for read in (lambda: medford.parcels.layers, lambda: medford.streets["water"],
                     lambda: medford.footprints.name, lambda: Path(medford.atlas)):
            with self.subTest(read=read):
                with self.assertRaises(SystemExit) as stop:
                    read()
                self.assertIn("City 'medford' has no", str(stop.exception))

    # Transit and terrain lane (tasks 4.3, 4.4): Medford has a terrain section and a shipped grid, so
    # its terrain check now passes. It still writes nothing.
    MEDFORD_PASSES = (["layers/terrain.py", "--check"],)

    def test_medford_terrain_check_passes(self):
        before = stamps()
        with tempfile.TemporaryDirectory() as tmp:
            for argv in self.MEDFORD_PASSES:
                done = run(argv, "medford", tmp)
                self.assertEqual(done.returncode, 0, done.stderr)
        self.assertEqual(stamps(), before)

    def test_cambridge_commands_refuse_medford_and_write_nothing(self):
        before = stamps()
        with tempfile.TemporaryDirectory() as tmp:
            for argv in (a for a in COMMANDS if a not in self.MEDFORD_PASSES):
                with self.subTest(command=" ".join(argv)):
                    self.assertNotEqual(run(argv, "medford", tmp).returncode, 0)
            self.assertEqual(list(Path(tmp).iterdir()), [])
        self.assertEqual(stamps(), before)


if __name__ == "__main__":
    unittest.main()
