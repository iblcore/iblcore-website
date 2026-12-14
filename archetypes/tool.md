---
# A tool page. Make one with:
#   hugo new content resources/tools/<name>.md --kind tool
# Front matter holds data: the card, Overview, the How to get started
# buttons and Related. The Markdown below is the page's own text: a short
# introduction, as one ## subsection labelled "What it does". The page
# then ends with How to get started (a button for each of docs, code,
# papers and tutorial it has), Used in and How to cite, drawn by the
# template; each is left out when empty.
# How pages link: the field says what it links to. The project it came
# from: project:. Any other project or dataset worth reading next:
# related:. Used in is not written here: it is the pages whose tools:
# names this tool.

title: "{{ replace .File.ContentBaseName "-" " " | humanize }}"
description: ""                  # one sentence: the header and the tool's card
weight: 10                       # order in the Tools catalogue
tool_category: []                # ids in data/tags.yaml (tool-category); also the catalogue's filter
tool_status: ""                  # optional: an id in data/tags.yaml (tool-status)
                                 # (in-development, community); none for a
                                 # released IBL tool
# Optional: the project that made the tool, the site path of its page.
# Overview shows it as Made by, and the project lists the tool under Outputs.
project: ""
# Optional: the card's picture, under assets/img/tools/ (no alt text: a
# card's picture is decoration). Without one the card has none.
#   image: { src: img/tools/<name>.png }
image:
works_with: ""                   # optional: what it runs on ("Neuropixels recordings")

# ---------- How to get started: a button each, those it has ----------
docs: ""                         # the documentation's address
code: ""                         # the code's address (GitHub)
tutorial: ""                     # a tutorial's address
# (a Paper button for each of its papers below)

# How to cite: its papers, by DOI (data/papers.json, from
# ibl-publications), shown first with Read the paper and listed on the
# Publications page with a link here; then anything else to cite
# (registry entry, code, data release), by id in data/citations.yaml;
# then an optional note, in Markdown.
papers: []
citations: []
citation_note: ""

# ---------- Related ----------
# Related: projects or datasets worth reading next, by site path, each
# labelled by its kind. Only this page shows them. At most 4; not its own
# project: (Overview shows it as Made by).
related: []
---

## What the tool does, in a few words {label="What it does"}

A short introduction: one or two paragraphs. A picture is optional: write
it on a line of its own, under assets/img/tools/, with its caption in
quotes.

![What the picture shows](img/tools/name.png "Caption")
