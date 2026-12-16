"""Tests for scripts/fetch-publications.py, without the network.

    python3 -m unittest discover -s scripts -p "test_*.py"
"""

import importlib.util
import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock

SCRIPT = Path(__file__).resolve().parent / "fetch-publications.py"
spec = importlib.util.spec_from_file_location("fetch_publications", SCRIPT)
fetch = importlib.util.module_from_spec(spec)
spec.loader.exec_module(fetch)

NATURE = {
    "author": [
        {"given": "Brain Laboratory", "family": "International"},
        {"name": "International Brain Laboratory"},
        {"given": "Leenoy", "family": "Meshulam"},
        {"given": "Dora", "family": "Angelaki"},
    ],
    "container-title": ["Nature"],
    "volume": "645",
    "issue": "8079",
    "page": "177–191",
}


class Names(unittest.TestCase):
    def test_initials(self):
        self.assertEqual(fetch.initials("Jean-Paul"), "J.-P.")
        self.assertEqual(fetch.initials("Shivashriganesh P."), "S. P.")

    def test_consortium_split_like_a_person(self):
        self.assertEqual(fetch.harvard_name({"given": "International Brain", "family": "Laboratory"}),
                         "International Brain Laboratory")

    def test_family_name_particles(self):
        self.assertEqual(fetch.split_name("Saskia de Vries"), {"family": "de Vries", "given": "Saskia"})
        self.assertEqual(fetch.split_name("Ada B. Lovelace"), {"family": "Lovelace", "given": "Ada B."})
        self.assertEqual(fetch.split_name("Ludwig van der Waals"), {"family": "van der Waals", "given": "Ludwig"})

    def test_up_to_three_then_et_al(self):
        people = [{"given": g, "family": f} for g, f in [("Ada", "One"), ("Bo", "Two"), ("Cy", "Three"), ("Di", "Four")]]
        self.assertEqual(fetch.harvard_authors(people[:1]), "One, A.")
        self.assertEqual(fetch.harvard_authors(people[:2]), "One, A. and Two, B.")
        self.assertEqual(fetch.harvard_authors(people[:3]), "One, A., Two, B. and Three, C.")
        self.assertEqual(fetch.harvard_authors(people), "One, A., Two, B., Three, C., et al.")


class References(unittest.TestCase):
    def test_journal_article(self):
        paper = {"date": "2025-09-03", "title": "A brain-wide map of neural activity during complex behaviour."}
        version = {"doi": "10.1038/s41586-025-09235-0", "type": "article", "venue": "Nature"}
        details = {**NATURE, "author": NATURE["author"][1:]}
        authors = fetch.harvard_authors(details["author"])
        self.assertEqual(
            fetch.reference(paper, version, details, authors),
            "International Brain Laboratory, Meshulam, L. and Angelaki, D. (2025) "
            "'A brain-wide map of neural activity during complex behaviour', *Nature*, 645(8079), pp. 177-191.")

    def test_arxiv_preprint(self):
        paper = {"date": "2025-01-01", "title": "A benchmark"}
        version = {"doi": "10.48550/arXiv.2501.00001", "type": "preprint", "venue": "arXiv"}
        self.assertEqual(fetch.reference(paper, version, {}, "One, A."), "One, A. (2025) *A benchmark*. arXiv:2501.00001.")


def paper(id, main, versions):
    return {"id": id, "title": "T", "date": "2024-01-01", "first_date": "2024-01-01", "main": main, "versions": versions}


class Main(unittest.TestCase):
    def run_main(self, listed, previous):
        """main() with the list and doi.org replaced; returns (exit code, written papers)."""
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / "papers.json"
            output.write_text(json.dumps(previous))

            def get(url, accept="application/json"):
                if url == fetch.SOURCE:
                    return json.loads(json.dumps(listed))
                if "unreachable" in url:
                    raise OSError("timed out")
                return {"author": [{"given": "Ada", "family": "One"}], "container-title": ["Neuron"]}

            with mock.patch.object(fetch, "get", get), mock.patch.object(fetch, "OUTPUT", output), \
                    mock.patch.object(fetch.time, "sleep"), mock.patch("sys.stdout"), mock.patch("sys.stderr"):
                try:
                    fetch.main()
                    code = 0
                except SystemExit as stop:
                    code = stop.code
            return code, json.loads(output.read_text())

    def test_writes_authors_and_reference(self):
        listed = [paper("W1", "W1", [{"openalex_id": "W1", "doi": "10.1/ok", "type": "article", "venue": "Neuron"}])]
        code, written = self.run_main(listed, [])
        self.assertEqual(code, 0)
        self.assertEqual(written[0]["authors"], "One, A.")
        self.assertEqual(written[0]["reference"], "One, A. (2024) 'T', *Neuron*.")

    def test_a_paper_not_read_keeps_what_it_had_and_fails(self):
        listed = [paper("W1", "W1", [{"openalex_id": "W1", "doi": "10.1/unreachable", "type": "article", "venue": "Neuron"}])]
        previous = [{"id": "W1", "authors": "Old, A.", "reference": "Old reference."}]
        code, written = self.run_main(listed, previous)
        self.assertEqual(code, 1)
        self.assertEqual((written[0]["authors"], written[0]["reference"]), ("Old, A.", "Old reference."))

    def test_a_missing_main_version_fails_with_the_paper_named(self):
        listed = [paper("W1", "W9", [{"openalex_id": "W1", "doi": "10.1/ok", "type": "article", "venue": "Neuron"}])]
        code, written = self.run_main(listed, [])
        self.assertEqual(code, 1)
        self.assertNotIn("reference", written[0])

    def test_a_list_of_another_shape_stops_before_writing(self):
        with self.assertRaises(SystemExit) as stop, mock.patch.object(fetch, "get", lambda *a, **k: {"papers": []}):
            fetch.main()
        self.assertIn("is not a list of papers", str(stop.exception.code))


if __name__ == "__main__":
    unittest.main()
