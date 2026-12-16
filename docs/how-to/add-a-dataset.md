# Add a dataset page

A dataset is **a page of its own**:
`content/resources/datasets/<name>.md`, made from the `dataset`
archetype. Its front matter holds the facts (card, stats, Overview,
where to get it, what it contains, how to cite); its Markdown body is
the page's own text.

## What you get

- The page at `/resources/datasets/<name>/`, top to bottom: the title and
  description, four stats, then the text column beside Overview and
  Related, then the band above the footer. The text column is the page's
  own sections, then, drawn from front matter: What the mice did (if it
  has `task:`), What's in it, How to get it and What to cite.
- A card in the Datasets catalogue (`/resources/datasets/`), with its
  picture and modality tags, filtered by modality and access route.
- On its project's page, a link under Outputs (from `project:`).
- On each tool's page in `tools:`, a link under Used in.
- On the Publications page, "See dataset" under each of its papers.

## What to ask for

| Needed | Notes |
| --- | --- |
| Name and one-sentence description | What was recorded, by whom, and the question it answers |
| A card picture | At least 1150px wide; an illustration rather than a photo works best |
| Four stats | From the released data: value and label ("138,545" Trials) |
| The project it came from | A page under Research or Partners, if there is one |
| What was recorded | Modalities: Neuropixels, widefield, behavior, video… |
| The task | If the mice ran a task in `data/tasks.yaml` (the IBL task is `ibl`) |
| Where to get it | A link per route: ONE, DANDI, the Data Explorer… |
| What it contains | The kinds of data, to match against `data/dataset_contents.yaml` |
| Its papers | DOIs |
| Text | Two or three sections: why it was collected and what was found, what was particular about the experiment |

## Steps

1. **Make the page** from the archetype:

       hugo new content resources/datasets/<name>.md --kind dataset

   `<name>` is lower case with hyphens (`ephys-autism`); it becomes the
   address. The new file is full of comments: each field says what it is
   for. Fill it in top to bottom (step 3). When it is done, delete the
   archetype's comments and every field left empty (`tools: []`…), as the existing dataset pages do; keep a comment
   only where it says something about this dataset (a `# PLACEHOLDER`).

2. **Add the card picture** as `assets/img/datasets/<name>.png` (or
   `.jpg`, `.webp`), and set `image.src` to `img/datasets/<name>.png`.
   It has no alt text: a card's picture is decoration, its title and
   description say what it is about.

3. **Fill in the front matter.** The values come from fixed lists; an id
   that is not in its list stops `just check`, which names the list:

   | Field | Value |
   | --- | --- |
   | `title`, `description` | Plain text; the description is one sentence |
   | `weight` | Order in the catalogue, lower first: the next number after the existing datasets', unless asked to place it elsewhere |
   | `stats` | Four `{ value, label }` (the strip is designed for four), values as text ("4.2M"), from the released data, never a value of 1. Use the archetype's labels (Subjects, Sessions, Laboratories, Trials) when the figures are those, whatever words the requester used ("mice", "labs"), so datasets compare; another measure gets its own label ("Cortical regions") |
   | `project` | The project's site path: `/research/projects/autism`. Its page lists this dataset under Outputs by itself. A new project: [add-a-research-project.md](add-a-research-project.md) |
   | `modality` | Ids from `modality` in `data/tags.yaml`; they are the card's tags and the catalogue's filter |
   | `task` | An id from `data/tasks.yaml`, or leave it out and describe the task in the text |
   | `tools` | Site paths of tools used on the data that have a page here: `[/resources/tools/iblsorter]`. They lead the Related box, and each tool lists this page under Used in. A tool with no page (suite2p) is named in the text instead, where it matters; there is no field for it. A new tool page: [add-a-tool.md](add-a-tool.md) |
   | `access` | Route id from `access` in `data/tags.yaml`, then its link: `one: https://…`. An empty link shows "Coming soon" |
   | `contents` | Ids from `data/dataset_contents.yaml`, grouped on the page by modality |
   | `papers` | DOIs. Each must be in `data/papers.json` (step 5) |
   | `citations` | Ids from `data/citations.yaml`: registry entries, code, data releases |
   | `citation_note` | Optional Markdown under the citations |
   | `related` | Site paths of other projects or datasets worth reading next. Not its own project, not tools. At most 4 in the Related box, tools included. Only this page shows them: the other page links back only if it lists this one in its own `related:` |

