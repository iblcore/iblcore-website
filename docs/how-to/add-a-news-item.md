# Add a news item

A news item is **an entry in `data/news.yaml`, not a page**. It shows as a
card that links to an article elsewhere, to a page on this site, or to
nothing, so its own text has to say what happened. "Add a news page" means
adding an entry here.

**News or event?** An event we run or co-organize (a workshop, a course,
a hackathon) goes in `data/events.yaml`, on the Events page ([add-an-event.md](add-an-event.md)), whether it
is coming up or past. A news item is for something that happened or was
published. When a request could be either ("we ran a workshop at SfN"),
ask; if you cannot, add the news item asked for and say that it may
belong in Events as well.

## What you get

The item appears, newest first by its date, on:

- the News page (`/news/posts/`), with its picture, text and tags, filtered
  by type and year;
- the News and events page (`/news/`), if it is one of the 2 newest;
- the home page (`/`), if it is the newest news item (the home page shows
  the newest news item and the newest paper).

## What to ask for

| Needed | Notes |
| --- | --- |
| Title | As readers should see it; sentence case |
| Date | When it happened or was published; "today" is the date of the request |
| Two or three sentences | Plain text: what happened and why it matters. If the requester gives only bare facts, write those and ask for more; never invent why it matters |
| Where it links | An outside article, a page on this site, or nothing |
| Who wrote it | Only for an article in the media ("Simons Foundation") |
| A picture | Optional: a photo, or a logo |

If the requester gives the title and what it is about, use their words.
If they give only a link, read the article and draft the title and
sentences, then show them for approval (or, if they cannot be asked, say
in your hand-back that you drafted them).

If the item announces something on this site (a new page, a new section,
a release), check that it is there first. If it is not, say so and ask
whether to wait: an item pointing at something that does not exist yet
misleads readers. The build only catches a missing page, not a missing
section.

## Steps

1. **Add the entry** at the top of `data/news.yaml` (the file is kept
   newest first, so it is easy to read; the site sorts by date anyway):

   ```yaml
   - id: bwm-data-release-2027-02
     title: "The Brain-wide Map data release 2 is out"
     date: 2027-02-03
     type: ibl
     description: >-
       The second release adds 120 sessions from 6 labs, with spike sorting
       rerun on every probe. It is available through ONE and DANDI.
     url: /resources/datasets/brainwide-map
     image: { src: img/news/bwm-data-release-2027.png }
   ```

   | Field | Value |
   | --- | --- |
   | `id` | A short, unique name, lower case with hyphens, ending with the year and month of its `date` (`bwm-data-release-2027-02`), so a later item on the same subject has its own. Never changed later |
   | `title` | In quotes (always safe; needed if it contains a colon) |
   | `date` | `YYYY-MM-DD` |
   | `type` | `ibl` (our news) or `media` (an article about us elsewhere): `news-type` in `data/tags.yaml` |
   | `from` | Only with `type: media`: who published it. It becomes the card's label, in place of "IBL news" |
   | `description` | Two or three sentences, plain text, after `>-` |
   | `url` | Optional. An outside address (`https://…`) or a site path, no slash at the end (`/research/projects/ibl-brainwidebench`); a site path must be a page, or the build stops. Without one, the card is not a link |
   | `image` | Optional. `src` is a path under `assets/`; add `logo: true` for a logo, shown whole with space round it instead of cropped. Without one, the card has no picture |

2. **Add the picture**, if there is one. A photo for this item is
   `assets/img/news/<id>.png` (or `.jpg`, `.webp`), at least 960px wide;
   Hugo makes the smaller copies. A publisher's logo is shared by all its
   items and named after the publisher: look in `assets/img/news/` first
   (`simons-foundation.png` is there) and reuse it with `logo: true`; add
   a new one as `assets/img/news/<publisher>.png`, any size.

3. **Check** (below).

## Changing or removing an item

Edit or delete its entry. No page or template refers to news items, so
nothing else in the site needs to change. Delete its picture too: the
file named in its `image.src` (older items' pictures are not always
named after their id), unless another item still uses it; search for the
file name first. DECISIONS.md may have a note about the item; remove it
if it no longer applies.

## Check

    just check

Then preview (`hugo server --renderToMemory`) and look at `/news/posts/`,
`/news/` and `/`: the card's label, date, text, picture and link.

## Common mistakes

- **Making a page for it** under `content/news/`. News items are never
  pages; `just check` reports a file there that has no entry in the schema.
- **A `type` that is not `ibl` or `media`.** The check names the allowed
  values. A new kind of news needs a new entry in `news-type` in
  `data/tags.yaml` first, which adds a chip to the News filter: ask before
  adding one.
- **`from` on our own news.** Leave it out: the card then says "IBL news".
- **Markdown in `description`.** It is shown as plain text: no links, no
  bold. The link goes in `url`.
- **A site path that is not a page** (a typo, or a page not made yet).
  The build stops and names the item.
