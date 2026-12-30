#!/usr/bin/env python3
"""Build the Medford Walk's Rocketbox avatars and their street moves from the pinned sources.

  python3 medford/walk/avatars/build.py --library "Universal Animation Library[Standard].zip"
  python3 medford/walk/avatars/build.py --only female_adult_01      one avatar, no moves
  python3 medford/walk/avatars/build.py --check                     offline: files and digests agree

cast.json names the people and clips. Each avatar's FBX and colour textures are fetched from the pinned
Microsoft-Rocketbox commit into --cache, converted with Blender (convert_blender.py) and compressed with
gltfpack. The clips are cut from the animation library's own file (moves.mjs) and compressed the same way.
The library is a free download from its page; pass the zip you downloaded. sources.json records a SHA-256
for every input and output, and a later build refuses an input that has changed.

Needs Blender 5.2 (BLENDER or --blender), Node 24 and npx (for gltfpack 1.3.0). --check needs none of them.
"""
import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
GLTFPACK = ["npx", "--yes", "gltfpack@1.3.0"]


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def get(url, to):
    to.parent.mkdir(parents=True, exist_ok=True)
    part = to.with_name(to.name + ".part")
    for wait in (0, 30, 60, 120, 240, None):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "open-cambridge-avatar-build"})) as r, open(part, "wb") as f:
                shutil.copyfileobj(r, f)
            break
        except urllib.error.HTTPError as e:
            # The textures are 12 MB each and the host limits how fast they can be taken: wait and go on.
            if e.code not in (429, 503) or wait is None:
                raise
            pause = max(wait, int(e.headers.get("Retry-After") or 0)) or 15
            print(f"  the host asked to slow down; waiting {pause} s", flush=True)
            time.sleep(pause)
    part.replace(to)


def run(args, **kw):
    done = subprocess.run(args, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, **kw)
    if done.returncode:
        sys.exit(" ".join(map(str, args)) + "\n" + done.stdout[-4000:])
    return done.stdout


def wanted(cast, tree):
    """Per person: the FBX and every colour texture in the repository tree, as {path: blob size}."""
    root = cast["avatars"]["root"]
    out = {}
    for person in cast["people"]:
        base = f"{root}/{person['from']}/"
        name = person["from"].split("/")[1]
        files = {}
        for item in tree:
            path = item["path"]
            if not path.startswith(base) or item["type"] != "blob":
                continue
            rest = path[len(base):]
            # A colour texture is "..._color.tga", or with a variant after it ("..._color_acu.tga").
            if rest == f"Export/{name}.fbx" or (rest.startswith("Textures/") and re.search(r"_color(_[a-z0-9]+)?\.tga$", rest.lower())):
                files[path] = item["size"]
        if not any(p.endswith(".fbx") for p in files) or len(files) < 2:
            sys.exit(f"{person['from']}: expected an FBX and at least one colour texture, found {sorted(files)}")
        out[person["id"]] = files
    return out


def fetch(cast, cache, record, only):
    repo, commit = cast["avatars"]["repository"], cast["avatars"]["commit"]
    api = repo.replace("https://github.com/", "https://api.github.com/repos/") + f"/git/trees/{commit}?recursive=1"
    listing = cache / f"tree-{commit}.json"
    if not listing.exists():
        get(api, listing)
    tree = json.loads(listing.read_text())
    if tree.get("truncated"):
        sys.exit("The repository listing was truncated")
    raw = repo.replace("https://github.com/", "https://raw.githubusercontent.com/") + f"/{commit}/"
    for pid, files in wanted(cast, tree["tree"]).items():
        if only and pid not in only:
            continue
        known = record["avatars"].setdefault(pid, {}).setdefault("inputs", {})
        for path, size in files.items():
            local = cache / commit / path
            if not local.exists() or local.stat().st_size != size:
                print("fetch", path, flush=True)
                get(raw + path, local)
            digest = sha256(local)
            if known.get(path, digest) != digest:
                sys.exit(f"{path} changed: sources.json has {known[path]}, the download is {digest}")
            known[path] = digest
        for path in [p for p in known if p not in files]:
            del known[path]


def pack(raw, out, extra=()):
    run([*GLTFPACK, "-i", str(raw), "-o", str(out), "-cc", "-kn", "-km", *extra])


def save(cast, record):
    ids = [p["id"] for p in cast["people"]]
    out = {"note": "Written by build.py: SHA-256 of every fetched input and built file.", "commit": cast["avatars"]["commit"],
           "avatars": {i: record["avatars"][i] for i in ids if i in record["avatars"]}, "moves": record.get("moves", {})}
    (HERE / "sources.json").write_text(json.dumps(out, indent=1) + "\n")


