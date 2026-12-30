# Rocketbox avatars for the Medford Walk

The Walk's Display menu has a **People** setting. **Simple** (the default) draws the built-in figures of
[`viewer/street-people.mjs`](../../../viewer/street-people.mjs): no files, a few hundred triangles each.
**Rocketbox avatars** draws the people in this folder instead: stock avatars on their whole rig (body,
fingers and face bones), moved by clips from an animation library. The choice is kept in the browser
(`medfordWalk.people`). Nothing here is fetched until someone chooses it.

All of it is illustration. The avatars are stock figures made by Microsoft, not people seen in Medford,
and how many walk a street is not a count of anyone.

Try them without the Walk: serve the repository root (`python3 -m http.server 8000 --bind 127.0.0.1`)
and open `/medford/walk/avatars/`. The page has a street, the whole cast in a line and a close-up with
every clip.

## Sources and licences

| What | Source | Licence |
| --- | --- | --- |
| The 21 avatar files (every `.glb` except `street-moves.glb`): mesh, rig, textures | [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), commit `0943055db6ec570bcef9f2c8b41c9e5467c808f9`, checked 2026-12-29 | MIT, copyright Microsoft 2020. The notice is in [LICENSE-ROCKETBOX.md](LICENSE-ROCKETBOX.md) and must stay with the files. |
| `street-moves.glb`: 16 clips and the library's own skeleton | [Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) by Quaternius, the free Standard download, checked 2026-12-29. Archive SHA-256 `cc73fc4e495b82958207316596317a3f40b9fa38065bde1027937452da537724` | CC0 1.0. No credit is required; it is given here and in the Walk's Sources line. |

[`cast.json`](cast.json) names the people and the clips. [`sources.json`](sources.json) is written by the
build and has a SHA-256 for every fetched input and every built file.

## The cast

Five women and six men in everyday clothes, four children, two women in office clothes, a construction
worker, a nurse and two people in running kit (who are cast as the runners). Rocketbox has 115 avatars;
these 21 were picked for a street, and the rest are not in this repository.

## What was changed

- Each avatar's FBX was converted to binary glTF with Blender 5.2. Nothing was remodelled or re-rigged.
- Colour textures only: body 1024 px (from 2048), head and hair 512 px, as WebP. Normal and specular
  maps were left out. Hair and eyelash cards use the avatar's opacity texture as a cut-out.
- The children's bones are named `Bip02 …` in Rocketbox; they are renamed `Bip01 …` so one bone map
  serves everyone.
- Vertex colours were removed (unused). Meshes and clips were compressed with gltfpack 1.3.0 (meshopt).
- The library's clips were cut out of its file unchanged. They are fitted to the Rocketbox rig in the
  browser as each avatar loads ([`viewer/retarget.mjs`](../../../viewer/retarget.mjs)), so no fitted
  copy is stored.

The 22 files are 5.4 MB together.

## What they do

Walk, jog and run at the pace the street life gives them (the walk and jog clips are blended and kept
in step, so feet follow the ground speed), turn their heads toward the walker, and now and then stop
to look around, take a call, tie a shoe or dance. Two who meet head on may stop and talk.

## Limits

- **Cost.** About 8,700 triangles, three textures and an animation mixer a person, against a few
  hundred triangles for a built-in figure. The textures take roughly 8 MB of graphics memory an avatar
  once drawn (an estimate from the texture sizes, not a measurement). That is why Simple stays the
  default and nothing is fetched before the choice.
- Riders of bicycles and wheelchair users keep the built-in figures; the library has no clip for them.
- No facial animation: the face bones are there and unused.
- Feet are not pinned to the ground, so a foot can slide a little on a slope or a tight turn.
- With about 35 people on a street and 21 avatars, repeats are unavoidable. They are kept at least 150 ft apart when cast, and a double that comes within 110 ft while out of sight is re-cast; two doubles already in view are left alone.
- The sitting, pushing and picking-up clips are in `street-moves.glb` and are not used by the Walk yet.
- One build of each avatar: no level of detail, so a far person costs as much as a near one.

## Rebuild

Needs Blender 5.2, Node 24 and Python 3.13. Download the free Standard zip from the library's page
yourself (the build does not fetch it), then from the repository root:

```sh
python3 medford/walk/avatars/build.py --library "Universal Animation Library[Standard].zip"
python3 medford/walk/avatars/build.py --check     # offline: files and digests agree with sources.json
node medford/walk/bundle.mjs                      # only if src/ changed
```

The build fetches each avatar's FBX and colour textures from the pinned commit, refuses an input whose
digest has changed, and rewrites `sources.json`. `--only <id>` rebuilds one avatar. To add a person, add
a row to `cast.json` and rebuild; `src/avatars.mjs` reads the cast from that file.
