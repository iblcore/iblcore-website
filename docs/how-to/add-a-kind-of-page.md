# Add a kind of page

A kind of page is a folder of detail pages that share a template, an
archetype and a schema entry, like datasets
(`content/resources/datasets/`), tools (`content/resources/tools/`)
and projects (`content/research/projects/`,
`content/partners/projects/`, `content/partners/affiliates/`). Each
page is a Markdown file: front matter for the facts, the body for its
own text. README, "The four kinds of page", shows where detail pages
fit.

**Do this** only when something new comes in numbers, needs a page of
its own each, and fits none of the kinds there are. Most things do not:
news, events, people and papers are entries in `data/`, shown as cards
(AGENTS.md, "What is a page and what is not"). A project of a new sort
is a project with a new `project_type`, not a new kind. Ask before
starting: a new kind is a new template, archetype, schema entry,
catalogue and how-to, and every link between pages has to learn it.

The steps use a made-up kind, benchmarks, in
`content/resources/benchmarks/`. Copy from the kind closest to yours:
`layouts/resources/tools/page.html` is the shortest.

## Steps

1. **Make the folder and its `_index.md`.** The `_index.md` is usually
   the kind's catalogue: write it with
   [add-a-catalogue.md](add-a-catalogue.md), steps 1 and 2. Its
   `cascade` gives every page in the folder what it shares:

   ```yaml
   cascade:
     - target: { kind: page }
       page_kind: benchmark       # what these pages are (helpers/page-kind)
       cta: build-on-this-data    # the band on every page
   ```

   `page_kind` is the kind's name, singular, lower case: readers see it.
   `helpers/page-kind` returns it, and it becomes the label of a link to
   the page ("Benchmark", `helpers/page-link`), the How to cite title
   ("Citing this benchmark", `page/how-to-cite`), the label in a
   project's Outputs and "See benchmark" on the Publications page.
   `helpers/page-kind` stops the build when it is asked about a page
   that has none, so the kind is set once, for the folder, and never
   guessed from the path. It is only asked when something needs the
   kind (How to cite, a Related link, the Publications page): a page
   with neither papers nor links in can lack it and build. Set it with
   the folder anyway.

   The field is `page_kind`, and a project's type is `project_type`,
   because Hugo keeps `kind` and `type` for itself: `kind` is its own
   word for page, section or home, and `type` picks the template folder.
   Never name a front-matter field either.

2. **Write the template.** Two ways to pick it:
   - **By folder** (datasets, tools): `layouts/<folder path>/page.html`,
     here `layouts/resources/benchmarks/page.html`. Hugo uses it for
     every page in that folder.
   - **By `layout:`** (projects): `layouts/<name>.html`, named by
     `layout: <name>` in the cascade of every folder that uses it. Only
     when several folders share one template.

   A page without a template of its own falls back to `layouts/page.html`
   (a text page): no Overview, no Related.

   `layouts/baseof.html` already draws the site header, the page header
   (title, description, and `stats:` if the page has them), the band
   (`cta`) and the footer. The template fills only the `main` block,
   with one section, `page/section` with layout `aside`: the text
   column beside the Overview and Related boxes. Copy this shape from
   `layouts/resources/tools/page.html`:

   ```go-html-template
   {{- /* A benchmark page (content/resources/benchmarks/<name>.md). …
      Top to bottom: … See archetypes/benchmark.md for the fields. */ -}}
   {{ define "main" }}
     {{- /* ---------- Overview: a row per fact the page has ---------- */}}
     {{- $rows := slice (dict "label" "Modality" "tags" (partial "helpers/tag-names.html" (dict "file" "modality" "ids" .Params.modality))) }}
     {{- with .Params.project }}
       {{- with partial "helpers/get-page.html" (dict "path" . "from" $.File.Path) }}
         {{- $rows = $rows | append (dict "label" "Project" "link" (dict "text" .LinkTitle "url" .RelPermalink)) }}
       {{- end }}
     {{- end }}

     {{ partial "page/section.html" (dict "layout" "aside" "page" . "rows" $rows
           "content" (partial "inline/benchmark-text.html" .)) }}
   {{ end }}

   {{- /* The text column: the page's Markdown, then the parts drawn from front matter */}}
   {{ define "_partials/inline/benchmark-text.html" }}
     {{ .Content }}
     {{ partial "page/how-to-cite.html" . }}
   {{ end }}
   ```

   - **The header comment** lists the whole page top to bottom, header
     and band included, as the other templates' do.
   - **Overview rows** are facts about the page, each
     `(dict "label" … )` with one of `text`, `tags` (a list of names)
     or `link` (`text`, `url`): `components/glance`. Add a row only
     when it has a value (`with`). Tag ids become names through
     `helpers/tag-names` or `helpers/tag-name`; entries by id through
     `helpers/lookup`; pages through `helpers/get-page`.
   - **Related** is not built here: `page/section` asks
     `helpers/related` for it (step 6).
   - **The text column** is an inline partial defined in the same file
     (`_partials/inline/<kind>-text.html`): `.Content`, then each part
     drawn from front matter under its own
     `components/subsection-header` (label and title), then
     `page/how-to-cite`. Leave a part out when it is empty.
   - Markdown fields from front matter go through `helpers/markdown`;
     pictures through `helpers/image` (or a component that uses it).
   - Do not use `cond` where a branch calls a partial or indexes
     something that may be missing: Hugo evaluates both branches before
     choosing. Use `if … else`.
   - A part whose header label the template draws gets an id from the
     label (`#used-in`). Add that id to `$templateIds` in
     `layouts/_markup/render-heading.html`: a page heading that takes
     the same id is then a warning naming the heading, not an id used
     twice on the page.

   If a part needs markup no component has, see
   [add-a-component.md](add-a-component.md). The page itself needs no
   CSS: `page/section`, the panels and the prose column are styled.

