# Add or change a component

A component is a styled piece of a page (a card, a tag list, the
Overview rows, a quote): a partial in `layouts/partials/components/`
that draws HTML, with its CSS at the same path in
`assets/css/components/`. Templates and other components call it with a
`dict` of options. The CSS rules are in
[../../assets/css/README.md](../../assets/css/README.md); read it first.

**Change a component** when every page that shows it should change.
**Add one** only when it removes real repetition (the same markup in two
or more places) or fixes something. Before either, check whether you
need one at all:

- **A change of content** (a word, a link, a picture) goes in content or
  `data/`, not in a partial.
- **A piece that differs only in what sits beside the text** is a
  `components/card` with other `media`, not a new card.
- **A few lines used in one template** stay in that template (or its
  inline text partial). The site has turned down several partials for
  this reason: a row of buttons used once, a
  one-line date format, a one-line logo.

## Components and helpers

| | `components/` | `helpers/` |
| --- | --- | --- |
| Returns | HTML | a value, with `return` (a dict, a list, a string) |
| CSS | a file at the same path | none |
| Example | `components/glance`: draws Overview rows it is given | `helpers/tag-names`: turns tag ids into names |

A component draws what it is given. The template or a helper finds the
values: pages through `helpers/get-page`, entries by id through
`helpers/lookup`, tag names through `helpers/tag-names`. A component
made for one kind of data (`components/access`, `components/task`) may
look its own entries up, with the same helpers. A card's options come
from a card helper (`helpers/dataset-card`), never from the card.

The page parts in `layouts/partials/page/` (`section`, `page-header`,
`cta`, `how-to-cite`) and `site/` follow the same rules.

## Steps

1. **Find what is there.** List the components
   (`ls layouts/partials/components/`) and read the header comment of
   the closest. To change one, find every caller:

       grep -rn 'components/<name>.html' layouts

   Every caller shows the change. If only one should, the change belongs
   in that caller (or as an option, step 3), not in the component.

2. **Name it.** The name says what it is, not where it is used:
   `quote`, `glance`, `calendar-date`, not `case-study-box`. The file
   name, the CSS file name and the outer class are the same word. A list
   of a component is `<name>-list` (`card-list`, `link-list`) and is
   styled in the component's file (`card-list` in `card.css`).

3. **Write the partial**, `layouts/partials/components/<name>.html`,
   starting with a header comment: one or two lines on what it is and
   where it shows, a usage example, then a list of its options. Copy
   `components/quote.html`:

   ```go-html-template
   {{- /* A quote from a person: their round photo beside the words, their
      name and role under them (case study).

      {{ partial "components/quote.html" (dict
          "text" "Working with the IBL Core..."
          "name" "Fanny Cazettes"
          "photo" "img/people/fanny-cazettes.webp") }}

      text   the words (required), Markdown
      name   (required)
      role   role, with the place after a comma
      photo  path under assets/ or static/ (see components/avatar) */ -}}
   <figure class="quote">
     …
   </figure>
   ```

   - **Options** take a `dict`, or a list or a single value when that is
     all it needs (`components/tag` takes a list). Use the site's option
     names: `title` and `description` for a heading and the line under
     it, `text` for longer text and a link's words, `url` for a link,
     `label` for the pink line, `large` for the bigger size, `image` for
     `{ src, alt }`. Mark the required ones; give the others a default
     with `| default` or leave their markup out with `with`.
   - **Markup** has one class per element saying what it is:
     `quote__text`, `quote__by` (component, two underscores, the part).
     A variant is an extra word on the outer element (`card wide`,
     `link large`). No layout or utility classes. A box is the `panel`
     class (`card panel`), styled once in `panel.css`.
   - **Markdown** options go through `helpers/markdown` (`"inline" true`
     inside a paragraph, `"block" true` for a text that stands alone),
     never `markdownify`.
   - **Pictures** go through `helpers/image`, or through a component that
     uses it (`thumbnail`, `avatar`, `figure`); **icons** through
     `components/icon`, never pasted SVG.
   - **`cond` evaluates both branches.** Never put a partial call, or an
     `index` of something that may be missing, in one: use `if … else`.
     Plain values are fine (`cond .large "224x224" "144x144"`).
   - A component may call other components (`card` calls `thumbnail` and
     `tag`). It does not call `page/` partials.

4. **Write its CSS**, `assets/css/components/<name>.css`, starting with
   a comment: what it looks like, how it changes on a phone, and
   `Markup: partial components/<name>.` (see `quote.css`, `stats.css`).
   It is picked up by itself: `site/head.html` joins every file in
   `components/`, then `page/`, then `site/`.
   - **Tokens only.** Every colour, size, spacing, corner and width is a
     variable from `assets/css/tokens.css` (`--space-4`,
     `--color-text-muted`, `--font-size-small`). A value it lacks is
     added there, with a name, not written in the component.
   - **Phone first**, then `@media (min-width: 700px)` and
     `@media (min-width: 1100px)`, in the same file. No other
     breakpoints.
   - **Parent first.** A component's file styles only itself. A parent
     may place the components inside it (spacing, size, order,
     alignment, the line where they meet), in the parent's file, with the
     parent first in the selector: `.card-list.stacked .card__media
     .thumbnail` in `card.css`, `.section__aside .panel
     .subsection-header__title` in `section.css`. It never changes their own look (colour, weight,
     hover). The one exception is hover from a link around it
     (`a:hover > .icon-circle`, in `icon.css`).
   - **No link hover of its own.** Text links turn pink through
     `base.css`. To hide an underline, set only
     `text-decoration-line: none`.
   - A component with no styles of its own needs no file
     (`components/access` draws a `link-list`).

5. **Use it** where the repetition was, and remove the copies. Add it to
   the `components/` row of the table in `assets/css/README.md`. If it
   changes how authors write content (a new option read from front
   matter), the schema and the archetype change in the same commit
   ([../data-checks.md](../data-checks.md)).

## Check

    just check

It must pass before a commit: the build stops on any warning and the
link check on a broken link or an id used twice on a page.

**A refactor** (the same pages, drawn by new or tidier code) must not
change the output. Build the last commit and your change into two
folders and compare them:

    git stash && hugo --minify -d /tmp/before && git stash pop
    hugo --minify -d /tmp/after
    diff -rq /tmp/before /tmp/after

No difference is the pass. Any file it lists is a change you did not
mean (CSS file names carry a hash: a changed stylesheet renames them).

**A visible change** must change only the pages it means to: the same
comparison lists every changed file; read the list.

Then preview (`just serve`) and look at every page that uses the
component (from the `grep` in step 1) at a desktop width and a phone
width (about 375px), and at the in-between width (700 to 1100px) if its
CSS has a rule there. Use the keyboard on anything clickable: the focus
outline must show. Hover over links and controls.

## Common mistakes

- **A partial for one caller,** or one that wraps a single element. Keep
  it inline; extract it when a second caller appears.
- **A raw value in CSS** (`16px`, `#003`). Use a token.
- **Styling a child's look from the parent** (`.card .tag { color: … }`).
  The parent may place it, not restyle it.
- **The parent's rule in the child's file** (`.section__aside …` in
  `subsection-header.css`). It goes in the parent's file.
- **A component that looks pages up or reads a page's `.Params`.** Pass
  it the values; let the template or a helper find them.
- **`cond` with a partial in a branch.** Both run; use `if … else`.
- **A changed component checked on one page.** Every caller changes:
  look at each.
- **A header comment out of date** after adding an option. The comment
  is the component's only documentation.
