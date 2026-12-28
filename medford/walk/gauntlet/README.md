# Medford Walk gauntlet: study record

A record of the Medford Walk "gauntlet" of 27 December 2026, and a [one-page viewer](index.html) that shows how the walk changed from the foundation (round 0) through rounds 1 to 4.

## What the gauntlet was

The owner set one goal: make the Medford Walk ([medford/walk/](../)) look and feel as good as, or better than, the Cambridge walk at `walk.html#street=central`, which was named as the bar. Six builders each took one piece (buildings and fronts, controls and feel, trees and greenery, ground and street section, street life, light). After every round an integrator merged the six branches into one walk and captured it at fixed places. Then a separate critic per piece, with fresh context, drove the integrated Medford walk next to the Cambridge bar and named the biggest gap left in that piece. Each builder got its gap back and went again.

The rules held in every round: fact and illustration stay separate (Geometry mode shows only records; everything illustrated is labelled and vanishes in Geometry mode); sidewalks, crossings and signals only where OpenStreetMap or the City maps one; no third-party request at view time, no personal data, no generated imagery as evidence; Cambridge outputs and `SHA256SUMS` stay byte-identical; frame time reported at 1400x900 and 390x844. The full text is in [notes/BRIEF.md](notes/BRIEF.md). The loop paused after round 4.

## What is here

| Path | What | Made by |
| --- | --- | --- |
| [index.html](index.html) | The viewer: one column per round, one row per place and mode, a desktop/phone switch, click to enlarge (arrow keys step between rounds), still and walking frame times per round, and links to each round's critiques, reports and briefs | by hand |
| [build.py](build.py) | Rebuilds everything below from the raw folder; `--check` verifies the committed record | by hand |
| [manifest.json](manifest.json) | One entry per image (round, place, mode, size, path, size in bytes, SHA-256, source path and SHA-256 of the original PNG, and the capture's view address, load time and still frame times), each capture set's walking frame-time summary, every notes file, the raw archive record and what was left out | `build.py` |
| [img/](img/) | 120 WebP images: the 24 captures every integration set shares (5 Medford places x Illustrated and Geometry x desktop and phone, plus Cambridge Central Square and a Cambridge side street at both sizes) for each of 5 rounds. Desktop 1400x900 is scaled to 800x515; phone 390x844 keeps its size. About 3.3 MB | `build.py` |
| [frames/](frames/) | The small JSON files of every capture set (`index.json` per shot timings, `frames-walking.json` for the scripted walks, and a few `perf.json` and logs), by round and set: `integration`, `foundation`, each builder's own set, `light-before`, `bakery` | `build.py` |
| [notes/](notes/) | Text only, by round: `dispatch/` (the brief each builder and the integrator received), `dispatch/ruling-*` (lead rulings), `critic-brief/` (the brief each critic received), `critique/` (the critics' verdicts and the blind A/B keys), `reports/` (worker reports). `r0/` is the foundation; `after/` holds the two requests made after round 4 (the bakery and the photo gate) | `build.py` |

Rounds map to the raw folder like this: round 0 is `capture-foundation`, rounds 1 to 4 are `capture-r1` to `capture-r4`. A critique in `notes/rN/critique/` judged the integrated round N shown in column N; the builders' round N+1 briefs answer it.

Home directory paths in the notes and frame files are replaced by `~` (the manifest marks each such file `"redacted": true`); nothing else in them is changed. The notes are the agents' own words, kept as written: treat their claims as claims, and check them against the captures.

## Rebuild and check

```sh
python3.13 medford/walk/gauntlet/build.py --check                     # no raw folder needed
python3.13 medford/walk/gauntlet/build.py --source /tmp/gauntlet      # rebuild img/, frames/, notes/, manifest.json
```

The check compares every file under `img/`, `frames/` and `notes/` with its size and SHA-256 in the manifest, rejects files the manifest does not list, confirms each WebP's size and that it carries no EXIF, XMP or ICC chunk, confirms no home directory path remains in the text, and confirms every row has one image in each round. The build needs `cwebp` (1.6.0 was used; `-q 75 -m 6 -metadata none`); two builds from the same source give byte-identical output. To rebuild from the archive, unpack it (`zstd -dc gauntlet-2026-12-27.tar.zst | tar -xf - -C /tmp`) and pass `--source /tmp/gauntlet`.

To view: from the repository root run `python3.13 -m http.server 8990 --bind 127.0.0.1` and open <http://127.0.0.1:8990/medford/walk/gauntlet/>. The page reads `manifest.json` and makes no request outside this folder.

## Raw archive

The whole raw run folder (4.6 GB, about 5,000 files) is kept as one local archive, not in the repository and not uploaded:

| | |
| --- | --- |
| Name | `gauntlet-2026-12-27.tar.zst` |
| Where | `~/orca/gauntlet-archive/` on the owner's machine |
| Size | 4,844,365,993 bytes |
| SHA-256 | `bdd807c1990589405049f0f9d43198e0def63aef010d1bce9f9ec91535cdd564` |
| Contents | everything in the run folder except `.DS_Store`; tar without macOS metadata, zstd level 6 |

One log in it, `http-8791.log`, belonged to a local server that was still running while the archive was written, so its copy ends mid-session.

## Left out

Kept only in the raw archive:

- The critics' screenshots and A/B pairs (`critique-rN/<piece>/`, about 3.7 GB), their scripts and tools, and the nested `key.txt` and `ab-key.txt` files.
- Every builder's own capture PNGs (`capture-<piece>[-rN]`, `capture-light-before/-after`, `capture-bakery`). Their JSON is in `frames/`, except `capture-light-r4/run-1798371182647.json` (440 KB raw run log).
- Integration captures that are not in every round: `capture-r1/no-city-residential-desktop.png`, the `walk1x-*`, `phone-opening-113` and `no-height-pad-everett` shots in `capture-r3`, and `capture-r4/extra/`.
- The Cambridge reference shots in `ref/` and the loose `r*-square.jpg`, `r*-vine.jpg`, `r0-ours.jpg`, `r1-ours.jpg`, `ref*.jpg` comparisons.
- Logs (`*.log`), scratch folders (`bench/`, `green-r4/`, `ground-rN/`, `int-rN/`, `int-r2-views/`, `int-scripts/`), helper scripts (`serve.py`, `rn.sh`, `r2.sh`, `int-res.py`), merge-tree output (`mt.txt`, `dep-mt.txt`), `dispatches.txt.bak2` and the round 4 integration commit message (`int-r4/msg.txt`).

Not in the run folder at all: report files from the ground, life and light builders and from the integrators. They reported by message only, so `notes/rN/reports/` holds buildings, feel and green alone.

## Privacy and rights

The images are renders of the Medford Walk 3D model built from public records, captured in headless Chromium; people and vehicles in them are low-detail illustration with no faces and no plates. Visible sign lettering is business names from the OpenStreetMap extract, as ruled in [notes/r3/dispatch/ruling-buildings.md](notes/r3/dispatch/ruling-buildings.md). Re-encoding with `-metadata none` leaves no EXIF, XMP or GPS data, and `--check` rejects any WebP that carries a metadata chunk. Map data (c) OpenStreetMap contributors, ODbL. City of Medford GIS: reuse terms unconfirmed.
