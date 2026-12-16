# Decisions

What was decided while building the redesign, and, page by page, where
it differs from the mockups or the old site and what is still to agree.
The README says how the site works; this file says why it is that way.

## Settled

- **US spelling throughout** (decided December 2026): organize,
  behavior, color, center, in all text and tag names, except in names
  and quotes ("Sainsbury Wellcome Centre"). This replaces the earlier
  British rule; text still in British spelling is changed page by page.
- **"the IBL Core" in running text** (decided December 2026), as "the
  IBL"; "IBL Core" alone only as a name: titles, headings, the logo, or
  where the name is introduced. Older text is changed page by page.
- **"the IBL" or "the IBL Core"** (decided December 2026): the IBL is
  the collaboration and what it produced; the IBL Core is the
  organization acting today. So the strategic priorities, Datoviz and
  the news are the IBL Core's; the tools were developed by the IBL and
  are maintained by the IBL Core; the group author on papers stays "the
  IBL" (The International Brain Laboratory).
- **One template per landing page** . Home, Research,
  Resources, Partners, About and News each have their own template,
  20 to 40 lines calling `page/section` for each part. One landing
  template with a fixed set of part types was weighed and set aside:
  where each part's content comes from differs almost every time (cards
  in front matter, pages picked by path, a whole folder, the newest
  papers, FAQ ids), so it would need a part type for nearly every
  section, and the front matter would grow a layer of type names.
- **How pages link to each other.** The field says what it links to;
  each link is written once, on one side, and the other page shows its
  side by itself (`helpers/pages-pointing-to`):

  | Linking to | Field | On | Shown here | Shown there |
  | --- | --- | --- | --- | --- |
  | the project it came from | `project:` | datasets, tools, events | Overview (Project; Made by on a tool) | the project's Outputs |
  | a tool it uses | `tools:` | projects, datasets | first in Related, as Tool | the tool's Used in |
  | another project or dataset worth reading next | `related:` | projects, datasets, tools | Related, after the tools (at most 4 in all) | nothing |

  `outputs.links` is for what a project released with no page here. The
  schema checks that each link points to the right kind of page, so a
  tool in `related:` is an error: a used tool written there would look
  right but be missing from the tool's Used in. Overview holds facts
  about the page, its project among them; Related, other pages to visit.
  How it got here: `projects:`/`tools:` became one `related:`;
  then "uses" was split out into `tools:`, a project's
  `outputs.tools` became the tool's own `project:`, and an event's
  `partner:` became `project:`, so each kind of link has one field.
  **Revisit** as pages and links are added: if a link fits none of the
  three, or a field keeps being misused, change the rule rather than
  adding exceptions.
- **Section labels are free.** The pink label over each `##` section is
  the author's to choose; the archetypes suggest a set per kind of page,
  and pages may differ (partner projects and affiliates label theirs
  differently, a benchmark has its own). The build does not check them.
- **Cohort is optional** on partner projects and affiliates: an
  affiliate may have none.
- **Section headings in Markdown**. The heading hook
  draws headers only, with Hugo's ids; the dataset template draws the
  task after the text, so a page with any task (or a new one) works the
  same. Not using Markdown at all was considered and set aside: links and
  lists in running text, FAQ answers and citations need it, and it is
  what contributors write most reliably.
- **Shared code.** Page links, their kind label and the lookups of
  featured pages all go through `helpers/get-page` and
  `helpers/page-kind`; one tag's name is `helpers/tag-name`. A partial
  is added only when it removes real repetition or fixes something.
- **Placeholders** (before the switch). A made-up value that shows how a
  box looks is marked `# PLACEHOLDER` (`grep -rn PLACEHOLDER content data`);
  none is left in content or data. `just check-launch` fails on them;
  CI should run it before launch.
- **Spacing under a header** (base.css). Running text (a paragraph, a
  plain list, the task) sits 16px under its header; any component with
  blocks of its own (cards, people, funders, columns, links, citations,
  buttons) sits 32px under it, without being named, so a new one is
  covered. Lists (link lists, Overview rows) keep space and lines between
  their items only, never above the first or below the last.
- **A project's papers are Outputs too** (2026-12-15): Outputs lists
  them first, linked to the article, and How to cite keeps their
  references. One says what came out, the other how to credit it.
- **A figure beside its text** (2026-12-15): a picture or video written
  straight after a `##` heading floats right, two fifths wide, beside
  that section's text (base.css), as the task does on dataset pages.
  Anywhere else a figure is full width.
- **No dates on research projects** (2026-12-15): Completed shows only
  on partner projects and affiliates; the research projects' made-up
  dates were removed. **No start dates at all** (2026-12-15): every
  partner page had the same made-up one, so the `started:` field and
  its Overview row were removed. **Cohort is shown as "Call"**, its value the
  quarter ("Q2 2026"); the field and tag ids stay `cohort`, `cohort-1`.
