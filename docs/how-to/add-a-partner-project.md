# Add a partner project or an affiliate

A partner project and an affiliate are each **a page of its own**, made
from the same `partner-project` archetype and drawn by the same template
as research projects. Only the folder and `project_type` differ:

| It is | File | `project_type` |
| --- | --- | --- |
| A partner project: an outside group on a defined project with sustained support from the IBL Core, selected in an application round | `content/partners/projects/<name>.md` | `partner` |
| An affiliate: a group with light-touch guidance and access to the IBL community | `content/partners/affiliates/<name>.md` | `affiliate` |

If the request does not say which, ask. Front matter holds the facts
(card, Overview, the labs and their people, Outputs, Related, papers);
the Markdown body is the page's own text. People are never written on
the page: each is an id in `data/people.yaml`
([add-a-person.md](add-a-person.md)).

## What you get

- The page at `/partners/projects/<name>/` or
  `/partners/affiliates/<name>/`, top to bottom: the title and
  description, then the text column beside Overview and Related, then
  the band ("Want to become a partner?" or "Want to become an
  affiliate?", set for the whole folder in its `_index.md`). The text
  column is the page's own sections, then Outputs (only once there is
  something in it), How to cite (only with `papers:` or `citations:`),
  and then each lab, one after another: its name, institution and place
  ("Marseille, France", from its `locations`) under the label "Who leads it", or "Who co-leads it" over each when there
  are several; the leads' photos, larger, each with
  a role line; the other members' photos and names; the summary; the
  links.
- Overview: Status, Project type, Call (`cohort`, if set), Modality, then a row
  per lead role across all the labs ("Lead PI", "Lead PIs", "Project
  lead", "Point of contact"), and Completed (only when the status is
  `completed`). A row with no value is left out.
- Related: the tools it uses (`tools:`), then the pages in `related:`;
  at most 4 in all.
- A card in the Partner projects catalogue (`/partners/projects/`) or
  the Affiliates catalogue (`/partners/affiliates/`), in `weight` order,
  filtered by region. The card shows the photos of the first two leads
  who have one; the place ("Marseille, France" for one place, or the
  cities, "New York and Montevideo", for several); the title (below);
  the leads' names; the description; and the regions as tags.
- The card's title is `card_title` if set; otherwise the lab's name for
  one lab, or the page title for several.
- A partner project (not an affiliate) also appears:
  - on the Partners landing page (`/partners/`), as a card without the
    description and tags;
  - in the Research projects catalogue (`/research/projects/`), after
    the research projects, labeled "Partner project", with its
    status and modality tags and its card picture: `image: { src: img/partners/<file> }`
    in its front matter (Flexible foraging and Cost-benefit decisions have one), or else the picture
    of a dataset whose `project:` names it. Without either, the card has
    no picture.
- On the Research landing page (`/research/`) only if its path is in
  `projects.featured` in `content/research/_index.md`. The case study
  (`/partners/case-study/`) is about one partner project, named in its
  front matter (`project:`); today Flexible foraging. It is hidden for
  now (`draft: true`): see the comment on that line to bring it back.
- On the Publications page, "See project" under each of its papers; on
  each tool's page in `tools:`, a link under Used in.
- Its Outputs list its papers (`papers:`), then every dataset and tool
  whose `project:` names it, and every event in `data/events.yaml` whose `project:` does.
- The lab's coordinates (`latitude`, `longitude`) are required, but no
  page shows a map yet: they are kept for one.

## What to ask for

| Needed | Notes |
| --- | --- |
| Partner project or affiliate | Decides the folder |
| Title and one-sentence description | The title names the project; for an affiliate, often the lab ("Hantman Lab") or the person |
| A card title | Only for a collaboration of several labs, when the page title is not what the card should say ("Gonzalez-Cavelli collaboration") |
| Status | Ongoing or completed; when completed, the date, shown as month and year |
| Call | The call (application round) it was selected in ("Q2 2026"), stored as `cohort`. Optional: affiliates usually have none |
| What is recorded | Modalities: Neuropixels, video, behavior… |
| Each lab | Name, institution, city and country (one or several places), one or two sentences on what it studies, its links ("Lab website") |
| Each lab's people | Full names, photos, who leads, and each lead's role: Lead PI (the usual), Project lead or Point of contact |
| Tools it uses | Only tools with a page under `/resources/tools/` |
| Its papers | DOIs |
| Text | Two sections. Partner: the question, and what the IBL Core is doing. Affiliate: the project, and how it works with the IBL Core |
| A picture | Optional, in the text |

