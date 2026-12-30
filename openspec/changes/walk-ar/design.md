# Design

## Context

See proposal.md for motivation and the reading of the inCitu guide. What exists today:

- `layers/scene.py` exports 256 m cells as GLB plus a JSON companion and an `index.json` with checksums and source dates. Geometry is in metres, Y up, flat ground. It takes `--city`, but only `cities/cambridge.py` sets `scene_lot`.
- `building-models/build.py` writes `model.glb` for one building; `pack.py` bundles it with `record.json` and an offline viewer.
- The Medford Walk (`medford/walk/src`) is a Three.js 0.180 app. `here.mjs` already asks for location once, projects it to Medford feet in the browser and sends nothing.
- No file in the repo mentions WebXR or USDZ.

Constraints: Cambridge outputs stay byte-identical. No paid services. No upload or outside message without the owner. Nothing invented: sizes and counts in docs come from a build.

## Goals / Non-Goals

**Goals:**

- Reuse the existing exporters; AR is a profile, not a second pipeline.
- Ship value in stage 1 with no viewer code at all.
- Keep record and illustration distinguishable inside the AR view.

**Non-Goals:**

- A native app.
- Centimetre-accurate geolocated AR, visual positioning services or cloud anchors.
- Hosting on, or integrating with, inCituAR. The package is only made compatible with its published model rules.
- Textured or photographic facades in AR packages.

## Decisions

**1. AR profile on the existing scene export, written to its own directory.**
A flag on `layers.scene` selects buildings only and applies the size limit. Alternative: a new exporter. Rejected, because the index, checksums and source rows are already correct there and a second exporter would drift. Writing to a separate output directory keeps the Cambridge fixture untouched.

**2. USDZ is produced from the GLB, not authored separately.**
iOS Quick Look takes USDZ and Android Scene Viewer takes GLB (to be confirmed on devices in task 2.4). The GLB is the source and the USDZ is derived, so the two cannot disagree. Two candidate converters: Three.js `USDZExporter` run under Node at build time, or the `usd-core` Python package. Task 2.1 is a spike that picks one by trying both on the sample block. Preference is Three.js, since it is already a pinned dependency and adds nothing to `requirements.txt`. Alternative: convert in the browser on demand. Rejected, because the file could then not be checksummed in the index.

**3. Table view uses the phone's own AR viewer.**
A plain link to the USDZ (iOS) or a Scene Viewer intent for the GLB (Android), chosen by feature detection. Alternative: bundle Google's `<model-viewer>` component. Deferred: it is a new dependency and the plain link covers the need. Table scale is applied by a scaled copy of the package, with the scale recorded in the index, because Quick Look opens files at authored size.

**4. On-street mode uses WebXR `immersive-ar` where the browser has it, and is absent elsewhere.**
Three.js supports WebXR sessions, so the Walk's renderer can be reused. Safari on iPhone is assumed not to offer `immersive-ar`; task 4.1 checks this on a device before any code is written. If it does not, iPhone visitors get the table view only and the page says so. Alternative: a camera-feed-plus-compass overlay that works everywhere. Rejected for now: without tracking it drifts badly and would invite people to trust a wrong placement.

**5. Alignment is manual and two-point.**
Location gives a start within several metres; heading from the compass is unreliable near buildings. The visitor taps a real building corner on the ground and its matching corner on the overlay, twice, which fixes position and rotation. Alternative: trust GPS and compass. Rejected, since an outline several metres off looks like a claim about where a building is.

**6. The on-street overlay draws outlines and labels, not solid buildings.**
The real building is already in view. Wireframe outlines at recorded height plus a label carry the record without covering the street. Solid volumes are used only for scenarios (stage 4), where there is nothing real to see.

**7. One asset register, checked by `check_project.py`.**
Outside models go in a single CSV with source, license, date, checksum, size and triangle count, next to the existing source register. The check fails on any model file not listed. Alternative: per-asset sidecar files. Rejected: harder to review rights in one pass.

**8. Scans stay out of git until cleared.**
Raw scans are worked on outside the repo. Only a cleared, decimated GLB is committed. This matches the owner's standing rule that home scans never enter git; private interiors are refused outright by the spec.

## Risks / Trade-offs

- [A misaligned overlay is read as fact] → manual alignment, a permanent "approximate" notice, outlines instead of solids.
- [USDZ conversion loses or rescales geometry] → the check compares bounds and building count between GLB and USDZ.
- [A dense block exceeds 25 MB] → the build fails with the measured size; the requested area is made smaller. No silent decimation of record geometry.
- [iPhone has no on-street mode] → stated in the UI; table view still works.
- [Flat ground in the export, sloped street in reality] → on-street overlay is aligned at the visitor's feet and labelled approximate; terrain is not added in this change.
- [License of a downloaded prop changes or was misread] → license text and date checked are in the register; a human reviews rights before merge, as AGENTS.md requires.
- [Scenario mistaken for an approved project] → the scenario label, author and date are in the AR view itself, not only on the page that links to it.

## Migration Plan

Each stage is additive and sits behind its own link or flag. Rollback is removing the link; packages are generated files and can be deleted. Stages 3 to 6 start only on the owner's approval after the stage before is reviewed.

## Open Questions

- Which reduced scale reads best on a table. Decided by trying two or three on the sample block in task 3.2.
- Per-asset size budget for props. Set after the first package's measured size shows how much room is left under 25 MB.
