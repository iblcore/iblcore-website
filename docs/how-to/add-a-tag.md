# Add, rename or remove a tag

A tag is **a value in one block of `data/tags.yaml`**: a modality, a tool
category, a region, a kind of news or event, and so on. Each block is a
list of values with an `id` and a `name`. Pages and data entries write
the id (`modality: [neuropixels]`); readers only ever see the name
("Neuropixels"). An id that is not in its block stops `just check`,
which names the block.

A new block (a new kind of tag) is a developer task: see "A new kind of
tag" in [../data-checks.md](../data-checks.md). This guide is for the
values in the existing blocks.

## What each block feeds

"Filter" is the row of chips on a catalogue: the chips are the tags some
card has, so **a value shows as a chip only once a page or entry uses
it**.

| Block | Written in | Shown as | Filter |
| --- | --- | --- | --- |
| `access` | the keys of a dataset's `access:` | Access on the dataset page (name and description, a link each); Overview, Access | Datasets: Access route |
| `citation-type` | `type:` in `data/citations.yaml` | The small label above each citation in How to cite | none |
| `cohort` | `cohort:` on a partner project or affiliate | Overview, Call ("Q2 2026") | none |
| `event-format` | `format:` in `data/events.yaml` | A tag on the event's card (Events page) | Events: Format |
| `event-type` | `type:` in `data/events.yaml` | A tag on the event's card (Events page); the label of the event in its project's Outputs | Events: Type |
| `faq-group` | `group:` in `data/faq.yaml` | The FAQ page's subsections: the name is the heading, the id its anchor (`/partners/faq/#applying`) | none |
| `lead-role` | `lead_role:` of a lab member on a project page | Overview, one row per role ("Lead PI", or `plural` for several: "Lead PIs") | none |
| `modality` | `modality:` on datasets and projects; `modality:` in `data/dataset_contents.yaml` | Tags on dataset cards (Datasets) and research cards (Research projects); Overview, Modality, on datasets and projects; the column headings of a dataset's Contents | Datasets: Modality; Research projects: Modality |
| `news-type` | `type:` in `data/news.yaml` | A tag on the news card (News page); the card's label when the item has no `from:` ("IBL news"), on the News page, News and events and the home page | News: Type |
| `priority-group` | `group:` in `data/priorities.yaml`; `priorities.groups` on the About page | The Strategic priorities page's subsections: `label` above, `name` as the title; the About page's numbered list: `label` and `description` | none |
| `project-type` | `project_type:` on projects | Overview, Project type; the label on research cards ("Collaboration-wide project": Research projects, Research landing); the label of a project in Related boxes and a tool's Used in | Research projects: Project type |
| `region` | `region:` in each of a lab's `locations` | Tags on partner and affiliate cards | Partner projects and Affiliates: Region |
| `status` | `status:` on projects | Overview, Status; the first tag on research cards (Research projects) | Research projects: Status |
| `team-group` | `group:` in `data/people.yaml` | The Team page: a tag on each person, and the role line of anyone without a `role` | Team: Group |
| `tool-category` | `tool_category:` on tools | Tags on tool cards (Tools, Resources landing); Overview, Category | Tools: Category |
| `tool-status` | `tool_status:` on tools | The label above the tool card's title; Overview, Status | Tools: Status |

A value's `description` is shown only for `access` (under the route's
name on dataset pages). In the other blocks it is a note for authors.

## Ids never change; names can

The id is what pages, data entries, templates and the schema write, so
it never changes once anything uses it, even if the name changes
completely. Lower case, hyphens: `two-photon`, `in-person`.

The name is only what readers see. Change it freely when asked: every
tag, chip, label and heading that shows it follows. Filters work from
the name too, so a renamed chip still filters.

Some ids are also written in templates or in `scripts/schema.yaml`, so
the site depends on them:

