"""Check the links on the Medford pages. Standard library only.

Fails, naming the file and the link, when a page under medford/:
  - links a tool that has no Medford data: shadow studies, zoning envelopes, Every Lot (lots/),
    tours, journey scenes, campus scenes or curb parking (task 3.8 of port-to-medford);
  - links a local file that does not exist;
  - links a local page outside medford/ other than the Medford docs and data.

A view another lane is still building is shown as a marked slot with data-slot="<path>" and no
href. When the path exists the slot should become a link, and the check says so.

    python3 medford/check_pages.py
    python3 medford/check_pages.py --docs   # also rerun the count commands in the Medford docs

--docs (task 3.9) reruns every `$ python3 medford/counts.py ...` line in the console blocks of
data/medford/README.md and the "Medford in 2026" section of BASELINE.md, compares the output
with the lines under it, and checks that every number in the prose is printed by one of those
commands. Dates, years, EPSG codes, "SHA-256" and numbers up to 10 are not counts and are skipped.
"""
from html.parser import HTMLParser
from pathlib import Path
import re
import shlex
import subprocess
import sys
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent.parent
PAGES = "medford"
# Cambridge tools with no Medford data. Matched against each path segment of a link, local or not,
# without its extension, so "shadow/", "envelopes.py", "journey.html" and "lots/#F_1" are all caught.
NO_DATA = {"shadow": "shadow study", "envelopes": "zoning envelopes", "envelope": "zoning envelopes",
           "lots": "Every Lot", "tour": "tours", "tours": "tours", "journey": "journey scenes",
           "campus": "campus scenes", "parking": "curb parking"}
# Local places outside medford/ a Medford page may link.
ALLOWED_OUTSIDE = ("docs/medford/", "data/medford/", "LICENSE", "evidence/README.md", "CONTRIBUTING.md")
# Files whose text is page data, not page links.
SKIP = ("data.js",)
LINK_JS = re.compile(r"""(?:href|src)\s*=\s*\\?["'`]([^"'`$\\]+)""")


class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links, self.slots = [], []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        for key in ("href", "src", "poster", "action"):
            if a.get(key):
                self.links.append(a[key])
        if a.get("data-slot"):
            self.slots.append((a["data-slot"], bool(a.get("href"))))


def links_in(path):
    text = path.read_text(encoding="utf-8", errors="replace")
    if path.suffix == ".html":
        # The atlas carries its data as one long base64 block; drop script bodies before parsing.
        body = re.sub(r"(<script\b[^>]*>)(.*?)(</script>)", lambda m: m.group(1) + m.group(3), text, flags=re.S)
        parser = Links()
        parser.feed(body)
        scripts = "\n".join(m.group(1) for m in re.finditer(r"<script\b[^>]*>(.*?)</script>", text, flags=re.S)
                            if len(m.group(1)) < 200_000)
        return parser.links + LINK_JS.findall(scripts), parser.slots
    return LINK_JS.findall(text), []


def tool(url):
    for seg in urlsplit(url).path.split("/"):
        name = unquote(seg).rsplit(".", 1)[0].lower()
        if name in NO_DATA:
            return NO_DATA[name]
    return None


