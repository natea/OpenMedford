"""The Medford Walk: a street-level 3D view of Medford (task 4.5 of port-to-medford).

    python3 -m medford_walk.build            # write data/medford/walk/ (needs requirements.txt and sources/medford/)
    python3 -m medford_walk.build --no-city  # the same, with no City of Medford layer referenced
    python3 -m medford_walk.build --check    # rebuild in memory and compare; skips without libraries or sources
    python3 -m medford_walk.check            # standard library only: files, checksums and counts
    node medford/walk/bundle.mjs             # bundle medford/walk/src/ into medford/walk/app.js

data/medford/walk/ holds only MassGIS geometry cut into tiles: structure outlines and parcel rings.
The viewer reads every other layer from the folder that owns it: OpenStreetMap from
data/medford/osm/, City of Medford GIS from data/medford/city/, terrain and transit from
data/medford/layers/. The manifest names each of those files with its SHA-256, so a stale
reference fails the check. A --no-city build names no City file and the view draws none.
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data/medford/walk"
TILE_FT = 1000
SCHEMA = 1
CITY_NOTICE = "City of Medford GIS: reuse terms unconfirmed"
OSM_ATTRIBUTION = "(c) OpenStreetMap contributors"

# Layers the view reads from other folders. Each is (key, path, source, what it draws).
OSM_LAYERS = ("streets", "sidewalks", "paths", "crossings", "signals", "parks", "water", "pools", "sand", "beaches", "boundary")
CITY_LAYERS = ("sidewalks", "driveways", "asphalt-paint", "parks-rec", "open-space", "recreation",
               "cemeteries", "ponds", "mystic-river", "streams", "bridges", "trails")
LAYERS = ("terrain.json", "service-shapes.json", "bus-routes.json")
