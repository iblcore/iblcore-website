# Add an event

An event is **an entry in `data/events.yaml`, not a page**. It shows as a
card that links to the event's own site, or to nothing, so its own text
has to say what the event is. "Add an event page" means adding an entry
here.

**Event or news?** An event we run or co-organize (a course, a
hackathon, a workshop, a meeting) goes here, whether it is coming up or
already past. Something that happened or was published goes in
`data/news.yaml` ([add-a-news-item.md](add-a-news-item.md)). When a
request could be either ("we ran a workshop at SfN"), ask; if you cannot,
add the event asked for and say that it may belong in News as well.

## What you get

The event appears on:

- the Events page (`/news/events/`), newest first by its first day (so
  the event furthest in the future is at the top): a card with its dates
  as a calendar page, its location as the pink label, its title and
  text, and its format and type as tags. It is filtered by When, Format
  and Type;
- the News and events page (`/news/`), if it is one of the 4 events with
  the latest first day, without its tags;
- its project's page, under Outputs, if it names one (`project:`): its
  type as the label, its title, its dates in words and location, and its
  text.

The card (and the Outputs entry) links to the event's site when it has
`url:`; without one it is not a link.

**Upcoming or Past is not written anywhere.** `assets/js/when.js`
works it out in the visitor's browser from today's date: an event is
Upcoming until its last day (`end`, or `date` for a one-day event) is
over, then Past. It adds the word as the first tag on the Events page,
sets the When filter, and splits the page in two, each under its word:
Upcoming soonest first, then Past most recent first. So an event moves
to Past by itself, with no edit and no rebuild. Without JavaScript a
card shows neither, in one list, newest first. The order of
`data/events.yaml` does not matter.

## What to ask for

| Needed | Notes |
| --- | --- |
| Title | The event's own name, as its organizers write it |
| Dates | The first day, and the last day if it lasts more than one |
| Where | "City, Country", or a venue and country ("Janelia Research Campus, United States"); "Online" for an online event |
| Format | In person or online |
| Type | Course, hackathon, workshop or meeting |
| One or two sentences | Plain text: what it is about and who it is for. If the requester gives only bare facts, write those and ask for more; never invent details |
| Its site | Optional: the event's own page (program, registration) |
| Its project | Optional: the project on this site that runs it (a partner or affiliate, a research project) |

If the requester gives only a link, read the event's page and draft the
entry from it, then show it to them (or, if they cannot be asked, say in
your hand-back that you drafted it). If the event has no fixed dates
yet, ask: `date` is required, and a made-up date would put the card in
the wrong place and mark it Upcoming or Past wrongly.

## Steps

1. **Add the entry** to `data/events.yaml`, in its place by `date`. The
   file is kept newest first, so it is easy to read; the site sorts by
   date anyway:

   ```yaml
   - id: bwm-analysis-workshop-2027-03
     title: Analyzing the Brain-wide Map data
     date: 2027-03-15
     end: 2027-03-17
     location: Geneva, Switzerland
     format: in-person
     type: workshop
     description: A three-day hands-on workshop on loading and analyzing the Brain-wide Map data with ONE, for students and postdocs new to the dataset.
     url: https://example.org/bwm-workshop-2027
     project: /research/projects/brainwide-map
   ```

   | Field | Value |
   | --- | --- |
   | `id` | A short, unique name, lower case with hyphens, ending with the year and month of its first day (`bwm-analysis-workshop-2027-03`), so next year's edition has its own. Never changed later |
   | `title` | The event's name. Put it in quotes if it contains a colon |
   | `date` | The first day, `YYYY-MM-DD` |
   | `end` | Only if it lasts more than one day: the last day, `YYYY-MM-DD`. Leave it out for a one-day event |
   | `location` | The card's pink label: "City, Country", or "Online" |
   | `format` | `in-person` or `online`: `event-format` in `data/tags.yaml` |
   | `type` | `course`, `hackathon`, `workshop` or `meeting`: `event-type` in `data/tags.yaml`. It is also the event's label under its project's Outputs |
   | `description` | One or two sentences, plain text, on one line. Put it in quotes if it contains a colon |
   | `url` | Optional. The event's own site (`https://…`). A page on this site also works, as a site path with no slash at the end; it must be a page, or the check stops |
   | `project` | Optional. The site path of the project that runs it or that it is about: a page under `/research/projects/`, `/partners/projects/` or `/partners/affiliates/` (`/partners/affiliates/acnei`). Its page lists the event under Outputs by itself; do not add the event to the project page |

   There is no picture: event cards show their dates instead.

2. **Check** (below).

## Changing or removing an event

- **Changing** (new dates, a new link): edit its entry. If the first day
  changes, move the entry to its new place in the file. The project page
  follows by itself.
- **A past event stays.** It moves to Past on its own; do not delete it
  unless asked.
- **Removing** (cancelled, or added by mistake): delete its entry.
  Nothing refers to an event's id, so nothing else needs to change.
  DECISIONS.md may have a note about the event (under Events); remove it
  if it no longer applies. If the event was postponed rather than
  cancelled, change its dates instead.
- **Changing its project:** change `project:`. The old project's Outputs
  drops it and the new one's lists it, by themselves.

## Check

    just check

Then preview (`hugo server --renderToMemory`) and look at `/news/events/`
(the card's dates, label, text, tags, link, and that it is marked
Upcoming or Past as expected), `/news/` if it is among the 4 latest, and
its project's page, under Outputs.

## Common mistakes

- **Making a page for it** under `content/news/events/`. Events are
  never pages; `just check` reports a file there that has no entry in the
  schema.
- **Writing Upcoming or Past** anywhere, or moving past events to another
  file. The browser works it out from `end` (or `date`).
- **`end` on a one-day event**, or an `end` before `date`. Leave `end`
  out for one day. An `end` before `date` stops the build; an `end` that
  is wrong but later (a typo in the month) does not, so read the dates
  back.
- **`partner:`** or another name for the project. The field is
  `project:`; the check names any other key as "not a field here".
- **A dataset or tool in `project:`.** It must be a project page; the
  check says which folders are allowed.
- **Listing the event on its project's page** (`outputs.links`). The
  project lists it by itself, from the event's `project:`.
- **A `format` or `type` that is not in `data/tags.yaml`.** The check
  names the allowed values. A hybrid event, or a new kind (a
  conference), needs a new entry in `event-format` or `event-type`
  first, which adds a chip to the Events filter: ask before adding one.
- **Markdown in `description`.** It is shown as plain text: no links, no
  bold. The link goes in `url`.
- **An unquoted colon** in `title` or `description` ("Workshop: a
  three-day…"). The file stops being valid YAML; put the text in quotes.