| Id | Where |
| --- | --- |
| `team-group`: `staff`, `pi` | `content/about/_index.md`, `groups:` (the About page's photos) |
| `team-group`: `alumni` | `content/about/team.md`, `alumni.group` (the group shown apart, after the filter) |
| `team-group`: `sab` | `layouts/about/governance.html` (the Advisory Board on Governance) |
| `lead-role`: `lead-pi` | `layouts/partials/helpers/project-leads.html` (a lead with no `lead_role`) |
| `citation-type`: `paper` | `layouts/partials/components/citations.html` (the label on every IBL paper) |
| `project-type`: all four | `scripts/schema.yaml` (each must fit its folder) |
| `faq-group`: all | anchors on the FAQ page |

## Order

The order of a block is the order of:

- the chips in a filter row;
- the FAQ page's groups, and the Strategic priorities page's groups;
- the columns of a dataset's Contents (`modality`);
- the routes in a dataset's Access, and the Access row of Overview
  (`access`).

A page's own tags (the tags on its card, its Overview rows) are in the
order the page writes its ids: `modality: [neuropixels, behavior]` shows
Neuropixels first, whatever the block's order.

Put a new value where it should come among the chips, not always at the
end. Moving a value changes nothing but this order.

## Blocks with extra keys

| Block | Extra key | Meaning |
| --- | --- | --- |
| `team-group` | `plural` (optional) | The group's name over several people, when `name` is singular: the label above its faces on the About page ("Principal investigators") |
| `team-group` | `role` (optional) | The role line of anyone in the group without a `role` of their own; none has one today |
| `lead-role` | `plural` (required) | The Overview label when a project has several leads with this role ("Points of contact") |
| `priority-group` | `label` (required) | The pink line above the group's title on Strategic priorities ("What we study"), and the item's title on the About page |
| `priority-group` | `description` (required) | One sentence summing up the group, shown under its label on the About page |

`team-group` and `lead-role` take no `description`: the check refuses
it. `priority-group` requires one. Every other block takes `id`, `name`
and an optional `description`, nothing more.

## What to ask for

| Needed | Notes |
| --- | --- |
| Which block | Usually clear from the request ("tag this dataset as calcium imaging" is `modality`). If it could be two, ask |
| The name | As readers should see it, sentence case. US spelling, like the rest of the site ("Behavior") |
| Where it goes among the others | For the order of chips; if they do not say, put it after the values it is most like |
| The page or entry that uses it | A value nothing uses shows nowhere |

**First check that no existing value fits.** "Calcium imaging" may be
`two-photon` (Two-photon imaging) or `widefield`; "Ephys" is
`neuropixels`. Ask rather than add a near-duplicate.

## Ask before adding

Ask before adding to any block with a filter (`access`, `modality`,
`event-format`, `event-type`, `news-type`, `project-type`, `region`,
`status`, `team-group`, `tool-category`): as soon as a page uses the new
value, a new chip appears in that catalogue's filter. Also ask before
adding to:

- `faq-group` or `priority-group`: a new subsection on the FAQ or
  Strategic priorities page. An FAQ group with no questions stops the
  build; a priority group with no items shows an empty heading.
- `team-group`: a new group on the Team page. It does not appear on the
  About page or Governance, which pick their groups by id.
- `project-type`: it must fit a folder, which needs the schema and a
  folder's `_index.md` changed. That is a developer task.

A new `cohort` (a new application round), `lead-role`, `citation-type`
or `tool-status` adds no chip, but still say in your hand-back that you
added it.

## Steps

### Add a value

1. **Add it to its block** in `data/tags.yaml`, in its place in the
   order. Short values go on one line; a value with a description goes
   on several, as the existing ones do:

   ```yaml
   modality:
     - { id: neuropixels, name: Neuropixels }
     - { id: widefield, name: Widefield }
     - { id: calcium-imaging, name: Calcium imaging }
     - { id: behavior, name: Behavior }
   ```

   ```yaml
   access:
     - id: figshare
       name: Figshare
       description: A single download of the released files, citable by DOI.
   ```

   | Field | Value |
   | --- | --- |
   | `id` | Lower case with hyphens, from the name: `calcium-imaging`. Unique in its block. Never changed later |
   | `name` | Plain text. Put it in quotes if it has a comma, colon or `&`: `name: "DANDI & NWB"`. In the one-line form, a comma without quotes ends the value |
   | `description` | Optional, one plain sentence. Not allowed in `team-group` or `lead-role`; required in `priority-group` |

2. **Use it** where it was asked for: the page's front matter or the
   data entry (the "Written in" column above).

3. **Check** (below).

### Rename a value

Change `name` only; keep the `id`. Everything that shows the name
follows. Then search the site for the old name written as plain text
(`grep -rn "Behavior" content data`): a description or a page's text
that mentions it is not tied to the tag. Point those out; do not change
them unasked.

### Remove a value

1. **Find what uses it:** `grep -rnw "<id>" content data` (and
   `layouts scripts` for the ids in the table above). Ask before
   removing a value still in use: each page or entry needs another value,
   or none, and that is the requester's choice.
2. **Change or remove each use,** then delete the value from its block.
   `just check` lists any use still left.
3. Removing the last use of a value is enough to take its chip out of a
   filter; the value can stay in the block for later.

## Check

    just check

Then preview (`hugo server --renderToMemory`) and look at the catalogue
whose filter the block feeds (the chip in its place), a card and a page
that use the value (the tag, the label, Overview).

## Common mistakes

- **Changing an id** to match a new name. Change `name` only. A changed
  id breaks every page that writes it; some are in templates, which the
  data check does not read.
- **Writing the name in front matter** (`modality: [Neuropixels]`). Pages
  write ids; the check refuses a name.
- **Adding a near-duplicate** ("Calcium imaging" next to "Two-photon
  imaging") without asking. It splits the filter in two.
- **Expecting a new value to show** before anything uses it. A chip
  appears only when some card has the tag.
- **A `description` in `team-group` or `lead-role`.** The check refuses
  it; those blocks have their own keys.
- **A name with a comma, unquoted, in the one-line form**
  (`{ id: x, name: Data, tools }`). Quote it.
- **Making a new block** for a value that belongs in an existing one.
