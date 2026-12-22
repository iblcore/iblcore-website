"""Tests for scripts/describe-papers-change.py.

    python3 -m unittest discover -s scripts -p "test_*.py"
"""

import importlib.util
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent / "describe-papers-change.py"
spec = importlib.util.spec_from_file_location("describe_papers_change", SCRIPT)
describe = importlib.util.module_from_spec(spec)
spec.loader.exec_module(describe)


def paper(id, title, doi="10.1/x", reference="Ref."):
    return {
        "id": id,
        "title": title,
        "main": id,
        "date": "2026-01-01",
        "versions": [{"openalex_id": id, "doi": doi, "url": f"https://doi.org/{doi}"}],
        "reference": reference,
    }


class Describe(unittest.TestCase):
    def test_added_removed_changed(self):
        before = [paper("W1", "Kept"), paper("W2", "Gone"), paper("W3", "Fixed", reference="Old ref.")]
        after = [paper("W1", "Kept"), paper("W3", "Fixed", reference="New ref."), paper("W4", "New", doi="10.1/new")]
        text = describe.describe(before, after)
        self.assertIn("1 added, 1 removed, 1 changed; 3 papers in all.", text)
        self.assertIn("### Added\n\n- 2026-01-01 · New · [10.1/new](https://doi.org/10.1/new)", text)
        self.assertIn("### Removed\n\n- 2026-01-01 · Gone", text)
        self.assertIn("Fixed · [10.1/x](https://doi.org/10.1/x) (reference)", text)
        self.assertIn("  - was: Old ref.\n  - now: New ref.", text)
        self.assertNotIn("· Kept ·", text)
        self.assertIn("## Where to look", text)

    def test_no_doi_links_to_url(self):
        p = paper("W5", "Conference paper", doi=None)
        p["versions"][0]["url"] = "https://example.org/paper"
        self.assertIn("· https://example.org/paper", describe.line(p))


if __name__ == "__main__":
    unittest.main()
