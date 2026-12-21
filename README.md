# IBL Core website

The source and content of [iblcore.org](https://iblcore.org/), built with
Hugo, plain HTML and CSS, and very little JavaScript.

## Start here

- **Update the website:** read
  [How to update the IBL Core website](docs/editing-guide.md). This is the
  starting point for IBL members: an agent does the technical work.
- **Set up your computer:** the optional
  [one-time setup](docs/setup.md). The agent normally guides it.
- **Contribute code or work by hand:** [CONTRIBUTING.md](CONTRIBUTING.md),
  then [AGENTS.md](AGENTS.md) and the how-tos in [docs/](docs/README.md).
- **Publishing and hosting:** [Deployment administration](docs/admin-deployment.md).

Changes go through a pull request. GitHub builds a full preview of the
site for each one and comments its link; merging to `main` publishes it.
Contributors do not need Cloudflare access.

Hosting: Cloudflare Pages, deployed by GitHub Actions (`.github/workflows/`).
Old addresses that moved redirect in `static/_redirects`. Analytics:
Umami under `params.umami` in `hugo.yaml`, through the site's own proxy
(`functions/`, `lib/`); `static/llms.txt` is the index for AI agents
([docs/agent-readable-content.md](docs/agent-readable-content.md)).

Why things are the way they are, how each page differs from its mockup,
and what is still to agree: `DECISIONS.md`.

## Checking

    just check

checks the data against `scripts/schema.yaml` (`docs/data-checks.md`),
runs the scripts' tests (the analytics proxy's included), builds the site
with every warning an error, checks that every internal link and anchor
leads somewhere, and checks `static/llms.txt`. GitHub runs the same on
every pull request (`.github/workflows/check.yml`).

## Preview

    just serve                  # or: just preview "/about/team/" to open one page

then open http://localhost:1313/. If it keeps showing an error after a
file is renamed or deleted, stop it and start it again.

## Updating the list of papers

