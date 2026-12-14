#!/usr/bin/env python3
"""Download IBL's paper list and write data/papers.json for the site.

    python3 scripts/fetch-publications.py

The list of papers is kept in the ibl-publications repository
(https://github.com/int-brain-lab/ibl-publications) and published as
https://int-brain-lab.github.io/ibl-publications/publications.json.
This script downloads it and, for each paper's main version, asks doi.org
for its details (authors, journal, volume, issue, pages) to write the
paper's reference, in Harvard style. The result is data/papers.json: the
downloaded list, each paper with two more fields: authors (as the
reference writes them: up to three, then et al.) and reference
(Markdown).
Commit it with the site, so building the site never needs the network
and every change to the list is a diff.

doi.org's own formatted references are not used: for a paper whose first
author is the consortium ("International Brain Laboratory") they leave the
name out, and Crossref's add an empty "Edited by". The details doi.org
returns are complete, so the reference is written here instead, in
Harvard style:

    International Brain Laboratory, Meshulam, L., Angelaki, D., et al.
    (2025) 'A brain-wide map of neural activity during complex
    behaviour', *Nature*, 645(8079), pp. 177-191.

A paper with no DOI (some conference papers) gets its reference from the
names and venue in the list itself. If doi.org cannot be reached for a
paper, the authors and reference it had in the previous data/papers.json
are kept, the file is still written, and the script exits with an error
naming the papers, so a scheduled run never commits a list quietly
incomplete.

Python 3.9 or later, standard library only.
"""

import json
import re
import sys
import time
import urllib.request
from pathlib import Path

SOURCE = "https://int-brain-lab.github.io/ibl-publications/publications.json"
OUTPUT = Path(__file__).resolve().parent.parent / "data" / "papers.json"
HEADERS = {"User-Agent": "iblcore-website publications fetch"}

# The consortium as some records (arXiv's) split it, as if a person's
# name: family "Laboratory", given "International Brain".
CONSORTIA = {"International Brain Laboratory", "The International Brain Laboratory"}


def get(url, accept="application/json"):
    request = urllib.request.Request(url, headers={**HEADERS, "Accept": accept})
    with urllib.request.urlopen(request, timeout=60) as response:
        return json.load(response)


# ---------- Names ----------

def consortium(author):
    """The author as a consortium ({"name": ...}) if they are one."""
    full = f"{author.get('given', '')} {author.get('family', '')}".strip()
    return {"name": full} if full in CONSORTIA else author


def initials(given):
    """'Jean-Paul' -> 'J.-P.', 'Shivashriganesh P.' -> 'S. P.'"""
    words = []
    for word in given.split():
        parts = [p for p in word.split("-") if p]
        words.append("-".join(p[0] + "." for p in parts))
    return " ".join(words)


def harvard_name(author):
    author = consortium(author)
    if author.get("name"):
        return author["name"]
    family = author.get("family", "")
    given = author.get("given", "")
    return f"{family}, {initials(given)}" if given else family


def harvard_authors(authors):
    """Up to three names; more than three: the first three, then et al."""
    names = [harvard_name(a) for a in authors]
    if len(names) > 3:
        return ", ".join(names[:3]) + ", et al."
    if len(names) > 1:
        return ", ".join(names[:-1]) + " and " + names[-1]
    return names[0] if names else ""


# ---------- Reference ----------

def first(value):
    return value[0] if isinstance(value, list) and value else value


def arxiv_id(doi):
    match = re.match(r"10\.48550/arxiv\.(.+)", doi or "", re.I)
    return match.group(1) if match else None


# Words that belong to a family name: "Saskia de Vries" is de Vries, S.
PARTICLES = {"da", "de", "del", "della", "der", "di", "du", "la", "le", "van", "von"}


def split_name(name):
    """'Ada B. Lovelace' -> family 'Lovelace', given 'Ada B.';
    'Saskia de Vries' -> family 'de Vries', given 'Saskia'."""
    words = name.split()
    start = len(words) - 1
    while start > 1 and words[start - 1] in PARTICLES:
        start -= 1
    return {"family": " ".join(words[start:]), "given": " ".join(words[:start])}


def from_list(version):
    """Details for a paper with no DOI, from the names and venue in the list."""
    authors = [split_name(name) for name in version.get("authors", []) if name.strip()]
    return {"author": authors, "container-title": version.get("venue")}


def reference(paper, version, details, authors):
    """A journal article: 'Title', *Journal*, volume(issue), pp. pages.
    A preprint: *Title*. arXiv:id, or *Title*. bioRxiv. [doi link]."""
    year = paper["date"][:4]
    title = paper["title"].strip().rstrip(".")
    doi = version["doi"]
    journal = first(details.get("container-title")) or version.get("venue") or ""
    if version["type"] in ("article", "review", "conference-paper") and journal:
        parts = [f"{authors} ({year}) '{title}', *{journal}*"]
        if details.get("volume"):
            parts.append(details["volume"] + (f"({details['issue']})" if details.get("issue") else ""))
        page = (details.get("page") or "").replace("–", "-")
        if "-" in page:
            parts.append("pp. " + page)
        elif page:  # one page, or an article number (e1009439)
            parts.append(page)
        elif details.get("article-number"):
            parts.append(details["article-number"])
        return ", ".join(parts) + "."
    arxiv = arxiv_id(doi)
    if arxiv:
        where = f"arXiv:{arxiv}"
    else:
        where = f"{version.get('venue') or details.get('publisher', '')}. [https://doi.org/{doi}](https://doi.org/{doi})"
    return f"{authors} ({year}) *{title}*. {where}."


# ---------- Main ----------

def check_shape(papers):
    """Stop with a clear message if the downloaded list is not as expected."""
    if not isinstance(papers, list):
        sys.exit(f"{SOURCE} is not a list of papers; has its format changed?")
    for paper in papers:
        missing = [k for k in ("id", "title", "date", "main", "versions") if k not in paper]
        if missing:
            sys.exit(f"{SOURCE}: paper {paper.get('id', '?')} has no {', '.join(missing)}; has its format changed?")


def main():
    papers = get(SOURCE)
    check_shape(papers)
    previous = {}
    if OUTPUT.exists():
        previous = {p["id"]: p for p in json.loads(OUTPUT.read_text())}
    failed = []
    for paper in papers:
        version = next((v for v in paper["versions"] if v["openalex_id"] == paper["main"]), None)
        try:
            if version is None:
                raise ValueError(f"its main version {paper['main']} is not among its versions")
            if version["doi"]:
                details = get(f"https://doi.org/{version['doi']}", "application/vnd.citationstyles.csl+json")
            else:
                details = from_list(version)
            authors = harvard_authors(details.get("author", []))
            paper["authors"] = authors
            paper["reference"] = reference(paper, version, details, authors)
        except Exception as error:  # keep what we had, and say so
            failed.append(f"{(version or {}).get('doi') or paper['id']}: {error}")
            for field in ("authors", "reference"):
                if field in previous.get(paper["id"], {}):
                    paper[field] = previous[paper["id"]][field]
        time.sleep(0.2)
    OUTPUT.write_text(json.dumps(papers, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(papers)} papers written to {OUTPUT}")
    if failed:
        print("Could not read, so the previous authors and reference are kept:", *failed, sep="\n  ", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
