#!/usr/bin/env python3
"""Describe a change to data/papers.json as a pull request's description.

    python3 scripts/describe-papers-change.py BEFORE.json AFTER.json

Used by .github/workflows/update-papers.yml: BEFORE is the list on main,
AFTER the list scripts/fetch-publications.py has just written. Prints, in
Markdown, the papers added, removed and changed (with the fields that
changed), then where to look on the site, following the sections of
.github/PULL_REQUEST_TEMPLATE.md.

Python 3.9 or later, standard library only.
"""

import json
import sys
from pathlib import Path

# The fields worth naming when a paper changes, in the order they are named.
FIELDS = {
    "title": "title",
    "date": "date",
    "first_date": "first date",
    "main": "main version",
    "versions": "versions",
    "authors": "authors",
    "reference": "reference",
}


def main_version(paper):
    return next((v for v in paper.get("versions", []) if v.get("openalex_id") == paper.get("main")), {})


def line(paper):
    """'- 2025-09-03 · A brain-wide map... · [10.1038/...](https://doi.org/...)'"""
    version = main_version(paper)
    doi = version.get("doi")
    link = f"[{doi}](https://doi.org/{doi})" if doi else (version.get("url") or paper.get("id", ""))
    return f"- {paper.get('date', '')} · {paper.get('title', '')} · {link}"


def describe(before, after):
    old = {p["id"]: p for p in before}
    new = {p["id"]: p for p in after}
    added = [p for p in after if p["id"] not in old]
    removed = [p for p in before if p["id"] not in new]
    changed = []
    for paper in after:
        if paper["id"] in old and paper != old[paper["id"]]:
            previous = old[paper["id"]]
            fields = [name for key, name in FIELDS.items() if paper.get(key) != previous.get(key)]
            others = sorted(k for k in set(paper) | set(previous) if k not in FIELDS and paper.get(k) != previous.get(k))
            changed.append((paper, previous, fields + others))

    out = ["## What changed", ""]
    out.append(
        "Automatic update of `data/papers.json` from "
        "[ibl-publications](https://github.com/int-brain-lab/ibl-publications), "
        "made by `scripts/fetch-publications.py` (`.github/workflows/update-papers.yml`)."
    )
    counts = [f"{len(added)} added", f"{len(removed)} removed", f"{len(changed)} changed"]
    out += ["", f"{', '.join(counts)}; {len(after)} papers in all.", ""]

    if added:
        out += ["### Added", ""] + [line(p) for p in added] + [""]
    if removed:
        out += ["### Removed", ""] + [line(p) for p in removed] + [""]
        out += [
            "If a page still lists a removed paper's DOI in `papers:`, the build fails "
            "and names it: take it out of that page's `papers:` on `main`, and the next "
            "run brings this branch up to date.",
            "",
        ]
    if changed:
        out += ["### Changed", ""]
        for paper, previous, fields in changed:
            out.append(f"{line(paper)} ({', '.join(fields)})")
            if paper.get("reference") != previous.get("reference"):
                out += [f"  - was: {previous.get('reference', '')}", f"  - now: {paper.get('reference', '')}"]
        out.append("")

    out += [
        "## Where to look",
        "",
        "- Page: `/research/publications/` - check each added or changed paper: title, year, reference and links",
        "- Page: `/research/` - Latest papers shows the 4 newest",
        "- Page: `/` - What's new shows the 2 newest of news items and papers",
        "",
        "This pull request is kept up to date by the workflow: each run rebuilds the "
        "`bot/papers-update` branch from `main`, so commits pushed to it by hand are lost. "
        "Make any other change (such as adding a new paper's DOI to a page's `papers:`) "
        "in a separate pull request.",
    ]
    return "\n".join(out) + "\n"


def run():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    before, after = (json.loads(Path(name).read_text()) for name in sys.argv[1:])
    sys.stdout.write(describe(before, after))


if __name__ == "__main__":
    run()
