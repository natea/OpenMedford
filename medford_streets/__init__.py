"""Medford street map: OpenStreetMap streets, sidewalks and parks, and the City streetscape set.

Tasks 4.1, 4.2, 4.6, 4.7 and 4.9 of the OpenSpec change port-to-medford. Two source sets are
built into two folders and never mixed:

    data/medford/osm/                 OpenStreetMap, ODbL. Streets, sidewalks, crossings, signals,
                                      parks and the places list.
    data/medford/city/streetscape/    City of Medford GIS, reuse terms unconfirmed. Sidewalk
                                      polygons, driveways, paint, centerlines, parks, trails,
                                      bridges and water.

Commands, from the repository root:

    python3 -m medford_streets.build              # every output below, in order
    python3 -m medford_streets.build --no-city    # the OpenStreetMap set only; removes the City set
    python3 -m medford_streets.osm                # task 4.1, 4.6 drawing and 4.7 places
    python3 -m medford_streets.coverage           # task 4.2 report
    python3 -m medford_streets.parks              # task 4.6 comparison
    python3 -m medford_streets.city [--no-city]   # task 4.9
    python3 -m medford_streets.check              # recount every output; standard library only

The builders that reproject need pyproj (requirements.txt). The coverage report, the parks
comparison and the check use the standard library only.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OSM_OUT = ROOT / "data" / "medford" / "osm"
CITY_OUT = ROOT / "data" / "medford" / "city" / "streetscape"
PAGE = ROOT / "medford" / "streets"

OSM_ATTRIBUTION = "(c) OpenStreetMap contributors"
OSM_NOTICE = ("Map data (c) OpenStreetMap contributors, available under the Open Database License (ODbL) 1.0. "
              "https://www.openstreetmap.org/copyright")
CITY_CREDIT = "City of Medford GIS (parcel mapping by CAI Technologies)"
CITY_NOTICE = "City of Medford GIS: reuse terms unconfirmed"
