# Spec Delta

## Purpose

Extends the OpenStreetMap layer set used by the Walk while keeping each layer auditable against the pinned extract.

## ADDED Requirements

### Requirement: Every OpenStreetMap layer matches its selector count
Each OpenStreetMap layer written by `medford_streets/osm.py` SHALL contain exactly as many features as the pinned extract has elements matching that layer's published selector. This includes the new layers: parking, wetlands, woods, grass, fences, piers, benches, bike-racks, bins, play-equipment, picnic-tables, lamps, platforms and stations.

#### Scenario: Check after rebuild
- **WHEN** `python3 -m medford_streets.check` runs after a rebuild
- **THEN** every layer's count equals the extract's count for its selector and the check passes

#### Scenario: Walk manifest lists the layers
- **WHEN** `python3 -m medford_walk.check` runs
- **THEN** the Walk manifest names every OpenStreetMap layer in the order of `OSM_LAYERS`
