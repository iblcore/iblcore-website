---
# A research project page (IBL's own). Make one with:
#   hugo new content research/projects/<name>.md --kind research-project
# Front matter holds data: the card, Overview, Outputs and Related. The
# Markdown below is the page's own text: each ## heading starts a
# subsection, with its pink label as an attribute. The labels below are
# suggestions (while the project is ongoing, "What we are doing"): write
# ones that fit the page better. The
# page then ends with Outputs (only if there are some) and How to cite,
# drawn by the template.
# How pages link: the field says what it links to. A dataset, tool or
# event names the project it came from in its project:. A tool used:
# tools:. Any other project or dataset worth reading next: related:.
# A tool's page shows Used in by itself; a related page shows nothing.
# Outputs is mostly not written here: datasets and tools name this project
# (their project:), and so do events (data/events.yaml).

title: "{{ replace .File.ContentBaseName "-" " " | humanize }}"
description: ""                 # one sentence: the page header and its card
weight: 10                      # order in the Research projects catalogue

# ---------- Overview ----------
status: ongoing                 # id from data/tags.yaml (status)
project_type: platform          # platform or personal (data/tags.yaml (project-type))
started:                        # when it started, YYYY-MM-DD; shown as month and year
completed:                      # when it was completed; shown once status is completed
leads: [IBL]                    # lead researchers: ids in data/people.yaml,
                                # or IBL for the whole collaboration
modality: []                    # ids from data/tags.yaml (modality)
# The tools it uses: site paths in /resources/tools/. Shown first in the
# Related box, and each tool lists this page under its Used in.
tools: []
# Optional: the card's picture, under assets/img/projects/ (no alt text:
# a card's picture is decoration). Without one the card shows the picture
# of the project's dataset.
#   image: { src: img/projects/<name>.png }
image:

# ---------- Outputs ----------
# Anything it released with no page or event on this site, each written
# as it should read: { label: Website, text: Leaderboard, url: "", description: "" }
outputs:
  links: []

# How to cite: its papers, by DOI (data/papers.json, from
# ibl-publications), shown first with Read the paper and listed on the
# Publications page with a link here; then anything else to cite
# (registry entry, code, data release), by id in data/citations.yaml;
# then an optional note, in Markdown.
papers: []
citations: []
citation_note: ""

# ---------- Related ----------
# Related: other projects or datasets worth reading next, by site path,
# each labelled by its kind (a tool goes in tools:). Only this page shows
# them. At most 4 in the box, tools first; not its own project:.
related: []
---

## Write the question as a title {label="The question"}

To write: what the project asks, in one short paragraph.

## Write a title {label="What we did"}

To write: how the project goes about it.

## Write a title {label="What we found"}

To write: the main results, and where to read more.
