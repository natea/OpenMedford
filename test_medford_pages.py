"""Tests for the Medford pages: the old parcel map address, the atlas fields and the page link check.

Run with the other root tests by `python3 -m unittest discover -s .`. Tests that need Node, the
build libraries or the ignored source archives skip when those are missing.
"""
import importlib.util
from pathlib import Path
import shutil
import unittest

ROOT = Path(__file__).resolve().parent
MAP = ROOT / "medford" / "map"


class ParcelMap(unittest.TestCase):
    """The parcel map was folded into the atlas. Its old address forwards links there."""

    def test_old_address_forwards_to_the_atlas_with_the_selection(self):
        html = (MAP / "index.html").read_text()
        self.assertIn('"redirect.js"', html)
        self.assertIn("default-src 'none'", html)
        self.assertNotIn("http://", html)
        self.assertNotIn("https://", html)
        self.assertIn('"../atlas.html" + location.hash', (MAP / "redirect.js").read_text())

    def test_atlas_carries_no_personal_assessor_field(self):
        import ast
        tree = ast.parse((ROOT / "massgis" / "atlas.py").read_text())
        fields = next(ast.literal_eval(n.value) for n in tree.body
                      if isinstance(n, ast.Assign) and getattr(n.targets[0], "id", "") == "ASSESSOR")
        for field in fields:
            for word in ("owner", "price", "sale", "ls_", "val", "name", "phone", "note"):
                self.assertNotIn(word, field)


if __name__ == "__main__":
    unittest.main()


def load_checker():
    spec = importlib.util.spec_from_file_location("medford_check_pages", ROOT / "medford" / "check_pages.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


class PageLinks(unittest.TestCase):
    """Task 3.8: no Medford page links a tool without Medford data, and every local link resolves."""

    def setUp(self):
        import tempfile
        self.check = load_checker()
        self.tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.tmp)
        (self.tmp / "medford" / "map").mkdir(parents=True)
        (self.tmp / "medford" / "map" / "index.html").write_text("<p>map</p>")
        (self.tmp / "docs" / "medford").mkdir(parents=True)
        (self.tmp / "docs" / "medford" / "CONTRIBUTING.md").write_text("help")
        (self.tmp / "walk.html").write_text("Cambridge")

    def problems(self, html, name="index.html"):
        (self.tmp / "medford" / name).write_text(html)
        return self.check.check(self.tmp)[1]

    def test_the_real_medford_pages_pass(self):
        files, problems = self.check.check()
        self.assertEqual(problems, [])
        self.assertTrue(any(f.name == "index.html" for f in files))

    def test_a_clean_page_passes(self):
        self.assertEqual(self.problems('<a href="map/">Map</a> <a href="../docs/medford/CONTRIBUTING.md">Help</a>'
                                       ' <a href="https://example.org/x">x</a> <a href="#top">top</a>'), [])

    def test_each_tool_without_medford_data_fails(self):
        for url in ("../shadow/", "shadow/index.html", "../envelopes.py", "../lots/#F_1", "../tour/?scene=a",
                    "../journey.html", "../journey/central/", "../campus/?site=mit", "../parking/",
                    "https://github.com/x/y/tree/main/shadow"):
            with self.subTest(url=url):
                found = self.problems(f'<a href="{url}">tool</a>')
                self.assertEqual(len(found), 1, found)
                self.assertIn("no Medford data", found[0])

    def test_a_link_in_a_script_is_read(self):
        (self.tmp / "medford" / "app.js").write_text('el.innerHTML = `<a href="../parking/">x</a>`;')
        self.assertTrue(any("curb parking" in p for p in self.check.check(self.tmp)[1]))

    def test_a_missing_file_fails(self):
        self.assertIn("does not exist", self.problems('<a href="streets/">Streets</a>')[0])

    def test_a_cambridge_page_fails(self):
        self.assertIn("outside medford/", self.problems('<a href="../walk.html">Walk</a>')[0])

    def test_a_slot_must_become_a_link_once_its_view_exists(self):
        html = '<article data-slot="medford/streets/">Streets</article>'
        self.assertEqual(self.problems(html), [])
        (self.tmp / "medford" / "streets").mkdir()
        (self.tmp / "medford" / "streets" / "index.html").write_text("streets")
        self.assertIn("turn the slot into a link", self.problems(html)[0])
        self.assertIn("no Medford data", self.problems('<article data-slot="medford/shadow/">x</article>')[0])


class DocCounts(unittest.TestCase):
    """Task 3.9: every count in the Medford docs is printed by a command shown in the text."""

    def test_the_real_docs_match(self):
        commands, problems = load_checker().check_docs()
        self.assertEqual(problems, [])
        self.assertGreater(commands, 20)

    def test_a_stale_output_or_a_bare_number_fails(self):
        import tempfile
        check = load_checker()
        tmp = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, tmp)
        doc = ("There are 1,234 rows and 99 others, dated 2026-12-27.\n\n```console\n"
               "$ python3 medford/counts.py t.csv\n1234 rows\n```\n")
        (tmp / "d.md").write_text(doc)
        run = lambda argv: "1234 rows\n"  # noqa: E731
        self.assertEqual(check.check_docs(tmp, (("d.md", None),), run)[1], ["d.md: 99 in the text is not printed by any command shown"])
        stale = lambda argv: "1235 rows\n"  # noqa: E731
        self.assertTrue(any("printed" in p for p in check.check_docs(tmp, (("d.md", None),), stale)[1]))
        (tmp / "d.md").write_text("```console\n$ rm -rf /\n```\n")
        self.assertIn("only medford/counts.py", check.check_docs(tmp, (("d.md", None),), run)[1][0])