## Steps

1. **Make the page** from the archetype, at the root of the repository:

       hugo new content partners/projects/<name>.md --kind partner-project

   or, for an affiliate:

       hugo new content partners/affiliates/<name>.md --kind partner-project

   `<name>` is lower case with hyphens (`whisker-touch`, or the lab:
   `hantman-lab`); it becomes the address. The archetype writes the
   title in title case ("Whisker Touch"): change it to sentence case,
   except a name ("Hantman Lab"). For an affiliate, change
   `project_type: partner` to `project_type: affiliate`. The archetype's
   `cohort: cohort-1` is an example: keep it only if it is true. When it is done, delete the archetype's
   comments and every field left empty (`card_title: ""`, `tools: []`,
   `lead_role: ""`…), as the existing pages do.

2. **Add the people** to `data/people.yaml`, in the part headed
   "Partner and affiliate labs", under a comment naming the lab and the
   page, one line each, with a photo in `assets/img/people/<id>.webp`
   (or `photo: false`): [add-a-person.md](add-a-person.md), steps 1
   and 2. Search the file for each name first: someone may already be
   there.

   ```yaml
   # Moreau Lab (/partners/projects/whisker-touch)
   - { id: claire-moreau, name: Claire Moreau }
   - { id: tom-lee, name: Tom Lee }
   - { id: ana-silva, name: Ana Silva, photo: false }
   ```

3. **Fill in the front matter.** Values come from fixed lists; an id
   that is not in its list stops `just check`, which names the list.
   A filled-in partner project:

   ```yaml
   ---
   title: Whisker touch
   description: Bringing IBL's recording and video pipelines to a study of how mice locate objects by touch.
   weight: 8
   status: ongoing
   project_type: partner
   cohort: cohort-1
   modality: [neuropixels, video]
   tools: [/resources/tools/iblsorter]
   labs:
     - name: Moreau Lab
       institution: Institut de la Vision
       locations:
         - { city: Paris, country: France, region: europe, latitude: 48.8566, longitude: 2.3522 }
       summary: The lab studies how touch signals from the whiskers become a sense of where objects are.
       links:
         - { label: Lab website, url: "https://www.example.org/moreau-lab" }
       people:
         - { person: claire-moreau, lead: true }
         - { person: tom-lee, lead: true, lead_role: project-lead, role: Postdoc }
         - { person: ana-silva }
   ---
   ```

   | Field | Value |
   | --- | --- |
   | `title`, `description` | Plain text; the description is one sentence |
   | `card_title` | Optional: the card's title, in place of the lab's name or, for several labs, the page title |
   | `weight` | Order in its catalogue, lower first: the next number after the folder's existing pages' (today 7 for partner projects, 10 for affiliates), unless asked to place it elsewhere |
   | `status` | `ongoing` or `completed` (`status` in `data/tags.yaml`) |
   | `project_type` | `partner` in `partners/projects/`, `affiliate` in `partners/affiliates/`; the check refuses any other |
   | `cohort` | Optional: an id from `cohort` in `data/tags.yaml` (`cohort-1`). Overview shows its name as "Call: Q2 2026". Leave it out when there is none; Overview then has no Call row |
   | `completed` | `YYYY-MM-DD`; shown only when `status` is `completed` |
   | `modality` | Ids from `modality` in `data/tags.yaml`. On a partner project they are its tags and filter in the Research projects catalogue; affiliates show them in Overview only |
   | `tools` | Site paths of the tools it uses. They lead the Related box, and each tool lists this page under Used in by itself |
   | `labs` | One entry per lab, in the order to show them (below) |
   | `outputs.links` | Only what it released with **no page or event on this site**: `{ label, text, url, description }`, each written as it should read |
   | `papers` | DOIs, each in `data/papers.json` (`python3 scripts/fetch-publications.py`; never by hand) |
   | `related` | Site paths of other projects or datasets worth reading next. Not tools. Only this page shows them: the other page links back only if it lists this one in its own `related:` (ask whether it should). Tools and related together: at most 4 |

   Each lab:

   | Field | Value |
   | --- | --- |
   | `name` | The lab's name, the header over its people ("Cazettes Lab", "Neuroinformatics Unit"; for one person, their name) |
   | `institution` | The grey line under the name: the institution's name only, no city or country (the card shows those, from the people's places). A department may come first, after a comma ("GIGA Neuroscience, University of Liège"); two institutions are joined with "and", never "/"; a short form only where it is the usual name (UCL, EPFL, UC Berkeley) |
   | `locations` | One entry per place; a group in several places has several (ACNEI: Lusaka and Abuja). `city` and `country` in full ("United States"), shown under the lab's institution and on the card. `region`: `europe`, `north-america`, `south-america` or `africa` (`region` in `data/tags.yaml`): the card's tag and the catalogue's filter. A place in another region needs a new tag, which adds a filter chip: ask first. `latitude` and `longitude`: the city's, in decimal degrees, negative for south and west (Montevideo: `-34.9011`, `-56.1645`) |
   | `summary` | Optional: one or two sentences on what the lab studies. Markdown links allowed |
   | `links` | Optional, in the order to show: `{ label, url }`, the label as it should read ("Lab website", "CNRS profile"; "Website" for a group that is not a lab). The url is a full `https://` address |
   | `people` | Everyone to show, leads first, each `{ person: <id> }` (below) |

   Each person:

   | Field | Value |
   | --- | --- |
   | `person` | Their id in `data/people.yaml` (step 2) |
   | `lead: true` | For whoever leads the lab or the collaboration. A lead's photo is larger, on the first line, and they are named in Overview and on the card |
   | `lead_role` | A lead's role: `lead-pi` (the default: leave it out), `project-lead` or `point-of-contact` (`lead-role` in `data/tags.yaml`). Overview has one row per role, across all the labs |
   | `role` | Optional, for a lead: the line under their name ("Postdoc", "Assistant Professor of Bioethics"). A lead without one shows their lead role. On someone who is not a lead it is not shown today: they get their name only |

   A lab can have several leads, with the same role or different ones.
   A collaboration of two labs has two `labs:` entries, each with its
   own lead, and usually a `card_title`:

   ```yaml
   card_title: Gonzalez-Cavelli collaboration
   labs:
     - name: Gonzalez group
       ...
     - name: Sleep Neurobiology Research Group
       ...
   ```

