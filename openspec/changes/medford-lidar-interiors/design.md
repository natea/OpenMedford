# Design

Sources: `docs/medford/lidar-interiors-notes.md` (research, 2026-12-27, every outside fact linked) and the local tests listed in the proposal.

## Context

- The MIT indoor walk (`viewer/campus/inside/`) opens separate 3D spaces through a link with `?stop=`. Each has its own coordinate system, one is held in memory and disposed on change, and each has a source note stating what is illustrative. It uses procedural geometry, not glb.
- The Medford Walk measures in feet on the Medford grid. Its doors come from `fronts.mjs` `doorBay` and are illustration. A tap on a structure opens its card through the `pick` event.
- Modelar exports mesh as GLB, OBJ, PLY, SCN, STL or USDZ once Build Mesh has run, with an Up Axis and an Origin choice. Before Build Mesh it offers point clouds only (PLY, CSV, E57, LAS, LAZ).
- Phone LiDAR meshes are soft on clutter, glass and thin objects. A full-detail export looked no better than one with half the triangles.

## Goals and non-goals

Goals: one room, one door, honest labels, a small file, consent on record, nothing loaded until asked.

Non-goals: whole buildings, interiors as evidence, other people's homes, live scanning, a server.

## Decisions

1. **Follow the MIT separate-study pattern, inside the Walk.** Use a module with a card button rather than a separate page, so the walker returns to the same door. The room has its own coordinate system and only its door ties it to the street. Alternative considered: a separate `inside.html?struct=` page. It is simpler but breaks the walk, so it stays the fallback.
2. **Mesh first, splats compared locally.** A mesh edits in Blender, collides, and sits with the illustrated Walk. Splats look far more real on clutter and glass, but every detail stays legible and they do not collide. They are tested locally before the pilot ships anything.
3. **On-device capture by default.** Modelar and Scaniverse process on the phone. Cloud processing, where some licences allow AI training on uploads, needs the owner's explicit yes per scan.
4. **Fixed export settings.** Up +Y, origin at the floor centre, GLB. The loader forces `metalness: 0` and `roughness: 1` and starts at the origin unless `interior.json` names a start.
5. **Budget.** Web file under 6 MiB target and 8 MiB hard limit, well under the 25 MiB Cloudflare Pages limit. Textures go to 2048 px WebP, or KTX2 if phone memory requires it (19 textures at 4096 px is about 1.7 GB of GPU memory uncompressed).
6. **Placement from observation.** The bearing comes from the MassGIS outline wall and the door offset from a dated observation. A mismatch with the footprint over about 1 ft is recorded unresolved, never stretched.
7. **Never a record.** Every interior object carries `userData.illustration`, none shows in Geometry mode, and the inspector and counts are unchanged.

## Risks

- **Quality may disappoint.** Mitigation: the comparison step, and a stop rule if neither mesh nor splat is good enough.
- **Privacy in a home scan** (photos of people, papers, screens). Mitigation: redaction before export, a second reviewer and the check script. The pilot room is chosen by the owner.
- **Phone memory.** Mitigation: texture budget, KTX2 option and a phone check.
- **App export formats change between versions.** Mitigation: the capture guide records the app version and date.

## Open questions for the owner

- Which room is the pilot, and is its building in Medford?
- Mesh or splat after the comparison?
- The licence for published interiors (for example CC BY 4.0).
