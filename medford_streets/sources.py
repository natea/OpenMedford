"""The two registered inputs of the street map. Values checked on 2026-12-27 UTC.

The OpenStreetMap extract is register row osm-medford-overpass-20261227 in
data/medford/source-dates.d/streets.csv (docs/medford/osm-coverage.md). The City snapshot is
the medford-city-gis snapshot described in docs/medford/audit/city-snapshot.md; its own
manifest.json gives each layer's URL, dates, count and SHA-256, and is read at build time.
"""
from dataclasses import dataclass

from medford_streets import ROOT

# ---------- OpenStreetMap ----------
OSM_SOURCE_ID = "osm-medford-overpass-20261227"
OSM_RAW = ROOT / "sources" / "medford" / "streets" / "medford-osm-raw.json"
OSM_SHA256 = "d3853d89e7abc4eab4bd8d464acd8efae13850aea52601a76d723995d8b7a1b6"
OSM_TIMESTAMP = "2026-12-27T03:01:32Z"   # timestamp_osm_base of the extract
OSM_RETRIEVED = "2026-12-27T03:02:56Z"
OSM_ELEMENTS = 30326
OSM_BOUNDARY_RELATION = 1931997         # Medford, admin_level 8
OSM_QUERY = "sources/medford/streets/medford.overpassql"

# ---------- City of Medford GIS snapshot ----------
CITY_DIR = ROOT / "sources" / "medford" / "city-gis" / "data"
CITY_SNAPSHOT = "medford-city-gis"


@dataclass(frozen=True)
class CityLayer:
    key: str        # file name in the snapshot, data/<key>.geojson
    group: str      # how the page groups it
    label: str      # plain words for the legend
    kind: str       # polygon or line
    fields: tuple   # properties copied; anything else is left out


# The streetscape set of task 4.9. Trees are the Find a Tree lane's (task 4.10) and are not here.
# Fields were read in every layer's description; none holds a person's name, a phone number,
# a price, a sale date or free text.
CITY_LAYERS = (
    CityLayer("sidewalks", "sidewalks", "Sidewalk outlines", "polygon", ("OBJECTID", "Type")),
    CityLayer("driveways", "driveways", "Driveways", "polygon", ("OBJECTID", "Type")),
    CityLayer("asphalt-paint", "paint", "Crosswalk, road and parking paint", "line", ("OBJECTID", "Type")),
    CityLayer("road-centerlines", "centerlines", "Road centerlines", "line",
              ("OBJECTID", "Type", "ROAD_NAME", "ROAD_STATUS")),
    CityLayer("parks-rec", "parks", "Parks and recreation", "polygon", ("OBJECTID", "TYPE", "NAME")),
    CityLayer("open-space", "parks", "Open space", "polygon", ("OBJECTID", "Name")),
    CityLayer("recreation", "parks", "Courts, fields and playgrounds", "polygon", ("OBJECTID", "Type")),
    CityLayer("cemeteries", "parks", "Cemeteries", "polygon", ("OBJECTID", "TYPE", "NAME")),
    CityLayer("trails", "trails", "Trails", "polygon", ("OBJECTID", "TYPE")),
    CityLayer("bridges", "bridges", "Bridges", "polygon", ("OBJECTID", "Type")),
    CityLayer("ponds", "water", "Ponds", "polygon", ("OBJECTID", "Type")),
    CityLayer("mystic-river", "water", "Mystic River", "polygon", ("OBJECTID", "Type")),
    CityLayer("streams", "water", "Streams", "line", ("OBJECTID", "Type")),
)

# The parks comparison (task 4.6) reads names from this City layer and field.
CITY_PARK_NAMES = ("parks-rec", "NAME")

# The City's 24-park list page (/fs/pages/580), saved by the owner in a browser because scripts are
# refused (HTTP 403). Register row city-parks-and-playgrounds-20261227 in source-dates.d/city.csv.
CITY_PARKS_PAGE = ROOT / "sources" / "medford" / "parks" / "medford-parks.html"
CITY_PARKS_PAGE_ID = "city-parks-and-playgrounds-20261227"
CITY_PARKS_PAGE_URL = "https://www.medfordma.org/departments/recreation/parks-and-playgrounds"
CITY_PARKS_PAGE_SHA256 = "35fc7cbb3fcb67d505ba365a64c3fe7264e7733fefe3028bda7eafca260bec55"
CITY_PARKS_PAGE_SAVED = "2026-12-27T20:58Z"
