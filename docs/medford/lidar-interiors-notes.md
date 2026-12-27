# iPhone LiDAR interiors for the Medford Walk

Research and design notes. No app was installed, no account was made and no real scan was used. Web pages were checked on December 27, 2026. A fact marked **unconfirmed** was not stated on an official page that was read.

## Short answer

It is feasible. Someone could scan a room with an iPhone, clean it into a small glb and open it from a door in the Walk. Three things are harder than the technology:

- **Permission.** An interior holds faces, papers, screens and belongings. It needs the occupant's written permission and a manual review before it is published.
- **Alignment.** The Walk draws its doors as illustration. They are placed by `doorBay` in `medford/walk/src/fronts.mjs` and are not records. The scan's own door must be matched to a real door, not to the drawn one.
- **File size.** A raw textured scan is too big for the web. It needs a fixed reduction step to stay well under the 25 MiB per-file limit on Cloudflare Pages.

Recommended route: capture on the phone with an app that exports a textured glb. Modelar was tested and works (see [Local tests](#local-tests-after-the-research-december-27-2026)). Use Apple RoomPlan where only a plain shell is wanted. Compare against a Scaniverse Gaussian splat before choosing. Reduce the result with `gltf-transform`, and open it as a separate study, the way the MIT indoor walk opens its separate 3D spaces.

## What the MIT indoor walk already does

The MIT walk is in `viewer/campus/inside/` and was added in #167 and #178 (commit `6d7bb5ee`). It is the pattern to reuse.

- **Entry is a link, not a portal.** The campus view sets `inside.html?stop=m32` on an "Enter Stata →" button (`viewer/campus/view.mjs`, the `select` function). Inside, `?stop=chapel` or the "Separate 3D spaces" menu jumps to a room.
- **Each separate space has its own coordinate system.** `viewer/campus/inside/places.mjs` says that "no inferred edges join them to the pedestrian graph". `places.json` gives each one a code, a title and a hint.
- **One room is in memory at a time.** `roomFor(id)` in `view.mjs` builds the room, and `render` swaps it when the level changes, disposing geometry, materials and maps.
- **No model files.** Every room is procedural three.js code (`chapel.mjs`, `kresge.mjs` and the others). The bundled `campus/inside.js` is 1.1 MB, and no glb is loaded.
- **Labelling.** The caption reads "MIT · W15 / Separate study". Each room has a source note (for example `CHAPEL.md`) listing references, check dates and what is illustrative. The README says "Use this for virtual exploration only" and that the drawings "do not establish complete room layouts, access, accessibility or current conditions".

A scanned interior fits this shape. Add a `places.json`-like entry, a separate start, and a source note that says the room is an illustration made from a scan, with its date and permission. The new part is the loader: a glb instead of a procedural builder.

## 1. Capture apps

| App | Exports | Free tier | Ownership and licence | Processing |
| --- | --- | --- | --- | --- |
| [Polycam](https://poly.cam/pricing) | Free: glTF only, per the pricing FAQ. Paid adds obj, fbx, usdz, ply, las and others. The pricing table is ambiguous, so check in the app. Splat or spz export **unconfirmed** | Limited captures. Watermark on video and embeds. Free links are public, private links are paid | [Terms §6.4](https://poly.cam/legal/terms-of-service): "we do not claim any ownership". §6.5 grants Polycam a worldwide, irrevocable, sublicensable licence while stored. §5.2 requires attribution when shown publicly. The [privacy policy](https://poly.cam/privacy_policy) allows licensing user content to third parties, including for AI training | Mixed. Some exports prompt a cloud upload ([App Store](https://apps.apple.com/us/app/id1532482376)). The general split is **unconfirmed** |
| [Scaniverse](https://www.nianticspatial.com/products/capture) (Niantic Spatial) | Splats as spz or ply. Meshes as glb or usdz ([App Store](https://apps.apple.com/us/app/id1541433223) also lists fbx) | Unlimited on-device splat capture. Cloud processing uses credits, 20,000 a month free ([FAQ](https://www.nianticspatial.com/faq/scaniverse)) | [Terms §6.1 to 6.3](https://www.nianticspatial.com/terms): the user owns the output. Niantic gets a perpetual licence that includes training its geospatial AI | On device by default. Cloud is optional |
| [3d Scanner App](https://apps.apple.com/us/app/id1419913995) | usdz, obj, gltf, glb, dae, stl. Point clouds as pts, pcd, ply, xyz, las (geo-referenced las available). dxf plans. Raw data with photos | Paid subscriptions exist. Which exports are free is **unconfirmed** | The [terms](https://3dscannerapp.com/tos) say nothing about ownership or a licence to the company | On-device photo mode is stated. LiDAR mode **unconfirmed** |
| RoomPlan apps: [magicplan](https://www.magicplan.app/pricing), Polycam's room mode, [Apple's sample](https://developer.apple.com/documentation/roomplan/create-a-3d-model-of-an-interior-room-by-guiding-the-user-through-an-ar-experience) | RoomPlan itself writes usdz. App formats vary (magicplan: PDF reports, others **unconfirmed**) | magicplan: 2 free projects | Per app | RoomPlan runs on device |
| [Matterport](https://matterport.com/blog/verdict-iphone-users-embrace-3d-matterport-capture-app) | The free plan allows one active space. [MatterPak](https://matterport.com/add-ons/matterpak) (obj, xyz, plans) is "not available for Free plans". glb **unconfirmed** | 1 space | The [EULA](https://matterport.com/eula) defers to a services agreement. Ownership **unconfirmed** | Cloud, **unconfirmed** |
| [Luma 3D Capture](https://apps.apple.com/us/app/id1615849914) | Export still works, but the app is winding down ("Sunset Genie since January 1, 2026"). Formats **unconfirmed** | n/a | [Terms §4.9.1](https://lumalabs.ai/legal/tos): the customer owns the output. Luma gets an AI-training licence on input. Free use adds public display rights | Cloud |
| [KIRI Engine](https://www.kiriengine.app/pricing) | Free: obj, fbx, stl, glb. Splats are Pro only | Free exports | Not read (**unconfirmed**) | Cloud for Pro |
| [Modelar](https://apps.apple.com/us/app/modelar-3d-lidar-scanner/id1572844190) (tested on the owner's phone, December 27, 2026) | Point cloud: binary PLY, CSV, E57, LAS, LAZ. Mesh, after **Build Mesh**: GLB, OBJ, PLY, SCN, STL, USDZ. All have an Up Axis and Origin setting. The App Store listing names OBJ, STL, USDZ and PLY but not GLB, so the app is ahead of its listing | Not checked | Terms not read (**unconfirmed**) | On device. Sketchfab upload is optional and needs a login |

What this means for the project:

- Scaniverse and 3d Scanner App give glb directly and can process on device, which keeps unreviewed interiors off third-party servers.
- Polycam's free path forces public sharing and attribution. Avoid it for anything not yet reviewed.
- Several of these licences let the company train AI on uploaded scans. Building owners must hear this before they consent, so a cloud upload needs its own yes.

## 2. Apple RoomPlan and Object Capture

**RoomPlan** ([docs](https://developer.apple.com/documentation/roomplan)):

- Uses the camera and LiDAR to find walls, windows, openings, doors and furniture. It needs iOS 16 or later and a LiDAR device ([isSupported](https://developer.apple.com/documentation/roomplan/roomcapturesession/issupported)).
- The result is a [`CapturedRoom`](https://developer.apple.com/documentation/roomplan/capturedroom): walls, doors, windows, openings, floors and objects. Each [object](https://developer.apple.com/documentation/roomplan/capturedroom/object) has a category, a confidence, a transform and box dimensions.
- It exports usdz in three [modes](https://developer.apple.com/documentation/roomplan/capturedroom/usdexportoptions):
  - `.parametric`: resizable primitives.
  - `.mesh`: triangles with openings cut out of the walls.
  - `.model`: furniture swapped for supplied models.
- The docs mention no photo texture, so treat the output as untextured (**unconfirmed**).

This is the privacy-friendly option. A RoomPlan room is grey boxes: walls, a door, a counter, a shelf. It has no faces, no papers and no screens. It records the door as an object with a position and width, which is exactly what alignment needs. My estimate is tens to a few hundred KB per room as glb. That figure is my own and not published.

**Object Capture** ([docs](https://developer.apple.com/documentation/realitykit/realitykit-object-capture)):

- Photographs one object from all sides and builds a textured usdz.
- On iPhone only the `.reduced` [detail](https://developer.apple.com/documentation/realitykit/photogrammetrysession/request/detail) is available: under 50k triangles, about 10 MB, 2048 px textures.
- It is meant for objects, not rooms. At most it could supply one permitted object, such as a sign or a fixture, placed in a RoomPlan shell.

A clean, small, privacy-friendly room model is therefore possible. Use the RoomPlan shell, an illustrated finish, and at most one reviewed textured element.

## 3. Pipeline to three.js

**Steps for a textured mesh scan** (commands from the [glTF Transform CLI](https://gltf-transform.dev/cli)):

```sh
# 0. Export glb from the app on the phone (or usdz, converted in Blender: File > Import > USD, Export > glTF 2.0).
# 1. Crop people, screens and papers in Blender first (see section 6). Delete, do not blur geometry.
# 2. Set the origin at the inside face of the door, +Y up, metres, door facing -Z (section 4).
npx @gltf-transform/cli weld raw.glb a.glb
npx @gltf-transform/cli simplify a.glb b.glb --ratio 0.25 --error 0.001 --lock-border
npx @gltf-transform/cli resize b.glb c.glb --width 2048 --height 2048
npx @gltf-transform/cli uastc c.glb d.glb --level 2 --rdo --zstd 18   # needs KTX-Software installed
npx @gltf-transform/cli meshopt d.glb room.glb --level medium
# or the single shortcut:
npx @gltf-transform/cli optimize raw.glb room.glb --compress meshopt --texture-compress ktx2 --texture-size 2048
```

**Loading in three.js:**

- [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) reads Draco, meshopt and KHR_texture_basisu once it is given `setMeshoptDecoder`, `setDRACOLoader` and `setKTX2Loader`.
- [KTX2Loader](https://threejs.org/docs/pages/KTX2Loader.html) needs `detectSupport(renderer)` and a transcoder path.
- The Walk ships three `^0.180.0` (`viewer/package.json`), so the decoders come from `three/examples/jsm/libs/`. Copy them into the bundle, never from a CDN.

**File budgets.** These are my estimates, not published figures. Official room sizes were not found.

| Content | Target | Notes |
| --- | --- | --- |
| RoomPlan shell, one room | under 0.5 MB | Untextured. Colours come from the illustrated palette |
| Textured mesh, one room | 2 to 6 MB | 50 to 150k triangles, one or two 2048 px KTX2 atlases. Object Capture's iPhone output is about 10 MB before this step |
| Textured mesh, small shop (two rooms and a counter) | 6 to 12 MB | Split per room if over 12 MB |
| Gaussian splat, one room | 5 to 15 MB as spz | [spz](https://github.com/nianticlabs/spz) is "around 10x smaller" than ply. At about 250 bytes a splat in ply, 500k splats is about 12 MB of spz (my arithmetic) |
| Hard limit | 25 MiB a file | [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/). Aim for 8 MiB so a phone download stays short |

**Mesh or splats:**

- [Spark](https://sparkjs.dev/) (World Labs, MIT licence) loads ply, spz, splat, ksplat and sog in three.js. Its [performance page](https://sparkjs.dev/docs/performance/) suggests 1 to 3 million splats on an iPhone and 1 to 2 million on Android.
- [GaussianSplats3D](https://github.com/mkkellogg/GaussianSplats3D) is "no longer in active development". It recommends Spark and lists sub-optimal mobile performance.
- Splats look photographic, which is worse for privacy because every book spine and poster is legible. They are hard to edit and do not collide, so the walker would pass through counters.

Recommendation: use a mesh. It edits in Blender, collides with the Walk's wall sliding, and sits alongside the illustrated Walk. Keep splats for a later, separately reviewed experiment.

## 4. Placement

The Walk measures in feet on the Medford grid: EPSG 2249 minus 763,000 E and 2,978,000 N (`medford/walk/README.md`, "The address"). Scans come out in metres, with Y up and an arbitrary origin and heading.

**Steps:**

1. **Units.** Scale by 3.28084 to get feet. Never rescale to fit a footprint. LiDAR scale is the measurement.
2. **Origin and up.** In Blender, put the origin at the floor at the centre of the inside face of the scanned door, with +Y up. RoomPlan gives the door as an object, so its transform can be read directly.
3. **Heading.** Line up the scanned door wall with the MassGIS structure outline wall that holds the real door. The Walk already loads these outlines (`buildings.near`, `structureAt`). Record the wall's bearing from the outline, not from the phone compass.
4. **Door position along the wall.** Take it from a record or an observation: a dated photo, an evidence record in `evidence/records/`, or the person who scanned. The door the Walk draws is illustration from `doorBay` and must not anchor a scan. If they differ, the Walk should draw the observed door for that structure.
5. **Floor height.** Set the interior floor to the ground at the door plus the number of steps observed, in feet. Medford's terrain is the 3DEP surface in NAVD88 feet. If the step count is unknown, say so.
6. **Write a placement record** beside the glb, for example `interior.json`: structure ID, snapshot and row, parcel LOC_ID, door wall index, door offset, bearing, floor height, scan date, app and version, and who checked the placement.

**When the scan does not match the footprint:**

- MassGIS outlines are traced from imagery and often include porches or miss setbacks.
- A difference of under about 1 ft is normal. Note it.
- Larger differences: never stretch the scan to fit and never edit the outline. Leave the mismatch unresolved in the placement record, say what would settle it (a measured exterior, a plan), and show the interior as a separate study with its own coordinate system, as MIT does. The scan does not need to coincide with the exterior box to be useful.

## 5. The door experience

How the MIT walk does it: a link button ("Enter Stata →") opens `inside.html?stop=...`. Inside, picking a separate space swaps the room in one frame. "Back to Mass Ave" returns. There is no fade and no portal, and only one room is held in memory.

Proposed for Medford, in the same spirit:

1. **Detect.** Use what the Walk already has: a tap on a structure opens its card (`ui.mjs` inspector, the `pick` event). When an `interior.json` exists for that `STRUCT_ID`, the card shows **Go inside →**. A proximity hint is optional: when the walker is within about 10 ft of the recorded door and facing it, show a notice. Do not enter automatically, because a mistaken auto-entry on a phone is jarring.
2. **Load lazily.** Fetch nothing until the button is pressed. Then fetch `interior/<STRUCT_ID>/room.glb` with the meshopt and KTX2 decoders. Show the existing load cover with the room's title and its "illustration from a scan" label while it loads.
3. **Transition.** Fade to black over about 0.4 s, hide the tile groups (or stop the frame loop's street work), add the room, place the camera just inside the door facing in, then fade up. A portal or see-through door is possible later with a stencil, but costs a second render pass on phones. Start with the fade.
4. **Inside.** Collisions come from the room's walls, using the same wall sliding as outside (`viewer/roam.mjs` `createWalls`) on the room's floor outline. The header reads "Inside · <address> / Separate study". The hash gains `&in=<STRUCT_ID>` so a link reopens the room.
5. **Return.** **Back outside** fades out, disposes the room's geometry, materials and textures (as `roomFor().dispose` does in MIT), restores the walker at the door facing the street, and fades in.

Two smaller alternatives:

- A separate `medford/walk/inside.html?struct=` page, exactly the MIT pattern. It is the simplest and leaves the Walk bundle untouched, but loses the continuous feel.
- A module behind the Walk's existing interface (`createInteriors(ctx)` with `frame` and `mode` hooks). This is the cleanest in-place version. It should be a separate pull request from any scan.

Geometry mode must keep working. A scanned interior is illustration and carries `userData.illustration`, so geometry mode would offer only the placement record, not the room.

**Local proof.** `docs/medford/lidar-interiors-demo/` has a throwaway demo. It is not wired into the Walk.

- `make-room.mjs` writes a self-made stand-in room: a 6 m by 4.5 m box with a door gap, a counter and two shelves, with vertex colours and no textures. It is not a scan and not a third-party asset. The output `room.glb` is **8,084 bytes** (264 vertices, 132 triangles).
- `index.html` shows a brick box with a dark door. Clicking the door fades to black, loads `room.glb` with GLTFLoader only then, places it at the door, and fades in. **Back outside** fades, disposes the room and returns.

It was tested in a local Chromium: the door click entered the room and the button returned outside, with no console errors apart from a missing favicon. To try it, run `npm ci --prefix viewer --ignore-scripts --no-audit --no-fund`. Then serve the repository root with `python3 -m http.server 8000 --bind 127.0.0.1` and open `/docs/medford/lidar-interiors-demo/`. The committed `room.glb` is the 8,084-byte placeholder, and `make-room.mjs` regenerates it byte for byte.

## 6. Privacy and rights

An interior scan is closer to a photograph of someone's life than to a façade. The project rules (AGENTS.md: no faces, plates, private files or embedded location metadata) apply in full, plus the points below.

**Where it may be done:**

- **Suitable:** the project owner's own spaces. Public buildings (library rooms, a city hall lobby, a public museum room) only with the building authority's written permission for that room, on a date with no public present or with people kept out of the capture. A shop only with the business owner's written permission, outside opening hours.
- **Never:** other people's homes, including flats in a three-decker, even with one resident's agreement, because neighbours and other residents have not agreed. Never covert or opportunistic scans, or rooms seen through windows. No staff-only areas, back offices, toilets, changing rooms, clinics, schools while in use, or places of worship during services.

**Consent to record for each scan:** who gave permission and in what role, the exact rooms, the date, whether a cloud upload is allowed (some apps' licences allow AI training on uploads; see section 1), the licence for publishing (for example CC BY 4.0 from the person who owns the rights), and how to withdraw. Keep the signed form private and out of the repository. The public record says only "Permission recorded by the maintainer on <date>".

**Before capture:**

- Clear the room of people, papers, screens, photos, mail, medication, name badges and anything with a name or number.
- Turn screens off.
- Prefer RoomPlan's untextured shell when the room cannot be cleared.

**After capture, before anything leaves the phone:**

1. Review every view of the model. Delete geometry and texture regions that show any of the items above. Blurring a texture is not enough when the geometry keeps the shape of a face or a document.
2. Re-export only the cleaned glb. Do not publish raw exports. 3d Scanner App's raw data includes photos, and its las output can be geo-referenced ([App Store](https://apps.apple.com/us/app/id1419913995)).
3. Strip metadata:
   - Inspect `asset` and `extras` in the glb with `npx @gltf-transform/cli inspect room.glb`. Rewrite them to a fixed generator string.
   - Photos shared from iPhone include location by default unless removed ([Apple](https://support.apple.com/guide/iphone/share-photos-and-videos-iphf28f17237/ios)). For any reference photo, use `exiftool -all= -overwrite_original photo.jpg` ([ExifTool](https://exiftool.org/), which warns removal is "not guaranteed"). Then check with `exiftool -a -G1 photo.jpg`.
   - Whether glb or usdz exports from these apps embed GPS is **unconfirmed**, so check each file.
   - Scaniverse and Luma list Precise Location in their App Store privacy labels.
4. Have a second person review the cleaned model before a pull request, as the AGENTS.md rule on human review requires.

**Records and illustration stay separate:**

- The room is illustration made from a scan. It never updates the map, the building index or any record.
- The placement record (structure, row, door wall, date) is a sidecar. Only its observed facts, such as "door is on the Salem Street wall, scanned 2027-01-10", could also go into `evidence/records/` as an observation, following `evidence/README.md`.
- Furniture, finishes and contents shown inside are not records of current conditions.
- The source note says, as MIT's does, that the room is for virtual exploration only and implies no access.

## 7. Recommended pilot

- **Building.** One room the project owner controls in Medford, so the only consent is the owner's. Once that works end to end, a second pilot could be one public room, such as a library meeting room, with written permission from whoever runs it. I have not checked any specific building's policy.
- **App.** Three paths, all on device:
  - Modelar's textured GLB mesh, with the settings in [Capture settings](#capture-settings-that-worked). This is the tested path.
  - A Scaniverse Gaussian splat (SPZ) of the same room, for comparison.
  - A RoomPlan export (usdz, `.mesh` option) where only an untextured shell is wanted, converted to glb in Blender.
  - Check free-tier export limits in the app before relying on them.
- **Pipeline.** Use the commands in section 3: Blender to crop, set the origin at the door and scale, then `gltf-transform` weld, simplify, resize, uastc and meshopt. Add a check script that fails if the file is over 8 MiB, if `extras` hold anything but the generator, or if the placement record is missing.
- **File budget.** Under 0.5 MB for the RoomPlan shell and under 6 MB for the textured room. Never near 25 MiB.
- **Code, in three separate pull requests:**
  1. A placement record format, its validator and a stand-in room (like the demo).
  2. The Walk module: the **Go inside →** button, lazy load, fade and return, illustration labels, and phone and desktop checks at the same door and camera.
  3. The cleaned scan with its source note and placement record. Keep the scan out of the code pull requests, the same rule as for building models.

**Needs approval:**

- **The project owner:** the pilot room, whether any cloud upload is allowed, the publishing licence, adding binary assets under `data/medford/`, and the Walk change.
- **The building owner or authority** (for any space beyond the owner's): written permission naming the rooms and date, permission to publish, and agreement to the review and withdrawal process.
- **A human reviewer:** the cleaned model, before the pull request.

**Unverified:**

- Which exports each app's free tier allows today.
- Whether RoomPlan apps keep any texture.
- Whether glb or usdz exports from apps other than Modelar carry location. The one Modelar GLB checked carried none.

One scan of the owner's own room has since settled the real file size. See below.

## Local tests after the research (December 27, 2026)

These ran on the owner's machine only. Nothing from them is in the repository.

- **HM3D.** The three scenes in the public HM3D example set loaded through the same door demo. `gltf-transform optimize --compress meshopt --texture-compress webp --texture-size 1024 --simplify-ratio 0.5` cut them from 45.8, 66.8 and 82.2 MB to 7.9, 10.6 and 13.5 MB. The meshes are Z up and needed a -90 degree turn. Finding a place to stand by casting rays took 5 to 15 s, so a shipped interior should store its start point. HM3D stays out of the site (see `hm3d-matterport-notes.md` on the HM3D exploration branch).
- **Modelar.** One room of the owner's home, scanned with Modelar.
  - Mesh export appears only after **Build Mesh**. It then offers GLB, OBJ, PLY, SCN, STL and USDZ, with Up Axis and Origin settings. The App Store listing does not mention GLB, so check the app itself.
  - The GLB was 34.7 MB with 19 textures at 4096 px, and had no location or app metadata.
  - Optimised, it came to 3.7 MB (2048 px WebP, half the triangles) or 6.3 MB (4096 px, all triangles).
  - The materials left metalness at the glTF default of 1 and drew black, so the loader sets metalness 0.
  - The scan has no ceiling and has stray patches, so the floor search failed. The start point is now the exported floor centre.
- **Quality.** The room looked melted on clutter, windows and thin objects, and full detail looked the same. The limit is the phone mesh, not compression. See [Why the scan looked warped](#why-the-scan-looked-warped).
- **Phone memory.** Nineteen 4096 px textures need about 1.7 GB of GPU memory uncompressed (`gltf-transform inspect` reports 89.5 MB each). Resizing to 2048 px cuts that to a quarter, and KTX2 cuts it further. Size on disk is not the limit on a phone. Texture memory is.
- **Serving.** A local `python3 -m http.server` started from an agent session stops when the session's time limit is reached. Start it in your own terminal for longer tests.

### Capture settings that worked

| Screen | Setting | Why |
| --- | --- | --- |
| Capture | LiDAR range 5.0 m, resolution High | Reaches the far walls of a room. Finer geometry |
| Capture | 4K camera feed on, JPEG 80 to 85% | Sharper texture frames, less blockiness before our compression. Not yet retested |
| Capture | Distance 0.1 m, rotation 8°, high-res snapshots off | The defaults are fine. Snapshots are stills and the model doesn't need them |
| Capture | Blend, wireframe | Display only while scanning. No effect on the model |
| Viewer | 3D Layer Settings (point size, lighting, floor grid) | Display only on the phone. No effect on exports |
| Scan | **Build Mesh** before sharing | Without it only point clouds can be exported |
| Share Mesh | **GLB**, Up Axis **+Y**, Origin **Floor Center** | three.js loads it directly. Y up. The walker can start at (0,0,0) |
| Share | Not Sketchfab, not a point cloud | Sketchfab publishes online. A 21.7 million point PLY is far too big for a browser |

Technique for the next scan: move slowly, pass over each area twice from different angles, keep 1 to 2 m from surfaces, use even light (blinds closed at dusk), and clear clutter from tables and sills.

### Why the scan looked warped

- **Geometry.** iPhone LiDAR resolves roughly centimetres. Thin, cluttered and hanging objects melt, and glass and reflections bend the windows.
- **Texture.** The app blends many video frames onto the mesh. Where the shape is slightly off, the pictures smear. A 4K feed sharpens each frame but not the shape.
- **Not compression.** The full-detail version (every triangle, 4096 px) looked the same as the reduced one.

A better mesh needs better technique. A splat would look far more real on clutter and glass, but it does not collide, edits poorly, and keeps every detail legible.

### Privacy lesson from a real room

The scan picked up a framed photograph of a person, papers and items on a table, all readable from the walk. Scans of homes pick up the occupants' lives without anyone noticing during capture. This confirms the rules in section 6: clear the room first, review every view before export, delete rather than blur, and publish nothing of a home that is not the owner's own, and even then only after a second person has reviewed it.

The plan that follows from this is the OpenSpec change `openspec/changes/medford-lidar-interiors/`.