IBL's papers are listed in the
[ibl-publications](https://github.com/int-brain-lab/ibl-publications)
repository. To bring the site up to date with it:

    python3 scripts/fetch-publications.py

then commit `data/papers.json`. The script downloads the list and, for
each paper, its details from doi.org, and writes each paper's Harvard
reference (doi.org's own formatted references drop the consortium as
first author and add an empty "Edited by", so the script writes them). It takes
about a minute. Never edit `data/papers.json` by hand.

This also happens by itself: every day the `Update papers` workflow
(`.github/workflows/update-papers.yml`) runs the script and, if the list
changed, opens a pull request from the `bot/papers-update` branch, or updates
the one already open, listing the papers added, removed and changed.
Review it and merge it like any other.

## Papers on pages

Projects, datasets and tools name their papers the same way:

    papers:                    # DOIs of IBL papers (data/papers.json)
      - 10.1038/s41586-025-09235-0
    citations:                 # anything else to cite: ids in data/citations.yaml
      - brainwide-map-registry
    citation_note: ""          # optional, Markdown

Each page shows them in one place, How to cite (`page/how-to-cite`,
labeled "What to cite" on the page): the
papers first, each with Read the paper and Copy citation, then the other
citations, then the note. The Publications page links each paper back to
the pages that list it ("See project", "See dataset", "See tool",
`helpers/paper-pages`). Related boxes link to pages only, not papers.

## Section names in these guides

The guides call the parts the templates draw by short names; on the page
they carry a phrase as their label (AGENTS.md, Writing):

| Name in the guides | Label on the page | Heading on the page |
| --- | --- | --- |
| Outputs (projects) | What has come out | Papers, data and tools |
| Used in (tools) | Where it's used | Projects and data built with it |
| How to cite (projects, datasets, tools) | What to cite | Citing this project (dataset, tool) |
| The task (datasets) | What the mice did | the task's name |
| Contents (datasets) | What's in it | The datasets available |
| Access (datasets) | How to get it | Load, download or browse |
| Getting started (tools) | How to use it | Getting started |
| The labs (partner projects, affiliates) | Who leads it (Who co-leads it) | the lab's name |

The boxes beside the text, Overview and Related, have a heading and no
label.

## Links between pages

Each link is written once, on one page; the other page shows its side
by itself (`helpers/pages-pointing-to`). All are full site paths, and
the data check makes sure each points to the right kind of page.

The field says what it links to:

| Linking to | Field | Written on | Shown on this page | Shown on the other page |
| --- | --- | --- | --- | --- |
| the project it came from | `project:` | dataset, tool, event (`data/events.yaml`) | Overview: Project (Made by on a tool; nothing on an event card) | the project's Outputs |
| a tool it uses | `tools:` | project, dataset | first in Related, as Tool | the tool's Used in |
| another project or dataset worth reading next | `related:` | project, dataset, tool | Related, after the tools (at most 4 in all) | nothing |
| its papers | `papers:` | project, dataset, tool | How to cite | Publications ("See project") |
| what it released with no page here | `outputs.links` | project | Outputs | (outside links) |

Overview holds facts about the page, its project among them; Related,
other pages to visit. A page is not listed twice: its own project in
`related:`, or a tool in both, is a build warning. Why it is this way:
DECISIONS.md.

## How a page is built

`layouts/baseof.html` draws what every page has: the site header, the
page header, the band above the footer (when front matter names a `cta`)
and the site footer. Between them, a page template says, top to bottom,
what its page shows: a simple page (History, Careers, Contact...) fills
only the `content` block, inside the default prose column; the others fill
`main` with their own sections. The home page replaces the page header with
its hero. The comment at the top of each template still lists the whole
page, header and band included. Each part of the
page is a section (`page/section`: a light blue area with a header and some
content), and the content is drawn by a component. Detail pages (datasets,
tools, projects) have one section, `page/section` with layout `aside`:
their text beside a column of boxes. For example, from
`layouts/home.html`:

    {{ with .Params.research }}
      {{ partial "page/section.html" (dict "layout" "split" "header" .
          "content" (partial "components/numbered-list.html" (dict "items" (partial "helpers/short-priorities.html" .items)))) }}
    {{ end }}

The text comes from the page's front matter, in plainly named parts
(`research:` in `content/_index.md`, with its label, title, description,
link and `items`, the priorities it picks by id).

### The four kinds of page

Every page is the site header, a page header (the hero on home), one or
more sections, the band above the footer (cta) and the footer. A section
is a light blue area with a layout (`stacked`, `split`, `row`, `aside`);
what is in it is a header and one component, or the page's text.

    Landing page (home, Partners)        several sections
      section split    header | card list
      section split    header | timeline, numbered list...
      section row      header | header | header   (each with its link)
      section split    header | questions

    Catalogue (Datasets, Tools, Publications...)   one section
      section stacked  filter bar, card list

    Detail page (datasets, tools, projects)   one section
      section aside    text subsections | Overview, Related

    Information page (FAQ, How to apply) one section
      section          text subsections

Each kind is written as a plain template that calls these parts
directly. Every landing page has its own template (DECISIONS.md says
why). Detail pages (dataset, tool, project) use `page/section` with
layout `aside`: the template works out the Overview rows, and its text
column is an inline partial in the same file.

## How it is organized

| Folder | What is in it |
| --- | --- |
| `layouts/baseof.html` | The frame of every page: head, site header, page header, main, the band, footer (blocks `header`, `main`, `content`, `band`) |
| `layouts/home.html` | The home page template |
| `layouts/resources/datasets/page.html` | The dataset page template |
| `layouts/resources/tools/page.html` | The tool page template: introduction, How to get started, Used in, How to cite, Overview (Made by: its `project:`) |
| `layouts/catalogue.html` | A catalogue (`layout: catalogue`): a folder's pages as cards with a filter bar (Datasets, Tools, Research projects, Partner projects, Affiliates, News, Events, Publications). See Catalogues |
| `layouts/project.html` | The project page (research, partner, affiliate), picked by a cascade in each folder's `_index.md` |
| `layouts/partners/faq.html` | The FAQ page: its groups, each with its questions from `data/faq.yaml` |
| `layouts/partners/landing.html` | The Partners landing page (`layout: landing`) |
| `layouts/resources/landing.html` | The Resources landing page (`layout: landing`) |
| `layouts/research/landing.html` | The Research landing page (`layout: landing`) |
| `layouts/about/landing.html` | The About landing page (`layout: landing`) |
| `layouts/partners/apply.html` | How to apply, drawn from named parts in its front matter (like the home page) |
| `layouts/partners/case-study.html` | A case study: its Markdown, then an optional quote from someone on the partner project |
| `layouts/about/team.html` | The Team page: everyone in `data/people.yaml` with a group, with a filter bar |
| `layouts/about/priorities.html`, `governance.html`, `funding.html`, `careers.html`, `contact.html` | The other About pages, each drawn from named parts of its front matter (see Information pages) |
| `layouts/page.html` | A text page: any page with no template of its own, its Markdown the page (History) |
| `layouts/_markup/` | Render hooks: how a page's Markdown headings and pictures are drawn |
| `layouts/partials/site/` | Head, header, mobile menu, footer |
| `layouts/partials/page/` | Page parts: hero, page header, section |
| `layouts/partials/components/` | The styled pieces (card, icon, timeline...) |
| `layouts/partials/helpers/` | Partials that return values, not HTML |
| `assets/css/` | One CSS file per partial, at the same path, plus `tokens.css` and `base.css` |
| `assets/js/` | `menu.js` (header drop-downs and phone menu), `copy.js` (Copy citation), `filter.js` (the filter bar's search and chips), `external-links.js` (links to other websites open in a new tab), `hero-video.js` (the home page video's pause button) |
| `assets/icons/` | One SVG per icon, drawn with `components/icon` |
| `assets/img/` | Pictures, by kind (`datasets/`, `funders/`, `news/`, `partners/`, `people/`, `projects/`, `tasks/`). Hugo resizes them (`helpers/image`), and portraits are cropped square, so supply them large. Write paths from here: `img/partners/cazettes-project.webp` |
| `static/` | Files used exactly as they are: videos and their `.jpg` posters, the logo SVG, and files to download |
| `archetypes/` | The starting point for a new page: `dataset`, `tool`, `research-project`, `partner-project` (`hugo new content <path> --kind <name>`) |
| `scripts/` | The checks (`check-data.mjs` with `schema.yaml`, `check-links.mjs`), their tests, and `fetch-publications.py` |
| `data/tags.yaml` | Every vocabulary of tags, one block each (see Tags) |
| `data/dataset_contents.yaml` | The data items a dataset can contain, each described once |
| `data/faq.yaml` | Every FAQ question and answer, written once; pages pick them by id |
| `data/tasks.yaml` | The tasks datasets are recorded in |
| `data/papers.json` | Every IBL paper, from ibl-publications, with its reference (`scripts/fetch-publications.py`; not edited by hand) |
| `data/citations.yaml` | Citations that are not papers (registry entries, code, data releases), each written out once |
| `data/people.yaml` | Everyone named on the site, once, by id. The team (those with a group) is on the Team page: staff, PIs and the Scientific Advisory Board, by group (`team-group` in `data/tags.yaml`, which can give a group a shared role line; otherwise each person's role, then their place or institution) |
| `data/milestones.yaml` | The story's milestones: home and About landing |
| `data/priorities.yaml` | The strategic priorities, by group: the Strategic priorities page; the home page picks themes by id, with their short text; the About landing shows the groups (`priority-group` in `data/tags.yaml`, with their descriptions) |
| `data/funders.yaml` | The funders: logo (home page), name and what each funds (Funding page) |
| `data/policies.yaml` | Policies to download (Governance page); the files are in `static/documents/` |
| `data/roles.yaml` | Open positions (Careers page); each may link to its full advert, a text page in `content/about/careers/` |
| `data/news.yaml` | News items: cards, not pages, each linking to an outside article, a page on this site, or nothing |
| `data/events.yaml` | Events: cards, not pages, each linking to the event's own site if it has one |
| `assets/js/when.js` | Marks each event Upcoming or Past from today's date, so events move to Past without a rebuild |
| `data/site_menu.yaml` | The menu, footer links and our accounts elsewhere (`social`, Contact page) |

## Tags

Every kind of tag is a block of `data/tags.yaml` named after the front
matter field it serves (`modality` for `modality:`, `project-type` for
`project_type:`, `region` for the `region` of a lab's `locations`). Every tag has an `id`
(what pages write; never change it once used) and a `name` (what readers
see), and optionally a `description`; a block's comment names any extra
keys. The order in a block is the order readers see. An id that is not in
its block stops the build (`helpers/lookup`, which finds an entry by id in any list in `data/`). `helpers/tag-names`
turns a page's ids into names (`dict "file" "modality" "ids" .Params.modality`).

The bands above the footer are in `data/ctas.yaml`, each written once
with an id; a page names one (`cta: build-on-this-work`), or a folder's
`_index.md` names it for all its pages through `cascade`.
A band can show an FAQ answer instead of a description (`answer:`), so
the next round's date stays in one place.

## Dataset pages

Make one with `hugo new content resources/datasets/<name>.md --kind dataset`.

- Front matter holds data: the card and Overview fields, stats, related
  links, and ids that point into `data/` (modality, task, access routes,
  contents, citations).
- The Markdown body is the page's own text. Each `##` heading starts a
  subsection, drawn by `_markup/render-heading.html` with its pink label
  and optional description written as attributes:
  `## Decision-making across the whole brain {label="Why it was collected"}`.
  Its id is Hugo's, from the title (or `{#an-id}`); a `#` heading stops
  the build. A dataset's task (`task:`) is drawn by the template after
  the text, as the subsection "What the mice did".
- A picture on a line of its own is a figure, its quoted title the
  caption (`_markup/render-image.html`); a `.mp4` is shown as a video.
- The template then adds the parts every dataset has, from front matter:
  What's in it, How to get it and What to cite (How to cite).

Changed from the current site's dataset pages, for the move back:
`lead` dropped (`description` is shown under the title); `card_image` is
`image`; `about` entries are `##` subsections in the body; `access` and
`access_guides` are one map, route to link; `contents` lists ids;
the dataset's papers are `papers` (DOIs, from `data/papers.json`) and its
other citations `citations` (ids from `data/citations.yaml`, where each
has `type` (was `kind`) and `reference`); `citation_intro`
is `citation_note`, shown under the citations, without the generated
"please cite the paper" sentence; `data/access_routes.yaml` is
`access` in `data/tags.yaml`, without `order` (file order) or `guide_action`
(each route row is one link with an arrow). Pages live at `/resources/datasets/`.

## Pages built so far

| Page | Template | Content |
| --- | --- | --- |
| Home | `layouts/home.html` | `content/_index.md` |
| Dataset pages (6) | `layouts/resources/datasets/page.html` | `content/resources/datasets/*.md` |
| Resources landing | `layouts/resources/landing.html` (`layout: landing`) | `content/resources/_index.md` |
| Research landing | `layouts/research/landing.html` (`layout: landing`) | `content/research/_index.md` |
| About landing | `layouts/about/landing.html` (`layout: landing`) | `content/about/_index.md`; the team from `data/people.yaml`, the milestones from `data/milestones.yaml` (shared with the home page) and the priority groups from `data/tags.yaml` |
| Research projects catalogue and pages (9) | `layouts/catalogue.html`, `layouts/project.html` | `content/research/projects/` |
| Datasets catalogue | `layouts/catalogue.html` (`layout: catalogue`) | `content/resources/datasets/_index.md` |
| Tools catalogue | `layouts/catalogue.html` (`layout: catalogue`) | `content/resources/tools/_index.md`; tags in `data/tags.yaml` (`tool-category`, and `tool-status`, the card label) |
| Tool pages (6) | `layouts/resources/tools/page.html` | `content/resources/tools/*.md` |
| News and events landing | `layouts/news/landing.html` (`layout: landing`) | `content/news/_index.md`; the newest items from `data/news.yaml` and `data/events.yaml` |
| News catalogue | `layouts/catalogue.html` (`layout: catalogue`, `data: news`) | `content/news/posts/_index.md`; items in `data/news.yaml`, tags in `data/tags.yaml` (`news-type`) |
| Events catalogue | `layouts/catalogue.html` (`layout: catalogue`, `data: events`) | `content/news/events/_index.md`; items in `data/events.yaml`, tags in `data/tags.yaml` (`event-format`, `event-type`); Upcoming or Past by `assets/js/when.js` |
| Partner projects (7) | `layouts/project.html` (by cascade) | `content/partners/projects/*.md` |
| Partner projects catalogue | `layouts/catalogue.html` (`layout: catalogue`) | `content/partners/projects/_index.md` |
| Partners landing | `layouts/partners/landing.html` (`layout: landing`) | `content/partners/_index.md` |
| Case study (hidden for now: `draft: true`) | `layouts/partners/case-study.html` (`layout: case-study`) | `content/partners/case-study.md`; the quote's person, if it has a quote, from the project page it names |
| How to apply | `layouts/partners/apply.html` (`layout: apply`) | `content/partners/apply.md` |
| FAQ | `layouts/partners/faq.html` (`layout: faq`) | `content/partners/faq.md` (groups), `data/faq.yaml` (questions) |
| Affiliates catalogue (10 cards) and pages (2; the others are cards only, `build: { render: never }`) | `layouts/catalogue.html`, `layouts/project.html` | `content/partners/affiliates/` |
| Publications catalogue | `layouts/catalogue.html` (`layout: catalogue`, `data: papers`) | `content/research/publications/_index.md`; items in `data/papers.json` |
| Team | `layouts/about/team.html` (`layout: team`) | `content/about/team.md`; everyone in `data/people.yaml` with a group |
| Strategic priorities, Governance, Funding, Careers, Contact | `layouts/about/<name>.html` (`layout: <name>`) | `content/about/*.md`; `data/priorities.yaml`, `policies.yaml`, `funders.yaml`, `roles.yaml`, `site_menu.yaml` (`social`) |
| History | `layouts/page.html` (no layout) | `content/about/history.md`, its Markdown the page |

## Projects

Research projects, partner projects and affiliates all use the same
project page template, `layouts/project.html`,
picked by a cascade in each folder's `_index.md`, and are listed by the
catalogue template: partners and affiliates with project cards
(`helpers/project-card`), the Research projects catalogue with research
cards (`helpers/research-card`). Make a page with the `partner-project`
or `research-project` archetype.

- A research project has no labs, so it names its lead researchers
  (`leads:`, ids in `data/people.yaml`, or `IBL` for the whole
  collaboration). It shows no dates.
- How to cite: see "Papers on pages" above. Projects list only their
  papers; the code, data releases and registry entries are cited on the
  dataset pages.

- **Written once.** The Research projects catalogue lists the partner
  project pages from their own folder (`include: [/partners/projects]`),
  not copies. Datasets and tools name their project (`project:`, see
  Links between pages); the project page lists them under Outputs, and
  the research card uses its dataset's picture when the project has none.

- What differs between research, partner and affiliate pages is set by
  their folder's `_index.md` (`cascade`): the band (`cta`). The project type
  (`project-type` in `data/tags.yaml`: platform, personal, partner, affiliate)
  is only the tag, and must fit the folder (the data check). Platform
  projects name IBL as their lead (`leads: [IBL]`).
- A partner or affiliate card is titled by its lab, by the page title
  when there are several labs, or by `card_title` when set (the two-lab
  collaborations: "Gonzalez-Cavelli collaboration").
- A project has a list of `labs`, so a collaboration or consortium shows
  each lab with its own institution, place, people and links. Each link
  is written as it should read ("Lab website", "CNRS profile").
- Outputs is shown only once there is something in it; `outputs.links`
  holds things with no page on this site.
- A lab's people are ids in `data/people.yaml` (add anyone new there);
  their portraits are `assets/img/people/<id>.webp`. Statuses, project types, cohorts
  and regions in `data/tags.yaml`.

The seven partner projects and ten affiliates come from the current
site's `data/projects.yaml` and partner descriptions (before the redesign). Affiliates have
their old lab summary as their description. Only the Chini Lab and ACNEI
have pages, with their two sections written; the other eight are cards
only, with no body. Old group photos were not brought over.

The four research projects with text on the old site (Brain-wide Map,
Neuromodulators, Mesoscope, Ephys Atlas) have it word for word, its two
paragraphs under new headings; Reproducible Ephys, Behavior, Autism and
Aging have "To write" sections. Their descriptions, types and statuses
come from the mockup.

## Catalogues

A catalogue lists a folder's pages as cards, under a filter bar: a
search box, a row of chips per filter and the count (`layouts/catalogue.html`,
`components/filter-bar`, `assets/js/filter.js`). The folder's `_index.md`
says `layout: catalogue` and:

    cards: dataset            # helpers/<name>-card: dataset, project, research, tool, news, event, publication
    include: [/partners/projects]   # optional: other folders listed too
    stacked: true             # pictures on top, three columns
    filter:
      noun: dataset           # an s added: "6 datasets", "Search datasets"
      groups:                 # a row of chips per block of data/tags.yaml
        - { key: modality, label: Modality }

The card helper makes each card and gives it its tag names for the
filter and its search text; a new kind of catalogue adds a helper.
Catalogues of items that are not pages (news, events, papers) say which
file they list (`data: news`). The chips are the tags some card has, in their tag
file's order.

## Information pages

An information page is the page header, one section of subsections, and
the band above the footer (`cta:` in front matter). Each has its own
template drawing named parts of its front matter, like the home page:
How to apply (a card, a bulleted list, a numbered list, paragraphs), the
FAQ (groups of questions), and the About pages: Strategic priorities
(numbered lists), Governance (policy cards, the Scientific Advisory
Board), Funding (funder cards), Careers (role cards, or a card saying
there are none) and Contact (text, social icons). History has no
template of its own: it is Markdown, drawn by `layouts/page.html`, each
`## Title {label="..."}` a subsection. There is no general template for
the others; one may come once they show what they share.

The FAQ's questions are in `data/faq.yaml`, each written once with an
`id` and the `group` it belongs to on the FAQ page, which shows the groups in
the order of `faq-group` in `data/tags.yaml`. Other pages pick questions by id
(`helpers/lookup`): the Partners landing page shows four
(`components/question-list`, as on the FAQ), and How to apply uses six
answers as its bullets and paragraphs.