def convert(cast, cache, record, only, blender):
    commit = cast["avatars"]["commit"]
    with tempfile.TemporaryDirectory() as tmp:
        for person in cast["people"]:
            pid = person["id"]
            if only and pid not in only:
                continue
            inputs = record["avatars"][pid]["inputs"]
            fbx = next(cache / commit / p for p in inputs if p.endswith(".fbx"))
            raw, out = Path(tmp) / (pid + ".glb"), HERE / (pid + ".glb")
            log = run([blender, "-b", "--factory-startup", "--python", str(HERE / "convert_blender.py"), "--", str(fbx), str(fbx.parents[1] / "Textures"), str(raw)])
            if not raw.exists():
                sys.exit(log[-4000:])
            pack(raw, out)
            record["avatars"][pid]["output"] = {"file": out.name, "bytes": out.stat().st_size, "sha256": sha256(out)}
            save(cast, record)
            print(out.name, out.stat().st_size, flush=True)


def moves(cast, record, library):
    spec = cast["moves"]
    if sha256(library) != spec["sha256"]:
        sys.exit(f"{library} is not the archive cast.json names (sha256 {spec['sha256']})")
    with tempfile.TemporaryDirectory() as tmp:
        # Only the one named member is read out of the downloaded archive.
        glb = Path(tmp) / "library.glb"
        with zipfile.ZipFile(library) as z, z.open(spec["member"]) as src, open(glb, "wb") as dst:
            shutil.copyfileobj(src, dst)
        raw, out = Path(tmp) / "moves.glb", HERE / spec["file"]
        print(run(["node", str(HERE / "moves.mjs"), str(glb), str(raw), *spec["clips"]]).strip(), flush=True)
        pack(raw, out)
        record["moves"] = {"member_sha256": sha256(glb), "output": {"file": out.name, "bytes": out.stat().st_size, "sha256": sha256(out)}}
        print(out.name, out.stat().st_size, flush=True)


def check(cast, record):
    bad = []
    for person in cast["people"]:
        entry = record["avatars"].get(person["id"], {}).get("output")
        path = HERE / (person["id"] + ".glb")
        if not entry or not path.exists():
            bad.append(f"{person['id']}: not built")
        elif sha256(path) != entry["sha256"]:
            bad.append(f"{path.name} differs from sources.json")
    extra = sorted(set(record["avatars"]) - {p["id"] for p in cast["people"]})
    if extra:
        bad.append("sources.json lists people cast.json does not: " + ", ".join(extra))
    out = record.get("moves", {}).get("output")
    path = HERE / cast["moves"]["file"]
    if not out or not path.exists():
        bad.append("the moves are not built")
    elif sha256(path) != out["sha256"]:
        bad.append(f"{path.name} differs from sources.json")
    listed = {p["id"] + ".glb" for p in cast["people"]} | {cast["moves"]["file"]}
    stray = sorted(p.name for p in HERE.glob("*.glb") if p.name not in listed)
    if stray:
        bad.append("not in cast.json: " + ", ".join(stray))
    for name in ("LICENSE-ROCKETBOX.md", "README.md"):
        if not (HERE / name).exists():
            bad.append(name + " is missing")
    if bad:
        sys.exit("FAIL medford/walk/avatars: " + "; ".join(bad))
    total = sum(e["output"]["bytes"] for e in record["avatars"].values()) + out["bytes"]
    print(f"medford/walk/avatars: {len(cast['people'])} avatars and {len(cast['moves']['clips'])} clips match sources.json · {total} bytes")


def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--check", action="store_true", help="verify the built files against sources.json, offline")
    ap.add_argument("--cache", type=Path, default=Path.home() / ".cache" / "open-cambridge" / "rocketbox", help="where downloads are kept")
    ap.add_argument("--library", type=Path, help="the animation library zip named in cast.json; omit to leave the moves as they are")
    ap.add_argument("--only", nargs="+", help="avatar ids to rebuild")
    ap.add_argument("--blender", default=os.environ.get("BLENDER") or shutil.which("blender") or "/Applications/Blender.app/Contents/MacOS/Blender")
    args = ap.parse_args()
    cast = json.loads((HERE / "cast.json").read_text())
    path = HERE / "sources.json"
    record = json.loads(path.read_text()) if path.exists() else {}
    record.setdefault("avatars", {})
    if args.check:
        return check(cast, record)
    ids = {p["id"] for p in cast["people"]}
    if args.only and set(args.only) - ids:
        sys.exit("not in cast.json: " + ", ".join(sorted(set(args.only) - ids)))
    fetch(cast, args.cache, record, args.only)
    convert(cast, args.cache, record, args.only, args.blender)
    if args.library:
        moves(cast, record, args.library)
    save(cast, record)


if __name__ == "__main__":
    main()
