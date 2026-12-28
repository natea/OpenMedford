# Proposal

## Why

The owner asked whether someone could scan a room with an iPhone LiDAR app and walk into it from a door in the Medford Walk. A research pass (`docs/medford/lidar-interiors-notes.md`, checked 2026-12-27) and three local tests say yes, with limits:

- A stand-in room (`docs/medford/lidar-interiors-demo/`, 8 KB) proved the door, lazy load, fade and return.
- Three scenes from the public HM3D example set loaded the same way after `gltf-transform optimize` cut them from 46 to 82 MB down to 7.9 to 13.5 MB. They stayed in `~/hm3d-local`, outside the repository. HM3D's licence is academic and non-commercial, and its scenes are unnamed private spaces, so it can never ship.
- The owner scanned one room of their own home with Modelar and exported GLB (Up +Y, origin at the floor centre). The export was 34.7 MB with 19 textures at 4096 px and no location or app metadata. It shrank to 3.7 MB, or 6.3 MB at full detail. It needed two loader fixes: metalness forced to 0, because the materials left the glTF default of 1 and drew black, and a start point at the exported floor centre, because the scan has no ceiling and has stray patches. The result looked melted on clutter, glass and thin objects at full detail too, so the softness is in the phone mesh, not our compression. Kept local and never committed.

So the pipeline works and the files fit the site. Quality, consent and alignment are what is left to settle.

## What Changes

- A gate first: the owner picks a pilot room they control, the capture app, whether any cloud processing is allowed, and the licence. Any other building needs its owner's written permission.
- A capture guide: settings and technique (4K camera feed, JPEG 85%, LiDAR range 5 m, high resolution, slow overlapping passes, even light, cleared surfaces), redaction before export, and a metadata check.
- A build script with `--check` that turns one cleaned GLB into a web file with gltf-transform (weld, optional simplify, resize, WebP or KTX2, meshopt). It writes a placement record and fails on files over 8 MiB, on metadata beyond a fixed generator string, or on a missing placement record or permission note.
- A placement record per interior: structure ID, snapshot and row, parcel LOC_ID, door wall, door offset, bearing, floor height, scan date and app, and who checked it. The scan anchors to an observed door, never to the door the Walk draws.
- An opt-in interiors module in the Medford Walk. A structure with an interior gets **Go inside →** on its card. It loads lazily, fades in and out, holds one room in memory, adds `&in=<STRUCT_ID>` to the address, and labels everything "Illustration from a scan".
- A comparison step: the same room as a Modelar mesh and as a Scaniverse Gaussian splat (SPZ, viewed with Spark), kept local, before choosing what the pilot ships.

Out of scope: HM3D or any Matterport dataset on the site, other people's homes, scans of rooms with people present, interiors as records, any push or publish.

## Capabilities

### New Capabilities

- `interior-scans`: opt-in interiors from phone LiDAR scans, opened from a building door in the Medford Walk, with consent, redaction, size and placement checks, kept apart from every record.

### Modified Capabilities

None. The project has no archived specs yet.

## Impact

- **New code.** `medford_walk/interiors.py` (build and `--check`), `medford/walk/src/interiors.mjs` behind the existing module hooks, and tests. The Walk bundle is rebuilt with `node medford/walk/bundle.mjs`, never by hand.
- **New data.** Per interior, `data/medford/walk/interiors/<STRUCT_ID>/room.glb` (target under 6 MiB) and `interior.json`. Raw exports stay outside the repository.
- **Viewer.** The Walk gains the meshopt decoder, and the KTX2 transcoder if KTX2 is used, copied from three's `examples/jsm/libs`, never loaded from a CDN.
- **Privacy.** A signed permission note kept private by the owner, a second-person review before any pull request, and no faces, papers, screens, photos of people, plates or location metadata.
- **Cambridge.** Untouched. Cambridge outputs stay byte-identical.
