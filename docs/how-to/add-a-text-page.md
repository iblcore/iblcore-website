# Add a text page

A text page is **a Markdown file with no template of its own**: its
text is the page. History (`content/about/history.md`) is one; a job
advert under `content/about/careers/` is another. It is drawn by `layouts/page.html`, which Hugo uses for any
page with no `layout:` and no template of its own.

Use one for a page that is mostly prose: a code of conduct, an
accessibility statement, a longer story. It is not for:

- things that come in numbers (news, events, people, FAQ answers): they
  are entries in `data/`, never pages (AGENTS.md, "What is a page");
- a dataset, tool or project: they have archetypes and how-tos of their
  own (`docs/README.md`);
- the other About and Partners pages (Team, Careers, Contact, How to
  apply, the FAQ…): each has its own template, drawn from named parts of
  its front matter, and is changed there.

## What you get

- The page at the address of its file: `content/about/code-of-conduct.md`
  is `/about/code-of-conduct/`. Top to bottom: the page header (the
  breadcrumbs, from the folder's landing page, "About IBL Core"; the
  title; the description), one section with the text, then the band
  above the footer if it names one (`cta:`).
- In the text, each `##` heading starts a subsection, with a line above
  it, its pink label and a description if it has them; `###` and smaller
  are plain headings.
- **Nothing links to it by itself.** It is not in the menu, the footer
  or any landing page until you add it there (step 4). Search engines
  find it through the sitemap.

## What to ask for

| Needed | Notes |
| --- | --- |
| Title | Sentence case; also the breadcrumb and the browser tab |
| One-sentence description | Shown under the title and to search engines |
| The text | Its sections and their labels. Keep the requester's words |
| Where it belongs | Which area (About, Partners, Research, Resources, News and events), and whether it goes in the menu, the footer or nowhere |
| The band | Optional: which one at the bottom, if any (`data/ctas.yaml`) |
| Pictures | Optional, each with what it shows and its caption |

## Steps

1. **Make the file** in the folder of its area. There is no archetype;
   write it by hand. The file name is lower case with hyphens and
   becomes the address:

   | Area | Folder | Address |
   | --- | --- | --- |
   | About | `content/about/` | `/about/<name>/` |
   | A job advert (About › Careers) | `content/about/careers/` | `/about/careers/<name>/` |
   | Partners | `content/partners/` | `/partners/<name>/` |
   | Research | `content/research/` | `/research/<name>/` |
   | Resources | `content/resources/` | `/resources/<name>/` |
   | News and events | `content/news/` | `/news/<name>/` |
   | None (no breadcrumbs) | `content/` | `/<name>/` |

   Never in a catalogue folder (`research/projects/`,
   `partners/projects/`, `partners/affiliates/`, `resources/datasets/`,
   `resources/tools/`, `news/posts/`, `news/events/`,
   `research/publications/`): there the folder's `_index.md` would make
   it a card or a project page.

