"""Build the Medford Walk gauntlet study record from the raw run folder.

    python3.13 medford/walk/gauntlet/build.py                     # from /tmp/gauntlet
    python3.13 medford/walk/gauntlet/build.py --source DIR        # from an unpacked raw archive
    python3.13 medford/walk/gauntlet/build.py --check             # verify the committed record

The build rewrites img/, frames/ and notes/ and manifest.json in this folder and touches nothing
else. Images are the matched captures of the integration sets (capture-foundation as round 0,
capture-r1 to capture-r4), re-encoded to WebP with cwebp, which writes no metadata. Notes are the
brief, dispatches, critiques and worker reports, with home directory paths replaced by "~".

--check needs neither the raw folder nor cwebp: it compares every committed file with the
manifest, and the manifest with the files on disk. Standard library only.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import struct
import subprocess
import sys
import tempfile

HERE = Path(__file__).resolve().parent
DEFAULT_SOURCE = Path("/tmp/gauntlet")
ARCHIVE = Path.home() / "orca" / "gauntlet-archive" / "gauntlet-2026-12-27.tar.zst"
ARCHIVE_PLACE = "~/orca/gauntlet-archive/ on the owner's machine (local only, not uploaded)"
OUTPUTS = ("img", "frames", "notes")

ROUNDS = (("r0", "Foundation", "capture-foundation"), ("r1", "Round 1", "capture-r1"),
          ("r2", "Round 2", "capture-r2"), ("r3", "Round 3", "capture-r3"), ("r4", "Round 4", "capture-r4"))
BUILDERS = ("buildings", "feel", "green", "ground", "life", "light")
PLACES = {"medford-square": "Medford Square", "salem-street-shops": "Salem Street shops",
          "residential-side-street": "Residential side street", "west-medford": "West Medford",
          "wellington": "Wellington", "central": "Central Square (the bar)",
          "side-street": "Cambridge side street"}
SHOT = re.compile(r"^(medford|cambridge)-(.+?)(?:-(geometry|illustrated))?-(desktop|phone)\.png$")
# Desktop captures are 1400x900 and phone captures 390x844; nothing is enlarged.
MAX_WIDTH = 800
CWEBP_ARGS = ("-q", "75", "-m", "6", "-metadata", "none", "-quiet")
# Capture-set JSON larger than this (a raw Playwright run log) stays in the raw archive only.
MAX_JSON = 100_000
HOME = re.compile(r"/Users/[^/\s\"'`)]+")


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def file_sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def redact(data):
    """Text with home directory paths replaced by "~", and whether anything changed."""
    text = data.decode("utf-8")
    out = HOME.sub("~", text)
    return out.encode("utf-8"), out != text


def webp_info(data):
    """(width, height, chunk names) of a WebP file. Raises ValueError if it is not one."""
    if len(data) < 30 or data[:4] != b"RIFF" or data[8:12] != b"WEBP":
        raise ValueError("not a WebP file")
    chunks, pos, size = [], 12, None
    while pos + 8 <= len(data):
        name, length = data[pos:pos + 4].decode("latin-1"), struct.unpack("<I", data[pos + 4:pos + 8])[0]
        body = data[pos + 8:pos + 8 + length]
        chunks.append(name)
        if name == "VP8 " and size is None:
            w, h = struct.unpack("<HH", body[6:10])
            size = (w & 0x3FFF, h & 0x3FFF)
        elif name == "VP8L" and size is None:
            bits = struct.unpack("<I", body[1:5])[0]
            size = ((bits & 0x3FFF) + 1, ((bits >> 14) & 0x3FFF) + 1)
        elif name == "VP8X":
            size = (int.from_bytes(body[4:7], "little") + 1, int.from_bytes(body[7:10], "little") + 1)
        pos += 8 + length + (length & 1)
    if size is None:
        raise ValueError("no image chunk")
    return size[0], size[1], chunks


def png_size(path):
    with open(path, "rb") as f:
        head = f.read(24)
    if head[:8] != b"\x89PNG\r\n\x1a\n":
        raise ValueError(f"{path} is not a PNG")
    return struct.unpack(">II", head[16:24])


def notes_plan(src):
    """(round, kind, destination, source) for every text note, in a fixed order."""
    plan = [("all", "brief", "BRIEF.md", "BRIEF.md"), ("all", "dispatch", "dispatches.txt", "dispatches.txt"),
            ("r0", "dispatch", "r0/round0.md", "round0.md"),
            ("r0", "report", "r0/reports/foundation.md", "foundation-report.md")]
    reports = {"buildings": "report-buildings-r{n}.md", "feel": "report-walk-feel-r{n}.md", "green": "green-report-r{n}.md"}
    first = {"buildings": "report-buildings-r1.md", "feel": "report-walk-feel.md", "green": "green-report.md"}
    for n in range(1, 5):
        r = f"r{n}"
        for b in BUILDERS:
            plan.append((r, "dispatch", f"{r}/dispatch/{b}.md", f"specs/{b}.md" if n == 1 else f"{r}-{b}.md"))
        if n == 3:
            plan += [(r, "ruling", f"{r}/dispatch/ruling-{b}.md", f"note-{b}.md") for b in BUILDERS]
        if n == 4:
            plan += [(r, "ruling", f"{r}/dispatch/ruling-{b}.md", f"note-{b}-r4.md") for b in BUILDERS]
        plan.append((r, "dispatch", f"{r}/dispatch/integrate.md", "integrate-r2.md" if n == 2 else f"specs/integrate-{r}.md"))
        if n == 1:
            plan.append((r, "critic-brief", f"{r}/critic-brief/critics-r1.txt", "critics-r1.txt"))
        plan += [(r, "critic-brief", f"{r}/critic-brief/{b}.md", f"specs/critic-{r}-{b}.md") for b in BUILDERS]
        plan += [(r, "critique", f"{r}/critique/{b}.md", f"critique-{r}/{b}.md") for b in BUILDERS]
        plan.append((r, "critique", f"{r}/critique/ab-key.json", f"critique-{r}/ab-key.json"))
        for b, pattern in sorted(reports.items()):
            plan.append((r, "report", f"{r}/reports/{b}.md", first[b] if n == 1 else pattern.format(n=n)))
    plan += [("after", "dispatch", "after/owner-bakery.md", "owner-bakery.md"),
             ("after", "dispatch", "after/photo-gate.md", "specs/photo-gate.md")]
    # A plan entry whose source is absent (no ab-key in some rounds, a ruling not written) is skipped.
    return [p for p in plan if (src / p[3]).is_file()]


def set_round(name):
    """(round, set label) for a capture folder, or None for one that is not a capture set."""
    if name == "capture-foundation":
        return "r0", "foundation"
    m = re.fullmatch(r"capture-r(\d)", name)
    if m:
        return f"r{m.group(1)}", "integration"
    if name == "capture-bakery":
        return "after", "bakery"
    if name in ("capture-light-before", "capture-light-after"):
        return "r1", name.removeprefix("capture-")
    m = re.fullmatch(r"capture-([a-z]+)(?:-r(\d))?", name)
    if m and m.group(1) in BUILDERS:
        return f"r{m.group(2) or 1}", m.group(1)
    return None


def walking_summary(rows):
    keep = []
    for row in rows:
        keep.append({"viewport": row.get("viewport"), "place": row.get("place"), "n": row.get("n"),
                     "movedFt": row.get("movedFt"), "frame": row.get("frame"),
                     "work": {k: row.get("work", {}).get(k) for k in ("median", "p95", "p99", "max")},
                     "pace_over": (row.get("pace") or {}).get("over"), "errors": len(row.get("errors") or [])})
    return keep


def shot_summary(shot):
    frame, work = shot.get("frame") or {}, shot.get("work") or {}
    return {"url": shot["url"].split("/", 3)[3] if shot["url"].count("/") >= 3 else shot["url"],
            "loaded_ms": shot.get("loaded_ms"), "frame_median": frame.get("median"), "frame_p95": frame.get("p95"),
            "work_median": work.get("median"), "work_p95": work.get("p95"), "errors": len(shot.get("errors") or []),
            "structures": shot.get("structures"), "tiles": shot.get("tiles")}


def write(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)


def build(src, out):
    cwebp = shutil.which("cwebp")
    if not cwebp:
        sys.exit("cwebp is needed to build the images (brew install webp).")
    if not (src / "BRIEF.md").is_file():
        sys.exit(f"{src} does not look like the gauntlet folder (no BRIEF.md).")
    version = subprocess.run([cwebp, "-version"], capture_output=True, text=True, check=True).stdout.split()[0]
    old = json.loads((out / "manifest.json").read_text()) if (out / "manifest.json").is_file() else {}
    for name in OUTPUTS:
        shutil.rmtree(out / name, ignore_errors=True)

    # Images: the captures every integration set has, so each row lines up across rounds.
    common = None
    for _, _, folder in ROUNDS:
        names = {p.name for p in (src / folder).glob("*.png") if SHOT.match(p.name)}
        common = names if common is None else common & names
    shots = {r: {s["file"]: s for s in json.loads((src / folder / "index.json").read_text())["shots"]}
             for r, _, folder in ROUNDS}
    images = []
    with tempfile.TemporaryDirectory() as tmp:
        for r, _, folder in ROUNDS:
            for name in sorted(common):
                city, place, mode, size = SHOT.match(name).groups()
                original = src / folder / name
                width, height = png_size(original)
                rel = f"img/{r}/{name.removesuffix('.png')}.webp"
                target = Path(tmp) / "out.webp"
                args = [cwebp, *CWEBP_ARGS]
                if width > MAX_WIDTH:
                    args += ["-resize", str(MAX_WIDTH), "0"]
                subprocess.run([*args, str(original), "-o", str(target)], check=True)
                data = target.read_bytes()
                w, h, _ = webp_info(data)
                write(out / rel, data)
                entry = {"round": r, "city": city, "place": place, "mode": mode or "reference", "size": size,
                         "path": rel, "width": w, "height": h, "bytes": len(data), "sha256": sha256(data),
                         "source": f"{folder}/{name}", "source_width": width, "source_height": height,
                         "source_sha256": file_sha256(original)}
                if name in shots[r]:
                    entry["shot"] = shot_summary(shots[r][name])
                images.append(entry)

    # Frames: the small JSON files at the top of every capture set.
    frames = []
    left_json = []
    for folder in sorted(p for p in src.glob("capture-*") if p.is_dir()):
        where = set_round(folder.name)
        if where is None:
            continue
        r, label = where
        entry = {"round": r, "set": label, "folder": folder.name, "files": []}
        for f in sorted(list(folder.glob("*.json")) + list(folder.glob("*.jsonl"))):
            if f.stat().st_size > MAX_JSON:
                left_json.append(f"{folder.name}/{f.name}")
                continue
            data, redacted = redact(f.read_bytes())
            rel = f"frames/{r}/{label}/{f.name}"
            write(out / rel, data)
            entry["files"].append({"path": rel, "source": f"{folder.name}/{f.name}", "bytes": len(data),
                                   "sha256": sha256(data), "redacted": redacted})
            if f.name == "frames-walking.json":
                entry["walking"] = walking_summary(json.loads(data))
            if f.name == "index.json" and isinstance(json.loads(data), dict):
                entry["taken"] = json.loads(data).get("taken")
        if entry["files"]:
            frames.append(entry)
    order = {r: i for i, r in enumerate(["r0", "r1", "r2", "r3", "r4", "after"])}
    frames.sort(key=lambda e: (order[e["round"]], e["set"] != "integration", e["set"]))

    # Notes: text only, home paths redacted.
    notes = []
    for r, kind, dest, source in notes_plan(src):
        data, redacted = redact((src / source).read_bytes())
        rel = f"notes/{dest}"
        write(out / rel, data)
        notes.append({"round": r, "kind": kind, "path": rel, "source": source, "bytes": len(data),
                      "sha256": sha256(data), "redacted": redacted})

    if ARCHIVE.is_file():
        archive = {"name": ARCHIVE.name, "bytes": ARCHIVE.stat().st_size, "sha256": file_sha256(ARCHIVE)}
    else:
        archive = {k: v for k, v in (old.get("archive") or {}).items() if k in ("name", "bytes", "sha256")}
    archive.update({"place": ARCHIVE_PLACE, "contents": "the whole raw run folder except .DS_Store files",
                    "format": "tar (bsdtar, no macOS metadata) compressed with zstd -6"})

    taken = {r: json.loads((src / folder / "index.json").read_text()).get("taken") for r, _, folder in ROUNDS}
    manifest = {
        "about": "Medford Walk gauntlet study record. Generated by build.py; do not edit by hand.",
        "encoder": {"tool": "cwebp", "version": version, "args": list(CWEBP_ARGS), "max_width": MAX_WIDTH},
        "rounds": [{"id": r, "label": label, "set": folder, "taken": taken[r]} for r, label, folder in ROUNDS],
        "places": [{"id": k, "label": v} for k, v in PLACES.items()],
        "images": images,
        "frames": frames,
        "notes": notes,
        "archive": archive,
        "left_out": {"json_over_100kb": left_json},
    }
    (out / "manifest.json").write_text(json.dumps(manifest, indent=1, ensure_ascii=False) + "\n")
    total = sum(e["bytes"] for e in images)
    print(f"{len(images)} images ({total / 1e6:.1f} MB), {sum(len(f['files']) for f in frames)} frame files "
          f"in {len(frames)} sets, {len(notes)} notes. Wrote {out / 'manifest.json'}.")


def check(out):
    problems = []
    manifest = json.loads((out / "manifest.json").read_text())
    listed = {}
    for e in manifest["images"]:
        listed[e["path"]] = e
    for f in manifest["frames"]:
        for e in f["files"]:
            listed[e["path"]] = e
    for e in manifest["notes"]:
        listed[e["path"]] = e
    on_disk = {p.relative_to(out).as_posix() for name in OUTPUTS for p in (out / name).rglob("*") if p.is_file()}
    for extra in sorted(on_disk - set(listed)):
        problems.append(f"{extra}: on disk but not in the manifest")
    for path, e in sorted(listed.items()):
        f = out / path
        if not f.is_file():
            problems.append(f"{path}: in the manifest but missing")
            continue
        data = f.read_bytes()
        if len(data) != e["bytes"] or sha256(data) != e["sha256"]:
            problems.append(f"{path}: size or SHA-256 differs from the manifest")
        if path.endswith(".webp"):
            try:
                w, h, chunks = webp_info(data)
            except ValueError as exc:
                problems.append(f"{path}: {exc}")
                continue
            if (w, h) != (e["width"], e["height"]):
                problems.append(f"{path}: {w}x{h}, manifest says {e['width']}x{e['height']}")
            if {"EXIF", "XMP ", "ICCP"} & set(chunks):
                problems.append(f"{path}: carries metadata chunks {chunks}")
        elif HOME.search(data.decode("utf-8", errors="replace")):
            problems.append(f"{path}: contains a home directory path")
    # Every row (city, place, mode, size) has one image in every round.
    rounds = [r["id"] for r in manifest["rounds"]]
    grid = {}
    for e in manifest["images"]:
        grid.setdefault((e["city"], e["place"], e["mode"], e["size"]), []).append(e["round"])
    for key, have in sorted(grid.items()):
        if sorted(have) != sorted(rounds):
            problems.append(f"{'-'.join(key)}: rounds {have}, expected one image in each of {rounds}")
    for name in ("name", "bytes", "sha256"):
        if not manifest.get("archive", {}).get(name):
            problems.append(f"manifest archive record has no {name}")
    if problems:
        print("\n".join(problems))
        sys.exit(f"{len(problems)} problems in the gauntlet record.")
    print(f"Gauntlet record checked: {len(manifest['images'])} images in {len(grid)} rows x {len(rounds)} rounds, "
          f"{len(listed)} files match the manifest.")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE, help="the raw gauntlet folder")
    parser.add_argument("--check", action="store_true", help="verify the committed record against the manifest")
    args = parser.parse_args()
    if args.check:
        check(HERE)
    else:
        build(args.source.resolve(), HERE)


if __name__ == "__main__":
    main()
