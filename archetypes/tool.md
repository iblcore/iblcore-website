---
# A tool page. Make one with:
#   hugo new content resources/tools/<name>.md --kind tool
# Front matter holds data: the card, Overview, the Getting started
# buttons and Related. The Markdown below is the page's own text: a short
# two ## subsections: "What it is" (a short paragraph) and "What you
# can do" (bullets of what a user can do, each with a bold start). The page
# then ends with Getting started (a button for each of website, docs, code,
# papers and tutorial it has), Where it's used and What to cite, drawn by
# the template; each is left out when empty. docs/how-to/add-a-tool.md
# says which tools belong here and what each status means.
# How pages link: the field says what it links to. The project it came
# from: project:. Any other project or dataset worth reading next:
# related:. Where it's used is not written here: it is the pages whose
# tools: names this tool.

title: "{{ replace .File.ContentBaseName "-" " " | humanize }}"
description: ""                  # one sentence: the header and the tool's card
weight: 10                       # order in the Tools catalogue: the next after the last tool's
tool_category: []                # ids in data/tags.yaml (tool-category); also the catalogue's filter
tool_status: ""                  # an id in data/tags.yaml (tool-status):
                                 # stable, in-development or community
# Optional: the project that made the tool, the site path of its page.
# Overview shows it as Project, and the project lists it under What has come out.
project: ""
# Optional: the card's picture, under assets/img/tools/ (no alt text: a
# card's picture is decoration). Without one the card has none.
#   image: { src: img/tools/<name>.png }
image:
works_with: ""                   # optional: what it runs on ("Neuropixels recordings")

# ---------- Getting started: a button each, those it has ----------
website: ""                      # where it is used in the browser (a web app)
docs: ""                         # the documentation's address
code: ""                         # the code's address (GitHub)
tutorial: ""                     # a tutorial's address
# (a Paper button for each of its papers below)

# What to cite: its papers, by DOI (data/papers.json, from
# ibl-publications), shown first with Read the paper and listed on the
# Publications page with a link here; then anything else to cite
# (registry entry, code, data release), by id in data/citations.yaml;
# then an optional note, in Markdown.
papers: []
citations: []
citation_note: ""

# ---------- Related ----------
# Related: projects or datasets worth reading next, by site path, each
# labeled by its kind. Only this page shows them. At most 4; not its own
# project: (Overview shows it as Project).
related: []
---

## What the tool is, in a few words {label="What it is"}

A short paragraph: what the tool is, who makes it and what the IBL uses
it for.

## What you can do with it, in a few words {label="What you can do"}

- **Do one thing.** One plain sentence on it.
- **Do another.** Two to seven in all.

A picture is optional: write it on a line of its own, under
assets/img/tools/, with its caption in quotes.

![What the picture shows](img/tools/name.png "Caption")