2. **Write the front matter**, then the text:

   ```markdown
   ---
   title: Code of conduct
   description: How we expect everyone at our events and in our community to behave.
   cta: questions   # the band, from data/ctas.yaml
   ---

   We want every meeting, course and hackathon to be a place where
   anyone can take part.

   ## What we expect of everyone {label="What we ask"}

   Be kind, and give credit. Read our [policies](/about/governance).

   ## How to report a problem {label="Who to tell"}

   Write to [info@iblcore.org](mailto:info@iblcore.org).
   ```

   | Field | Value |
   | --- | --- |
   | `title` | Plain text, sentence case |
   | `description` | One plain sentence: no Markdown, no line breaks |
   | `cta` | Optional: the id of a band in `data/ctas.yaml` (`questions`, `meet-the-team`…). Without it, the page has no band |

   Never write `layout:`: without it the page is a text page. History
   also has `weight:`; nothing uses it on a text page, so a new one can
   leave it out.

   The text:

   - Text before the first `##` is an introduction, with no header.
   - `## Title {label="Label"}` starts a subsection. The label is
     optional, a short What/How/Who phrase (AGENTS.md, Writing; History
     uses years); add
     `description="One line."` for a line under the title.
   - Links to pages on this site are site paths (`/about/governance`);
     a link to a section of a page adds its id
     (`/about/history#the-original-idea`). `just check` checks both.
   - A picture on a line of its own is a figure: the bracketed text is
     its alt text, the quoted text its caption. Pictures go under
     `assets/img/<area>/`; a video is an `.mp4` under `static/images/`,
     with a `.jpg` of the same name beside it. Written straight after a
     `##` heading, it sits beside that section's text, on the right
     (above it on phones); anywhere else it is full width:

     ```markdown
     ![Participants at a table, laptops open](img/about/hackathon-2026.jpg "The 2026 SpikeInterface hackathon.")
     ```

   - No HTML: the build leaves it out, and `just check` fails. Write
     it in Markdown.

3. **Let the check know about it.** `just check` refuses a page that is
   not in `scripts/schema.yaml`. Add the file's path to the end of the
   list for text pages there (it holds History, Strategic priorities,
   which has no fields of its own either, and any job advert); keep the
   paths already in it:

   ```yaml
     - files: [content/about/history.md, …, content/about/code-of-conduct.md]
       fields: {}
   ```

   This is the one change to the schema a new text page needs. It is
   not a check being loosened, but say in your hand-back that you made
   it.

4. **Link to it.** Ask where readers should find it, then:
   - **the menu or the footer:** [change-the-menu.md](change-the-menu.md)
     (`data/site_menu.yaml`);
   - **a landing page:** the About landing page has a row of headers,
     each with its link (`pages:` in `content/about/_index.md`); add one
     only when asked;
   - **another page's text:** a Markdown link with its site path.

## Changing or removing a page

- **Changing the text:** edit the Markdown. Section labels are free;
  change them as the requester asks.
- **Changing a `##` title** changes its id (`#the-original-idea`), which
  links to that section may use; `just check` reports any it breaks. To
  keep the old id, add it after the title:
  `## A new title {#the-original-idea label="2016"}`.
- **Changing the title** of the page: the file name and address stay.
  If the menu names it, change its `title` in `data/site_menu.yaml` too
  (ask, if the menu should keep the shorter name).
- **Removing:** delete the file and its pictures, remove its path from
  `scripts/schema.yaml`, then everything that links to it: the menu or
  footer (`data/site_menu.yaml`), a landing page's link, links in other
  text. `just check` lists them.
- **Renaming the file:** the file name is the address. Ask first; if it
  must change, add `aliases: [/about/<old-name>/]`, and change its path
  in `scripts/schema.yaml` and everywhere that links to it.

## Check

    just check

Then preview (`hugo server --renderToMemory`) and look at the page (on
a phone width too): the breadcrumbs, each section's label, the pictures
and the band. Then each place that links to it: the menu, the footer,
a landing page.

## Common mistakes

- **Forgetting the schema** (step 3). `just check` stops: "has no entry
  in scripts/schema.yaml (pages:), so it cannot be checked".
- **A `#` heading.** The build stops: the page title is the only `#`,
  and sections start at `##`. A `##` heading called "Overview" or
  "Related" also fails `just check`: give it another id with `{#an-id}`.
- **HTML in the text** (`<br>`, `<div>`). `just check` fails: the build
  leaves it out and warns.
- **A `layout:` in front matter.** A name with a template in that
  folder draws that template instead: `layout: landing` in
  `content/about/` draws the About landing page, and the text is gone,
  with no error.
- **Putting it in a catalogue folder**, or making a page for something
  that is an entry in `data/` (a news item, an event, an FAQ answer).
- **Leaving it unlinked.** A page that nothing links to is found only by
  search engines: ask where it belongs.
