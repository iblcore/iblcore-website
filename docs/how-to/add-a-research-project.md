# Add a research project

A research project is IBL's own project, and **a page of its own**:
`content/research/projects/<name>.md`, made from the `research-project`
archetype. Its front matter holds the facts (card, Overview, Outputs
with no page here, Related, papers); its Markdown body is the page's own
text.

**Research project or partner project?** A project run by an outside lab
with the IBL Core's support is a partner project or an affiliate
([add-a-partner-project.md](add-a-partner-project.md)), even though
partner projects are also listed under Research. Never make a copy of a
partner project here: the Research projects catalogue lists them from
their own folder by itself.

## What you get

- The page at `/research/projects/<name>/`, top to bottom: the title and
  description, then the text column beside Overview and Related, then
  the band "Want to build on this work?" (`build-on-this-work`, set for
  the whole folder in `content/research/projects/_index.md`). The text
  column is the page's own sections, then, drawn from front matter and
  other pages: Outputs (only once there is something in it) and How to
  cite (only if it has `papers:` or `citations:`).
- Overview: Status, Project type, Modality, and Lead researcher (or Lead
  researchers; "Led by: The IBL collaboration" for `[IBL]`). A research
  project shows no dates (agreed 2026-12-15; partner projects and
  affiliates do). A row with no value is left out.
- Related: the tools it uses (`tools:`), then the pages in `related:`;
  at most 4 in all.
- A card in the Research projects catalogue (`/research/projects/`),
  labeled "Collaboration-wide project" or "Researcher-led project", with its
  status and modality tags ("Ongoing", "Neuropixels"…) and a picture: its own `image`, or else the picture of a dataset
  whose `project:` names it, or else none. The catalogue filters by
  project type, status and modality. Research projects come first, in
  `weight` order, then the partner projects.
- On the Research landing page (`/research/`), a card only if its path
  is in `projects.featured` in `content/research/_index.md` (step 7).
- On the Publications page (`/research/publications/`), "See project"
  under each of its papers.
- On each tool's page in `tools:`, a link under Used in.
- Its Outputs list its papers (`papers:`, each linking to the article,
  with its journal and year; How to cite gives their references), then
  every dataset and tool whose `project:` names it, and every event in `data/events.yaml` whose `project:` does. Those pages
  link back to it in their own Overview (Project; Made by on a tool).

## What to ask for

| Needed | Notes |
| --- | --- |
| Title and one-sentence description | The description is the line under the title and the card's text |
| Collaboration-wide or researcher-led | Collaboration-wide (id `platform`): a project of the whole collaboration, led by IBL. Researcher-led (id `personal`): a project run by one or two named researchers (Autism, Aging) |
| Status | Ongoing or completed |
| Lead researchers | People on the site (or to add), or IBL for the whole collaboration |
| What was recorded | Modalities: Neuropixels, widefield, behavior, video… |
| Tools it uses | Only tools with a page under `/resources/tools/` |
| Its papers | DOIs |
| What it released | Datasets, tools and events with a page or entry here name the project themselves; anything else (a website, code, a leaderboard) is a link with its words |
| A card picture | Optional; at least 1150px wide. Without one, the card uses its dataset's picture |
| Text | Two or three sections: the question, what was done, what was found |

## Steps

1. **Make the page** from the archetype, at the root of the repository:

       hugo new content research/projects/<name>.md --kind research-project

   `<name>` is lower case with hyphens (`sleep-states`); it becomes the
   address. The new file is full of comments: each field says what it
   is for. Fill it in (steps 2 to 5). The archetype writes the title in
   title case ("Sleep States"): change it to sentence case. When it is
   done, delete the archetype's comments and every field left empty
   (`tools: []`, `image:`, `citation_note: ""`…), as the existing
   project pages do.

