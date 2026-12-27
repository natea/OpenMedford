# Proposal

## Why

The owner wants a small walking robot, such as the Microduck from NVIDIA's Isaac Lab course, to walk the Medford terrain in the Walk, moving as the physics it was trained on says it should. A research pass (`docs/medford/robots-isaac-notes.md`, checked 2026-12-27) found this practical at the scale of one block. Nothing has been installed, trained or shipped yet. The DGX Spark has not been touched.

Two facts shape the plan. First, the Isaac Lab Microduck tasks train on Newton with the MuJoCo Warp solver by default, with PhysX as an option, and MuJoCo also runs in the browser. Second, the Walk's shipped ground is a 125 ft grid, which is far too coarse for a 25 cm robot, so a finer block of ground is needed, and any kerb the robot meets is built by us and is illustration.

## What Changes

- A gate first: the owner names the DGX Spark host and approves installing Isaac Lab there, and someone reads the licences of the robot model and meshes. Nothing else starts without both.
- Train the course walking policy headless on the DGX Spark with Isaac Lab 3.1 and Newton, and export `policy.onnx`.
- Build one Medford Square block of ground for robots from the 10 ft USGS 3DEP raster (or a 1 m request), with optional kerbs and walls built from City sidewalk and MassGIS outlines, each triangle flagged record or illustration. The same mesh is written for Isaac and for the browser.
- Evaluate the policy on that block in Isaac Lab and record 2 to 3 minutes of root pose and joint angles.
- Ship replay first: an opt-in, labelled robot module in the Medford Walk that replays the recorded run. Off by default, never shown in Geometry mode, loads nothing until switched on.
- Then, as a separate step that stays only if it walks on a mid-range phone, try running the policy live in the browser with MuJoCo compiled to WebAssembly and ONNX Runtime Web.

Out of scope: livestreaming Isaac to visitors, any public server, robots in Cambridge, robots as records, NVIDIA's supplied `walk.pt` checkpoint on the site, camera renders of real places from Isaac, and any push or publish.

## Capabilities

### New Capabilities

- `robot-simulation`: an opt-in, clearly labelled simulated robot that walks a Medford block in the Walk, replaying runs recorded from a policy trained in Isaac Lab, kept apart from every record.

### Modified Capabilities

None. The project has no archived specs yet.

## Impact

- **Compute.** Training and evaluation run on the owner's DGX Spark (about 50 GB disk, DGX OS 7, CUDA 13). No paid service. No account is needed for the Isaac Lab and Newton path as far as the notes read; Isaac Sim licences are accepted only with the owner's yes.
- **New code.** A ground builder for robots with a `--check` mode beside the Medford builders, reading the same sources; City values stay in `cities/medford.py`. A robot module for the Medford Walk behind the existing module hooks, with tests. Training configuration and the export script, kept outside the site.
- **New data.** The block ground mesh (glTF for the browser, OBJ or PLY for Isaac), the recorded run (packed float32, a few hundred KB), and the policy file if the live step is kept. Every file stays under the 25 MiB Cloudflare Pages limit.
- **Raw files.** The 10 ft raster stays in git-ignored `sources/medford/lidar/`. Isaac logs and checkpoints stay on the DGX Spark, outside the repository.
- **Viewer.** A Robot switch under Display in the Medford Walk, a banner while it is on, and a legend credit.
- **Cambridge.** Untouched. Cambridge outputs stay byte-identical.
