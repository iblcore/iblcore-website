# Change the menu, the footer links or our social accounts

The header menu, its drop-downs, the phone menu, the footer links and our
accounts elsewhere are all **one file, `data/site_menu.yaml`**. No
template or page writes a menu entry of its own. The file has four
parts:

| Part | What it is |
| --- | --- |
| `areas` | The five areas of the site (Resources, Partners, Research, News and events, About), each with its landing page and the pages in its drop-down |
| `contact` | The Contact link |
| `footer` | The other footer links |
| `social` | Our accounts elsewhere (GitHub, YouTube, LinkedIn) |

## What you get

| Part | Shown on every page | Shown elsewhere |
| --- | --- | --- |
| `areas` | **Header, from 1100px wide:** each area's `title`, a link to its `url`, with a chevron beside it that opens a drop-down of its `pages`. **Phone menu, below 1100px** (the Menu button): the same areas and pages; the area the reader is in starts open. | The "Page not found" page: Home, then each area's landing page |
| `contact` | The pink button in the header and in the phone menu; the first link in the footer | none |
| `footer` | In the footer after Contact; in the phone menu, under the Contact button | none |
| `social` | The footer, on the right: a small round icon each | The Contact page (`/about/contact/`), under "Follow us": a round icon each |

The current area (the reader's page address starts with the area's
`url`) and the current page in a drop-down are marked.

Everything is in file order: areas left to right, pages top to bottom,
footer links left to right, icons left to right.

What the menu does **not** control:

- a page's title, its breadcrumbs and its address (the page's own
  file);
- the links on landing pages (`pages:` in `content/about/_index.md` and
  `content/partners/_index.md`, the cards on the home page): adding a page
  to the menu does not add it there.

## What to ask for

| Needed | Notes |
| --- | --- |
| What changes | Add, rename, move or remove an entry; which part |
| The words | As they should read in the menu, sentence case ("Partner projects") |
| Where it goes | Which area, and its place in the drop-down |
| The page | It must already exist on the site; a menu entry cannot point at a page still to make |
| For a social account | The address (`https://…`), the name of the service, and an icon if it is a service we have none for (below) |

## Paths in this file

Every site path here has a leading slash and, like the existing entries,
a trailing one: `/about/team/`. The check and the menu accept it either
way (the menu marks the current page in both cases), but keep the file
consistent.

An outside address is written in full (`https://…`).

## Steps

### Add a page to a drop-down

Add `title` and `url` under the area's `pages`, in its place:

```yaml
  - title: About
    url: /about/
    pages:
      - title: Team
        url: /about/team/
      - title: History
        url: /about/history/
      - title: Annual reports
        url: /about/annual-reports/
      - title: Strategic priorities
        url: /about/strategic-priorities/
```

| Field | Value |
| --- | --- |
| `title` | Plain text, sentence case. It need not match the page's own title, but usually does |
| `url` | The page's site path, with the slash at the end. It must be a page (or a file in `static/`): `just check` names any that is not |

Put a page under the area its address starts with
(`/about/annual-reports/` under About), so the area is marked while the
reader is on it.

### Rename, move or remove an entry

- **Rename:** change its `title`. Renaming the page itself (its
  `title` front matter) does not rename the menu entry, and the other
  way round: ask whether both should change.
- **Move:** move its two lines to the new place or the other area.
- **Remove:** delete its two lines. The page still exists and is still
  linked from elsewhere; removing a page from the site is a separate
  request.

### Add or remove an area

Ask first. The header fits the five areas and the Contact button on one
line from 1100px wide; a sixth may not fit, and an area needs a landing
page of its own. If it is agreed, an area is `title`, `url` (its landing
page) and `pages`, like the others. Check the header at exactly 1100px
wide in the preview.

DECISIONS.md has an open question on adding a link to the landing page
at the top of each drop-down ("Overview"). Do not add one unasked.

### Change the Contact link

```yaml
contact:
  title: Contact
  url: /about/contact/
```

`title` is the words on the header and phone menu buttons and the first
footer link; `url` is where all three go. The About drop-down lists
Contact again, as an entry of its own under `areas`: change both if the
page moves.

Many bands above the footer also link to the Contact page
(`data/ctas.yaml`: "Contact us" buttons, and "Follow us" to
`/about/contact/#where-to-follow-us`). They are not tied to this entry: if the
address changes, search for it (`grep -rn "/about/contact" content data`)
and ask whether they should change too.

### Change the footer links

```yaml
footer:
  - title: Careers
    url: /about/careers/
  - title: Funding
    url: /about/funding/
```

Contact always comes first, from `contact`; do not add it here too. The
same links show in the phone menu under the Contact button, so keep the
list short.

### Add, change or remove a social account

```yaml
social:
  - label: GitHub
    url: https://github.com/int-brain-lab/
    icon: github
  - label: Bluesky
    url: https://bsky.app/profile/example
    icon: bluesky
```

| Field | Value |
| --- | --- |
| `label` | The service's name. It is what a screen reader says and the tooltip, as there are no words on the page |
| `url` | The full address, `https://…` (a site path or `http://` is refused or warned about) |
| `icon` | The name of a file in `assets/icons/`, without `.svg`: `github`, `youtube`, `x`, `linkedin` exist |

A service with no icon needs one: `assets/icons/<name>.svg`, drawn like
the others (a line drawing, `viewBox="0 0 44 44"`, `fill="none"`,
`stroke="currentColor"`, `stroke-width="2"`, `aria-hidden="true"`), so it
takes the site's colors. Ask the requester for it or say it is missing;
do not paste a service's colored logo. `just check` stops on an `icon`
with no file.

Our LinkedIn address is also written in the band "Stay in the loop"
(`data/ctas.yaml`) and in the first step on How to apply
(`content/partners/apply.md`). When an account's address changes, search
for the old one (`grep -rn "linkedin.com/company" content data`) and
change it everywhere it is ours.

## Check

    just check

Then preview (`hugo server --renderToMemory`) at two widths:

- **1100px or wider:** open each drop-down you changed; go to a page
  you added and check its area and its entry are marked.
- **Narrower** (or the browser's phone view): open the Menu, then the
  area; check the Contact button and the links under it.

Also look at the footer, the Contact page's icons for a social change,
and the "Page not found" page (`http://localhost:1313/nothing-here/`)
for an area change.

## Common mistakes

- **A menu entry for a page not made yet.** `just check` stops. Make the
  page first, or wait.
- **Expecting the menu to follow a renamed page** (or the page to
  follow a renamed entry). They are written separately.
- **Contact in `footer`.** It is already the first footer link, from
  `contact`.
- **Changing the "Where to follow us" label on the Contact page**
  (`online.label` in `content/about/contact.md`). It makes the
  `#where-to-follow-us` anchor the News pages' band links to; the link
  check then fails.
- **`.svg` in `icon`**, or an icon that is not in `assets/icons/`. Write
  the bare name of a file that is there.
