"""Build every street map output in order.

    python3 -m medford_streets.build              # OpenStreetMap set, coverage, parks comparison, City set
    python3 -m medford_streets.build --no-city    # OpenStreetMap set and coverage only; City set removed

Without --no-city the City set is still skipped, and its files removed, when the City snapshot
is not present. The parks comparison reads City names, so it is skipped then too and
docs/medford/parks.md is left as it is.
"""
import argparse

from medford_streets import check, city, coverage, osm, parks, sources


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--no-city", action="store_true", help="leave out and remove the City of Medford set")
    args = parser.parse_args()
    osm.build()
    coverage.build()
    has_city = not args.no_city and city.snapshot() is not None
    if has_city:
        parks.build(verbose=False)
    else:
        print("Parks comparison skipped: it reads City park names.")
    city.build(no_city=not has_city)
    check.main()


if __name__ == "__main__":
    main()
