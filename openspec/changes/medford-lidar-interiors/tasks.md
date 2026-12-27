# Tasks

## 1. Gate

- [ ] 1.1 Owner picks the pilot room they control, the licence, and whether any cloud processing is allowed; leave unticked until the owner answers
- [ ] 1.2 If the pilot is not the owner's own space, record written permission from the building owner, kept private; leave unticked until the owner answers

## 2. Capture and compare (local only)

- [ ] 2.1 Write `docs/medford/lidar-capture-guide.md`: Modelar settings (4K feed, JPEG 85%, range 5 m, high resolution), Build Mesh before export, GLB with Up +Y and floor-centre origin, technique, redaction and the metadata check
- [ ] 2.2 Rescan the pilot room with the guide; keep raw exports outside the repository
- [ ] 2.3 Scan the same room in Scaniverse, export SPZ, and view it locally with Spark beside the mesh; record file sizes and load times
- [ ] 2.4 Review gate: owner picks mesh or splat for the pilot, or stops; leave unticked until the owner answers

## 3. Build and check

- [ ] 3.1 Write `medford_walk/interiors.py` with `--check`: gltf-transform optimize, metadata reset, size limit, `interior.json` validation; verify it fails on an oversized file, extra metadata, a missing permission date and a dataset source
- [ ] 3.2 Place the pilot: bearing from the MassGIS outline wall, door offset from a dated observation, floor height from terrain plus observed steps; record any mismatch as unresolved
- [ ] 3.3 Second-person review of the cleaned room for faces, photos of people, papers, screens and plates; leave unticked until done

## 4. Walk module

- [ ] 4.1 Add `medford/walk/src/interiors.mjs` behind the module hooks: Go inside on the card, lazy load with meshopt, fade, one room in memory, Back outside, `&in=` in the address, banner and legend; rebuild with `node medford/walk/bundle.mjs`
- [ ] 4.2 Tests: nothing requested before Go inside; nothing in Geometry mode; records unchanged; dispose on leave; files under 8 MiB
- [ ] 4.3 Visual check at the pilot door on desktop and phone, same place and camera before and after; run `python3 check_project.py` and `python3 check_project.py --viewer`
- [ ] 4.4 Review gate: owner decides whether the pilot is kept; leave unticked until the owner answers
