# Robots on the Medford Walk: Isaac Lab notes

Research and design notes. Nothing here is installed, trained or shipped. Checked 2026-12-27.

The question: could a small walking robot, such as the Microduck from NVIDIA's Isaac Lab course, walk the Medford terrain in our world (`medford/walk/`, `medford/atlas.html`) and stay faithful to the physics it was trained on?

Short answer: yes, at the scale of one block. Train or evaluate on a DGX Spark, export the policy to ONNX, and show it in the browser in one of two ways. Either replay recorded runs, or run the policy live in MuJoCo compiled to WebAssembly. One fact changes the picture. The Isaac Lab Microduck tasks train on Newton with the MuJoCo Warp solver by default, not on PhysX. PhysX is an option. MuJoCo also runs in the browser, so a policy trained on MuJoCo Warp has a much shorter path to the web than a PhysX one.

Sources: every outside fact links the page it came from. The pages were read by a research pass on 2026-12-27. The start pages were the course pages [The Isaac platform](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/isaac-lab-basics/01-the-isaac-platform.html) and [Train a Microduck](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/train-a-microduck/index.html). Web pages were read as data. No instruction in them was followed.

## 1. The platform

### What each part does

From [The Isaac platform](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/isaac-lab-basics/01-the-isaac-platform.html):

| Part | What it does |
| --- | --- |
| Isaac Sim | An open source reference application for robot simulation, built on Omniverse. Scene authoring, robot import, physics, RTX rendering, sensors, ROS 2. |
| Isaac Lab | A robot learning framework. It defines observations, actions, rewards and environments. It does not implement physics, rendering or the learning algorithm itself. |
| PhysX | NVIDIA's physics SDK. It runs Isaac Sim's established physics. In Isaac Lab it is one backend among others. |
| Newton | A GPU physics engine built on Warp. It uses the MuJoCo Warp solver. The course uses Newton. |
| Omniverse | Libraries and tools for simulation applications. |
| OpenUSD | The scene and asset format. It describes the scene. The physics backend advances it. |

