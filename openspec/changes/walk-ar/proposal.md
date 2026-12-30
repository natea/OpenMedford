# Proposal

## Why

The Walk shows Medford on a screen. A resident standing on Forest Street has no way to hold the same record up against the real street, or to put a block on a table at a meeting. inCitu's guide "3D tools for AR Cities" (updated October 2024, read from the owner's copy on 2026-12-30) describes what an AR-ready city model needs and where non-modelers get models. Most of it matches what this repo already makes: `layers/scene.py` writes GLB cells in metres, and `building-models/build.py` writes one GLB per building.

This change turns the guide into a short list of ways AR could enter the record, picks the cheapest first, and gates the rest on the owner.

## What the guide says

- **Model rules (page 2).** Accepted formats are GLB, DAE, USDZ, OBJ, FBX and IFC. Files stay under 25 MB. Models load at 1:1 scale. Polygon count stays low. Interiors are removed, and so are terrain, cars, people and trees.
- **Procedural generators (page 3).** Esri CityEngine and iClone Building Gen.
- **Street design (page 4).** Streetmix for 2D cross-sections and 3DStreet to turn them into 3D.
- **Scanning (page 4).** Polycam on a phone.
- **AI generation (page 4).** Genie by Luma Labs, from text prompts.
- **Marketplaces (pages 5 and 6).** 3D Warehouse, CGTrader, Blender Market, Polyhaven (CC0) and Fab.

## What Changes

Six ways to bring AR in, in the order proposed. Each is a separate stage with its own owner gate.

1. **AR-ready export (first).** An AR profile for the existing scene and building exports that follows the guide's model rules: buildings only, true metres, a hard 25 MB limit, a GLB and a USDZ of the same geometry. Each package carries the snapshot, footprint rows, source dates and checksums that the scene index already records. The files open in a phone's built-in AR viewer and can be uploaded by hand to a tool such as inCituAR. Nothing is uploaded by the build.
2. **Block on a table.** A "View in AR" link on a Walk place and on a packed building model. It opens the AR package for that block at a stated reduced scale, so a block fits on a meeting table. This needs no location and no compass.
3. **On the street, at full size.** An AR mode that overlays the record on the camera view where the visitor stands: outlines, recorded heights and landmark names. Phone location is too coarse to line up a building by itself, so the visitor aligns the overlay by hand to a corner they can see, and the view says it is approximate. Camera frames and location stay on the phone.
4. **Scenarios in place.** Illustrations and alternate scenarios shown in AR at full size on their parcel: a zoning illustration from `medford-zoning-one-block`, or a street cross-section authored in Streetmix and 3DStreet. Each is labelled as a scenario in the AR view itself, with its author and date, and is never mixed into the factual layer. This stage waits on a scenario existing.
5. **Scanned objects.** Polycam scans of public street objects (a bench, a sign, a storefront detail) accepted as illustration assets, with capture date, place, credit and license. Faces, plates and embedded location metadata are removed before a scan enters the repo. A scan is evidence only when it goes through `evidence/records` as an authorized photograph would.
6. **Outside models as props.** Free models from Polyhaven (CC0) or Fab for street furniture, each with its license and source recorded and each held to a size budget.

Not adopted:

- **CityEngine and Building Gen.** Both are paid products, and the Walk already draws every structure from MassGIS outlines and recorded heights. A generated building would be less true than the one already drawn.
- **CGTrader and Blender Market.** Mostly paid. AGENTS.md rules out extra paid services without permission.
- **Genie and other text-to-3D output as buildings or evidence.** AGENTS.md forbids generated imagery as evidence. A generated prop could be allowed later only as labelled illustration, and this change does not ask for it.
- **3D Warehouse.** Deferred until its license terms are read for redistribution in an open repo.

## First example

One Medford block, chosen by the owner, exported as an AR package and opened on one iPhone and one Android phone at table scale. The package's measured file size, triangle count and height of one named structure are recorded from the build, not estimated here. `cities/medford.py` sets no `scene_lot` today, so the first task is choosing that parcel.

## Capabilities

### New Capabilities

- `ar-model-export`: AR-ready model packages for a block or a building, with format, scale, size limit, content rules and source identity.
- `ar-viewing`: how a visitor opens the record in AR, at table scale and on the street, including alignment, labels, privacy and fallback.
- `ar-asset-intake`: rules for models that come from outside the public records (scans, downloaded props, scenarios), covering license, privacy, size and labelling.

### Modified Capabilities

None.

## Impact

- `layers/scene.py` and `viewer/check-city.mjs`: an AR profile and its checks. Cambridge outputs stay byte-identical; the profile writes to its own directory.
- `building-models/pack.py`: an AR companion file beside `model.glb`.
- `cities/medford.py`: a `scene_lot` for Medford.
- `medford/walk/src`: a "View in AR" link (stage 2) and an AR mode (stage 3), with tests in `medford/walk/walk.test.mjs` and a rebuilt `medford/walk/app.js`.
- A new asset register for outside models, beside the existing source register.
- Legend and Sources gain an AR line that says what is record and what is illustration.
- No new paid services. No account, upload or message to inCitu or any other service without the owner's approval.
