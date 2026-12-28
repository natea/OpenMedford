"""Run every MassGIS town step in order: parcels, footprints with City heights, overlaps, atlas.

    python3 -m massgis.build --city medford

Each step is its own module and can be run alone. Pass --no-city to build the footprints
without the City structure heights.
"""
import argparse
import subprocess
import sys

import cities

STEPS = ("massgis.parcels", "massgis.structures", "massgis.overlaps", "massgis.atlas")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    cities.add_argument(parser)
    parser.add_argument("--no-city", action="store_true", help="Build footprints without City heights")
    cities.check_argv()
    args = parser.parse_args()
    import massgis
    massgis.town(args.city)
    for step in STEPS:
        cmd = [sys.executable, "-m", step, "--city", args.city]
        if step == "massgis.structures" and args.no_city:
            cmd.append("--no-city")
        print("==", " ".join(cmd[1:]), flush=True)
        subprocess.run(cmd, check=True)


if __name__ == "__main__":
    main()
