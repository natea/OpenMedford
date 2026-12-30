# Proposal

## Why

MassGIS publishes no building heights for Medford, so Stage 3 draws every Medford building flat and the shadow and envelope tools stay off (port-to-medford design decision 8). The Stage 5 spike (`docs/medford/lidar-spike.md`) showed on one block that the public 2021 USGS lidar point cloud gives heights for every MassGIS structure there: the highest building-class return agreed with the City's own `HEIGHT` field to a median of 0.11 m and a 90th percentile of 0.72 m on 13 buildings, and the LiDAR ground agreed with the City's implied ground to 0.28 m at the 90th percentile. That is enough to plan a citywide run, but not to promise citywide accuracy.

## What Changes

- A gate first: the same measurement on five more Medford blocks chosen to cover what the spike did not (commercial core, large flat roofs, construction after 2011, wooded edges, the Wellington area). The citywide run starts only if those blocks meet the stated accuracy.
- Fetch and register the 18 USGS tiles (2,946,645,586 bytes) that hold the centroids of the 17,942 MassGIS Medford structures, each with its checksum and flight dates.
- A per-tile build that writes one LiDAR height record per MassGIS structure: ground elevation, highest building-class return, 90th percentile roof height, point counts, a roof shape class and failure flags. Missing results stay null with a reason.
- Heights carry `height_ft`, `height_basis` and `height_source_date` as decision 8 requires. LiDAR heights and City heights get different `height_basis` values and are never merged into one number.
- A comparison report against the City `HEIGHT` field, kept with the City layer set so the City switch removes it.
- Stop rules that halt the citywide run and keep previous outputs.
- Medford buildings gain LiDAR heights in the atlas, labelled with basis and date. Shadow and envelope tools stay off until a separate decision.
- Trees from the same lidar: where a crown with no City tree record stands close to a structure, the Walk's guessed trunk is moved along the wall, off the illustrated front door and stoop, and the tree is left out when there is no room. The crown data and City-recorded trees are not changed.

Out of scope: roof meshes, per-roof-part heights, heights for City-only outlines (sheds, decks), leaf-on or newer lidar, and any push or publish.

## Capabilities

### New Capabilities

- `building-heights`: heights and roof shape classes for a city's mapped structures, derived from a dated lidar point cloud, labelled by what they measure, kept apart from heights from other publishers, and produced by a run that stops when its inputs or results fail stated checks.
- `lidar-tree-placement`: where the Walk draws the guessed trunk of a tree known only from a lidar crown, so that it keeps clear of the illustrated front door and stoop, says when it was moved or left out, and never alters the crown record or a City-recorded tree.

### Modified Capabilities

None. The project has no archived specs yet. The `building-footprints` capability proposed in `port-to-medford` already requires heights to state their basis, units and source date; this change adds the LiDAR source and its rules as a separate capability and does not alter that requirement.

## Impact

- **New code.** A Medford LiDAR heights builder under `medford/`, growing from `medford/lidar_spike.py`, with a `--check` mode.
- **New data.** `data/medford/building-heights.csv` (LiDAR results per MassGIS structure), register rows in `data/medford/source-dates.d/lidar.csv`, and a City comparison under `data/medford/city/`.
- **Raw files.** About 3.0 GB of LAZ under `sources/medford/lidar/`, git-ignored.
- **Dependencies.** laspy 2.7.0 with lazrs 0.8.2, already used by the spike from a virtual environment outside the repository. Whether they join `requirements.txt` is a decision in design.md.
- **Viewer.** Medford building height and its basis shown in the atlas.
- **Walk.** Tree placement in `medford/walk/src/green-plan.mjs` and `green.mjs`, a door and stoop footprint read from `fronts.mjs`, tests in `medford/walk/walk.test.mjs`, and a rebuilt `medford/walk/app.js`. `data/medford/walk/green/canopy.json.gz` stays byte-identical.
- **Cambridge.** Untouched. Cambridge outputs stay byte-identical.
