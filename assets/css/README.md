# How the CSS works

The site's styles live in this folder. The values were agreed on the mockup canvas and are
recorded in the planning doc (Type and colour).

## The rule

| You want to... | Where it goes |
| --- | --- |
| Change the markup: what elements there are and what they contain | the partial (`layouts/partials/...`) |
| Change how anything looks or is laid out: color, size, spacing, rows, columns, what happens on a phone | the component's CSS file in this folder |
| Use a color, size, spacing or corner value | only ever a variable from `tokens.css` |

Partials hold structure and content, with one class per element that says what
it is. All styling, layout included, lives in CSS. There are no utility or
layout classes (`row`, `gap-4` and the like) to add in the markup.

## Naming

| Kind | Pattern | Examples |
| --- | --- | --- |
| Component | a name for what it is | `site-header`, `card`, `button` |
| Part of a component | component name, two underscores, the part | `site-header__logo`, `site-nav__item`, `card__title` |
| Variant | an extra word next to the component class | `button accent`, `button block`, `card wide` |

```html
<header class="site-header">
  <a class="site-header__logo" href="/">...</a>
  <a class="site-header__contact button accent" href="/about/contact/">Contact</a>
</header>
```

In the CSS a variant is written with the two classes together: `.button.accent`.
A variant word only means something next to its component, so `accent` alone
does nothing.

## Files

Every partial that draws something styled has a CSS file at the same
path, so you can always find the styles for what you are looking at
(`access`, `task` and `page/how-to-cite` reuse other components'
classes and have none):

```
layouts/partials/site/header.html                ->  assets/css/site/header.css
layouts/partials/components/section-header.html  ->  assets/css/components/section-header.css
```

A few pieces have CSS but no partial, because their markup is one element
written where it is used (`button`, `label`, `chip`, `gradient-bar`, `logo`,
`panel`). Page templates assemble the page from `site/` and `page/`
partials, and components fill them.

Two exceptions keep related styles together:

- **A part that only appears inside one component is styled in that
  component's file**, even when it has its own partial. A list of a
  component is named after it (`card` and `card-list`, `person` and
  `person-list`, `link` and `link-list`, `tag` and `tag-list`) and styled in
  the same file: `card-list` in `card.css`. The section's layouts live in `section.css`.
- **A component's file may fit the components inside it**: their spacing,
  size, order and alignment, and the frame or lines where they meet it. It
  never changes their own look (text color, font weight, hover). For
  example, `section.css` makes subsection titles smaller in the aside's
  box (`.section__aside .panel .subsection-header__title`), and
  `card.css` swaps a thumbnail's frame for a line in a stacked card
  (`.card-list.stacked .card__media .thumbnail`). Write the rule with
  the parent first, so the selector says where it applies, and put it in
  the parent's file.

  The one deliberate exception is hover: a piece that reacts to the link
  around it, whatever that link is, keeps the rule in its own file
  (`a:hover > .icon-circle` in `icon.css` turns the circle pink).

Names follow a few patterns:

- A heading and the line under it are always `title` and `description`, in
  partial options and class names. Longer body text is `text`, and so are
  the words of a link or button (`(dict "text" "See all" "url" "...")`).
- The bigger size of anything is the extra word `large` (`icon large`,
  `avatar large`), with tokens to match (`--icon`, `--icon-large`).
- The light blue box is `panel`. A component that is a box adds the class
  (`card panel`), so the box is defined once, in `panel.css`.

| Folder | What goes in it | Now |
| --- | --- | --- |
| `tokens.css` | Every color, type size, spacing step, corner radius and width, as variables. Change values here. | |
| `base.css` | Plain HTML elements, the `.container`, and `.prose` for Markdown text. | |
| `site/` | The frame every page gets, included by the base template. Changing it changes every page. | `head` (no CSS), `header` (with the skip link), `mobile-menu`, `footer` |
| `page/` | The large parts a page template stacks: the top of the page, its sections, the call to action. | `hero`, `page-header`, `section` (layouts), `cta` |
| `components/` | The styled pieces, used on many kinds of page. | `button`, `label`, `section-header`, `subsection-header`, `text`, `icon`, `tag`, `card`, `person`, `link`, `glance`, `stats`, `contents`, `citations`, `figure`, `lab`, `filter-bar`, `breadcrumbs`, `thumbnail`, `avatar`, `calendar-date`, `subnav`, `chip`, `gradient-bar`, `logo`, `panel`, `numbered-list`, `timeline`, `logo-list`, `funder-list`, `question-list`, `quote`, `social-links` (and `access`, `task`, `card-list`, `person-list`, `link-list`, with no CSS of their own: they are styled in `card.css`, `person.css`, `link.css`) |

