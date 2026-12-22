# Update the site's smaller lists

The site's smaller lists are each **a file in `data/`**: entries with an
`id`, shown as rows, cards or bands, never as pages. Each file starts
with a comment naming its fields. This guide has one section per list,
each in the same order: what it is, where it shows, the entry, an
example, changing and removing, and common mistakes.

| The request is about | Section |
| --- | --- |
| A question on the FAQ | [FAQ questions](#faq-questions) |
| The navy band above the footer ("Want to build on these data?") | [Bands above the footer](#bands-above-the-footer) |
| An IBL paper | [Papers](#papers) |
| A registry entry, code or data release to cite | [Other citations](#other-citations) |
| A job opening | [Job openings](#job-openings) |
| A funder | [Funders](#funders) |
| A policy to download | [Policies](#policies) |
| A date in our story (2016, 2017…) | [Milestones](#milestones) |
| A strategic priority or theme | [Strategic priorities](#strategic-priorities) |
| A behavioral task | [Tasks](#tasks) |
| A row of a dataset's Contents | [Dataset contents](#dataset-contents) |

Other lists have a guide of their own: news
([add-a-news-item.md](add-a-news-item.md)), people
([add-a-person.md](add-a-person.md)), tags
([add-a-tag.md](add-a-tag.md)), the menu, footer links and social
accounts ([change-the-menu.md](change-the-menu.md)).

**For every list:**

- Ids are lower case with hyphens and never change once used: pages
  and other entries refer to them.
- The order in the file is the order readers see, unless the section
  says otherwise.
- Markdown (a link, emphasis) only in the fields marked Markdown below.
  Everything else is plain text.
- Text that is a number or a year goes in quotes (`year: "2027"`,
  `version: "2.1"`); the check refuses a bare number.
- Run `just check`, then preview (`hugo server --renderToMemory`) the
  pages named in the section.

## FAQ questions

**What it is.** `data/faq.yaml`: every question and answer, written
once, each in a group. Pages that show a question pick it by id, so an
answer changed here changes everywhere.

**Where it shows.**

- **The FAQ page** (`/partners/faq/`): every question, under its group
  (`faq-group` in `data/tags.yaml`, in that order), in file order within
  the group. Each question can be linked to: `/partners/faq/#next-round`.
- **The Partners page** (`/partners/`), Common questions: the ids in
  `questions.faq` in `content/partners/_index.md` (four).
- **How to apply** (`/partners/apply/`), from
  `content/partners/apply.md`: `calls.answer` (the text of the Current
  calls card), `faq` under each of `who.groups` (one bullet per answer,
  under the group's heading: Project partners) and `support.faq` (one
  paragraph per answer). The Affiliates group under it is its own
  `text`, not an FAQ answer.
- **The band "Have a project in mind?"** (`have-a-project` in
  `data/ctas.yaml`, on `/partners/`) shows the `next-round` answer.

So the next round's date is written once, in `next-round`, and shows on
all four.

**What to ask for.** The question, the answer, and which group (or which
existing question it sits next to).

**The entry.** Add it among its group's questions, in the place it
should appear on the FAQ page:

```yaml
- id: data-ownership
  group: data-and-open-science
  question: "Who owns the data collected during a project?"
  answer: "Your lab keeps ownership of its data. We agree a release date together, and the [publication policy](/documents/policies/ibl-publication-policy-v2.1.pdf) applies to any shared paper."
```

| Field | Value |
| --- | --- |
| `id` | A short name for the question, lower case with hyphens |
| `group` | An id from `faq-group` in `data/tags.yaml`: `applying`, `support`, `data-and-open-science`, `authorship-and-credit`, `funding`, `working-with-us` |
| `question` | Plain text, in quotes |
| `answer` | Markdown (a link is fine), in quotes. One paragraph, no list: an answer may be shown inside a band or a bullet |

To show it on another page too, add its id to that page's list (above).
A new group is a new tag: see [add-a-tag.md](add-a-tag.md), and ask
first.

**Changing and removing.** Edit the question or answer; every page that
shows it follows. Before removing one, find the pages that pick it
(`grep -rn "<id>" content data`) and ask what replaces it there;
`just check` names any still using it. Removing the last question of a
group stops the build: the group must go too, or keep a question.

**Check.** `/partners/faq/`, and `/partners/` and `/partners/apply/` if
the question is picked there.

**Common mistakes.**

- **Copying an answer into a page's text** instead of picking it by id.
  The date in `next-round` then has to be changed in two places.
- **Two paragraphs or a list in an answer** shown in the band. The build
  stops, naming the band.
- **Changing an id.** Pages pick questions by id, and links to
  `/partners/faq/#<id>` break.

## Bands above the footer

**What it is.** `data/ctas.yaml`: the navy band at the bottom of a page,
above the footer, with a title, a line of text and a pink button. Each
band is written once; a page names one by id.

**Where it shows.** On every page whose front matter says `cta: <id>`,
or whose folder gives it one through `cascade` in its `_index.md`. A
page's own `cta:` wins over its folder's. Today:

| Page | Band | Set in |
| --- | --- | --- |
| Resources | `need-help` | `content/resources/_index.md` |
| Datasets, and every dataset page | `build-on-this-data` | `content/resources/datasets/_index.md` (`cta` and `cascade`) |
| Tools, and every tool page | `need-help-with-a-tool` | `content/resources/tools/_index.md` (`cta` and `cascade`) |
| Research; Research projects, and every research project | `build-on-this-work` | `content/research/_index.md`; `content/research/projects/_index.md` (`cta` and `cascade`) |
| Partners | `have-a-project` | `content/partners/_index.md` |
| Partner projects, and every partner project | `become-a-partner` | `content/partners/projects/_index.md` (`cta` and `cascade`) |
| Affiliates, and every affiliate | `become-an-affiliate` | `content/partners/affiliates/_index.md` (`cta` and `cascade`) |
| Case study (hidden for now) | `could-your-lab-be-next` | `content/partners/case-study.md` |
| How to apply | `read-the-faq` | `content/partners/apply.md` |
| FAQ | `contact-us` | `content/partners/faq.md` |
| News and events; News | `follow-our-news` | `content/news/_index.md`; `content/news/posts/_index.md` |
| Events | `run-an-event` | `content/news/events/_index.md` |
| About | `questions` | `content/about/_index.md` |
| Team, History, Strategic priorities, Governance, Funding, Careers, Contact | `join-the-team`, `meet-the-team`, `work-on-these-questions`, `policy-questions`, `fund-us`, `stay-in-the-loop`, `thinking-of-a-collaboration` | each page's file in `content/about/` |
| A job advert | `questions` | its file in `content/about/careers/` |

The home page, Publications and "Page not found" have no band.

**What to ask for.** Which page or pages; the title; one line of text;
the button's words and where it goes. Often an existing band fits: offer
it first.

**The entry.**

```yaml
- id: try-the-data-explorer
  title: Want to look before you download?
  description: Browse sessions and units in the IBL Data Explorer, no account needed.
  button: { text: Open the Data Explorer, url: "https://viz.internationalbrainlab.org" }
```

| Field | Value |
| --- | --- |
| `id` | A short name, lower case with hyphens |
| `title` | Plain text, a question or a short call |
| `description` | One line; Markdown allowed, but one paragraph only |
| `answer` | Instead of `description`: the id of an FAQ answer to show (`have-a-project` shows `next-round`). If both are given, the answer is shown |
| `button` | `text` (the words on it) and `url`: a site path (`/partners/apply`) or a full address in quotes |

Then name it on the page: `cta: try-the-data-explorer` in its front
matter. For every page in a folder, set it in the folder's `_index.md`
under `cascade` (and as `cta` for the folder's own page), as the dataset
folder does.

**Changing and removing.** Changing a band's words changes every page
that names it: check the table above, and ask if the change was meant
for one page only (then add a new band for it). To change a page's
band, change its `cta:`. Before removing a band, find the pages that
name it (`grep -rn "cta: <id>" content`) and ask what replaces it.

**Check.** The bottom of each page that names the band, on a phone
width too.

**Common mistakes.**

- **Writing a band's text into a page.** A page only names the band.
- **Changing a shared band for one page.** Some bands are on many pages;
  add a new one instead.
- **A description with two paragraphs or a list.** The build stops.
- **`cta:` in a data file or a tag.** It is a page setting: front matter
  or a folder's `cascade` only.

## Papers

**What it is.** `data/papers.json`: every IBL paper, from the
[ibl-publications](https://github.com/int-brain-lab/ibl-publications)
repository, each with its reference. **Never edit it by hand.** It is
written by:

    python3 scripts/fetch-publications.py

(or `just papers`). It needs the network and takes about a minute.
Commit `data/papers.json` with the change.

You rarely need to: every day the `Update papers` workflow runs the
script and, if the list changed, opens (or updates) one pull request
from the `bot/papers-update` branch, "Update papers from ibl-publications",
listing the papers added, removed and changed. Do not push to that
branch: each run rebuilds it from `main`. A change the new list needs
(a page's `papers:`) goes in a pull request of its own.

**Where it shows.**

- **Publications** (`/research/publications/`): every paper, newest
  first, filtered by year, each with "See project", "See dataset" or
  "See tool" for each page that lists it.
- **Research** (`/research/`), Latest papers: the 4 newest.
- **The home page** (`/`), What's new: the 2 newest of news
  items and papers together.
- **How to cite** on each project, dataset or tool page that lists its
  DOI in `papers:` (see [add-a-dataset.md](add-a-dataset.md), step 3).
- **A task's description** links to its paper (see Tasks).

**Adding or correcting a paper.** It is done in ibl-publications, not
here: ask whoever looks after it to add or fix the entry, then run the
script. If the paper is not there yet (a new preprint), say so in your
hand-back and leave it out of every `papers:` list until it is.

**Removing a paper.** Once it has gone from ibl-publications, run the
script. If a page still lists its DOI, the build stops and names the
DOI: take it out of that page's `papers:` first.

**Check.** `just check`, then `/research/publications/` and each page
that lists the paper.

**Common mistakes.**

- **Editing `data/papers.json`.** The next run of the script undoes it.
- **Putting an IBL paper in `data/citations.yaml`** while it waits for
  ibl-publications.
- **Not reading the script's last lines.** If doi.org could not be
  reached for a paper, it keeps that paper's old reference, still writes
  the file and ends with an error naming the papers: report them.

## Other citations

**What it is.** `data/citations.yaml`: things to cite that are not IBL
papers (registry entries, code, data releases), each written out once.

**Where it shows.** In How to cite on each dataset, project or tool page
that lists its id in `citations:`, after the page's papers, with a
label for its type and a Copy citation button (which copies the text
without the Markdown).

**What to ask for.** The full reference as it should be cited (or the
DOI or address to build it from), and the pages that should list it.

**The entry.**

```yaml
- id: widefield-code
  type: code
  reference: "Smith, J. (2027) *Widefield preprocessing pipeline*. Zenodo. [https://doi.org/10.5281/zenodo.0000000](https://doi.org/10.5281/zenodo.0000000)."
```

| Field | Value |
| --- | --- |
| `id` | A short name: what it is from and what it is (`aging-code`) |
| `type` | From `citation-type` in `data/tags.yaml`: `data-release`, `registry` or `code` (Data release, Registry entry, Code). `paper` is the label of IBL papers, which come from `papers.json` |
| `reference` | Markdown, in quotes, one paragraph: authors, year, title in `*italics*`, where, and the link |

Then add its id to the page's `citations:`.

**Changing and removing.** Edit the reference; every page that lists it
follows. Before removing, take its id out of each page's `citations:`
(`grep -rn "<id>" content`); `just check` names any left.

**Common mistakes.**

- **A paper here.** An IBL paper goes through ibl-publications. If asked
  to cite a paper that is not IBL's, ask whether it belongs in
  ibl-publications first.
- **The same reference written on two pages.** Write it once here and
  list the id on both.

## Job openings

**What it is.** `data/roles.yaml`: the open positions, with a commented
example above them. With none, it is `[]`.

**Where it shows.** The Careers page (`/about/careers/`), under Current
vacancies: one card per role, in file order. With no roles, the card
"No open positions right now" shows instead (its words are in
`content/about/careers/_index.md`, `vacancies.empty`).

**What to ask for.** The title; the team (Engineering, Science); one or
two sentences on the role; the tags (Full time, the place); the closing
date; the full advert, as a link or as text.

**The entry.** For the first role, replace `[]` with the entry. Add a
new one at the top, so the newest comes first:

```yaml
- id: research-software-engineer-2027-01
  team: Engineering
  title: Research software engineer
  description: Build and maintain the pipelines and tools behind IBL data.
  tags: [Full time, Geneva]
  apply_by: 2027-01-31
  url: https://example.org/jobs/research-software-engineer
```

| Field | Value |
| --- | --- |
| `id` | A short name for the role, ending with the year and month the call closes (`research-program-manager-2027-01`), so a later call for the same role has its own. It is the advert page's address too |
| `team` | Optional: the pink line above the title |
| `title` | Plain text, sentence case |
| `description` | Plain text, one or two sentences |
| `tags` | Optional: short words, shown as tags at the bottom of the card |
| `apply_by` | Optional: `YYYY-MM-DD`, shown "Apply by 31 January 2027" under the title |
| `url` | Optional: the full advert. Its page on this site (below), `/about/careers/<id>`; an outside address; or a file to download in `static/documents/`, written `/documents/<file>.pdf`. Without a `url`, the card is not a link |

**The full advert as a page.** When the requester gives the advert's
text, it becomes a text page under Careers, the one kind of list entry
that has a page (AGENTS.md): `content/about/careers/<id>.md`, at
`/about/careers/<id>/`, with About › Careers in its breadcrumbs. Follow
[add-a-text-page.md](add-a-text-page.md): its `title` is the role's,
its `description` one sentence on the role, each part of the advert a
`## Title {label="..."}` (What the role is, What you'll do, What we're
looking for, What to know, How to apply), and its path goes on the text
pages' line in `scripts/schema.yaml`. Keep the requester's words; fix
only typos, and list them in the hand-back. The card's `url` is then
`/about/careers/<id>`. `content/about/careers/research-program-manager-2027-01.md`
is an example.

**Changing and removing.** Nothing takes a role down when its closing
date passes: delete the entry when asked, or point out in your
hand-back any role whose `apply_by` has passed. When the last role goes,
write `[]` again so the "No open positions" card returns. Delete its
advert with it: the page in `content/about/careers/` and its path in
`scripts/schema.yaml`, or the file in `static/documents/`.

**Check.** `/about/careers/`, and the advert's page.

**Common mistakes.**

- **An advert page with no entry in `data/roles.yaml`**, or the other
  way round. The card and its page go together: add both, delete both.
- **Leaving `[]` above or below the new entry.** The file is either `[]`
  or a list of entries.
- **Markdown in `description`.** It shows as typed.

## Funders

**What it is.** `data/funders.yaml`: who funds the IBL Core, with a logo
each.

**Where it shows.**

- **The home page** (`/`), Supported by: the logos, in a row.
- **Funding** (`/about/funding/`), Who supports the IBL Core: the logo,
  the name and what it funds.

**What to ask for.** The organization's name, one sentence on what it
funds, and its logo.

**The entry.**

```yaml
- id: wellcome
  name: Wellcome
  description: Our community engagement and methodology dissemination efforts are supported by a three-year grant from Wellcome through 2028.
  image: { src: img/funders/wellcome.png, alt: Wellcome logo }
```

| Field | Value |
| --- | --- |
| `id` | A short name for the funder |
| `name` | The organization's name, plain text |
| `description` | One sentence; Markdown allowed, one paragraph only |
| `image` | `src`: the logo, `img/funders/<id>.png` (or `.jpg`, `.webp`; not `.svg`); `alt`: "<name> logo", read out on the home page where the logo stands alone |

Save the logo in `assets/img/funders/`, named after the id. Hugo resizes
it (at most 176px high) and keeps its transparency, so supply it at least
that high. The Funding page sizes each logo to about the same area, so a
square logo and a wide one look alike. A version with a transparent
background is best.

**Changing and removing.** Edit the entry or replace the logo file.
Removing: delete the entry and its logo. Then search the site for the
funder's name (`grep -rn "Wellcome" content data`): an FAQ answer or a
page's text may name it, and is not tied to the entry. Point those out.

**Check.** `/` and `/about/funding/`.

**Common mistakes.**

- **A logo under `static/`** or a `src` with a leading slash. It goes in
  `assets/img/funders/`, written `img/funders/…`.
- **Leaving out `alt`.** The home page then reads nothing for the logo;
  the check refuses it.

## Policies

**What it is.** `data/policies.yaml`: the policies we publish, each a
file to download.

**Where it shows.** Governance (`/about/governance/`), Policies and
procedures: a card each, with a download icon, the title, a line of
details ("PDF, version 2.1, 1 October 2026") and the description. The
whole card opens the file.

**What to ask for.** The file; its title; one sentence on what it
covers; its version and date.

**The entry.** Put the file in `static/documents/policies/`, its name
lower case with hyphens and the version in it, then:

```yaml
- id: data-sharing-policy
  title: IBL Data Sharing Policy
  description: How and when data collected with IBL Core resources is released.
  url: /documents/policies/ibl-data-sharing-policy-v1.0.pdf
  format: PDF
  version: "1.0"
  date: 2027-03-01
```

| Field | Value |
| --- | --- |
| `id` | A short name for the policy, kept across its versions |
| `title`, `description` | Plain text |
| `url` | The file's path under `static/`, with a leading slash and without `static`: `/documents/policies/<file>` |
| `format`, `version`, `date` | Optional: shown in that order on the details line. `version` in quotes; `date` `YYYY-MM-DD` |

**A new version.** Add the new file, change `url`, `version` and `date`
in the same entry (keep the `id`), and delete the old file unless asked
to keep it. Search for links to the old file first
(`grep -rn "<old file name>" content data`): an FAQ answer may link to
it.

**Removing.** Delete the entry and the file, after the same search.

**Check.** `/about/governance/`, and open the card's link.

**Common mistakes.**

- **The file under `assets/`.** Files to download go in `static/`.
- **`version: 2.1` without quotes.** The check refuses a number.
- **`url: static/documents/…`.** Write the path as the site serves it:
  `/documents/…`.

## Milestones

**What it is.** `data/milestones.yaml`: dated steps in the story of IBL
and IBL Core, oldest first.

**Where it shows.** As a timeline of years and sentences on the home
page (`/`, Our story) and the About page (`/about/`, From IBL to IBL
Core). The History page (`/about/history/`) is its own text and does not
use them.

**What to ask for.** The year and one sentence on what happened.

**The entry.** Put it in its place in time:

```yaml
- id: first-partner-data-release
  year: "2027"
  description: "The first partner project releases its data, with full support from the IBL Core."
```

| Field | Value |
| --- | --- |
| `id` | A short name for what happened |
| `year` | In quotes: `"2027"` |
| `description` | One sentence; Markdown allowed (a link) |

**Changing and removing.** Edit or delete the entry.

**Check.** `/` and `/about/`, at desktop width (two columns) and phone
width.

**Common mistakes.**

- **A bare year** (`year: 2027`). The check refuses a number.
- **Adding it to the History page** too, unasked. That page is written
  separately; point out that it may need the same change.

## Strategic priorities

**What it is.** `data/priorities.yaml`: IBL's strategic priorities, in
three groups (`priority-group` in `data/tags.yaml`): Scientific themes,
Methodological commitments, Our ethos.

**Where it shows.**

- **Strategic priorities** (`/about/strategic-priorities/`): each group
  as a subsection, its items numbered and side by side from 1100px wide,
  in file order.
- **The home page** (`/`, `research.items` in `content/_index.md`): the
  items picked by id, each its title and `short` text. It picks the three
  themes today.
- **The About page** (`/about/`, `priorities.groups` in
  `content/about/_index.md`): the three groups, each its `label` and
  `description` from `priority-group` in `data/tags.yaml`.

**What to ask for.** These are the organization's strategy: change only
what you are given, word for word. Ask which group a new item is in.

**The entry.**

```yaml
- id: brain-in-context
  group: themes
  title: The brain in context
  short: "How internal state, environment, learning, development and aging shape brain activity and behavior over time."
  description: "Brain activity and behavior don't happen in isolation, ..."
```

| Field | Value |
| --- | --- |
| `id` | A short name for the item |
| `group` | `themes`, `methods` or `ethos` |
| `title` | Plain text |
| `short` | One sentence. Required for an item the home or About page picks; the build stops without it |
| `description` | Markdown allowed, in quotes, one paragraph |

**Changing and removing.** Edit the entry; the home page follows for
the `title` and `short`. Before removing an item, check whether the home
page picks it; `just check` names them. Each
group has three items: a fourth adds a fourth column at desktop width,
so look at it there.

**Check.** `/about/strategic-priorities/`, `/` and `/about/`.

**Common mistakes.**

- **Two paragraphs in `description`.** The build stops: each is shown
  inside one paragraph.
- **Picking an item with no `short`** on the home or About page.

## Tasks

**What it is.** `data/tasks.yaml`: the behavioral tasks datasets are
recorded in, each described once. Today there is one, `ibl` (The IBL
task), used by every dataset.

**Where it shows.** On each dataset page whose front matter has
`task: <id>`: the Task row of Overview (its name), and the subsection
"What the mice did" after the page's own text (its name as the title, its
description, and its picture with a caption).

**What to ask for.** The task's name, a paragraph describing it, the
DOI of the paper that describes it, and a picture with its alt text and
caption (with its credit and license).

**The entry.**

```yaml
- id: foraging
  name: The foraging task
  description: >-
    The foraging task lets a freely moving mouse choose between two
    ports whose rewards deplete over time...
  paper: 10.1101/2024.01.01.000000
  image:
    src: img/tasks/foraging-task.png
    alt: "A mouse in an arena with two reward ports, one on each side."
    caption: "The foraging task. Figure 1a from Smith et al. (2024), bioRxiv, CC BY 4.0."
```

| Field | Value |
| --- | --- |
| `id` | A short name: what a dataset writes in `task:` |
| `name` | Plain text, as readers should see it |
| `description` | Markdown, after `>-`. It must contain `name` exactly (here "The foraging task"): its first mention becomes the link to the paper, and the build stops without it |
| `paper` | The DOI of the paper describing the task. It must be in `data/papers.json` (see [Papers](#papers)) |
| `image` | `src` under `assets/` (`img/tasks/<file>`), `alt` (what it shows) and `caption`: all three required |

Then name it on the dataset page (`task: foraging`; see
[add-a-dataset.md](add-a-dataset.md)).

**Changing and removing.** A change shows on every dataset with the
task. Before removing one, change the `task:` of each dataset that names
it (`grep -rn "task: <id>" content`).

**Common mistakes.**

- **A description that does not contain the name** exactly, capitals
  included. The build stops.
- **A paper not yet in `data/papers.json`.** The check stops; the paper
  must first be in ibl-publications.
- **Describing the task in a dataset's text** when the task is here. Name
  it in `task:` instead.

## Dataset contents

**What it is.** `data/dataset_contents.yaml`: the kinds of data a
dataset can contain (spike-sorted activity, wheel movements…), each
described once. Each entry has `id`, `modality` (a `modality` id from
`data/tags.yaml`), `name` and `description` (plain text).

**Where it shows.** On each dataset page that lists its id in
`contents:`, under Contents: one column per modality, in
the order of `modality` in `data/tags.yaml`, each row its name and
description, in the order the page lists them.

**How to add or change one:** [add-a-dataset.md](add-a-dataset.md),
step 5. In short: reuse an entry when its description is true of the
dataset as written; otherwise add a new one in its modality's group
(`# ---------- <modality> ----------`). A changed description changes
every dataset that lists it: check each one
(`grep -rn "<id>" content/resources/datasets`) before changing it, and
add a separate entry when the datasets really differ.
