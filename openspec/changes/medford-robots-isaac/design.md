# Design

Source: `docs/medford/robots-isaac-notes.md` (research pass, 2026-12-27). Every outside fact there links the page it came from.

## Context

- Isaac Lab defines environments, observations and rewards; it does not implement physics. Its physics backends are Newton (MuJoCo Warp solver, the default for the Microduck tasks) and PhysX.
- The Microduck is a 25 cm, two-legged robot from Pollen Robotics. The course trains a walking policy with PPO (rsl_rl), 4,096 environments, for "several hours", and its `play` script exports `policy.pt` and `policy.onnx`.
- DGX Spark is the only ARM64 machine Isaac Sim and Isaac Lab 3.1 support (DGX OS 7, CUDA 13). Isaac Lab livestream is not supported there, and forum threads report crashes with older Isaac Sim on Spark. Nobody we could cite has run the Microduck task on a Spark.
- The Walk renders in three.js in feet on the Medford grid. Its ground is a 125 ft grid from USGS 3DEP bare earth. The 10 ft raster it came from is kept out of git.
- Upstream's opt-in traffic simulation (commit `18af9cda`) is the model for how simulation lives beside records: its own folder, a table of what is measured and what is simulated, off by default.

## Goals and non-goals

Goals: one robot, one block, honest about what is simulation; physics faithful to training; a static site with nothing loaded until the visitor asks.

Non-goals: many robots, interaction with traffic or walkers, citywide ground at robot scale, a server.

## Decisions

1. **Train on Newton MuJoCo Warp, not PhysX.** It is the course default and pairs with MuJoCo in the browser, the closest browser match to the training physics. PhysX stays possible through `physics=ovphysx` but would pair only with a third-party PhysX WebAssembly build. Alternative considered: PhysX for both, rejected for the weaker browser match.
2. **Run Isaac Lab Newton-only on the DGX Spark, headless.** It needs no RTX rendering and no Isaac Sim, which is the lightest path on ARM64. If it fails on the Spark, stop and report; do not move training to a paid cloud GPU without the owner's yes.
3. **Train on the course's generated terrain; evaluate on Medford.** Fine-tune on the Medford block only if the policy falls there.
4. **Ground for robots is one block, built from the 10 ft raster, in metres.** About 300 by 300 posts around Medford Square. Kerbs (0.15 m raised City sidewalk polygons) and building walls (extruded MassGIS outlines) are optional illustration. Each triangle carries a record or illustration flag. The builder writes the same mesh for Isaac (OBJ or PLY, Z up, metres) and the browser (glTF), and its check compares them.
5. **Replay before live.** Recorded runs are exact to the physics that produced them, tiny, and cheap on phones. The live step (MuJoCo WebAssembly about 6 MB, ONNX Runtime Web single-threaded about 15 MB, the model under 1 MB) is tried second and kept only if it walks on a mid-range phone. Single-threaded builds avoid the cross-origin isolation headers a static site cannot easily set.
6. **Robot meshes need a clear open licence.** The Isaac Lab Microduck USD's licence is not stated and may fall under the Isaac Sim Asset License. Use Pollen's Apache 2.0 meshes if their licence covers them, Open Duck Mini's Apache 2.0 meshes, or a stand-in. Ship our own trained policy, never NVIDIA's supplied checkpoint. Credit Pollen Robotics and the licence in the legend.
7. **The robot is simulation, never a record.** Off by default under Display, a banner "Simulated robot. Not a record." while on, every object flagged as illustration so Geometry mode shows none, and its own README section with a measured-versus-simulated table.

## Risks

- Isaac Lab may not run the Microduck task on the Spark. Mitigation: the gate task proves the flat course task runs before any Medford work.
- Browser MuJoCo bindings are marked work in progress, and the servo model must be ported. Mitigation: replay ships first and does not depend on them.
- Kerbs and walls are built by us. Mitigation: per-triangle flags and the banner say so.
- Phone performance of the live step is unmeasured. Mitigation: a phone check is a task with a stop rule.

## Open questions for the owner

- The DGX Spark host name and approval to install Isaac Lab (about 50 GB).
- Which robot meshes: Pollen's, Open Duck Mini's, or a stand-in.
- Whether to accept Isaac Sim's licences at all (only needed for PhysX or rendering).
