# Add a tool page

A tool is **a page of its own**: `content/resources/tools/<name>.md`,
made from the `tool` archetype. Its front matter holds the facts; its
Markdown body says what it is and what you can do with it. The archetype's comments say what
each field is for.

## Does it belong here?

The Tools catalogue lists software and hardware that the IBL developed,
or that the IBL uses in its own pipelines and on its own data. Each has
public code or documentation. If it is unclear whether a tool belongs,
ask.

Every tool has one status:

| Status | For |
| --- | --- |
| Stable (`stable`) | Released, maintained by the IBL Core and used in IBL pipelines |
| In development (`in-development`) | Public and usable, but still changing: its interface may not stay the same |
| Community tool (`community`) | Made and maintained by another group; the IBL uses it or contributes to it, and the IBL Core does not maintain it |

## What the page shows

The title and description, then the page's text beside two boxes:
Overview (Category, Status, Works with, and Made by from `project:`) and
Related. Under the text, each left out when empty:

- **How to use it — Getting started:** a button each for `website`,
  `docs`, `code`, each paper and `tutorial`;
- **Where it's used — Projects and data built with it:** every project
  and dataset whose `tools:` names this tool;
- **What to cite — Citing this tool:** its `papers` and `citations`.

It also appears, by itself, as a card in the Tools catalogue (by
`weight`, filtered by category and status), under its project's **What has come
out**, first in the Related box of each page that uses it, and as "See
tool" under its papers on Publications.

## What to ask for

| Needed | Notes |
| --- | --- |
| Name and one-sentence description | What the tool does, for whom |
| Why it belongs here, and its status | See above |
| Categories | One or more of: Electrophysiology, Imaging, Histology, Video, Hardware, Data management, Compression, Analysis, Visualization |
| Links | Website (for a web app), documentation, code (GitHub), a tutorial: those it has |
| Text | What it is, and what you can do with it. A GitHub link is enough to start: draft them from its README and documentation, and say what you drew from the code rather than the README |
| Optional | The project that made it, what it works with, its papers (DOIs), the projects and datasets on this site that use it, a card picture (landscape, at least 960px wide) |

## Steps

1. **Make the page:**

       hugo new content resources/tools/<name>.md --kind tool

   `<name>` is lower case with hyphens (`wheel-tracker`) and becomes the
   address. When the page is done, delete the archetype's comments, its
   example text and picture, and every field left empty.

2. **Fill in the front matter.** For example:

   ```yaml
   ---
   title: Wheel tracker
   description: "Turns the signal from the task's wheel into clean wheel position, velocity and movement times."
   weight: 7
   tool_category: [analysis]
   tool_status: in-development
   project: /research/projects/behavior
   works_with: IBL task recordings
   code: https://github.com/int-brain-lab/wheel-tracker
   related: [/resources/datasets/behavior]
   ---
   ```

   - `title`: sentence case. The archetype makes "Wheel Tracker" from
     the file name: correct it. A name with its own capitals stays (ONE,
     mtscomp).
   - `weight`: the next number after the last tool's, unless asked to
     place it elsewhere.
   - `tool_category` and `tool_status`: ids from `data/tags.yaml`. At
     least one category. A new category adds a filter chip: ask first.
   - `website`, `docs`, `code`, `tutorial`: full addresses, with
     `https://`. `website` is for a tool used in the browser (a web
     app): the address where it opens.
   - `papers`: DOIs that are in `data/papers.json`. A paper that is not
     must first be added to the ibl-publications repository, then
     `python3 scripts/fetch-publications.py` run (step 5 of
     [add-a-dataset.md](add-a-dataset.md)). Never edit the file by hand;
     if you cannot add it, leave it out and say so.
   - `citations`: anything else to cite (code, a release), by id in
     `data/citations.yaml`; add it there if it is new.
   - `project`: the page of the project that made it. Leave it out if
     that project has no page yet, and say so.
   - `related`: at most four projects or datasets worth reading next.
     Not its own project (Overview shows it) and not another tool.

3. **Add a card picture**, if there is one, as
   `assets/img/tools/<name>.png` (or `.jpg`, `.webp`), and write
   `image: { src: img/tools/<name>.png }`. No alt text: a card's picture
   is decoration. The card crops it to 4:3 (16:9 on phones): keep what
   matters in the middle.

4. **Write the text** under the front matter. Every tool has the same
   two sections, each with a heading that gives the answer:

   - **What it is:** a short paragraph. What the tool is, who makes it
     and what the IBL uses it for; anything the reader must know first
     (what it needs, "in alpha", what to cite).
   - **What you can do:** two to seven bullets, only things a user can
     do with it, each starting with a short bold phrase ("**Sort a
     recording.**") and one plain sentence.

   Write for a neuroscientist who has not used the tool: leave out the
   technical detail (file formats, libraries, internal methods) that its
   own documentation covers.

   ```markdown
   ## Wheel movements, measured the same way in every lab {label="What it is"}

   Wheel tracker turns the signal from the task's wheel into clean wheel
   movements. The IBL uses it for every session of its task.

   ## Clean wheel data from any session {label="What you can do"}

   - **Get position and velocity.** One sentence on it.
   - **Find movement times.** One sentence each.
   ```

   A picture on a line of its own becomes a figure; the bracketed text
   is its alt text, the quoted text its caption. Straight after a `##`
   heading it sits beside the text; elsewhere it is full width:

   ```markdown
   ![Wheel position over one trial, with movement onsets marked](img/tools/wheel-tracker-trace.png "Movements found in one trial.")
   ```

   Do not write the links, papers, project or where it is used into the
   text: the page draws them from front matter. A page with no text is
   allowed.

5. **Say where it is used.** Add the tool's path to the `tools:` of each
   project or dataset that uses it
   (`tools: [/resources/tools/iblsorter, /resources/tools/wheel-tracker]`).
   Never on the tool itself, and never in another page's `related:`.
   Change only the pages you were told use it; if you think another
   does, ask.

6. **Feature it on Resources** only when asked: `featured` under `tools`
   in `content/resources/_index.md` (three now).

## Changing or removing a tool

- **Changing:** edit its file; the pages that show it follow. A new
  `title` keeps the file name and address.
- **A page no longer uses it:** remove it from that page's `tools:`.
- **Removing:** delete its file and pictures, then every path that still
  names it (`grep -rn "resources/tools/<name>" content data`): other
  pages' `tools:`, `featured`, a news item's `url`. `just check` lists
  any left. Check DECISIONS.md (Tools) too.
- **Renaming the file** changes its address and breaks outside links:
  ask first. If it must change, add
  `aliases: [/resources/tools/<old-name>/]` and update every path that
  names the old one.

## Check

    just check

Then look, in the preview, at the page (on a phone width too), its card
in `/resources/tools/`, its project's What has come out, and each page
that names it in `tools:`.

What `just check` stops on, and why:

| Message or symptom | Cause |
| --- | --- |
| A path in `related:` is a tool | A tool goes in the using page's `tools:` |
| "is listed twice" | Its own project is also in `related:` |
| `tool_category` is empty | A tool needs at least one category |
| A link is not a full address | `website`, `docs`, `code` and `tutorial` need `https://` |
| A field named `type` | Hugo keeps the word: use `tool_category` |
| "there is no picture img/tools/name.png" | The archetype's example picture is still in the text |
| A `#` heading | Sections start at `##` |
