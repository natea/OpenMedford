# Rocketbox avatars for the Medford Walk

The Walk's Display menu has a **People** setting. **Simple** (the default) draws the built-in figures of
[`viewer/street-people.mjs`](../../../viewer/street-people.mjs): no files, a few hundred triangles each.
**Rocketbox avatars** draws the people in this folder instead: stock avatars on their whole rig (body,
fingers and face bones), moved by clips from an animation library. The choice is kept in the browser
(`medfordWalk.people`). Nothing here is fetched until someone chooses it, and then only the avatars
someone on the street is cast as. The two kinds are never drawn together.

All of it is illustration. The avatars are stock figures made by Microsoft, not people seen in Medford,
and how many walk a street is not a count of anyone.

Try them without the Walk: serve the repository root (`python3 -m http.server 8000 --bind 127.0.0.1`)
and open `/medford/walk/avatars/`. The page has a street, the whole cast in a line and a close-up with
every clip.

## Sources and licences

| What | Source | Licence |
| --- | --- | --- |
| The 105 avatar files (every `.glb` except `street-moves.glb`): mesh, rig, textures | [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), commit `0943055db6ec570bcef9f2c8b41c9e5467c808f9`, checked 2026-12-29 | MIT, copyright Microsoft 2020. The notice is in [LICENSE-ROCKETBOX.md](LICENSE-ROCKETBOX.md) and must stay with the files. |
| `street-moves.glb`: 16 clips and the library's own skeleton | [Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) by Quaternius, the free Standard download, checked 2026-12-29. Archive SHA-256 `cc73fc4e495b82958207316596317a3f40b9fa38065bde1027937452da537724` | CC0 1.0. No credit is required; it is given here and in the Walk's Sources line. |

[`cast.json`](cast.json) names the people and the clips. [`sources.json`](sources.json) is written by the
build and has a SHA-256 for every fetched input and every built file.

## The cast

105 of Rocketbox's 115 avatars: 40 adults in everyday clothes, four children, and people dressed for
work or sport (office, building site, kitchen, delivery, fire service, garden, hospital, flight crew,
police, security, sports kit, workshop). Four in sports kit, and three others, are cast as the
runners. People in a uniform are cast less often than the rest (`share` in `cast.json`), so a street is
not full of firefighters.

The two in swimwear (`Sports_Female_01`, `Sports_Male_01`) carry `"at": "beach"` in `cast.json`. They
are never cast on a street. They stand on the sand of a beach mapped in OpenStreetMap (`natural=beach`;
Medford's extract has one, at Wright's Pond) and nobody else is cast there. The two stand side by side at the
water's edge, looking out over the pond; where they stand is illustration.

The nine dressed for a building site (`Construction_*`) carry `"at": "workzone"`. They are never cast
on a street either. They are kept for work zones: addresses where the City of Medford's permit search
shows a permit for street work (`data/medford/permits/`, 30 permits the project owner read from the
City's portal on 2026-12-30; 15 addresses are placed). For 60 days from a permit's issue date three of
them stand at the sidewalk's edge in front of the address: one faces the road and kneels to the work now
and then, two stand by. That a permit was issued there is the record; the crew, its size and what it
does are illustration, and no trench, cones or machines are drawn.

Left out: the eight military avatars and two police avatars in riot gear (`Police_Female_01`,
`Police_Male_02`), which carry rifles, a knife or a shotgun. Some police avatars that are kept wear a
holstered pistol.

## What was changed

- Each avatar's FBX was converted to binary glTF with Blender 5.2. Nothing was remodelled or re-rigged.
- Colour textures only: body 1024 px (from 2048), head and hair 512 px, as WebP. Normal and specular
  maps were left out. Hair and eyelash cards use the avatar's opacity texture as a cut-out.
- The children's bones are named `Bip02 …` in Rocketbox; they are renamed `Bip01 …` so one bone map
  serves everyone.
- Vertex colours were removed (unused). Meshes and clips were compressed with gltfpack 1.3.0 (meshopt).
- For walking, standing and jogging the arms are lowered 6 to 17 degrees toward the body and the fists
  eased open as each clip is fitted (`EASE` in `src/avatars.mjs`). The library's figure is broad and
  walks with its arms held out and fists closed, which on these avatars looked threatening.
- The library's clips were cut out of its file unchanged. They are fitted to the Rocketbox rig in the
  browser as each avatar loads ([`viewer/retarget.mjs`](../../../viewer/retarget.mjs)), so no fitted
  copy is stored.

The 106 files are 24.7 MB together, about 235 KB an avatar. A visit fetches the moves (0.24 MB) and one
file for each avatar it draws.

## What they do

Walk, jog and run at the pace the street life gives them (the walk and jog clips are blended and kept
in step, so feet follow the ground speed), turn their heads toward the walker, and now and then stop
to look around, take a call, tie a shoe or dance. Two who meet head on may stop and talk. They stand 4 to 6 ft
apart and take turns, one gesturing while the other listens, and the talking clip is played at a little
over half strength over the quiet stand: at full strength its wide stance and raised hands, on two
people face to face, looked like the start of a fight.

## Limits

- **Cost.** About 8,700 triangles, three textures and an animation mixer a person, against a few
  hundred triangles for a built-in figure. The textures take roughly 8 MB of graphics memory an avatar
  once drawn (an estimate from the texture sizes, not a measurement). That is why Simple stays the
  default, nothing is fetched before the choice, and at most 48 avatars are held at once: one nobody is
  drawn as any more is given up to make room, and fetched again if it is cast later.
- With the avatars on, a person is not drawn until their avatar has arrived (no built-in figure stands
  in), so people appear over the first second or two.
- Wheelchair users have no avatar (the library has no clip for them), so with the avatars on none are
  on the street. Simple has them.
- People on bicycles and scooters are part of the traffic and keep their built-in riders in both settings.
- No facial animation: the face bones are there and unused.
- Feet are not pinned to the ground, so a foot can slide a little on a slope or a tight turn.
- Nobody is cast as an avatar someone on the street already is while another is free, so doubles are
  rare (runners, who share seven avatars, are the likely case). A double is never cast within 150 ft, and
  one that comes within 110 ft while out of sight is re-cast; two already in view are left alone.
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