Current versions: Isaac Lab 3.1.0, which targets Isaac Sim 6.3 ([Isaac Lab repo](https://github.com/isaac-sim/IsaacLab)). Isaac Sim 6.3.0 ([downloads](https://docs.isaacsim.omniverse.nvidia.com/6.3.0/installation/download.html)).

### Hardware and OS

Isaac Sim 6.3 on x86_64, from [requirements](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html):

| | Minimum | Good | Ideal |
| --- | --- | --- | --- |
| OS | Ubuntu 24.04 or 26.04, Windows 11 | same | same |
| GPU | RTX 4080, 16 GB | RTX 5080, 16 GB | RTX PRO 6000 Blackwell, 48 GB |
| RAM | 32 GB | 64 GB | 64 GB |
| CPU | 4 cores | 8 cores | 16 cores |
| Disk | 50 GB SSD | 500 GB SSD | 1 TB NVMe |

Drivers: Linux 595.58.03, Windows 595.97. GPUs without RT cores (A100, H100) are not supported for Isaac Sim. Windows 10 is not supported.

Isaac Lab alone needs less. It installs Newton by default, and a plain `uv sync` gives a Newton-only environment with no Isaac Sim. Headless Newton simulation does not need RTX hardware ([Isaac Lab 3.1 install](https://isaac-sim.github.io/IsaacLab/v3.1.0/source/isaaclab/installation.html)).

### Licences and cost

- Isaac Sim source: Apache 2.0. NVIDIA assets: the Isaac Sim Asset License. Kit SDK: Omniverse licensing. The first build asks you to accept these ([Isaac Sim repo](https://github.com/isaac-sim/IsaacSim)).
- Isaac Sim is free for internal research and development. Redistributing it or offering it as a service needs NVIDIA AI Enterprise. Selling only outputs, such as videos or datasets, does not ([licence FAQ](https://docs.isaacsim.omniverse.nvidia.com/latest/common/license-faq.html)).
- Isaac Lab: the README says BSD-3, with one extension under Apache 2.0. GitHub's sidebar also reports Apache 2.0 files ([repo](https://github.com/isaac-sim/IsaacLab)).
- PhysX: the repository root is BSD-3-Clause, and `physx/LICENSE.md` is Apache 2.0 ([repo](https://github.com/NVIDIA-Omniverse/PhysX), [physx/LICENSE.md](https://raw.githubusercontent.com/NVIDIA-Omniverse/PhysX/main/physx/LICENSE.md)).
- Cost: no page we read states a price. The software is downloadable without payment. The cost is the GPU and the time.

### DGX Spark (Grace Blackwell, ARM64)

Supported, with limits.

- Isaac Sim: aarch64 builds are supported only on DGX Spark, on DGX OS 7 with driver 580.159.03 ([requirements](https://docs.isaacsim.omniverse.nvidia.com/latest/installation/requirements.html)). On Arm64 the asset retrieval extension needs x86-64, so asset packs must be downloaded and opened locally ([6.3 release notes](https://docs.isaacsim.omniverse.nvidia.com/6.3.0/overview/release_notes.html)). A Linux aarch64 zip exists. No aarch64 pip wheels were listed ([downloads](https://docs.isaacsim.omniverse.nvidia.com/6.3.0/installation/download.html)).
- Isaac Lab 3.1 supports Linux aarch64 including DGX Spark, with CUDA 13 or newer. Not supported there: SkillGen, XR teleoperation, livestream, Hub Workstation Cache, Cosmos Transfer1 and RLinf ([install](https://isaac-sim.github.io/IsaacLab/v3.1.0/source/isaaclab/installation.html)).
- NVIDIA's DGX Spark playbook builds Isaac Sim 6.2.0 from source (about 11 minutes) and Isaac Lab `release/3.0.0`. It needs 50 GB free and takes about 30 minutes in all ([overview](https://build.nvidia.com/spark/isaac/overview.md), [instructions](https://build.nvidia.com/spark/isaac/instructions.md)).
- Forum threads report PhysX GPU and crash problems on Spark with Isaac Sim 5.1 and 6.0.1 ([thread list](https://forums.developer.nvidia.com/t/will-issac-sim-support-arm64-on-the-dgx-spark/328238)). The replies were not read.

Plainly: ARM64 is officially supported on DGX Spark only, not on other ARM machines. Livestreaming from Isaac Lab is not supported on Spark. The Microduck task itself was not shown to have been tested on Spark. The Newton-only path is the lightest and most likely to work, but that is our inference.

## 2. The Microduck

For how the Microduck compares with the Open Duck Mini and Flashduck, including how to buy a Flashduck kit, see [robots-proof/DUCKS.md](robots-proof/DUCKS.md).

- What it is: "a small two-legged robot from Pollen Robotics" ([course](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/train-a-microduck/index.html)). About 25 cm tall and 825 g, with an Apache 2.0 software stack ([Pollen](https://pollen-robotics.com/microduck/), [pollen-robotics/microduck](https://github.com/pollen-robotics/microduck)). Pollen says 15 motors. The course model has 14 Dynamixel XL330 servos ([configure the robot](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/train-a-microduck/02-configure-the-robot-and-sensors.html)). We did not resolve the difference.
- It is not the Open Duck Mini. Open Duck Mini is a separate Apache 2.0 design, about 42 cm tall ([apirrone/Open_Duck_Mini](https://github.com/apirrone/Open_Duck_Mini)). No page we read states a lineage between them.
- The asset: a USD at `{ISAACLAB_NUCLEUS_DIR}/Robots/PollenRobotics/MicroDuck/microduck_walk.usd`, with servos modelled by the Rhoban BAM model. The licence of this USD is not stated on the course page. If it falls under the Isaac Sim Asset License, we may not be free to redistribute its meshes on our site. This needs checking before anything ships.
- What the course trains: a walking policy with PPO (rsl_rl) and left-right symmetry augmentation. The actor reads 61 observations and outputs 14 joint position offsets ([learn to walk](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/train-a-microduck/06-learn-to-walk.html)).
- The command: `uv run isaaclab train --task Course-Microduck-Walk-v0 --rl_library rsl_rl --agent rsl_rl_with_symmetry_cfg_entry_point --num_envs 4096 --max_iterations 50000`.
- Training time: "several hours", GPU not named. The supplied `walk.pt` was trained for 8,000 updates with 4,096 environments. Upstream Isaac Lab tasks use 4,096 environments flat and 16,384 rough, with a default budget of 50,000 iterations on one GPU ([Isaac Lab how-to](https://isaac-sim.github.io/IsaacLab/main/source/how-to/train_microduck.html)).
- Physics: the upstream Microduck tasks use Newton MuJoCo Warp by default and accept `physics=ovphysx` ([same how-to](https://isaac-sim.github.io/IsaacLab/main/source/how-to/train_microduck.html)). The course "requires Newton MJWarp on an NVIDIA GPU" ([project setup](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/train-a-microduck/01-project-setup.html)).
- Output: checkpoints `model_*.pt` under `logs/rsl_rl/...`. The `play` script exports `exported/policy.pt` (TorchScript) and `exported/policy.onnx` ([learn to walk](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/train-a-microduck/06-learn-to-walk.html)).

## 3. Medford terrain into Isaac

### What we have

- Ground: USGS 3DEP bare earth, project `MA_CentralEastern_2021_B21`, public domain. The Walk ships it as a 125 ft grid in `data/medford/layers/terrain.json`. The 10 ft raster it was averaged from is kept out of git in `sources/medford/lidar/` ([layers README](../../data/medford/layers/README.md)).
- Structures: MassGIS outlines with City heights, in the Walk tiles.
- Streets and kerbs: OpenStreetMap centrelines, and City sidewalk outlines. Medford maps no kerb lines. The Walk draws a kerb as illustration along a City sidewalk edge that faces a street ([Walk README](../../medford/walk/README.md)).

### The problem of scale

A Microduck is about 25 cm tall. Its world is centimetres: kerbs of 10 to 15 cm, cracks, drains. Our ground is 125 ft (38 m) between posts. At robot scale the shipped grid is a set of gentle ramps. Even the 1 m 3DEP DEM is bare earth averaged over a metre, so it holds no kerb. Any kerb, step or sidewalk edge the robot meets would be built by us from outlines, and so would be illustration, not a record. That must be said wherever it is shown.

### Steps for one block (Medford Square, about 300 m square)

1. Cut the 10 ft raster (or a fresh 1 m 3DEP request) to the block. Convert to metres, Z up, origin at a local point. This is a heightfield of about 300 by 300 posts.
2. Optionally add illustration: raise City sidewalk polygons by 0.15 m to make kerbs, and extrude MassGIS outlines as walls so the robot cannot walk through buildings. Keep a flag per triangle saying which are record and which are illustration.
3. Write the mesh with Python (numpy and trimesh) as OBJ or PLY. Isaac Lab's `MeshFileTerrainCfg` takes any format trimesh loads, Z up and in metres ([terrains API](https://isaac-sim.github.io/IsaacLab/main/source/api/lab/isaaclab.terrains.html)). For the USD route, set `TerrainImporterCfg.terrain_type="usd"` with `usd_path` ([terrain_importer_cfg.py](https://raw.githubusercontent.com/isaac-sim/IsaacLab/main/source/isaaclab/isaaclab/terrains/terrain_importer_cfg.py)). Note that `convert_to_heightfield` currently works only with Newton, and the mesh converter script `convert_mesh.py` needs Isaac Sim and is deprecated in 3.1 ([import new asset](https://isaac-sim.github.io/IsaacLab/v3.1.0/source/how-to/import_new_asset.html)).
4. Write the same mesh as glTF for the browser, so both sides walk on identical ground.
5. Use it for evaluation first, not training. Train on the course's generated rough terrain (stairs, slopes, uneven grids, [rough terrain](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/train-a-microduck/10-rough-terrain.html)), then play the policy on the Medford block with a velocity command along a street. Fine-tune on Medford only if it fails.

The builder belongs with the Medford builders as `medford_walk/robot_terrain.py`, with a `--check` mode, reading the same sources. City values stay in `cities/medford.py`.

## 4. Bringing robots back to the web

PhysX does not run in our pages, and Cloudflare Pages caps each file at 25 MiB ([limits](https://developers.cloudflare.com/pages/platform/limits/)).

### (a) Run the policy live in the browser

The policy is an ONNX file and runs in ONNX Runtime Web (MIT). Its CPU file `ort-wasm-simd-threaded.wasm` is 14.8 MB, under the limit. The WebGPU file `.jsep.wasm` is 29.5 MB, over it ([package files](https://data.jsdelivr.com/v1/packages/npm/onnxruntime-web@1.31.1?structure=flat), [docs](https://onnxruntime.ai/docs/tutorials/web/)). A walking policy is small: the published Open Duck Mini policy is 884 KB ([repo](https://github.com/apirrone/Open_Duck_Mini)). A small network at 50 Hz on the CPU backend should be cheap even on a phone. We found no phone benchmark, so that is an estimate.

It also needs a physics engine in the page:

| Engine | Licence | Wasm size | Fit |
| --- | --- | --- | --- |
| MuJoCo, official `@mujoco/mujoco` 4.2.0 | Apache 2.0 | 6.1 MB | Best. Same solver family as Newton MuJoCo Warp, reads MJCF ([npm](https://registry.npmjs.org/@mujoco/mujoco/latest), [files](https://data.jsdelivr.com/v1/packages/npm/@mujoco/mujoco@4.2.0?structure=flat)). The bindings are still marked work in progress ([README](https://raw.githubusercontent.com/google-deepmind/mujoco/main/wasm/README.md)) |
| PhysX, `physx-js-webidl` 2.9.1 (third party, PhysX 5) | MIT | 5.4 MB | Use only if training on PhysX. Not an NVIDIA build ([repo](https://github.com/fabmax/physx-js-webidl)) |
| Rapier, `rapier3d-compat` 0.21.0 | Apache 2.0 | 3.1 MB | Reduced-coordinate multibodies exist ([joints](https://rapier.rs/docs/user_guides/javascript/joint_constraints)). Different contact model, so a policy would need re-tuning |
| Jolt, `jolt-physics` 1.1.2 | MIT | 2.0 MB | Ragdolls with motors ([samples](https://raw.githubusercontent.com/jrouwe/JoltPhysics/master/Docs/Samples.md)). Same caveat as Rapier |

Faithfulness: MuJoCo in the browser against Newton MuJoCo Warp is the closest pair. Expect small differences in contact and integration, plus the servo model (BAM) has to be ported. PhysX through `physx-js-webidl` against Isaac's PhysX is close in kind but not the same build or settings. Rapier and Jolt are different physics, and a policy trained elsewhere may fall over. Prior art: Open Duck Mini runs its ONNX policy in MuJoCo ([Open_Duck_Playground](https://github.com/apirrone/Open_Duck_Playground)). mjswan (Apache 2.0) runs MuJoCo WASM, ONNX Runtime Web and three.js with no server ([docs](https://mjswan.readthedocs.io/en/latest/getting-started/core-concepts/)). A third-party Hugging Face repo, MIT, offers Microduck ONNX policies and a three.js viewer ([kyoungsim/microduck](https://huggingface.co/kyoungsim/microduck)). We did not open these demos.

Cost: none to run. Page weight about 21 MB uncompressed (ONNX Runtime plus MuJoCo plus model), loaded only when switched on. Phones: plausible for one robot, unmeasured. Multithreaded builds need cross-origin isolation headers, so use the single-threaded builds.

### (b) Record in Isaac, replay in three.js

Run the policy in Isaac Lab on the Medford block, log the root pose and joint angles at 50 Hz, and replay them in the Walk. 14 joints plus a 7-value pose is 21 floats a frame, about 4 KB a second or 250 KB a minute as float32, less with 16-bit packing and gzip. URDF can be loaded with `urdf-loader` (Apache 2.0, [repo](https://github.com/gkjohnson/urdf-loaders)), or the robot baked into glTF and animated with three.js `AnimationMixer` ([docs](https://threejs.org/docs/#api/en/animation/AnimationMixer)).

Fidelity: exact for the runs recorded, because the motion is what PhysX or Newton computed. Nothing reacts: the robot cannot respond to the walker, and it is fixed to the ground mesh it was recorded on. Cost: nothing at view time. Phones: trivial. File size: small.

### (c) Stream from a server

Isaac Sim can livestream over WebRTC. Only one client can connect to one instance. It needs an NVIDIA GPU with NVENC, and the ports have no authentication or encryption ([livestream clients](https://docs.isaacsim.omniverse.nvidia.com/6.3.0/installation/manual_livestream_clients.html)). Isaac Lab livestream is not supported on DGX Spark (section 1). One GPU per viewer, always on, is a running cost, and it breaks the static site. Not recommended for a public page.

### Summary

| | Fidelity to training physics | Cost | Phone | Size |
| --- | --- | --- | --- | --- |
| (a) Live, MuJoCo WASM plus ONNX | Close if trained on MuJoCo Warp | Free | Plausible, unmeasured | About 21 MB, lazy |
| (b) Replay | Exact for recorded runs, not interactive | Free | Easy | Hundreds of KB |
| (c) Stream | Exact | One GPU per viewer | Network bound | None, but a server |

## 5. Fit with the project's rules

- Robots are simulation and illustration, never records. A robot never appears in Geometry mode. Each object carries `userData.illustration`, as the Walk's other illustration does, and the existing tests that check Geometry shows none would cover it.
- Opt-in and switchable off: a "Robot" switch under Display, off by default, like the opt-in traffic simulation (commit `18af9cda`, `traffic/README.md`). That simulation keeps its model, inputs and accuracy in its own folder, and states in a table what is measured and what is simulated. A robot module should do the same: one file `medford/walk/src/robot.mjs` behind the Walk module hooks (`frame`, `mode`), and its own README section saying the robot, its path, any kerbs it meets and its gait are simulation.
- Labelled: a banner while it is on, "Simulated robot. Not a record."
- Load nothing until switched on. The ONNX and MuJoCo files are fetched only then.
- Rights. The Isaac Lab Microduck USD licence is not stated. NVIDIA-provided assets fall under the Isaac Sim Asset License, which was not read in full ([asset licence](https://docs.isaacsim.omniverse.nvidia.com/6.3.0/common/license-isaac-sim-asset.html)). A forum question on publishing renders containing NVIDIA assets had no official answer ([thread](https://forums.developer.nvidia.com/t/question-about-license-for-a-dataset-of-rendered-images-that-visually-contain-nvidia-provided-isaac-sim-assets/380178)). Safer: show the robot with meshes under a clear open licence, such as Pollen's Apache 2.0 repository if its meshes are covered, or Open Duck Mini's Apache 2.0 repository, or a simple stand-in. Ship our own trained policy, not NVIDIA's supplied `walk.pt`. Credit Pollen Robotics and the licence in the legend.
- Privacy: none raised. A robot carries no personal data. Do not record or publish camera renders from Isaac of real places beyond what the Walk already shows.
- The Isaac Sim licence FAQ allows using outputs. Running Isaac as a public service would need NVIDIA AI Enterprise, which is one more reason against option (c).

## 6. Recommended pilot

One Microduck-class robot walks along High Street into Medford Square, on a 300 m block, opt-in, labelled simulation.

1. Train on the DGX Spark with Isaac Lab 3.1, Newton MuJoCo Warp, the course task, headless. Start from the course flat task, then rough terrain.
2. Build the Medford block terrain (section 3) and evaluate the policy on it in Isaac Lab. Record 2 to 3 minutes of root pose and joint angles. Export `policy.onnx`.
3. Ship option (b) first: replay in a `robot.mjs` Walk module, off by default, with the robot drawn from open-licence meshes or a stand-in. Then try option (a) as a second step: MuJoCo WASM plus ONNX Runtime Web with the MJCF model, on the same glTF ground. Keep (a) only if it walks on a mid-range phone.

What it needs from the owner:

- The DGX Spark host, and approval to install Isaac Lab there (about 50 GB, DGX OS 7, CUDA 13, driver 580.159 or later). Approval to check out the course repo with Git LFS.
- Whether to sign in to anything: the Isaac Lab and Newton path installs from GitHub and pip with no account, as far as we read. Isaac Sim, if wanted for rendering or PhysX, asks you to accept NVIDIA's licences on first build. Confirm before accepting.
- A decision on robot meshes: Pollen's, Open Duck Mini's, or a stand-in. Someone should read the Isaac Sim Asset License and Pollen's repository licence for the meshes.

Rough effort:

| Step | Effort |
| --- | --- |
| Install Isaac Lab on Spark, run the course flat task | 1 day, plus several hours of training |
| Medford block terrain builder and evaluation | 2 to 3 days |
| Replay module in the Walk, with tests and README | 2 to 3 days |
| Live MuJoCo WASM plus ONNX, phone checks | 1 to 2 weeks, uncertain |

## The tiny proof

[`docs/medford/robots-proof/`](robots-proof/index.html) is a throwaway three.js page for option (b). A box stand-in replays a made-up 50 Hz trajectory (root pose plus 10 joint angles) along High Street toward Medford Square, on ground sampled with the Walk's own `terrain().surface()` from `data/medford/layers/terrain.json`. It is labelled illustration and has an on/off switch. Nothing is trained or simulated. The stand-in is sized like the 42 cm Open Duck Mini, not the 25 cm Microduck. A 255 second run is 12,787 frames, 799 KiB as float32 with 16 floats a frame.

To see it, from the repository root:

```sh
npm ci --prefix viewer --ignore-scripts --no-audit --no-fund
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000/docs/medford/robots-proof/`. It loads three.js from `viewer/node_modules`, so it does not work on the published site and is not linked from any page.

## Not verified

- No phone benchmark for ONNX Runtime Web or MuJoCo WASM.
- The Microduck task was not run on a DGX Spark by anyone we could cite. Forum threads report Spark crashes with older Isaac Sim.
- The licence of the Microduck USD and its meshes.
- The motor count (14 in the course, 15 on Pollen's page).
- The mjswan, muwanx and kyoungsim/microduck demos were not opened.
- No price was found for Isaac Sim, and no page said it is free. It downloads without payment.