2. **Fill in the front matter.** Values come from fixed lists; an id
   that is not in its list stops `just check`, which names the list.
   A filled-in example:

   ```yaml
   ---
   title: Sleep states
   description: How brain-wide activity changes as mice move between sleep and waking.
   weight: 10
   status: completed
   project_type: personal
   leads: [gaelle-chapuis, mayo-faulkner]
   modality: [neuropixels, video]
   tools: [/resources/tools/iblsorter]
   image: { src: img/projects/sleep-states.png }
   outputs:
     links:
       - { label: Code, text: Analysis code, url: "https://github.com/int-brain-lab/sleep-states", description: The notebooks behind every figure. }
   papers:
     - 10.1038/s41586-025-09235-0
   related: [/research/projects/brainwide-map]
   ---
   ```

   | Field | Value |
   | --- | --- |
   | `title`, `description` | Plain text, sentence case; the description is one sentence |
   | `weight` | Order in the catalogue, lower first: the next number after the existing research projects' (the highest is 9 today), unless asked to place it elsewhere |
   | `status` | `ongoing` or `completed` (`status` in `data/tags.yaml`) |
   | `project_type` | `platform` (shown "Collaboration-wide") or `personal` (shown "Researcher-led"); nothing else is allowed in this folder |
   | `leads` | Ids in `data/people.yaml`, or `IBL` for the whole collaboration (a collaboration-wide project: `leads: [IBL]`). Shown as names only, "A and B", in Overview; `[IBL]` alone is shown "Led by: The IBL collaboration". Leave the field out if the leads are not known yet |
   | `modality` | Ids from `modality` in `data/tags.yaml`: the card's tags and a filter |
   | `tools` | Site paths of the tools it uses: `[/resources/tools/iblsorter]`. They lead the Related box, and each tool lists this page under Used in by itself |
   | `image` | Optional card picture, `{ src: img/projects/<name>.png }`; no alt text (a card's picture is decoration) |
   | `outputs.links` | Only what it released with **no page or event on this site**: `{ label, text, url, description }`, each written as it should read (`label: Website`, `text: Leaderboard`). `description` is optional |
   | `papers` | DOIs. Each must be in `data/papers.json` (step 6) |
   | `citations`, `citation_note` | Rare on projects: code, data releases and registry entries are cited on the dataset pages |
   | `related` | Site paths of other projects or datasets worth reading next. Not tools. Only this page shows them: the other page links back only if it lists this one in its own `related:` (ask whether it should). Tools and related together: at most 4 |

3. **Name the leads.** A lead is an id in `data/people.yaml`. Search the
   file for their name first. Someone new gets an entry and a photo (or
   `photo: false`) as in [add-a-person.md](add-a-person.md), steps 1 and
   2: without either, the build stops, even though the project page shows
   only their name. A lead who is not on the team has no `group`, so
   they are not added to the Team page.

4. **Add the card picture**, if there is one, as
   `assets/img/projects/<name>.png` (or `.jpg`, `.webp`). Without one,
   leave `image` out.

5. **Write the text** under the front matter. Each `##` heading starts a
   section, with its pink label in braces. The archetype suggests "What
   we asked", "What we did" ("What we are doing" while the project is
   ongoing) and "What we found"; other labels are fine if they fit
   better (IBL BrainWideBench uses "What it is"):

   ```markdown
   ## Does the brain sleep all at once? {label="What we asked"}

   What the project asks, in one short paragraph.

   ## Recordings across the sleep cycle {label="What we did"}

   How the project went about it.

   ## Sleep moves through the brain in waves {label="What we found"}

   The main results, and where to read more.
   ```

   A picture on a line of its own becomes a figure: the bracketed text
   is its alt text, the quoted text its caption. Pictures go under
   `assets/img/projects/`; a video is an `.mp4` under `static/images/`,
   with a `.jpg` of the same name beside it as its poster. Written
   straight after a `##` heading, it sits beside that section's text, on
   the right (above it on phones); anywhere else it is full width:

   ```markdown
   ![Probe tracks through a sleeping mouse's brain](img/projects/sleep-states-probes.png "Every insertion in the project.")
   ```

6. **Bring in anything new the page names:**
   - **A paper not in `data/papers.json`:** it must first be in the
     ibl-publications repository; then run
     `python3 scripts/fetch-publications.py`. Never add it by hand. If
     it is not in ibl-publications yet, leave it out of `papers:` and say
     so in your hand-back.
   - **Its datasets, tools and events:** they are written on their own
     pages, with `project: /research/projects/<name>`, and appear under
     Outputs by themselves. Do not list them here (not in
     `outputs.links`, not in `related:`). If they are not on the site yet,
     see [add-a-dataset.md](add-a-dataset.md),
     [add-a-tool.md](add-a-tool.md) and [add-an-event.md](add-an-event.md).
   - **A modality not in `data/tags.yaml`:** this adds a filter chip to
     the catalogues: ask before adding it.

7. **Optional: feature it on the Research landing page.** Add its path
   to `projects.featured` in `content/research/_index.md`, where the
   order is the order on the page. Only when asked.

## Changing or removing a project

- **Changing:** edit its file. Fields go in the archetype's order
  (`archetypes/research-project.md`). Changing the `title` is a plain
  change: the file name and address stay. If the same name appears
  elsewhere (its dataset's title), point it out rather than changing it.
- **Completed:** set `status: completed` (research projects show no
  dates, so there is no `completed:` to add). Change the section label "What we are doing" if the text now
  says what was done.
- **A lead leaves the project:** remove their id from `leads:`. Their
  entry in `data/people.yaml` stays unless you were asked to remove
  them from the site ([add-a-person.md](add-a-person.md)).
- **Removing:** delete its file and card picture, then deal with
  anything that still names its path: a dataset's, tool's or event's
  `project:` (ask: they lose their project), another page's `related:`,
  `projects.featured` on the Research landing page, a news item's
  `url`, links in Markdown text. `just check` lists them all. Search
  too (`grep -rn "research/projects/<name>" content data`).
- **Renaming the file:** the file name is the address, so renaming
  breaks links from outside the site. Ask first; if it must change,
  add `aliases: [/research/projects/<old-name>/]` to keep the old
  address working, and change every site path that names it.

## Check

    just check

Then preview (`hugo server --renderToMemory`) and look at the new page
(on a phone width too), its card in `/research/projects/`, the Research
landing page if it is featured, each of its tools' Used in, and its
papers on `/research/publications/`.

## Common mistakes

- **Writing a person's name in `leads:`** instead of their id. Only `IBL`
  is written as a word.
- **Listing its datasets, tools or events here** (in `related:` or
  `outputs.links`). They name the project in their own `project:`, and
  the project lists them under Outputs by itself.
- **A tool in `related:`.** Tools go in `tools:`; the check refuses a
  tool in `related:`.
- **More than 4 links in Related** (`tools:` and `related:` together),
  or a page in both. The build warns, and `just check` fails.
- **`project_type: partner`** here. Partner projects live in
  `content/partners/projects/`; the check allows only `platform` or
  `personal` in this folder.
- **A `#` heading** in the text. The build stops: sections start at `##`.
  A `##` heading whose id is one the template uses ("Overview",
  "Related", "What has come out", "What to cite"…, the list in
  `_markup/render-heading.html`) also fails `just check`: give it
  another id with `{#an-id}`.
- **Leaving the archetype's title case** ("Sleep States") or its empty
  fields and comments in.