4. **Write the text** under the front matter. Each `##` heading starts
   a section, with its pink label in braces. The archetype suggests
   "What the lab is asking" and "What the IBL Core is doing" (partner
   projects use these); affiliates use "What the project asks" and "What
   the IBL Core does". Other labels are fine if they fit better, as a
   short What/How/Who phrase (AGENTS.md, Writing):

   ```markdown
   ## Where is the object? {label="What the lab is asking"}

   What the project asks and how it goes about it, in two short paragraphs.

   ## Pipelines for a new task {label="What the IBL Core is doing"}

   - Spike sorting and quality control for the lab's recordings.
   - A video pipeline for whisker tracking.
   ```

   A picture on a line of its own becomes a figure: the bracketed text
   is its alt text, the quoted text its caption. Put it under
   `assets/img/partners/`, named after the lab
   (`assets/img/partners/moreau-project.webp`); write it straight
   after the first `##` heading, so it sits beside that section's text,
   on the right:

   ```markdown
   ![A mouse touches a pole with its whiskers while probes record from its brain.](img/partners/moreau-project.webp "Illustration from the Moreau Lab partner project.")
   ```

5. **Bring in anything new the page names:**
   - **People:** step 2.
   - **A new call** (a second application round): add
     `{ id: cohort-2, name: Q1 2027 }` (its quarter) to `cohort` in `data/tags.yaml`,
     only when the requester says the project is from that round.
   - **Its datasets, tools and events:** they are written on their own
     pages, with `project: /partners/projects/<name>`, and appear under
     Outputs by themselves: see [add-a-dataset.md](add-a-dataset.md),
     [add-a-tool.md](add-a-tool.md) and [add-an-event.md](add-an-event.md).
   - **A modality or region not in `data/tags.yaml`:** this adds a
     filter chip: ask before adding it.

## A card with no page

