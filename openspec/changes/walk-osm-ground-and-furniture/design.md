# Design

## Context

`medford_streets/osm.py` writes one gzipped layer per selector from the registered Overpass extract. Each layer's feature count must equal the extract's count for that selector. The Walk loads every layer named in `data/medford/walk/manifest.json`, buckets features by key, and draws areas in `ground.mjs`. Ground pieces are drawn as stacked planes at fixed heights:

| Height (ft) | Ground piece |
| --- | --- |
| 0.29 | yards |
| 0.31 | lawns |
| 0.355 | sand |
| 0.36 | plazas |
| 0.365 | courts and paths |
| 0.37 | pool deck |
| 0.39 | sidewalks |

Point furniture (lamps, benches at bus stops) is placed in `life-props.mjs` with instanced meshes.

## Goals / Non-Goals

**Goals:**
- Every new layer traces to an OpenStreetMap selector with an exact count.
- A mapped thing appears where it is mapped. Illustration fills in only its look.
- Frame time on the phone profile stays within the current budget.

**Non-Goals:**
- Editing OpenStreetMap, or fixing its gaps by hand in this change.
- Fire hydrants, surveillance cameras and power infrastructure (see Decisions).
- Indoor features.

## Decisions

1. **One layer per kind, not a generic "misc" layer.** Each layer has its own selector, so the count contract stays checkable and the Sources panel can name it. Alternative: a single `extras` layer with a tag column. Rejected: the counts would be harder to audit.

2. **Ground cover drawing order.** Parking lots join the road batch at 0.33. Wetlands and woods are drawn as tinted kinds in the grass batch:
   - The grass shader gains a kind attribute, as the walk batch already has.
   - Grass areas use the lawn tint at 0.31.
   - These sit above parks and below plazas, so a path through a wood still shows.

3. **Woods add trees only where the LiDAR survey found none.** The canopy already comes from City records and LiDAR. Inside a `woods` area, the LiDAR-only filler may plant at a higher density, so no extra tree records are invented.

4. **Lamps: mapped first, rule second.**
   - A street edge with any mapped `highway=street_lamp` within 40 ft of its centreline gets only the mapped lamps.
   - Other edges keep the current planner.
   - This avoids doubling up lamps.

5. **Fences have a type.** Chain-link is the default. `barrier=wall` and `retaining_wall` are drawn as stone, at the mapped `height` or 4 ft.
   - Fences and walls are instanced line segments.
   - People and the camera do not pass through them.
   - A gate (`barrier=gate`, 76 nodes) opens a gap in the fence.

6. **Ball fields by `sport`.**
   - A `leisure=pitch` with `sport=baseball|softball` draws a mown outfield tint, plus base paths when a sand infield is mapped inside it.
   - Hard courts get sport-specific line paint scaled to the pitch's long side.
   - Unknown sports stay lawn.

7. **Platforms from OpenStreetMap, service from the MBTA.**
   - The platform outline and station position come from OpenStreetMap. Routes, stops and live vehicles stay on the MBTA's data.
   - Each station is matched to the MBTA's station by name, within 300 ft. An unmatched station gets a plain sign with its OpenStreetMap name.
   - Platform top heights:
     - 3.5 ft above the rail for high-level platforms (Wellington, Medford/Tufts, Ball Square), or as tagged by `height`.
     - 0.7 ft for West Medford's low-level platform, unless OpenStreetMap tags it otherwise.
   - Canopies cover the middle third of each platform. This is illustration and is labelled as such.
   - Below-grade track (`rail-depth.json`) keeps its platform at track level plus the platform height, so a train's floor lines up with the platform edge.

8. **Hydrants, poles, power lines are out.**
   - Hydrants: the City layer is on the do-not-fetch list, and drawing a partial OpenStreetMap set would wrongly suggest the rest have none.
   - Poles: 19 mapped versus thousands standing, so OpenStreetMap is no basis for them.
   - Overhead wires and poles along residential streets are a strong Medford look. A separate illustration change can add them by rule, labelled as illustration.
   - The 14 `power=line` transmission ways could be drawn as pylons later.

## Risks / Trade-offs

| Risk | Mitigation |
| --- | --- |
| Parking areas overlap City driveways and parcels, causing z-fighting | Fixed draw heights, and the road batch already cuts overlaps |
| Wetland polygons that cross streets | Cut back by the same carriageway cutter used for lawns |
| Fence collision makes people stick | Fences only block the camera; people's paths already follow sidewalks |
| Draw-call growth on phones | Instancing, and joining existing batches; e2e frame gate |
| OpenStreetMap edits change counts | The extract is pinned by SHA-256; counts change only on a deliberate refresh |

## Open Questions

- Should parking lots show parked cars (illustration) or stay empty?
- Is the 4 ft default wall height right for Medford's granite retaining walls?
