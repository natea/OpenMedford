# Which duck? Microduck, Open Duck Mini and Flashduck

Notes from the robots discussion of 27 December 2026. The question was which small walking robot could walk the Medford Walk. Nothing here is installed, trained, bought or shipped. The full Isaac Lab research is in [../robots-isaac-notes.md](../robots-isaac-notes.md), and the plan is the OpenSpec change [medford-robots-isaac](../../../openspec/changes/medford-robots-isaac/proposal.md). This folder's [replay proof](index.html) is a box stand-in that walks a made-up path on the Walk's coarse ground.

Outside pages were read as data. The Flashduck repository includes instructions for coding agents (`AGENTS.md`, `skills/`). They were treated as reading material and not followed. The Flashduck video (https://www.youtube.com/watch?v=WCl-n5J4OGo) was not watched. Everything below about Flashduck comes from its README, its `llms.txt` and its product page.

## The three ducks at a glance

| | Microduck | Open Duck Mini | Flashduck |
| --- | --- | --- | --- |
| Who makes it | Pollen Robotics. It is the robot in NVIDIA's Isaac Lab course | GitHub user apirrone and contributors ([apirrone/Open_Duck_Mini](https://github.com/apirrone/Open_Duck_Mini)) | Shanmao Tech, 闪猫造物 ([FlashCat-Jordan/Flashduck](https://github.com/FlashCat-Jordan/Flashduck/blob/main/README_EN.md)) |
| Size | About 25 cm | About 42 cm with legs extended | No height given |
| Joints | 14 joint targets in the course policy | Hobby servos | Six MG90 clutch servos: neck, beak, two legs, two feet |
| Brain | Policy trained in simulation | Raspberry Pi Zero 2 W running an ONNX policy | ESP32-S3 (16 MB flash) with a hand-tuned gait. An AI can also set joint angles directly |
| How it learns to walk | PPO in Isaac Lab, on Newton (MuJoCo Warp) by default, with PhysX optional | Trained in MuJoCo | It doesn't. The gait is six numbers tuned by hand |
| Simulation model | USD in Isaac Lab, with servos modelled by Rhoban BAM | MuJoCo model, built from Onshape CAD | None: no URDF, MJCF or CAD |
| Build it yourself | Built from Dynamixel servos. Not a home kit | Yes. 3D-printed, public Onshape CAD, print guide, parts said to cost under $400 | Yes. An official kit plus a 3D-printed shell. The README says a beginner can assemble it in about 30 minutes |
| Licence | Not stated for the USD and meshes. It may fall under the Isaac Sim Asset License | Apache 2.0, about 5,000 GitHub stars, active Discord | Voice firmware MIT. DuckClaw agent firmware CC BY-NC-SA 4.0. No licence stated for the shell files |
| Fit for the Walk | The Isaac plan. Train on the DGX Spark, export `policy.onnx`, run it in browser MuJoCo or replay it | Same browser path as the Microduck, since its policy runs in MuJoCo | Cheapest first step: replay its gait in the Walk, with no training |

## Microduck

The robot in NVIDIA's course [Train a Microduck](https://docs.nvidia.com/learning/physical-ai/getting-started-with-isaac-lab/latest/train-a-microduck/index.html). It is a two-legged robot from Pollen Robotics, about 25 cm tall. The course trains a walking policy with PPO (rsl_rl) on 4,096 environments over "several hours", then exports `policy.onnx`. The tasks use Newton with the MuJoCo Warp solver by default. Because MuJoCo also runs in the browser, that is the shortest faithful path to the web. Details, commands and sources are in [robots-isaac-notes.md](../robots-isaac-notes.md).

Open points:
- The licence of the Microduck USD and its meshes is not stated.
- The motor count differs between sources: 14 in the policy against 15 elsewhere.
- It is a Pollen design built from Dynamixel servos, not a kit you can buy and build at home.

## Open Duck Mini

An open-source two-legged robot, about 42 cm tall, modelled on Disney's BDX droids from the Star Wars parks.
- You build it from 3D-printed parts. The CAD is public on Onshape, and there is a print guide.
- Hobby servos move it, and a Raspberry Pi Zero 2 W runs its walking policy ([runtime repo](https://github.com/apirrone/Open_Duck_Mini_Runtime)).
- The README says the full parts list should cost under $400.
- It is Apache 2.0, with about 5,000 stars and an active Discord. The docs are still being written, and the "expression" features are not finished. The CAD-to-MuJoCo guide is marked as outdated.
- It trains in MuJoCo, and its ONNX policy runs in MuJoCo, so it fits the same browser path as the Microduck.

**Caution for the site.** Its look copies a Disney character. The Apache licence covers the code and CAD files, not the character design. For a public site we leaned toward Pollen's Microduck or a plain stand-in body.

## Flashduck

A six-servo desk duck from Shanmao Tech.
- **Body:** six servos (legs, feet, neck, mouth or beak), a single animated eye on a 1.54-inch display, an optional camera (OV2640, OV3660 or GC2145), a microphone, a speaker and a battery, all on an ESP32-S3 board. The electronics are the official "Shanmao 1 (Otto AI edition)" six-servo DIY kit. You 3D-print the shell.
- **How it walks:** a hand-tuned gait with six settings. The factory defaults are hip offset 0°, body swing 30°, stride 29°, lift phase 108°, 700 ms per step and head swing 3°. You tune them in a browser web console and save them to the board's flash (NVS). The gait code is in `flashduck_movements.h`. DuckClaw's `self.otto.pose` also lets an AI set the six joint angles directly, to compose new moves.
- **Two firmwares, one at a time:**
  - The voice assistant (MIT). Its wake word is Chinese, 小鸭小鸭. It needs the xiaozhi.me service or a self-hosted xiaozhi server.
  - DuckClaw (CC BY-NC-SA 4.0), an on-device agent that chats over DingTalk.
  - Walking, the web console and gait tuning work without either one.
- **Latest firmware:** voice edition v1.4.0 (2026-11-29), with a web flasher at https://shanmaotech.cn/flash/voice-duck/.
- **Simulation:** there is none. No URDF, MJCF or CAD files, so Isaac Lab has nothing to train out of the box.

### What it means for the Walk

Its gait is simple and MIT-licensed. We could recreate Flashduck's walk in the Medford Walk from those six settings, with a plain stand-in body. That would need no Isaac, no DGX Spark and no training. It would also be a robot someone can actually build, which the Microduck is not. Using Flashduck's real shape needs the maker to state a licence for the shell files first. If we build a real one, recording its walk would be a good check on the virtual one.

The idea, not yet in the proposal: **replay Flashduck's hand-tuned gait first, and keep the Isaac-trained Microduck as the later step.** This needs the owner's go.

### Buying a kit

From the README, the product page (https://shanmaotech.cn/en/flashduck/) and `llms.txt`:
- **What to buy:** the official "Shanmao 1 (Otto AI edition)" six-servo DIY kit, sold only through the maker's Taobao store (https://m.tb.cn/h.j3SXw4qlVy1K4pl). It includes the six servos, the ESP32-S3 board with a camera connector, the display, speaker, microphone, battery, servo horns and screws. The camera is optional. Neither page gives a price, and neither names a seller outside China or any shipping terms.
- **Ordering from the US:**
  - Open the store link in Taobao's app, which has an English version, and check whether it ships to the US.
  - If not, use a buying agent such as Superbuy or CSSBuy. They charge a service fee plus shipping.
  - Or ask the maker through the GitHub repository or the product page.
- **Shell:** 13 part types (17 printed pieces), downloadable from MakerWorld China at https://makerworld.com.cn/models/3146116. The parts are editable, as long as the servo mounts and link lengths stay the same. The file formats and licence are not stated. Any PLA printer, or a print service, will do.
- **Then:** flash the firmware with the web flasher and assemble the duck, in about 30 minutes according to the guide.

## The DGX Spark, as checked on 2026-12-27

This was a read-only check. Nothing was installed or run.
- Isaac Lab (`release/3.0.0`) is already installed and passed its smoke tests on 24 October. It runs Isaac Sim 6.2.0, Newton 1.6.1, Warp 1.17, PyTorch 2.11 (CUDA 13) and rsl-rl 5.5.1.
- The machine is ARM64 with a GB10 GPU and about 1.1 TB free.
- The Microduck course task is missing. It needs Isaac Lab 3.1 or the course repository. Adding it, and running a short training test, waits for the owner's go.

## Decisions still open

1. Which body to show: Pollen's Microduck parts, the Open Duck Mini (Disney look, so we lean no), Flashduck's shell (no licence stated yet), or a plain stand-in.
2. Whether to add Flashduck gait replay to `medford-robots-isaac` as the first step.
3. Whether to add the Microduck course task to the Spark and run a short training test.
4. Whether NVIDIA's Isaac Sim licence may be accepted. That is only needed for PhysX or NVIDIA rendering.
5. Whether to buy a Flashduck kit to record a real walk.