To list a project or affiliate as a card only, with no page of its own
(when there is nothing to say beyond the card), add to its front matter:

```yaml
build: { render: never }
```

The card is then not a link and has no hover outline; everything else
on it is the same. A partner project's card is also unlinked on the
Partners landing page and in the Research projects catalogue. The
Markdown text is shown nowhere, so leave it out. Nothing may link to a
card-only page: before setting it, search for its path
(`grep -rn "partners/affiliates/<name>" content data`) and ask about
anything that names it. A page whose `project:` or `related:` names it
stops the build ("listed as a card only"), as it has no address. To give it a
page later, delete the `build` line and write the text.

## Changing or removing a project

- **Changing:** edit its file. Fields go in the archetype's order
  (`archetypes/partner-project.md`). Changing the `title` is a plain
  change: the file name and address stay. Changing a lab's `name`
  changes the card's title (for one lab) and the people comment in
  `data/people.yaml`: change that comment too.
- **Adding someone to a lab:** add their entry in `data/people.yaml`
  (step 2), then a line under the lab's `people:`, leads first.
- **Making someone a lead, or changing a lead's role:** set `lead: true`
  and `lead_role`, and move them up with the other leads.
- **Removing someone from a lab:** delete their line under `people:`.
  If no other page names them, delete their entry and photo too: search
  for their id first (`grep -rn "<id>" content data`).
- **Stop and ask before removing a lab's lead, or the person the case
  study quotes** (`quote.person` in `content/partners/case-study.md`,
  someone in the labs of the project it names). A lab without its lead
  loses its Overview row and its card subtitle; the case study stops the
  build without its person. Ask who replaces them, or whether the lab,
  project or case study changes too. Never pick a replacement yourself.
- **Completed:** set `status: completed` and add `completed:` with the
  date.
- **A partner project becomes an affiliate, or the reverse:** the file
  moves folder, which changes its address. Ask first. Then move the
  file, change `project_type` (and `cohort`, the section labels if
  asked), add `aliases: [/partners/projects/<name>/]` with the old
  address, change every site path that names it (`just check` lists
  them) and the comment in `data/people.yaml`.
- **Removing:** delete its file and the pictures in its text, then deal
  with anything that still names its path: a dataset's, tool's or
  event's `project:` (ask: they lose their project), another page's
  `related:`, `projects.featured` on the Research landing page, a news
  item's `url`, links in Markdown text. `just check` lists them all. If
  the case study's `project:` names it, stop and ask. Then remove its
  people from `data/people.yaml` (with their photos and the lab
  comment), unless another page names them.
- **Renaming the file:** the file name is the address. Ask first; if it
  must change, add `aliases: [/partners/projects/<old-name>/]` (or
  `/partners/affiliates/<old-name>/`).

## Check

    just check

Then preview (`hugo server --renderToMemory`) and look at the new page
(on a phone width too): Overview, the lab at the bottom with its photos
and links. Then its card in `/partners/projects/` or
`/partners/affiliates/` (place, title, leads, region), and for a
partner project its card on `/partners/` and in `/research/projects/`.

## Common mistakes

- **Writing a person's name or photo into the page** instead of their
  id. Everyone goes through `data/people.yaml`.
- **The wrong folder for its type.** `project_type: affiliate` in
  `partners/projects/`, or the archetype's `partner` left on an
  affiliate: the check names the file.
- **Leaving the archetype's example `cohort`** on a
  page they are not true of. The check does not catch them.
- **No lead in a lab.** Overview then has no lead row for it, and the
  card has no photo or names: mark who leads with `lead: true`.
- **Listing its datasets, tools or events here** (in `related:` or
  `outputs.links`). They name the project in their own `project:`.
- **A tool in `related:`**, or more than 4 links in Related: the check
  or the build stops.
- **A site path in a lab's `links`.** They are outside addresses
  (`https://…`); a page on this site goes in `related:` or in the text.
- **A `#` heading** in the text. The build stops: sections start at
  `##`. A `##` heading whose id is one the template uses ("Overview",
  "Related", "What has come out", "What to cite"…, the list in
  `_markup/render-heading.html`) also fails `just check`: give it
  another id with `{#an-id}`.
- **Copying a partner project into `content/research/projects/`** to
  list it under Research. It is listed there already, from its own
  folder.
