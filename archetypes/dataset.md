---
# A dataset page. Make one with:
#   hugo new content resources/datasets/<name>.md --kind dataset
# Front matter holds data: the card, the stats, Overview, Related, and
# the ids the page's fixed parts are drawn from. The Markdown below is the
# page's own text: each ## heading starts a subsection, with its pink label
# and an optional description as attributes. The labels below are
# suggestions: write ones that fit the page better. The
# page then ends with The task (with task:), What's in the dataset, Access
# the data and How to cite, drawn by the template.
# How pages link: the field says what it links to. The project it came
# from: project:. A tool: tools:. Any other project or dataset worth
# reading next: related:. The project shows this dataset in its Outputs
# and each tool in its Used in by themselves; a related page shows nothing.

title: "{{ replace .File.ContentBaseName "-" " " | humanize }}"
# One sentence, shown under the title, on the card and to search engines:
# what was recorded, by whom, and the question it was recorded to answer.
description: ""
weight: 10                               # order in the Datasets catalogue

# The card's picture in the Datasets catalogue. Under assets/ so it can be
# resized: supply it 1150px wide or more. No alt text: a card's picture is
# decoration, its title and description say what it is about.
image:
  src: "img/datasets/<name>.png"

# ---------- Stats: a strip of four figures under the page header ----------
# From the released data, not the paper. Value as readers see it ("138,545",
# "4.2M"). No value of 1.
stats:
  - { value: "", label: "Subjects" }
  - { value: "", label: "Sessions" }
  - { value: "", label: "Laboratories" }
  - { value: "", label: "Trials" }

# ---------- Overview ----------
# The project the data was collected for: the site path of its page
# (/research/projects/brainwide-map). Its title is the link text, and the
# project page lists this dataset under Outputs.
project: ""
modality: [neuropixels, behavior]       # ids from data/tags.yaml (modality); also the catalogue's filter
# Optional: the task the mice performed, as an id from data/tasks.yaml. At a
# glance shows its name, and a subsection after the page's text, "The
# task", its description and figure. Leave empty for a task not in that file, and
# describe the task in text.
task: ibl
# The tools it uses: site paths in /resources/tools/. Shown first in the
# Related box, and each tool lists this page under its Used in.
tools: []
release_date: ""                         # optional, YYYY-MM-DD; shown as month and year

# Where the data can be reached: route -> link, with the routes as ids from
# data/tags.yaml (access). Also the catalogue's filter and the Access the
# data part. An empty link shows "Coming soon".
access:
  one: ""

# ---------- The fixed parts at the end of the page ----------
# What's in the dataset: the data items this dataset contains, as ids from
# data/dataset_contents.yaml. The page groups them into columns by modality
# and shows each one's name and description from that file.
contents:
  - spike-sorted-activity
  - raw-electrophysiology
  - channel-locations
  - trial-events
  - wheel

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

## Write a title {label="The project"}

What the study set out to do and what it found.

## Write a title {label="The experiment"}

What was particular to these sessions: the animals, the protocol, the
recordings.