def check(root=ROOT, pages=PAGES):
    root = Path(root)
    problems = []
    base = root / pages
    files = sorted(p for p in base.rglob("*") if p.suffix in (".html", ".js", ".mjs", ".css")
                   and p.name not in SKIP and ".test." not in p.name and "node_modules" not in p.parts)
    for path in files:
        rel = path.relative_to(root).as_posix()
        links, slots = links_in(path)
        for url in links:
            url = url.strip()
            if not url or url.startswith(("#", "data:", "mailto:", "javascript:", "blob:")):
                continue
            name = tool(url)
            if name:
                problems.append(f"{rel}: links {url}, a {name} tool with no Medford data")
                continue
            parts = urlsplit(url)
            if parts.scheme or parts.netloc:
                continue
            target = (path.parent / unquote(parts.path)).resolve()
            try:
                local = target.relative_to(root.resolve()).as_posix()
            except ValueError:
                problems.append(f"{rel}: links {url}, outside the repository")
                continue
            if target.is_dir():
                target = target / "index.html"
            if not target.exists():
                problems.append(f"{rel}: links {url}, which does not exist")
            elif not (local + "/").startswith(pages + "/") and not local.startswith(ALLOWED_OUTSIDE):
                problems.append(f"{rel}: links {url}, a page outside {pages}/ that is not a Medford doc")
        for slot, linked in slots:
            name = tool(slot)
            if name:
                problems.append(f"{rel}: slot {slot} names a {name} tool with no Medford data")
            elif not linked and (root / slot).exists():
                problems.append(f"{rel}: slot {slot} now exists; turn the slot into a link")
    return files, problems


DOCS = (("data/medford/README.md", None), ("BASELINE.md", "## Medford in 2026"))
MONTHS = "January|February|March|April|May|June|July|August|September|October|November|December"


def doc_text(root, path, heading):
    text = (Path(root) / path).read_text(encoding="utf-8")
    if heading:
        start = text.index(heading)
        end = text.find("\n## ", start + len(heading))
        text = text[start:] if end < 0 else text[start:end]
    return text


def check_docs(root=ROOT, docs=DOCS, run=None):
    """Problems with the counts in the Medford docs, as a list of strings."""
    root = Path(root)
    run = run or (lambda argv: subprocess.run([sys.executable, *argv[1:]], cwd=root, capture_output=True,
                                              text=True, check=True).stdout)
    problems, commands = [], 0
    for path, heading in docs:
        text = doc_text(root, path, heading)
        printed = set()
        for block in re.findall(r"```console\n(.*?)```", text, flags=re.S):
            cmd, expected = None, []
            for line in block.splitlines() + ["$ end"]:
                if line.startswith("$ "):
                    if cmd:
                        argv = shlex.split(cmd)
                        if argv[:2] != ["python3", "medford/counts.py"]:
                            problems.append(f"{path}: only medford/counts.py commands are rerun, not: {cmd}")
                        else:
                            commands += 1
                            got = run(argv).splitlines()
                            printed.update(n.replace(",", "") for line_ in got for n in re.findall(r"\d[\d,]*(?:\.\d+)?", line_))
                            if got != expected:
                                problems.append(f"{path}: `{cmd}` printed {got}, the text says {expected}")
                    cmd, expected = line[2:], []
                elif cmd:
                    expected.append(line)
        prose = re.sub(r"```.*?```", " ", text, flags=re.S)
        prose = re.sub(r"`[^`]*`|\]\([^)]*\)", " ", prose)
        prose = re.sub(rf"\d{{4}}-\d{{2}}(?:-\d{{2}})?|(?:{MONTHS}) \d{{1,2}}, \d{{4}}|EPSG \d+|SHA-256", " ", prose)
        for n in re.findall(r"(?<![\w.,])\d[\d,]*(?:\.\d+)?(?![\w])", prose):
            value = n.replace(",", "")
            if float(value) <= 10 or (value.isdigit() and 1900 <= int(value) <= 2099):
                continue
            if value not in printed:
                problems.append(f"{path}: {n} in the text is not printed by any command shown")
    return commands, problems


def main():
    if "--docs" in sys.argv[1:]:
        commands, problems = check_docs()
        for p in problems:
            print(p)
        if problems:
            sys.exit(f"{len(problems)} count problems in the Medford docs.")
        print(f"Medford docs checked: {commands} commands rerun, every count in the text matches.")
    files, problems = check()
    for p in problems:
        print(p)
    if problems:
        sys.exit(f"{len(problems)} link problems on the Medford pages.")
    print(f"Medford page links checked: {len(files)} files, no link to a tool without Medford data.")


if __name__ == "__main__":
    main()