The files are joined into one stylesheet by `layouts/partials/site/head.html`:
`tokens.css`, `base.css`, then everything in `components/`, `page/` and
`site/`, in that order. A new file in one of these folders is picked up
automatically.

Partials in `layouts/partials/helpers/` return a value instead of HTML (for
example `is-current-area`, used by the header and the mobile menu,
`lookup`, which finds an entry by id in a data file, `project-leads`,
the lead PIs and places of a project's labs, `project-card`, a project's
card (project lists and the Partners landing), and `latest-news`,
the newest news posts and papers), so they have no CSS.

Icons live in `assets/icons/`, one SVG file each, drawn with
`{{ partial "components/icon.html" (dict "name" "document" "circle" true) }}`.
Use the partial for every icon rather than pasting SVG into a template.
Interface icons come in two sizes: 14px by default, for icons beside text
(chevrons, close), and 20px with `"large" true`, for icons that stand alone
or lead a button (Menu, the arrow on a link). Content icons sit in the
56px circle (`"circle" true`), or 72px with `"large" true`.

## Phone, tablet and desktop

Write the phone layout first, then change it for bigger screens with
`@media (min-width: 700px)` (tablet) and `@media (min-width: 1100px)`
(desktop), inside the component's own file. These two widths are the only
breakpoints.

## Lines, underlines and the logo

- Two line weights: `--border-width` (1px) for outlines, dividers and card
  edges, and `--border-width-thick` (2px) for every accent line: link
  underlines, the current menu item, focus outlines. Selected filter chips keep
  the 1px outline and turn navy instead. The edges of controls (chips, the
  search box) use `--color-border-control`, which reads at 3:1 on white;
  `--color-border` is for lines that only divide.
- One pink underline for links, set on `a` in `base.css`: 2px thick, one
  unbroken line (it does not skip round letters like p and j), 0.3em below the
  text (`--underline-offset`) so it clears them. It marks links in running
  text, section-header links and the current area in the main menu. To hide
  it in a component, set only `text-decoration-line: none`; the
  `text-decoration` shorthand also wipes the pink color and thickness.

## Hover

- Every text link turns pink on hover on white and light blue, and white
  with the pink underline on navy (menus and footer included). These are
  the `a:hover` rules in `base.css`; components do not add their own link
  hover.
- The site has one pink, `--color-accent`, the button's. Pink text
  (labels, hover, the current page) uses
  `--color-pink-text`: the pink on white and light blue, white on navy,
  where pink is too faint to read as text; there the pink underline marks
  hover and the current page. The navy sections are listed in
  `base.css`; a new one is added there.
- Controls change their shape's color instead: the pink button darkens
  (`--color-accent-hover`), outline buttons and chips get a stronger border,
  icon circles turn pink.
- Every hover fades in over `--transition` (0.2s), and is instant for readers
  who have reduced motion turned on.
- One logo size everywhere: `--logo-height` (96px) in the header, mobile
  menu and footer.

## Cards

One `card` component serves every list and landing page. It has the box,
the text (label, title, subtitle, description, tags) and the hover. What sits
beside the text is passed in as `media`, rendered by its own partial
(`thumbnail`, `avatar`, `calendar-date`, or `icon` with `"circle" true`), so the
card never needs a new option for a new kind of media. Layout (`wide`,
`stacked`) is set on the `card-list` around the cards; the list, its grid
and its variants are all in `card.css`.

The title is the card's only link. Its click area is stretched over the
whole card (`.cover-link::after`, in `base.css`, shared with a linked
person), so the whole card is clickable while a
screen reader hears just the title. Anything clickable added inside a card
later needs `position: relative; z-index: 1` to sit above that layer.

A new kind of card uses this one if it only differs in its media or layout.
Anything with a different structure is its own component: the person card,
the publication row that opens in place, the home page's tall colored tiles.

## Page text

Markdown content goes inside an element with the class `prose`, which spaces
out its headings, paragraphs, lists and code. Plain lists in page text get the
navy dots; lists with a class (menus, card grids) start with no bullets and
style themselves.

## Checking your change

Build the site (`hugo`) and look at the page on a phone width and a desktop
width. How pages are built (templates, page Markdown, render hooks, data
files) is described in the README at the top of the repository.