4. **Write the text** under the front matter. Each `##` heading starts a
   section, with its pink label in braces. The archetype suggests "Why
   it was collected" and "How it was recorded"; other labels are fine if
   they fit better, as a short What/How/Why phrase (AGENTS.md, Writing):

   ```markdown
   ## Decision-making across the whole brain {label="Why it was collected"}

   What the study set out to do and what it found.

   ## Recordings in 12 labs {label="How it was recorded"}

   What was particular to these sessions.
   ```

   A picture on a line of its own becomes a figure with a caption; the
   bracketed text is its alt text (what it shows, for someone who cannot
   see it), the quoted text its caption. Written straight after a `##`
   heading, it sits beside that section's text, on the right (above it on
   phones); anywhere else it is full width:

   ```markdown
   ![Probe tracks through a mouse brain](img/datasets/ephys-autism-probes.png "Every insertion in the dataset.")
   ```

   Pictures go under `assets/img/datasets/`. A video is an `.mp4` under
   `static/images/`, with a `.jpg` of the same name beside it as its
   poster, written the same way (`images/name.mp4`).

5. **Bring in anything new the page names:**
   - **A paper not in `data/papers.json`:** it must first be in the
     ibl-publications repository; then run
     `python3 scripts/fetch-publications.py` (it needs the network).
     Never add it to `papers.json` by hand. If the paper is not in
     ibl-publications yet (a new preprint), or you cannot run the script,
     leave it out of `papers:` and say so in your hand-back: it is added
     once it is in ibl-publications. Do not put it in `citations.yaml`
     meanwhile; that file is for what is not a paper.
   - **A kind of data not in `data/dataset_contents.yaml`:** reuse an
     existing entry when its description is true of this dataset as
     written (some are specific: `raw-video` names three cameras). When it
     is not, or you cannot tell, add a new entry (id, modality, name,
     description) and say which you were unsure of. Entries are grouped
     by modality under `# ---------- <modality> ----------` comments; a
     modality with no group yet gets a new one, placed in the order of
     `modality` in `data/tags.yaml`.
   - **A modality or access route not in `data/tags.yaml`:** this adds a
     filter chip to the catalogue: ask before adding it.
   - **A citation that is not a paper:** add it to `data/citations.yaml`
     with an id, type and full reference.

6. **Optional: feature it on the Resources page.** `featured` under
   `datasets` in `content/resources/_index.md` lists the datasets shown
   there, each with its pink label. Only when asked.

## Changing or removing a dataset

- **Changing:** edit its file. Its project, tools and the Publications
  page follow by themselves. Changing its `title` ("call it X now") is
  a plain change: the file name and address stay as they are. If the
  same name appears elsewhere (its project's title), point it out
  rather than changing it. Fields go in the archetype's order
  (`archetypes/dataset.md`), which shows each one written out.
- **Removing:** delete its file and card picture, then anything that
  still names its path: another page's `related:`, the Resources page's
  `featured`, a news item's `url`. `just check` lists them.
- **Renaming the file:** the file name is the address, so renaming breaks
  links from outside the site. Ask first; if it must change, add
  `aliases: [/resources/datasets/<old-name>/]` to keep the old address
  working.

## Check

    just check

Then preview (`hugo server --renderToMemory`) and look at the new page
(on a phone width too), its card in `/resources/datasets/`, its
project's Outputs, and each of its tools' Used in.

## Common mistakes

- **Writing the project, tools with a page, papers or access routes into
  the text.** They come from front matter and are drawn by the template;
  the text is only the study and the experiment.
- **A `#` heading** in the text. The build stops: sections start at `##`.
- **A tool in `related:`.** Tools go in `tools:`; the check refuses a
  tool in `related:`, because the tool's Used in would miss the page.
- **Listing the dataset on its project's page.** The project lists it by
  itself, from the dataset's `project:`.
- **A paper DOI written by hand** into `data/papers.json`. Run the fetch
  script instead.
- **Leaving archetype example values in** (`img/datasets/<name>.png`, an
  empty stat). `just check` fails and names each one: an error, unlike
  the list of placeholders it prints for the rest of the site.
