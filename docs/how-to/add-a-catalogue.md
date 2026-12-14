# Add a catalogue

A catalogue is a page that lists things as cards under a filter bar: a
search box, a row of chips per filter, and the count. It lists either
**a folder's pages** (Datasets, Tools, Projects, Partner projects,
Affiliates) or **the entries of a data file** (News, Events,
Publications). Every catalogue is drawn by the same template,
`layouts/catalogue.html`; what differs is set in the folder's `_index.md`
and in one card helper. README, "Catalogues", gives the overview.

**Do this** when a new kind of page or a new data file needs its own
list. **Do not** do it to change an existing catalogue: its wording,
filters, order and band are in its `_index.md`, and its cards are in
its helper. Do not write a second catalogue template either: if
`layouts/catalogue.html` cannot draw what you need, ask first.

If the cards are pages of a new kind (a new folder of detail pages),
make the kind first: [add-a-kind-of-page.md](add-a-kind-of-page.md).
That how-to sends you back here for the list.

## What you get

- The catalogue at the folder's address (`/resources/datasets/`): the
  page header (the `_index.md`'s title and description), one section
  with the filter bar and a card per item, then the band (`cta`).
- Cards in weight order for pages, newest first by `date` for a data
  file.
- A row of chips per filter group. A row shows only the tags some card
  has, in the order of their block in `data/tags.yaml` (years highest
  first). Without JavaScript the bar stays hidden and every card shows.
- A link in the menu, once you add it (step 5).

## Steps

1. **Write the folder's `_index.md`.** For a folder of pages, copy
   `content/resources/datasets/_index.md` (or
   `content/research/projects/_index.md` if its pages use a shared
   template through `layout:`). For a data file, copy
   `content/news/posts/_index.md`.

   ```yaml
   ---
   title: Benchmarks
   description: One plain sentence: the page header and search engines.
   layout: catalogue
   cards: benchmark          # helpers/benchmark-card.html (step 2)
   stacked: true             # optional: pictures on top, three columns
   filter:
     noun: benchmark         # "6 benchmarks", "Search benchmarks"
     groups:
       - { key: modality, label: Modality }
   cta: build-on-this-data   # the band on this page: an id in data/ctas.yaml
   cascade:
     - target: { kind: page }
       page_kind: benchmark       # what these pages are (helpers/page-kind)
       cta: build-on-this-data    # the band on every page in the folder
   ---
   ```

   | Key | Value |
   | --- | --- |
   | `layout` | Always `catalogue`: it picks `layouts/catalogue.html` |
   | `cards` | The card helper's name: `cards: benchmark` calls `layouts/partials/helpers/benchmark-card.html`. The data check fails if the file is missing |
   | `data` | Only for a data file: its name without the extension (`news`, `events`, `papers`). The catalogue then lists its entries, sorted by `date`, newest first, so every entry needs a `date`. Without `data`, it lists the folder's pages |
   | `include` | Optional: other folders whose pages are listed too, after this folder's own, as site paths (`[/partners/projects]`). Their pages are listed, not copied |
   | `stacked` | Optional, `true`: pictures on top, three columns (Datasets, Projects) |
   | `wide` | Optional, `true`: one card per row, larger pictures (News, Events, Publications). Use `stacked` or `wide`, not both |
   | `filter.noun` | The word for the count and the search box; an s is added. `plural` when that is wrong, `search` for another word in the box (`search: news`) |
   | `filter.groups` | A row of chips each: `key` and `label`. The key is a block of `data/tags.yaml` (or `year`), and must match a key in the card's `filter` (step 2). `values` gives fixed chips instead (Events: When) |
   | `cta` | The band on the catalogue itself |
   | `cascade` | Only for a folder of pages: what every page in it shares. `page_kind` is required (see [add-a-kind-of-page.md](add-a-kind-of-page.md)); `cta` is the band on each page; `layout` picks a shared template (projects) |

   The catalogue and its pages each need their own `cta`: the one at
   the top is the catalogue's, the one in `cascade` the pages'. Datasets
   and Tools write `cascade` as a plain map, without `target`, so it
   reaches the `_index.md` too; the list form with `target: { kind: page }`
   (projects) keeps it to the pages, and is the one to copy.

   A filter group whose key has no block in `data/tags.yaml` is a new
   kind of tag: a new chip row readers see. Ask before adding one, then
   follow [../data-checks.md](../data-checks.md), "A new kind of tag".

2. **Write the card helper**,
   `layouts/partials/helpers/<name>-card.html`. It takes one page (or,
   with `data:`, one entry) and returns the options of
   `components/card`, plus what the filter needs. Copy the closest:

   | Copy | When the cards |
   | --- | --- |
   | `helpers/tool-card.html` | are pages with tags, an optional label and picture |
   | `helpers/dataset-card.html` | are pages filtered by two blocks of tags |
   | `helpers/news-card.html` | are data entries, some linking to a page on this site |
   | `helpers/event-card.html` | are data entries with a date block as media |

   What it returns (all from `components/card` and
   `components/card-list`; leave out what the card does not have):

   | Key | What |
   | --- | --- |
   | `url` | The page (`.RelPermalink`), or the entry's link. A site path from data goes through `helpers/get-page` (as in `news-card`), so a path that is not a page stops the build |
   | `title` | Required. Plain text |
   | `description` | Plain text, one or two sentences (a page's `.Description`) |
   | `label` | The pink line above the title: a status, a place, a type |
   | `subtitle` | The bold grey line under the title: a date, the leads |
   | `image` | `{ src, logo }`: a picture beside the text, drawn by `components/thumbnail`. Pass the page's `image` as it is |
   | `media` | Anything else beside the text, as HTML from its component (`components/calendar-date`, `components/avatar`) |
   | `links` | More links under the description: `(dict "url" … "text" …)` |
   | `tags` | Tag names (not ids) shown at the bottom, from `helpers/tag-names` |
   | `filter` | Tag names by group key, one list per key: `(dict "modality" $modality)`. Every key in the `_index.md`'s `groups` must be here |
   | `search` | Optional: the text the search box looks in. Without it, `card-list` uses the title, description and tags. Give it when other text should be found (leads, a place, authors) |
   | `end` | Events only: the last day, for `assets/js/when.js` |

   The helper starts with a comment like the others' (what it returns
   and where it is used) and ends with `return`: it returns a value, never
   HTML. Build the dict and add optional keys with `with … merge`, as
   `tool-card` does. Look tags up with `helpers/tag-names` (ids to
   names; an unknown id stops the build), pages with `helpers/get-page`,
   entries by id with `helpers/lookup`. Do not use `cond` for a choice
   where a branch calls a partial: Hugo evaluates both branches, so the
   other one runs too and can stop the build. Use `if … else`.

   The same helper can make the cards elsewhere (the Resources landing
   uses `dataset-card` and `tool-card`, with `hide`), so it must not
   assume it is in the catalogue.

3. **Add the schema entries** (`scripts/schema.yaml`; how to read it:
   [../data-checks.md](../data-checks.md)):
   - Add the `_index.md` to the `files` list of the entry whose
     `fields: catalogue` covers the others. It comes before the
     folder's own `*.md` entry, which would match it too; the first
     match wins.
   - For a data file: a `data:` entry named after the file, and a comment
     block at the top of the file (what it holds, where it shows, its
     fields). See data-checks.md, "A new data file".
   - For a folder of pages: its `pages:` entry, in
     [add-a-kind-of-page.md](add-a-kind-of-page.md).

4. **Bring in what the filter names.** Every tag a card shows must be an
   id in its block of `data/tags.yaml`. The chips' order is the block's
   order.

5. **Add it to the menu**, if readers should find it there: an entry
   under its area's `pages` in `data/site_menu.yaml`, in the order it
   should appear:

   ```yaml
   - title: Benchmarks
     url: /resources/benchmarks/
   ```

   Menu addresses end with a slash, like the others there (fields that
   name a page in front matter do not). The area's landing page may also
   want a link to it: ask.

## Check

    just check

The data check fails on a `cards:` with no helper, a `data:` with no
file, a menu `url` that is not a page, and an `_index.md` the schema does
not list. The build fails on an unknown tag id or page path, and on
any warning (it runs with `--panicOnWarning`). The link check
(`scripts/check-links.mjs`) then reads every built page and fails on
any link or `#anchor` that leads nowhere, the new menu entry included.
Never add to its `KNOWN` list to make your change pass.

Then preview (`just serve`) and look at the catalogue on a desktop and
a phone width: the count, each chip row (click a chip and search for a
word only one card has), the cards' pictures and tags, the band. Turn
JavaScript off once: the bar hides and every card shows. Look at the
menu drop-down and the phone menu too.

## Common mistakes

- **A filter key the cards do not have.** The row shows its label and
  no chips, and nothing fails: the chips are the tags some card has
  under that key. The group's `key`, the card's `filter` key and the
  block in `data/tags.yaml` are the same word (`tool-category`, not
  `tool_category`).
- **Ids in `tags` or `filter`.** Readers see what is there: turn ids into
  names with `helpers/tag-names`.
- **`page_kind` missing from the cascade.** The build stops only when
  something asks for the kind (a Related link, How to cite, the
  Publications page); until then the pages are quietly left out of
  Outputs and Used in. Set it with the folder.
- **Markdown in a card.** A card's description is plain text. A field
  typed `md` is rendered with `helpers/markdown` (`"inline" true` inside
  a paragraph), never `markdownify`.
- **A picture path written into the card as a URL.** Pass `image` as
  `{ src }` under `assets/`; `components/thumbnail` resizes it through
  `helpers/image`.
- **A data catalogue whose entries have no `date`.** The list is sorted
  by it.
- **A new template for a catalogue that looks a little different.** Use
  `stacked`, `wide` or the card helper. Ask before adding to
  `layouts/catalogue.html`.