- **Dated ids.** A news item, an event and a job opening end their id
  with a year and month (`swc-summer-course-2026-08`,
  `research-program-manager-2027-01`), so a later item, next year's
  edition or a new call for the same role has its own. Pages and lasting
  things (datasets, tools, projects, people, funders, tags) do not.

## Page by page

Wording marked "still to agree" is the mockup's, used as it is until
agreed.

- **About landing.** The team shows every staff member and PI with a
  photo, in two labeled rows (`groups: [staff, pi]`), photos only, not a
  first few. Strategic priorities shows the three priority groups (what
  we study, how we work, what we value), not the three themes the home
  page already shows; each group's one-line summary is its `description`
  in `priority-group` (`data/tags.yaml`), a block that took none before.
  **To look into later:** whether a group's text belongs in
  `tags.yaml` at all. The whole strategy could live in
  `data/priorities.yaml`, items nested under their groups, but the data
  check only finds ids at the top level of a file (the home page picks
  themes by id), so it needs a check feature, and the FAQ (`faq-group`)
  should then change the same way to stay alike.
- **Home.** Wording agreed in December 2026, reworked from the mockup's:
  What we do links to /resources/ ("Explore our resources") and its four
  card texts are kept to two lines each so the cards line up; the news
  section is "What's new"; the funders line says "these organizations".
  The 2025 and 2026 milestones were rewritten and confirmed (the end of
  IBL's first phase, then the move to IBL Core). The hero first showed
  a still of the Brain-wide Map insertions; on 2026-12-15 it became a
  looping video of the brain (`images/brainwide-map-hero.mp4`, from
  video_bwm_baseline_normalized_notext_dark.mp4, cropped close to the
  brain and compressed from 25.7 MB to 3 MB at 912x768), with a still
  frame of the same name in .jpg, a pause button (accessibility asks for
  one on anything that moves for over five seconds) and the still alone
  for readers who ask for less motion. Capped at 35rem wide; the
  uncropped picture stays for link previews and its thumbnail.
- **Breathing from video's labs.** Neither has a website link: the old
  data only had a faculty home page and an article for the Sleep
  Neurobiology Research Group, and nothing for Joaquin Gonzalez's group at
  NYU, whose name ("Gonzalez group") is also a placeholder to confirm.
- **Partner project wording to check** (at the end, before the switch).
  The paragraphs under "The question" and "What the IBL Core is doing" are the
  old site's text, word for word. Written new for the redesign, and to be
  checked: each page's title and one-line description, the two section
  headings on each page, the card titles of the two collaborations
  ("Gonzalez-Cavelli collaboration", "Tolias-Cotton collaboration"), and
  the list page's description and band text (from the mockup). The old
  full titles (in the old `data/projects.yaml`) could serve as the
  descriptions. On Shared neuroscience software, the paragraphs under
  "What the IBL Core is doing" describe the whole collaboration's work, not
  only the Core's. "Gonzalez group" is a placeholder name, and Cost-benefit
  decisions does not list Andreas Lüthi, whom the old title names.
- **Affiliate text to write.** Each affiliate page has two placeholder
  sections ("To write"): The project, and With the IBL Core.
  To look into in the Partners pass: list affiliates in the Research
  projects catalogue too (`include:`), once each card line describes its
  project rather than the lab.
- **Partners landing.** Wording from the mockup, still to agree. Its four
  questions are the FAQ's (the mockup had shorter answers).
- **How to apply and FAQ.** Both pages' text is the mockups', which is
  the old site's FAQ (its `data/faq.yaml`) plus new step text on How
  to apply. The old FAQ said the next call opens in November 2026; the
  mockups say March 2027, used here. The date and the "5 months" are
  written once, in the FAQ's `next-round` answer, which the How to apply
  card and the Partners landing band show. Contact us and the mailing
  list link point to /about/contact/.
- **Affiliates to confirm.** Alex Gideon (ACNEI) is shown as "Point of
  contact": the old data only marks him as the contact, with no role.
  Olivia Masseck has no portrait (the old data have only the lab's logo),
  so her card has no photo. Kevin Cross was captioned "IBL Core
  correspondent" on the old site; here he is a team member, name only.
  Nedah Nemati's card shows her name twice (title and PI line), as she is
  an individual, not a lab.
- **Datasets catalogue.** Wording from the mockup, still to agree. The
  mockup also lists IBL BrainWideBench, which has no dataset page here
  (it was a benchmark under Resources on the old site); and shows the
  access routes as tags on each card, where the cards here show only the
  modality (the access routes are a filter row). The Partner projects
  and Affiliates mockups also filter by kind of collaboration
  (single lab, two labs, consortium), left off as agreed.
- **Resources landing.** Wording from the mockup, still to agree. The
  mockup features IBL BrainWideBench (no dataset page here); Widefield
  is in its place, its label "Imaging" new. The four tools are tool
  pages picked by path; their cards show task and type tags, as in the
  Tools catalogue, not the mockup's pink task label.
- **Research.** Wording from the mockup, still to agree, and the new
  headings over the old project text. Four projects need their text
  written (Behavior, Autism, Aging; Reproducible Ephys drafted from its
  paper's abstract). Autism and Aging (researcher-led projects) need their lead researchers' names. The mockup also
  has a second type "IBL 1.0" on
  Brain-wide Map, Reproducible Ephys and Behavior (a project has one type
  here; IBL 1.0 could be a tag of its own). Partner projects may have a card
  picture (`image:`, as research projects do; agreed 2026-12-15, so the
  Research landing can feature one): Flexible foraging uses the
  illustration that is also in its text. Modalities "Two-photon
  imaging" and "Fiber photometry" are new (US spelling, like Behavior).
  IBL BrainWideBench came from the old benchmark page: its suite pictures
  and its own "Submit your model" band were left out, and its lead
  researcher shows "IBL" though the benchmark has named authors.
  The old research list also had Spike sorting pipeline, Alignment GUI
  and Lightning Pose, whose text waits for the tool pages.
- **Tools.** The catalogue follows its mockup (ToolsCatalogue), but its
  filters do not: one filter, Category (a tool can have several), in place
  of the mockup's Task and Type, which matched one tool each; and a
  status (Stable, In development, Community tool), required since
  2026-12-15, shown as the card's label and in Overview. The header
  says "filter by category", and the search "Search tools", not
  "Search tools by name or task". The
  tool page does not follow its mockup (ToolDetailColumnShaded), which
  was set aside: it is built like a dataset page, with a short
  introduction, How to get started (a row of buttons with icons:
  Documentation, Code, Paper, Tutorial, those it has: `docs`, `code`,
  `papers`, `tutorial`), Used in, How to cite
  (its `papers:`), and Overview beside them, and no code.
  `type` is a Hugo word (it picks the template), so a tool page has
  no field by that name. Cards have no icons (the mockup gives each tool one); a
  tool with an image (front matter) shows it on its card.
  - 2026-12-15: Spike sorting became iblsorter and Alignment GUI became
    IBL alignment GUI (their ids changed too, as the site was not live);
    IBL rig software was removed for now. Every tool's introduction was
    rewritten from its own documentation.
  - The mockup's Brainbox and Ephys Atlas are not tools here: Brainbox
    was dropped and Ephys Atlas is a research project. The Resources
    landing shows three tools, not the mockup's four. No tool is about
    Imaging yet, so that chip does not show.
- **About.** The landing and its seven pages are built from the mockups
  (AboutLandingSections, TeamCatalogue and the Info* boards), their
  wording word for word, still to agree. The milestones are shared with
  the home page, where they were rewritten and confirmed (see Home). The
  team (`data/people.yaml`) is the old site's: roles and places only for
  one staff member (to collect); photos are cropped by Hugo around the
  face, not by the old crop positions, and shown in black and white
  (CSS), whatever the photo. The landing shows photos only, without the
  mockup's names (see About landing); it leaves out the mockup's line on
  the PIs and SAB, and its link reads "Meet the full team". Where the pages differ from the
  mockups:
  - The breadcrumb says "About IBL Core" (the landing's title), not
    "About".
  - Team: the search says "Search people", not "Search by name". PIs
    and SAB members show their institution, shortened ("MIT", not the
    old site's "MIT Department of Brain and Cognitive Sciences; McGovern
    Institute"), with no role line: their tag names the group. The PI
    group is "Principal investigator" (was "PI board"), singular as it tags one person. Former members
    are an `alumni` group, in a section of their own below the filter
    (Gaëlle Chapuis, December 2026), not on the About landing.
  - Governance: the policy is a card like any other, with a download icon
    and "Download PDF", its version and date under the title. It opens
    the PDF in the browser rather than forcing a download.
  - Careers: roles (`data/roles.yaml`) are cards with "Apply by" under
    the title; with none, the mockup's empty card shows. A role's full
    advert is a text page under `content/about/careers/` (Careers became
    a folder for it), which the card links to: an exception, agreed on
    2026-12-15, to "things that come in numbers are never pages", because
    an advert is long, shared and found through search, which a PDF or
    a card does badly. The page goes when the role closes.
  - Bands: "Collaborate with us" (Strategic priorities) goes to
    /partners/, as on project pages.
- **Dataset cards on the Resources landing.** They drop their tags and
  show the mockup's pink label ("Flagship"), while the tool cards beside
  them keep their category tags and have no label. Decide whether the
  landing's dataset cards keep their tags, so cards look the same
  everywhere, or keep the mockup's label.
- **News.** A news item is a card, not a page: it links to an outside
  article, a page on this site (checked at build time), or nothing, and
  its text (two or three sentences) says the rest. So the mockup's news
  post page (NewsPost) is set aside. The catalogue follows its mockup
  (NewsCatalogue); the card's label is who an item is from, or "IBL news".
  Still to decide:
  - A card linking to another site looks like any other (as in the
    mockup) and opens in the same tab; it could be marked with an arrow.
  - There is no newsletter: the News pages' band ("Follow our news")
    goes to the accounts on the Contact page (/about/contact/#follow-us),
    and How to apply's first step to the news and LinkedIn.
  - The BrainWideBench item's text is the mockup's sentence and one from
    the old post; the Simons Foundation item's, the mockup's.
- **Events.** The catalogue follows its mockup (EventsCatalogue), with
  its wording and the event texts. An event is a card, not a page.
  Upcoming or Past is worked out only in the browser, by
  `assets/js/when.js` (an event is upcoming until its last day ends), so
  without JavaScript a card shows neither; the When chips are written in
  the page's filter (`values:`) and always show. On phones the dates sit above the text,
  day and month on one line, not beside it as on desktop. Still to
  decide:
  - Neural Modelling links to its program page (acnei.org); the old
    site also had an "Apply by 15 October" link. SpikeInterface hackathon
    has no site, so its card is not a link.
  - The old site's co-organizers, audience and map coordinates are not
    used.
  - Events are listed newest first, as in the mockup, so upcoming ones
    come first, but the furthest away at the top.
- **News and events landing.** Built from its mockup (NewsLanding), with
  its wording: the 2 newest news items and the 4 newest events. The
  news cards here show only their picture, label and title (no date,
  text or tags), unlike the mockup, which has the date beside the label
  and a short text. On the home page the news and paper cards are text
  only: news shows its label, title and description, a paper its usual text, and
  neither has a picture or date block. The event cards are the
  catalogue's own, so they keep their full text where the mockup has
  shorter ones, and drop their tags, as in the mockup (as the dataset
  cards on the Resources landing do).
- **Case study.** Built from its mockup (CaseStudy), without its Results
  part, and with "What the IBL Core did" as a list rather than the mockup's
  steps on a vertical line. Placeholders from the mockup, to replace
  before the switch: "[DATE TO CONFIRM]" on the first step and Fanny
  Cazettes' quote ("to be collected"). The picture is the full width of
  the page (as on the project page), not the mockup's 340px-high frame,
  and the quote's role ends "Institut de Neurosciences de la Timone,
  Marseille", as the project page writes it.
- **Papers from ibl-publications.** References are now built from the
  publishers' records, so they differ from the hand-written ones they
  replace, and there is no BibTeX (reference managers import a paper from
  its DOI):
  - Author order follows the publisher: the Brain-wide Map paper is now
    "International Brain Laboratory, Meshulam, L., Angelaki, D., et al."
    (was "..., Benson, B., Benson, J., et al."), and the behavior paper
    names "The International Brain Laboratory".
  - Paper links go to the DOI (doi.org), which forwards to the publisher,
    not straight to the publisher's page.
  - The newest papers on the home page and the Research landing now
    include preprints and conference papers.
  - To tell the ibl-publications maintainers: the NeurIPS paper
    "Inferring learning rules from animal decision-making" has no DOI and
    its venue is in lower case ("neural information processing
    systems"); the BrainWideBench arXiv entry lists the consortium as
    "Laboratory, International Brain".
  - The Publications page lists all of them on the standard wide card,
    not the mockup's opening card, and without its "Looking for older
    papers?" band (nothing is elsewhere now). The mockup's summaries,
    Code/Data links and keywords (Major publication, Science, Technique)
    were dropped: each card shows its DOI, and "See project", "See
    dataset" or "See tool" for each page that lists the paper in
    `papers:` (helpers/paper-pages). Filter: Year only.
  - The Research landing shows the newest 4 of all papers ("Latest
    papers"), preprints included. There and on the home page, papers use
    the same card as the Publications page.
  - Refreshing is by hand for now (`scripts/fetch-publications.py`); a
    scheduled GitHub Action can run it once the repository is on GitHub.
- **A landing page link in each menu drop-down.** Today an area's name in
  the header (Partners) is itself the link to its landing page, and the
  chevron beside it opens the drop-down; the drop-downs and the phone
  menu list only the pages under it (Partner projects, Affiliates...).
  Decide whether each drop-down should also start with a link to the
  landing page ("Partners home" or "Overview"), which helps readers who
  open the drop-down without noticing the name is a link, and on phones,
  where the name and the chevron sit close together. Set in
  `data/site_menu.yaml` (one more entry per area) or added by
  `components/subnav` for every area.
