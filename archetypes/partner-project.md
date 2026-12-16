---
# A partner or affiliate project page. Make one with:
#   hugo new content partners/projects/<name>.md --kind partner-project
# (or partners/affiliates/<name>.md, with project_type: affiliate).
# To list a project as a card only, with no page of its own, set
#   build: { render: never }
# Front matter holds data: the card, Overview, the labs, Outputs and
# Related. The Markdown below is the page's own text: each ## heading
# starts a subsection, with its pink label as an attribute. The labels
# below are suggestions (affiliates use "What the project asks" and "What
# the IBL Core does"): write ones that fit the page better, as a short
# What/How/Who phrase (AGENTS.md, Writing). The
# page then ends with Outputs (only if there are some), How to cite and
# the labs, drawn by the template.
# How pages link: the field says what it links to. A dataset, tool or
# event names the project it came from in its project:. A tool used:
# tools:. Any other project or dataset worth reading next: related:.
# A tool's page shows Used in by itself; a related page shows nothing.
# Outputs is mostly not written here: datasets and tools name this project
# (their project:), and so do events (data/events.yaml).

# A few words naming the project (the page title and its card).
title: "{{ replace .File.ContentBaseName "-" " " | humanize }}"
# One sentence under the title: what the project does.
description: ""
# Optional: the title on its card in Partner projects and Affiliates.
# Without it the card shows the lab's name, or for several labs the page
# title. Name a collaboration of two labs here: "Gonzalez-Cavelli collaboration".
card_title: ""
weight: 10                      # order in its catalogue

# ---------- Overview ----------
status: ongoing                 # id in data/tags.yaml (status)
project_type: partner           # partner here, affiliate in partners/affiliates/
cohort: cohort-1                # optional: id in data/tags.yaml (cohort), the
                                # application round; an affiliate may have none
completed:                      # when it was completed; shown once status is completed
modality: []                    # ids in data/tags.yaml (modality)
# Optional: the card's picture, under assets/img/partners/ (no alt
# text: a card's picture is decoration). Shown on its card on the
# Research pages (/research/, /research/projects/), not in the Partner
# projects catalogue; an affiliate needs none, so leave it empty there.
# Without one that card shows the picture of the project's dataset, if any.
#   image: { src: img/partners/<name>.webp }
image:
# The tools it uses: site paths in /resources/tools/. Shown first in the
# Related box, and each tool lists this page under its Used in.
tools: []

# ---------- The labs ----------
# One entry per lab, shown one after another; a collaboration has several.
labs:
  - name: ""                    # e.g. Cazettes Lab
    institution: ""             # grey line under the lab name: the institution only, no city
    # Where the lab is: one entry, or one per place for a group in several.
    # region: id in data/tags.yaml (region) (europe, north-america, ...), a
    # tag on the project's card. The coordinates are kept for a map; no page draws one yet.
    locations:
      - { city: "", country: "", region: "", latitude: 0, longitude: 0 }
    summary: ""                 # one or two sentences on what the lab studies
    # Links under the lab, in this order, each labeled as it should read:
    #   - { label: Lab website, url: "" }   (or Website, for a group that is not a lab)
    #   - { label: CNRS profile, url: "" }
    links: []
    # People, leads first: each an id in data/people.yaml (add anyone new
    # there, with their photo). A lead is on the first line, larger, and
    # named in Overview under their lead_role (an id in data/tags.yaml
    # (lead-role); Lead PI when left empty). role, optional, is
    # the line under a lead's name (their title); a lead without one shows
    # the lead role. Other members show their name only.
    people:
      - { person: "", lead: true, lead_role: "", role: "" }
      - { person: "" }

# ---------- Outputs ----------
# Anything it released with no page or event on this site, each written
# as it should read: { label: Website, text: Project page, url: "", description: "" }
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
# each labeled by its kind (a tool goes in tools:). Only this page shows
# them. At most 4 in the box, tools first; not its own project:.
related: []
---

## Write the question as a title {label="What the lab is asking"}

What the project asks and how it goes about it, in two short paragraphs.

## Write a title {label="What the IBL Core is doing"}

- What the IBL Core contributes, one item per line.