3. **Add the archetype**, `archetypes/<name>.md`, copied from
   `archetypes/tool.md`: a comment at the top saying how to make a page
   (`hugo new content resources/benchmarks/<name>.md --kind benchmark`)
   and how pages link; every field in the order the page shows it, with
   an example or empty value and a one-line comment saying what it is
   for and where it shows; then the suggested `##` sections, each with
   its label (`{label="The benchmark"}`). Labels are suggestions
   (DECISIONS.md, "Section labels are free").

4. **Add the schema entry**, under `pages:` in `scripts/schema.yaml`,
   with `archetype:` naming the file from step 3. Reuse the named types
   rather than listing their fields again:

   ```yaml
   - files: [content/resources/benchmarks/*.md]
     archetype: benchmark            # archetypes/benchmark.md makes these pages
     fields:
       $extends: cite_and_relate     # papers, citations, citation_note, related
       modality: [tag:modality]
       project?: project_page
       tools?: [tool_page]
       image?: card_image
   ```

   Add the `_index.md` to the catalogue entry's `files` too (it comes
   first, so the `*.md` glob does not catch it). The data check then
   checks the archetype against the same fields. Rules and wording:
   [../data-checks.md](../data-checks.md), "A new kind of page".

5. **Teach the shared helpers the new kind.** Three helpers list the
   kinds by name. Leave one out and the new pages are quietly missing,
   with no error:
   - `layouts/partials/helpers/pages-pointing-to.html`: the
     `slice "project" "dataset" "tool"`. Without the kind there, a page
     of it is never found by `project:` or `tools:`, so it is missing
     from its project's Outputs and its tools' Used in.
   - `layouts/partials/helpers/paper-pages.html`: `$order`. Without it,
     the Publications page has no "See benchmark" for its papers.
   - `layouts/partials/helpers/page-kind.html`: its comment, which names
     the kinds.

   The order in each list is the order readers see.

6. **Link it to other pages under the one link rule** (README, "Links
   between pages"). Each link is written once, on one page, in the field
   that says what it links to. For `project:` and `tools:` the other
   page shows its side by itself; `related:` shows only on the page that
   writes it.
   Use the fields there are, with the same meaning:

   | If the new page… | Field on it | Shown on it | Shown on the other page |
   | --- | --- | --- | --- |
   | came from a project | `project:` (`project_page`) | an Overview row, by the template | the project's Outputs (step 5) |
   | uses tools | `tools:` (`[tool_page]`) | first in Related, by `helpers/related` | the tool's Used in (step 5) |
   | points to other projects or datasets | `related:` (from `cite_and_relate`) | Related, after the tools, at most 4 | nothing |
   | has papers | `papers:` (from `cite_and_relate`) | How to cite | Publications (step 5) |

   For other pages to put this kind in their `related:`, add its folder
   to `related_page` in the schema's `types:`. For a field of a new
   meaning (another page "evaluates" this one), ask: DECISIONS.md says to
   change the rule rather than add exceptions. Never write both sides of
   a link, and never add a field that repeats one of these.

   Then update the tables that describe the rule: README, "Links between
   pages", and DECISIONS.md, "How pages link to each other" (which kinds
   write which field).

7. **Write the how-to** for adding one,
   `docs/how-to/add-a-<name>.md`, shaped like
   [add-a-dataset.md](add-a-dataset.md): what you get, what to ask for,
   steps, changing or removing, check, common mistakes. Add it to the
   table in AGENTS.md ("First, find the how-to") and in
   `docs/README.md`, and add the kind to AGENTS.md's "What is a page and
   what is not". In README.md add the template to "How it is organised",
   the archetype to its `archetypes/` row, and the pages to "Pages built
   so far".

8. **Make one real page** from the archetype and look at it: an
   archetype nothing has used yet has not been tested.

## Check

    just check

It fails on a page or archetype field the schema does not have, a link
to the wrong kind of page, an unknown tag or id, and any build warning
(a page listed twice in Related, more than 4 Related links, a heading
taking a template's id). Then preview (`just serve`) and look, on a
desktop and a phone width (the boxes come first on a phone), at:

- a new page: header, every Overview row, the text, How to cite, Related;
- its card in the catalogue;
- the other side of each link: its project's Outputs, each tool's Used
  in, its papers on `/research/publications/` ("See benchmark").

## Common mistakes

- **A field named `kind` or `type`.** Hugo takes both. Use `page_kind`,
  or a name that says what it is (`project_type`, `tool_category`).
- **`page_kind` set on each page,** or left out. It belongs in the
  folder's cascade, once.
- **The kind missing from `pages-pointing-to` or `paper-pages`.** Nothing
  fails; the Outputs, Used in or "See …" links are just not there.
  Check the other side of each link (above).
- **Writing the other side of a link** (the dataset listing its tools'
  pages in the text, a project listing its benchmarks in `outputs.links`).
  The other page shows it by itself.
- **A new template for something an existing kind already draws.** A
  project that differs only in its band or labels is a project: its
  folder's cascade sets those (`cta`, `lab_label`).
- **Looking a page up with `site.GetPage`,** a picture with
  `resources.Get`, or Markdown with `markdownify`. Use `helpers/get-page`,
  `helpers/image` and `helpers/markdown`: they stop the build on a bad
  path and render the same everywhere.
- **A new partial for a few lines used once.** Keep them in the template
  or its inline text partial. See [add-a-component.md](add-a-component.md).
