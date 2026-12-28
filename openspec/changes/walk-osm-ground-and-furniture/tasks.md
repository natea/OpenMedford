## 1. Layers

- [ ] 1.1 Add the selectors for parking, wetlands, woods, grass, fences, piers, benches, bike-racks, bins, play-equipment, picnic-tables and lamps to `medford_streets/osm.py`. Add the area layers to AREA_LAYERS.
- [ ] 1.2 Keep `height`, `barrier`, `parking`, `playground` and `material` in KEEP.
- [ ] 1.3 Add the keys to `OSM_LAYERS` in `medford_walk/__init__.py`. Rebuild OSM and the Walk manifest. Run both checks.
- [ ] 1.4 Record the counts in `data/medford/osm/README.md`.

## 2. Ground cover

- [ ] 2.1 Draw parking lots as striped asphalt in the road batch. Leave multi-storey parking out.
- [ ] 2.2 Add a kind attribute to the grass shader. Draw wetland and woods tints.
- [ ] 2.3 Let woods allow denser LiDAR-only filler. Add parking, piers and play surfaces to the hard-ground list in `green.mjs`.
- [ ] 2.4 Draw ball fields by sport: outfield tint and base paths for diamonds, line paint for courts, safety surface for playgrounds.
- [ ] 2.5 Draw piers as timber decks over water.

## 3. Barriers

- [ ] 3.1 Draw fences (chain-link) and walls (stone) as instanced segments at the mapped height or 4 ft.
- [ ] 3.2 Open gaps at mapped gates. Keep the camera from passing through.

## 4. Furniture and lamps

- [ ] 4.1 Instance benches, bike racks, bins, picnic tables and play structures at their mapped points.
- [ ] 4.2 Place mapped lamps. Skip rule lamps on edges with a mapped lamp within 40 ft.

## 5. Transit

- [ ] 5.1 Add the `platforms` and `stations` selectors. Keep `public_transport`, `railway` and `height` in KEEP.
- [ ] 5.2 Draw platforms at their heights, with the tactile edge, the canopy and the busway islands.
- [ ] 5.3 Match OpenStreetMap stations to MBTA stations. Move the T signs onto the matches.
- [ ] 5.4 Check that train floors line up with platform edges at Wellington, Medford/Tufts and West Medford in the ride view.

## 6. Verify

- [ ] 6.1 Unit tests:
  - counts per layer
  - the lamp suppression rule
  - no filler on hard ground
  - a gate gap
- [ ] 6.2 Same-camera before and after screenshots, desktop and phone:
  - Tufts Park
  - a Fells wetland
  - a Medford Square lot
  - the Mystic piers
  - the Wellington and West Medford platforms
- [ ] 6.3 The e2e frame-time gate on the phone profile.
- [ ] 6.4 Run `python3 check_project.py` and `python3 check_project.py --viewer`.
