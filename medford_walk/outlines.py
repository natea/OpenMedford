"""Build data/medford/walk/map/outlines.json.gz: every structure outline, for the Walk's full map.

    python3 -m medford_walk.outlines            # write the file
    python3 -m medford_walk.outlines --check    # rebuild in memory and compare byte for byte

The full map (medford/walk/src/fullmap.mjs) shows all of Medford at once. The outlines are already in the
292 walk tiles, but those are 5.8 MB together, so this writes them once more, small, for the map to load when
it first opens. Every MassGIS outline is kept, with its holes: positions are rounded to a whole foot, so a
corner moves by less than a pixel or so at the map's closest zoom. No height, address or other fact is in the file.
Standard library only: the input is data/medford/walk/tiles/, already in the repository.

Rows: one ring each, [x, y, dx, dy, dx, dy, ...] in feet east and north of the Medford origin: the first point,
then each point as a step from the one before. Rings close by themselves.
"""
import argparse
import gzip
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
from medford_walk import OUT, SCHEMA  # noqa: E402

DEST = OUT / "map" / "outlines.json.gz"


def feet(tenths):
    """Tenths of a foot to the nearest whole foot, halves up. Integers only, so every platform agrees."""
    return (tenths + 5) // 10


def steps(ring):
    """A flat ring in tenths of a foot as whole feet, each point a step from the last; None under three points."""
    pts = []
    for k in range(0, len(ring), 2):
        p = (feet(ring[k]), feet(ring[k + 1]))
        if not pts or p != pts[-1]:
            pts.append(p)
    if len(pts) > 1 and pts[0] == pts[-1]:
        pts.pop()
    if len(pts) < 3:
        return None
    row = list(pts[0])
    for a, b in zip(pts, pts[1:]):
        row += [b[0] - a[0], b[1] - a[1]]
    return row


def assemble():
    manifest = json.loads((OUT / "manifest.json").read_text())
    rings, structures, small = [], 0, 0
    for entry in manifest["tiles"]:
        tile = json.loads(gzip.decompress((OUT / entry["file"]).read_bytes()))
        for b in tile["b"]:
            rows = [steps(ring) for poly in b[5] for ring in poly]
            structures += any(rows)
            small += not any(rows)
            rings += [r for r in rows if r]
    doc = dict(schema=SCHEMA, snapshot=manifest["snapshot"],
               what="MassGIS structure outlines from data/medford/walk/tiles, rounded to a whole foot, for the "
                    "Walk's full map. Shapes only.",
               unit="US survey foot, east and north of the Medford origin; after the first point each pair is a "
                    "step from the point before",
               structures=structures, left_out_small=small, rings=rings)
    text = json.dumps(doc, separators=(",", ":")).encode()
    return gzip.compress(text, compresslevel=9, mtime=0)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="rebuild in memory and compare with the file")
    args = parser.parse_args(argv)
    data = assemble()
    rel = DEST.relative_to(ROOT).as_posix()
    if args.check:
        if not DEST.is_file() or DEST.read_bytes() != data:
            raise SystemExit(f"FAIL {rel} differs from a rebuild; run python3 -m medford_walk.outlines")
        print(f"{rel} matches a rebuild")
        return 0
    DEST.parent.mkdir(parents=True, exist_ok=True)
    DEST.write_bytes(data)
    doc = json.loads(gzip.decompress(data))
    print(f"{rel}: {doc['structures']} structures, {len(doc['rings'])} rings, {len(data)} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
