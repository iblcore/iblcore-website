# Working on the IBL Core website

Instructions for coding agents (Claude Code, Codex and others) changing this
site. People usually ask in plain words ("add this news item", "add Jane to
the team"); you work out the files, follow the how-to for the task, check the
result and show it to them.

The site is a Hugo static site: content in Markdown and YAML, templates in
`layouts/`, one CSS file per component in `assets/css/`, very little
JavaScript. `README.md` explains how it is built; `docs/README.md` lists every
guide.

## First, find the how-to

| The request | Read |
| --- | --- |
| Add or change a news item | [docs/how-to/add-a-news-item.md](docs/how-to/add-a-news-item.md) |
| Add or change an event (a workshop, course, hackathon) | [docs/how-to/add-an-event.md](docs/how-to/add-an-event.md) |
| Add or change a person (team, Scientific Advisory Board, a partner lab) | [docs/how-to/add-a-person.md](docs/how-to/add-a-person.md) |
| Add or change a dataset page | [docs/how-to/add-a-dataset.md](docs/how-to/add-a-dataset.md) |
| Add or change a tool page | [docs/how-to/add-a-tool.md](docs/how-to/add-a-tool.md) |
| Add or change a research project | [docs/how-to/add-a-research-project.md](docs/how-to/add-a-research-project.md) |
| Add or change a partner project or an affiliate | [docs/how-to/add-a-partner-project.md](docs/how-to/add-a-partner-project.md) |
| Add or change a plain text page (like History) | [docs/how-to/add-a-text-page.md](docs/how-to/add-a-text-page.md) |
| Add, rename or remove a tag (a modality, a category, a filter chip) | [docs/how-to/add-a-tag.md](docs/how-to/add-a-tag.md) |
| Change the menu, the footer links or the social accounts | [docs/how-to/change-the-menu.md](docs/how-to/change-the-menu.md) |
| Change a smaller list: FAQ, the bands above the footer, papers, jobs, funders, policies, milestones, priorities, tasks | [docs/how-to/update-site-lists.md](docs/how-to/update-site-lists.md) |
| Add a catalogue (cards with a filter bar) | [docs/how-to/add-a-catalogue.md](docs/how-to/add-a-catalogue.md) |
| Add a new kind of page (like datasets or tools) | [docs/how-to/add-a-kind-of-page.md](docs/how-to/add-a-kind-of-page.md) |
| Add or change a component (a styled piece of a page) | [docs/how-to/add-a-component.md](docs/how-to/add-a-component.md) |
| Anything else | `docs/README.md`, then `README.md`. If no guide covers it, follow the closest existing example and say so; ask before inventing a new kind of field, page or template |

## What is a page and what is not

Only these have pages of their own, each a Markdown file made from an
archetype (`hugo new content <path> --kind <name>`):

- datasets (`content/resources/datasets/`, archetype `dataset`)
- tools (`content/resources/tools/`, `tool`)
- research projects (`content/research/projects/`, `research-project`)
- partner projects and affiliates (`content/partners/projects/`,
  `content/partners/affiliates/`, `partner-project`)

Everything else that comes in numbers is **an entry in a file in `data/`**,
shown as a card or a row, never a page: news (`news.yaml`), events
(`events.yaml`), people (`people.yaml`), papers (`papers.json`, generated),
other citations, FAQ answers, funders, policies, job openings, milestones,
tags. "Add a news page" means adding an entry to `data/news.yaml`.
The one exception: a job opening too long for its card may have a text
page for its full advert, under `content/about/careers/`
(`docs/how-to/update-site-lists.md`, "Job openings").

## Rules that are never broken

- **Run `just check` before you say a change is done.** It checks the data
  against `scripts/schema.yaml`, builds the site with every warning an
  error, and checks every internal link. If it fails because of your
  change, fix your change. If it fails for a reason that has nothing to do
  with your change, stop and report it: never edit a check, a test or the
  schema to make your change pass without asking. Adding a new page's
  own entry to the schema, when a how-to says to, is part of adding the
  page, not a change to the rules.
- **Never edit `data/papers.json` by hand.** Run
  `python3 scripts/fetch-publications.py`, which brings it up to date with
  the ibl-publications repository.
- **Ids never change once used.** Pages and other entries refer to them.
  A new id is lower case with hyphens: `jane-doe`, `bwm-release-2027`.
- **Links to pages are full site paths** with a leading slash:
  `/research/projects/brainwide-map`. A field that names a page
  (`project:`, `tools:`, `related:`) has no slash at the end, or the
  check fails; write a news item's `url` to a page the same way. Addresses in menus and buttons
  (`data/site_menu.yaml`, `data/ctas.yaml`) are written with one, as
  the existing entries are; the check accepts either there.
- **Links between pages follow one rule** (README, "Links between pages"):
  the project something came from goes in `project:`, a tool it uses in
  `tools:`, any other project or dataset worth reading in `related:`.
  For `project:` and `tools:` the other page shows its side by itself
  (Outputs, Used in): never write both sides. `related:` shows only on
  the page that writes it; the other page links back only if it lists
  this one in its own `related:` (ask whether it should).
- **Markdown headings start at `##`.** A `#` heading stops the build: the
  page title is the only `#`.
- **Pictures go under `assets/img/<kind>/`** (Hugo resizes them), except
  videos and files to download, which go in `static/`.
- **Never name a front-matter field `kind` or `type`**: Hugo keeps both
  words for itself. This site uses `page_kind` and `project_type`.
- **Do not add a template or partial** unless it removes real repetition
  or fixes something. Change content and data first.
- **Leave `# PLACEHOLDER` lines and "To write" text** for their owners to
  replace, unless you were given the real value.

## Writing

- US spelling (organize, behavior, color, center) in what you write,
  except in names and quotes ("Sainsbury Wellcome Centre"). Tag names are
  also filter chips: rename one only as `docs/how-to/add-a-tag.md` says.
- "the IBL Core" and "the IBL" in running text ("works with the IBL
  Core"); "IBL Core" alone where it stands as a name: a title or heading
  ("About IBL Core"), the logo, or introducing the name ("the
  International Brain Laboratory Core (IBL Core)"). Never "the Core"
  on its own, not even in a label ("What the IBL Core is doing").
- Which one: "the IBL" is the collaboration and what it produced (its
  experiments, task, datasets, papers, community); "the IBL Core" is the
  organization acting today (its plans, team, support, partners, news,
  the tools it maintains). "Developed by the IBL and maintained by the
  IBL Core".
- Numbers under 10 in words, 10 and over in numerals ("three labs",
  "12 labs"), except measurements (500 µm, 15°), ranges that end at 10
  or more ("3 to 20 months") and millions ("5 million"). Stats strips
  are numerals.
- "Data" is plural: "the data are public", "these data". "Dataset" is
  singular.
- No comma before the last "and" or "or" of a list ("perception,
  expectation and action"), unless the sentence is unclear without one.
- Titles and headings in sentence case: "Open datasets", not "Open
  Datasets".
- A section's pink label is a short phrase saying what the section
  answers, usually starting with What, How, Who, Why or Where ("What we
  found", "How to get it", "Who funds us"); the heading under it gives
  the answer, without repeating the label ("What we found" over
  "Decisions are distributed across the brain", not over "Our
  findings"). On every page, landing pages included. Dates may stand as
  labels (History).
- A page's or item's `description` is one plain sentence (two or three
  for news, one or two for events): no Markdown, no line breaks. It is shown on cards
  and to search engines.
- Link text says where it goes ("Read the paper"), never "click here".
- Keep the requester's wording when they give it. If something essential
  is missing (a date, a link, a photo), ask one short question rather than
  making it up.
- Check that what you are asked to announce or link to is really on the
  site (a page, a section, a person). If it is not, say so before going on.
  If a fact you were given looks wrong (a date, a place), keep it as given
  and point it out; do not correct it silently. `just check` does not
  open outside links: say which ones you could not check.
- Change only what was asked. If the same name or fact appears elsewhere
  (a dataset renamed, and its project has the same title), point it out
  and ask; do not change it unasked.
- If you cannot ask (the requester is away), make the most sensible
  choice, carry on, and list every choice you made and every question you
  would have asked when you hand back.
- "Today" in a request means the date the request was made.

## Checking your work

    just check                 # everything that must pass
    hugo server --renderToMemory   # preview at http://localhost:1313/

`just check` passes when it ends without an error. Before that it prints
a note listing the placeholders still to replace across the site
("PLACEHOLDER", "To write"): that is expected, and only fails the
launch check (`just check-launch`).

Look at the page you changed and every page that shows it (a news item
appears on three: see its how-to), in the preview, or, if you cannot run
a server, in `public/`, where `just check` leaves the built site
(minified). If the preview keeps showing an error after a file was
renamed or deleted, stop it and start it again.

## Publishing a change

### Owner workflow

- At the start of an editing request, run `gh api user --jq .login` to identify
  the authenticated GitHub account.
- If the result is `rossant`, treat the user as the repository owner. The owner
  still chooses a publishing route for ordinary website edits, as described
  below. They may work directly on `main` only for an explicitly requested
  urgent administrative change.
- A name stated in chat is not sufficient identity verification. If the account
  cannot be verified as `rossant`, use the contributor workflow below.

### Contributor publishing workflow

- Follow `docs/editing-guide.md` for agent-assisted website edits and
  `CONTRIBUTING.md` for the shared publishing lifecycle and manual workflow.
- Treat a short ordinary-language request such as "change this text" as enough
  to start the complete agent-assisted workflow. Do not require the user
  to mention Git, branches, Hugo, previews, diffs, commits, or pull requests.
- Unless the user explicitly asks for a manual workflow, the agent owns the
  technical process below.

#### Choose a publishing route

Before editing, ask which route the user wants unless they have already named
one. Ask one concise question that explains both choices:

- **Shared development** (recommended for related, coordinated, or batched
  work): push the approved change to `dev`, where it remains in the shared
  `dev` to `main` pull request until the team is ready to publish.
- **Direct review** (best for a small, self-contained, or urgent change): make
  a focused branch and open its own pull request directly to `main`.

Do not infer the route from the apparent size of the change. Once selected,
keep using that route for requested revisions unless the user changes it.

#### Computer setup requests

- If a user asks to set up a computer for website editing, follow
  `docs/setup.md` and run `node scripts/check-contributor-setup.mjs`.
- Guide the user through missing items one at a time. Prefer browser-based
  `gh auth login --web --git-protocol https`; never ask the user to paste a
  GitHub token into chat or an agent prompt.
- Verify that `gh auth status` identifies the user's own account and that
  the setup checker confirms repository write access before declaring setup
  complete.
- Do not begin a website edit until the checker passes, unless the user
  explicitly chooses to continue with a known limitation.

#### Before approval

1. Run `node scripts/check-contributor-setup.mjs` before starting the edit. If it
   passes, continue without asking the user about setup. If it fails, tell them
   this computer needs a one-time setup, switch to the computer setup
   workflow above, and guide them through each missing item. Resume the original
   edit automatically after the check passes.
2. Inspect the repository and locate the affected content. Ask a question only
   when essential content or intent cannot be inferred safely.
3. Preserve unrelated work using the selected route:
   - **Shared development:** from a clean, current `dev`, fast-forward from
     `origin/dev`, merge the current `origin/main` when it has newer commits,
     and make the requested change on `dev`.
   - **Direct review:** from a clean, current `main`, create a focused branch
     automatically and make the requested change there.
   Never make the user manage branches or commands.
4. Implement only the requested change, following its how-to (the table at
   the top of this file), and run `just check`. The preview renders in
   memory, so it can keep running while `just check` builds into `public/`.
5. Start the local preview with `just preview "/affected/path/"`. This command
   prints a clickable local URL, attempts to open it in the default browser, and
   keeps Hugo running. If the browser does not open, the printed URL is the
   fallback.
6. Give the user the clickable local URL again, say what to inspect, and
   mention that they can click it if the browser did not open. Do not make them
   request a diff or the next workflow step. End with: "Type `approve` if this
   looks right, or tell me what you would like changed."
7. If the user requests changes, update the same branch, rerun the check,
   and reopen or refresh the preview. Repeat until they approve. Verify rendered
   output through the preview URL when you can; `public/` holds the same pages,
   minified.

Do not commit, push, or create a pull request before the user approves the
local result. Their message `approve` is explicit authorization for the
post-approval steps below.

#### After approval

1. Stop the local preview server when practical. Review the complete diff,
   exclude unrelated files, and run `just check` again.
2. Follow the selected route:
   - **Shared development:** commit only the approved change and push `dev`.
     Do not create a new pull request: the shared `dev` to `main` pull request
     remains open until the team is ready to publish. Update its **What
     changed** and **Where to look** sections with the new exact page paths and
     concrete review instructions.
   - **Direct review:** commit only the approved change, push the focused
     branch, and open a pull request ready for review (not a draft) directly to
     `main`. Complete its **What changed** and **Where to look** sections with
     exact page paths and concrete review instructions.
   Include screenshots when they materially help an administrator review a
   visual change; do not ask the user to create or upload them.
3. Wait for the pull-request build and preview deployment. Verify that both pass
   and that the automatic preview comment exists. Repair failures that are
   within the scope of the requested change.
4. Do not merge the pull request. For shared development, hand off with a
   message such as: "Thank you - your change is ready in the shared development
   pull request." For direct review, say it is ready in its dedicated pull
   request. The PR URL may be included for reference, but do not give the user
   more tasks unless something genuinely blocks administrator review.

