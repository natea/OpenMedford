# Proposal

## Why

The Walk reads ten OpenStreetMap layers. It leaves out much of what makes a Medford block look like itself. Parking lots draw as lawn. The Fells and the Mystic riverbanks draw as mown grass, not wetland and woods. Parks have no benches, fences or playground equipment. Street lamps are placed by rule, not where they stand. Tufts Park showed the cost: its pool, basketball court and infields were all mapped in OpenStreetMap and all missing until 2026-12-27.

## What Changes

- Add new OpenStreetMap layers to `medford_streets/osm.py`, each with a published selector and counts that match the extract (as of osm-medford-overpass-20261227):
  - Ground cover:
    - `parking`: `amenity=parking` areas, not multi-storey (about 240)
    - `wetlands`: `natural=wetland` (128)
    - `woods`: `natural=wood` or `landuse=forest` (26 or more)
    - `grass`: `landuse=grass` (30)
  - Barriers: `fences` (`barrier=fence|wall|retaining_wall`; 71 + 9)
  - Waterfront: `piers` (`man_made=pier`; 22)
  - Furniture (nodes):
    - `benches` (`amenity=bench`; 141)
    - `bike-racks` (`amenity=bicycle_parking`; 69)
    - `bins` (`amenity=waste_basket`; 37)
    - `play-equipment` (`playground=*`; 6) and `picnic-tables` (`leisure=picnic_table`; 20)
  - Lighting: `lamps` (`highway=street_lamp`; 224)
- Add transit layers:
  - `platforms`: ways with `public_transport=platform` (11). These are the 8 rail platforms plus the 2 bays of the Wellington busway and one unnamed platform.
  - `stations`: elements with `public_transport=station` or `railway=station|halt` (6). These are Wellington, Medford/Tufts, Ball Square, West Medford, the Station Landing garage and one unnamed station.
- Ball fields and playgrounds are already in the `parks` layer (`leisure=pitch`, `leisure=playground`). The Walk will draw them by type:
  - Diamonds get a grass outfield with base paths.
  - Hard courts get line paint.
  - Playgrounds get a safety surface.
- The Walk draws each new layer as illustration of a mapped outline or point:
  - Parking lots: asphalt with stall striping.
  - Wetlands: reeds and a low, darker green.
  - Woods: denser canopy and leaf litter.
  - Fences: chain-link or stone walls with real height.
  - Piers: timber decks over the water.
  - Benches, racks and bins: placed at their mapped points.
  - Lamps: placed where mapped, with the rule-based planner filling only the streets that have no mapped lamps.
  - Platforms: raised concrete at rail platform height, with a yellow tactile edge strip and a canopy over part of the length. Busway bays get kerbed islands.
  - Stations: the T sign moves from the MBTA's approximate point to the OpenStreetMap station, or to the nearest platform end when the station is a single point.
- The Sources panel and the layer list in the Walk manifest name every new layer.

## Capabilities

### New Capabilities
- `walk-osm-ground`: Walk ground cover and furniture drawn from OpenStreetMap areas and points (parking, wetlands, woods, grass, fences, piers, benches, bike racks, bins, play equipment, lamps, platforms, stations, ball fields, playgrounds, courts, pools, sand).

### Modified Capabilities
- `street-network`: the OpenStreetMap layer list grows from 10 to about 23 layers; every layer keeps the extract-count contract.

## Impact

- **Python:**
  - `medford_streets/osm.py` (LAYERS, AREA_LAYERS)
  - `medford_walk/__init__.py` (OSM_LAYERS)
  - `medford_walk/check.py`
- **Walk:**
  - `medford/walk/src/streets.mjs`, `ground.mjs`, `surfaces.mjs`, `green.mjs`
  - `life-props.mjs` (lamps, furniture and station signs)
  - `meshes.mjs` (platforms)
  - The ride view, where a train stops at the drawn platform
- **Data:** new `data/medford/osm/*.json.gz` files, a regenerated `data/medford/osm/manifest.json` and `data/medford/walk/manifest.json`. Roughly 60 KB more gzipped.
- **Performance:**
  - Furniture is instanced, and areas join the existing batches, so draw calls should not grow by more than about 10.
  - Gate: the walk.e2e frame-time budget must still pass on the phone profile.
- **No new sources:** everything comes from the registered Overpass extract. No new hosts, no City layers on the do-not-fetch list.
- **Out of scope:**
  - Fire hydrants: the City's `Hydrant` layer is on the do-not-fetch list, and the OpenStreetMap coverage (101) is partial.
  - Surveillance cameras.
  - Power poles: 19 are mapped out of thousands, so they would be illustration at best. Proposed separately.
