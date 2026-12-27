# Tasks

## 1. Gate

- [ ] 1.1 Owner names the DGX Spark host and approves installing Isaac Lab 3.1 there (about 50 GB, DGX OS 7, CUDA 13); leave unticked until the owner answers
- [ ] 1.2 Read the licences of the Isaac Lab Microduck USD and meshes, Pollen's microduck repository and Open Duck Mini, and record in `docs/medford/robots-isaac-notes.md` which meshes may be shown on a public site; verify each claim has a URL and a check date
- [ ] 1.3 Review gate: owner picks the robot meshes (Pollen, Open Duck Mini or stand-in) and says whether Isaac Sim licences may be accepted; leave unticked until the owner answers

## 2. Training on the DGX Spark

- [ ] 2.1 Install Isaac Lab 3.1 Newton-only, headless, on the DGX Spark, outside the repository; verify `uv run isaaclab train --task Course-Microduck-Walk-v0` starts and logs its first iterations
- [ ] 2.2 Train the flat course task, then rough terrain; verify reward curves and a short evaluation video stay on the Spark and nothing is committed
- [ ] 2.3 Export `policy.onnx` with the course `play` script; verify its size and that it runs one step in ONNX Runtime on the Spark

## 3. Ground for robots

- [ ] 3.1 Write the block ground builder with a `--check` mode, reading the 10 ft 3DEP raster and City and MassGIS outlines for Medford Square, values in `cities/medford.py`; verify it writes OBJ or PLY and glTF from the same triangles and the check compares them
- [ ] 3.2 Flag each triangle record or illustration (kerbs and walls are illustration); verify the check fails on an unflagged triangle
- [ ] 3.3 Evaluate the policy on the block in Isaac Lab along High Street into Medford Square; record 2 to 3 minutes of root pose and joint angles at 50 Hz; verify the robot does not fall, or stop and report

## 4. Replay in the Walk

- [ ] 4.1 Add an opt-in robot module to the Medford Walk behind the existing module hooks, off by default under Display, with the banner and legend from the spec; rebuild with `node medford/walk/bundle.mjs`, never by hand
- [ ] 4.2 Tests: nothing robot-related is requested until switched on; no robot in Geometry mode; records unchanged; every robot file under 25 MiB with a licence
- [ ] 4.3 Visual check at Medford Square on desktop and phone, same place and camera before and after; run `python3 check_project.py` and `python3 check_project.py --viewer`
- [ ] 4.4 Review gate: owner watches the replay and decides whether to try the live step; leave unticked until the owner answers

## 5. Live in the browser (optional)

- [ ] 5.1 Run the policy live with MuJoCo WebAssembly and ONNX Runtime Web (single-threaded builds) on the same glTF ground; verify it walks the same path as the replay within a stated tolerance
- [ ] 5.2 Phone check on a mid-range phone; keep the live step only if it holds a steady frame rate and does not fall; otherwise remove it and keep replay
