# Add a tool page

A tool is **a page of its own**: `content/resources/tools/<name>.md`,
made from the `tool` archetype. Its front matter holds the facts (card,
Overview, the How to get started buttons, How to cite, Related); its
Markdown body is the page's own text, a short introduction.

A tool links to other pages in two ways only. The project that made it
is written on the tool (`project:`). The pages that use it are **not**
written on the tool: each of them names it in its own `tools:`, and the
tool's Used in lists them by itself.

## What you get

- The page at `/resources/tools/<name>/`, top to bottom: the title and
  description, then the text column beside Overview and Related, then
  the band above the footer ("Need help with a tool?", set for every
  tool in `content/resources/tools/_index.md`). The text column is the
  page's own sections, then, drawn from front matter, each left out when
  empty:
  - How to get started: a button each for Documentation (`docs`), Code
    (`code`), each paper (`papers`) and Tutorial (`tutorial`), in that
    order;
  - Used in: the projects and datasets whose `tools:` names this tool;
  - How to cite: its `papers` and `citations`.
- Overview: Category (`tool_category`), Status (`tool_status`), Works with (`works_with`, if set), Made by (its `project:`, a
  link to the project).
- Related: the pages in its `related:`, each labeled by its kind. Left
  out when there are none.
- A card in the Tools catalogue (`/resources/tools/`), in `weight`
  order: its status as the pink label (if it has one), title,
  description, categories as tags, and its picture if it has one;
  filtered by category.
- On its project's page (from `project:`), a link under Outputs,
  labelled Tool.
- On each page whose `tools:` names it, a link first in that page's
  Related box, labelled Tool.
- On the Publications page, "See tool" under each of its papers.
- On the Resources page (`/resources/`), a card, only if it is listed in
  `featured` there (step 6).

## What to ask for

| Needed | Notes |
| --- | --- |
| Name and one-sentence description | What the tool does, for whom |
| Categories | One or more of `tool-category` in `data/tags.yaml`: Electrophysiology, Imaging, Video, Hardware, Data management, Compression, Analysis, Visualization |
| Status | Stable, In development or Community tool. Every tool has one; a released IBL tool is Stable |
| Links | Documentation, code (GitHub), a tutorial: those it has |
| The project that made it | A page under Research or Partners, if there is one |
| What it works with | Optional, a few words ("Neuropixels recordings") |
| Its papers | Optional: DOIs |
| Where it is used | Optional: projects and datasets on this site that use it |
| Text | One or two paragraphs: what it does and why it was built |
| A card picture | Optional; landscape, at least 960px wide |

## Steps

1. **Make the page** from the archetype:

       hugo new content resources/tools/<name>.md --kind tool

   `<name>` is lower case with hyphens (`wheel-tracker`); it becomes the
   address. The new file is full of comments: each field says what it is
   for. Fill it in (step 3). When it is done, delete the archetype's
   comments, the example text and picture in the body, and every field
   left empty (`tool_status: ""`, `project: ""`, `papers: []`…); keep a
   comment only where it says something about this tool (a
   `# PLACEHOLDER`).

2. **Add the card picture**, if there is one, as
   `assets/img/tools/<name>.png` (or `.jpg`, `.webp`; make the folder if
   it is not there), and write `image: { src: img/tools/<name>.png }`.
   It has no alt text: a card's picture is decoration, its title and
   description say what it is about. The card crops it to 4:3 beside the
   text (16:9 on phones), so keep what matters in the middle. Without a
   picture the card has none, like every tool so far.

3. **Fill in the front matter.** For example:

   ```yaml
   ---
   title: Wheel tracker
   description: "Turns the signal from the task's wheel into clean wheel position, velocity and movement times."
   weight: 9
   tool_category: [analysis]
   tool_status: in-development
   project: /research/projects/behavior
   works_with: IBL task recordings
   code: https://github.com/int-brain-lab/wheel-tracker
   tutorial: https://example.org/wheel-tracker-tutorial
   related: [/resources/datasets/behavior]
   ---
   ```

   The values come from fixed lists; an id that is not in its list stops
   `just check`, which names the list:

   | Field | Value |
   | --- | --- |
   | `title` | The tool's name, in sentence case. The archetype makes it from the file name in title case ("Wheel Tracker"): correct it. A name with its own capitals stays as it is (ONE, mtscomp) |
   | `description` | One plain sentence, in quotes |
   | `weight` | Order in the catalogue, lower first: the next number after the existing tools' (look at their `weight:`), unless asked to place it elsewhere |
   | `tool_category` | One or more ids from `tool-category` in `data/tags.yaml`: the card's tags, Overview's Category and the catalogue's filter. Never leave it empty (see Common mistakes) |
   | `tool_status` | `stable`, `in-development` or `community` (`tool-status`). Every tool has one; a released IBL tool is `stable` |
   | `project` | Optional: the site path of the project that made it (`/research/projects/behavior`). Overview shows it as Made by, and the project lists the tool under Outputs by itself |
   | `image` | Optional: step 2 |
   | `works_with` | Optional: a few words, shown in Overview |
   | `docs`, `code`, `tutorial` | Optional: full addresses (`https://…`), one button each |
   | `papers` | Optional: DOIs. Each must be in `data/papers.json` (step 5). Each becomes a Paper button and a citation |
   | `citations` | Optional: ids from `data/citations.yaml` (code, a registry entry) |
   | `citation_note` | Optional Markdown under the citations |
   | `related` | Optional: site paths of projects or datasets worth reading next. Not its own project, not a tool (there is no field for linking one tool to another). At most 4. Only this page shows them: the other page links back only if it lists this tool in its own `tools:` (if it uses it) |

