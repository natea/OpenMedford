"""Build medford/specs/spek.html, the OpenSpec viewer the Specs page shows.

    python3 medford/specs/build.py            # rebuild spek.html from openspec/
    python3 medford/specs/build.py --check    # exit 1 when spek.html is missing or has no Open Medford theme

Needs a checkout of Spek (https://github.com/spekhq/spek, MIT) with its dependencies installed and
its core and ui packages built, at $SPEK_DIR or ~/tools/spek:

    git clone https://github.com/spekhq/spek.git ~/tools/spek
    cd ~/tools/spek && npm ci && npm run build:core && npm run build:ui

Spek writes one self-contained HTML file with every spec and change in openspec/ embedded. This
script then adds the Open Medford palette and type, so the viewer matches the rest of the site.
The page around it, medford/specs/index.html, is hand-written and carries the site header.
"""
import argparse
import os
import pathlib
import subprocess
import sys
import tempfile

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent.parent
OUT = HERE / "spek.html"
MARK = "/* open-medford theme */"
THEME = MARK + """
html[data-theme]{
--color-bg-primary:#f6f1e4;--color-bg-secondary:#fffdf6;--color-bg-tertiary:#efe8d6;--color-border:#ddd5c2;
--color-text-primary:#263752;--color-text-secondary:#3d4a63;--color-text-muted:#55627a;
--color-accent:#176e7b;--color-accent-hover:#263752;--color-code-text:#8f3a12;
--font-sans:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
--default-font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
color-scheme:light}
html[data-theme] body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
"""


def build(spek_dir):
    script = spek_dir / "scripts" / "build-demo.ts"
    if not script.is_file():
        sys.exit(f"Spek not found at {spek_dir}. Clone https://github.com/spekhq/spek there or set SPEK_DIR.")
    with tempfile.TemporaryDirectory() as tmp:
        raw = pathlib.Path(tmp) / "spek.html"
        env = dict(os.environ, OPENSPEC_TELEMETRY="0", DO_NOT_TRACK="1")
        subprocess.run(["npx", "tsx", "scripts/build-demo.ts", "--repo-dir", str(ROOT), "--output", str(raw),
                        "--title", "Open Medford specs"], cwd=spek_dir, env=env, check=True)
        html = raw.read_text(encoding="utf-8")
    if "</head>" not in html:
        sys.exit("Spek output has no </head>; not writing it.")
    html = html.replace("</head>", f"<style>{THEME}</style>\n</head>", 1)
    OUT.write_text(html, encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB)")


def check():
    if not OUT.is_file():
        print(f"{OUT.relative_to(ROOT)} is missing; run python3 medford/specs/build.py")
        return 1
    if MARK not in OUT.read_text(encoding="utf-8"):
        print(f"{OUT.relative_to(ROOT)} has no Open Medford theme; rebuild it with this script")
        return 1
    print(f"{OUT.relative_to(ROOT)} ok")
    return 0


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    if a.check:
        sys.exit(check())
    build(pathlib.Path(os.environ.get("SPEK_DIR", pathlib.Path.home() / "tools" / "spek")))


if __name__ == "__main__":
    main()
