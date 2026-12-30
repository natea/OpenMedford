"""Check the shipped project from a fresh checkout. Never rewrite release files."""
import argparse
from pathlib import Path
import subprocess
import sys

import cities

ROOT = Path(__file__).resolve().parent


def run(*argv):
    print("+", *argv, flush=True)
    subprocess.run(argv, cwd=ROOT, check=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--viewer", action="store_true", help="Also check the Node viewers and coverage CSVs")
    cities.add_argument(parser)
    args = parser.parse_args()
    if not __debug__:
        parser.error("Use Python without -O so validation assertions are enabled.")
    # The list below is Cambridge's. Another city's checks are added with its outputs.
    city = cities.load(args.city, only=("cambridge",)).name
    python = sys.executable
    for folder in (".", "layers", "examples/amendment-bridge", "evidence", "addresses", "lots", "housing", "parking", "topo"):
        run(python, "-m", "unittest", "discover", "-s", folder, "-q")
    run(python, "evidence/check.py")
    run(python, "check_cities.py")
    # Medford pages (port-to-medford task 3.8): no link to a tool without Medford data; doc counts rerun.
    run(python, "medford/check_pages.py", "--docs")
    # Medford street map (port-to-medford tasks 4.1 to 4.9): layer counts equal their sources.
    run(python, "-m", "medford_streets.check")
    # Medford Walk (port-to-medford task 4.5): tiles and every file the view reads match the manifest;
    # the rebuild check skips without the build libraries; --viewer adds the bundle and scene tests.
    run(python, "-m", "medford_walk.check")
    run(python, "-m", "medford_walk.build", "--check")
    # --- gauntlet pieces (walk-feel): the Walk search address list matches its builder.
    run(python, "-m", "medford_walk.feel", "--check")
    # --- end gauntlet pieces
    # [gauntlet buildings] The assessor fields each structure's front is drawn from equal a rebuild.
    run(python, "-m", "medford_walk.fronts", "--check")
    run(python, "-m", "medford_walk.signs", "--check")  # [gauntlet buildings] OSM business names for sign boards
    # Medford Walk ground (gauntlet ground builder): the paved-lot list matches the assessor table.
    run(python, "-m", "medford_walk.ground", "--check")
    run(python, "-m", "medford_walk.skyline", "--check")  # light builder: the distant skyline file
    run(python, "-m", "medford_walk.canopy", "--check")  # green builder: the lidar tree crowns file
    run(python, "-m", "medford_walk.workzones", "--check")  # People: work zones match the permit list and parcels
    run(python, "medford/walk/avatars/build.py", "--check")  # People: the Rocketbox avatars match sources.json
    if args.viewer:
        run("node", "medford/walk/bundle.mjs", "--check")
        run("node", "--test", "medford/walk/walk.test.mjs")
        # [gauntlet buildings] Illustrated fronts: roofs inside the recorded height, storeys, labels.
        run("node", "--test", "medford/walk/fronts.test.mjs")
        # RentCast listings: what is kept, and that the Worker's weekly pull cannot spend past its cap.
        run("node", "--test", "medford/walk/listings.test.mjs")
    run(python, "-m", "unittest", "-q", "test_medford_listings")  # the local RentCast pull's ledger and cap
    run(python, "permits.py", "--check")
    run(python, "building-models/test_records.py")
    run(python, "layers/check.py", "--city", city)
    run(python, "docs/audit/bridge_profiles.py")
    run(python, "docs/audit/bridge_flights.py")
    run(python, "-m", "layers.grid_stormwater")
    run(python, "docs/audit/grid_review.py")
    run(python, "docs/audit/sewer_plans.py")
    run(python, "docs/audit/overflows.py")
    run(python, "docs/audit/tree_review.py")
    run(python, "docs/audit/traffic_inputs.py")
    run(python, "docs/audit/traffic_chart.py", "--check")
    run(python, "baseline.py", "--check", "--city", city)
    run(python, "envelopes.py", "--check", "--city", city)
    run(python, "site_checks.py", "--check")
    run(python, "capacity/build_capacity.py", "--check")
    run(python, "verify/build.py", "--check")
    run(python, "housing/build.py", "--check")
    run(python, "topo/build.py", "--check")
    run(python, "check_tasks.py")
    run(python, "check_review.py", "CAM-01", "examples/112-berkshire-area.json")
    if args.viewer:
        run(python, "docs/audit/landmarks.py")
        run(python, "buildings/build.py", "--check")
        run("node", "docs/audit/traffic-rates.mjs")
        run("node", "docs/audit/bike_review.mjs")
        run("node", "docs/audit/river_review.mjs")
        for script in ("grid/atlas.js", "examples/berkshire/block.js", "verify/review.js", "housing/app.js",
                       "postcards/studio.mjs", "trees/finder.mjs", "topo/app.mjs", "topo/cog.mjs",
                       "buildings/app.mjs"):
            run("node", "--check", script)
        run("node", "postcards/build.mjs", "--check")
        run(python, "trees/build.py", "--check")
        folders = ("viewer", "viewer/higher-ed", "parking", "traffic", "river", "journey/central", "tour", "tour/people", "tour/then", "tour/stata",
                   "postcards", "trees", "grid", "shadow", "addresses", "evidence", "topo", "buildings")
        tests = sorted(p.relative_to(ROOT) for folder in folders for p in (ROOT / folder).glob("*.test.mjs"))
        for script in ("lots/app.js", "lots/map.js", "capacity/app.js", "parking/app.js", "traffic/app.js"):
            run("node", "--check", script)
        workbooks = sorted(p.relative_to(ROOT) for p in (ROOT / "lots").glob("test_*.cjs"))
        run("node", "--test", *map(str, workbooks), "capacity/model.test.cjs")
        run("node", "--test", *map(str, tests), "viewer/test-streetlinks.mjs")
        run("node", "--test", "examples/may-lawn-curb/test-checker.mjs")
        run("node", "--test", "shadow/engine.test.cjs", "shadow/map.test.cjs", "shadow/neighbors.test.cjs")
        run("node", "viewer/coverage.cjs", "--check")
        # Medford tree finder (task 4.10). The build check skips without the City snapshot or build libraries.
        run("node", "--check", "medford/trees/finder.mjs")
        run(python, "medford/trees/build.py", "--check")
        run("node", "--test", "medford/trees/records.test.mjs")
    print("Open Cambridge checks passed.")


if __name__ == "__main__":
    try:
        main()
    except subprocess.CalledProcessError as exc:
        sys.exit(exc.returncode)