4. **Write the text** under the front matter. Each `##` heading starts a
   section, with its pink label in braces. The archetype suggests one
   section labelled "What it does"; another label is fine if it fits
   better:

   ```markdown
   ## Wheel movements, measured the same way in every lab {label="What it does"}

   What the tool does, and why it was built: one or two paragraphs.
   ```

   A picture on a line of its own becomes a figure with a caption; the
   bracketed text is its alt text (what it shows, for someone who cannot
   see it), the quoted text its caption. Pictures go under
   `assets/img/tools/`. Written straight after a `##` heading, it sits
   beside that section's text, on the right (above it on phones);
   anywhere else it is full width:

   ```markdown
   ![Wheel position over one trial, with movement onsets marked](img/tools/wheel-tracker-trace.png "Movements found in one trial.")
   ```

   Do not write the links, the papers, the project or where it is used
   into the text: the template draws them from front matter. A page with
   no text yet is allowed (several tools have none): it shows only what
   the front matter gives.

5. **Bring in anything new the page names:**
   - **A paper not in `data/papers.json`:** follow step 5 of
     [add-a-dataset.md](add-a-dataset.md): it must be in the
     ibl-publications repository, then run
     `python3 scripts/fetch-publications.py`. Never add it by hand; if
     you cannot, leave it out of `papers:` and say so.
   - **A citation that is not a paper** (code, a release): add it to
     `data/citations.yaml` with an id, type and full reference.
   - **A category or status not in `data/tags.yaml`:** a category adds a
     chip to the catalogue's filter: ask before adding one.
   - **A project with no page yet:** leave `project:` out and say so;
     the check stops on a path that is not a page.

6. **Where it is used.** For each project or dataset that uses the tool,
   add the tool's site path to **that page's** `tools:`
   (`tools: [/resources/tools/iblsorter, /resources/tools/wheel-tracker]`).
   The tool's Used in then lists the page, and the page shows the tool
   first in its Related box. Only projects and datasets have `tools:`.
   Change only the pages you were told use it; if you think another
   does, ask. See [add-a-dataset.md](add-a-dataset.md) for a dataset's
   fields.

7. **Optional: feature it on the Resources page.** `featured` under
   `tools` in `content/resources/_index.md` lists the tools shown there
   (three now), by site path. Only when asked.

## Changing or removing a tool

- **Changing:** edit its file. Its project, the pages that use it and
  the Publications page follow by themselves. Changing its `title` is a
  plain change: the file name and address stay as they are. Fields go in
  the archetype's order (`archetypes/tool.md`).
- **Changing its project:** change `project:`. The old project's Outputs
  drops it and the new one's lists it.
- **No longer used somewhere:** remove the tool from that page's
  `tools:`; nothing changes on the tool's file.
- **Removing:** delete its file and card picture (and any pictures used
  only in its text), then everything that still names its path: other
  pages' `tools:`, the Resources page's `featured`, a news item's `url`.
  Search for it (`grep -rn "resources/tools/<name>" content data`);
  `just check` lists any left. DECISIONS.md (under Tools) may name the
  tool; update the note if it no longer applies.
- **Renaming the file:** the file name is the address, so renaming breaks
  links from outside the site. Ask first; if it must change, add
  `aliases: [/resources/tools/<old-name>/]` and update every `tools:`,
  `featured` and `url` that names the old path.

## Check

    just check

Then preview (`hugo server --renderToMemory`) and look at the new page
(on a phone width too: Overview comes first), its card in
`/resources/tools/`, its project's Outputs, and the Related box and the
tool's Used in for each page that names it in `tools:`.

## Common mistakes

- **Writing Used in on the tool.** There is no such field: each page that
  uses the tool names it in its own `tools:`.
- **The tool in another page's `related:`.** The check refuses it: a
  tool goes in `tools:`, or the tool's Used in would miss the page.
- **Its own project in `related:`.** Overview shows it as Made by;
  `just check` stops on the build warning "is listed twice".
- **Listing the tool on its project's page** (`outputs.links`). The
  project lists it by itself, from the tool's `project:`.
- **An empty `tool_category`** (`[]`). The check stops: a tool needs at
  least one category.
- **A link without `https://`** in `docs`, `code` or `tutorial`. The
  check stops: they must be full addresses.
- **A field named `type`.** Hugo keeps the word; the check refuses it.
  The kind of tool is `tool_category`.
- **Leaving the archetype's example picture** in the body
  (`img/tools/name.png`). The build stops: "there is no picture
  img/tools/name.png".
- **A `#` heading** in the text. The build stops: sections start at `##`.
