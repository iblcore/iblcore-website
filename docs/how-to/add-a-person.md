# Add a person

Everyone named on the site is **one entry in `data/people.yaml`**, written
once with an id. Pages never write a person's name or photo themselves:
they name the id. So adding someone is always the entry first, then the
id wherever they should appear.

First work out which of these the person is:

| The person is | Steps |
| --- | --- |
| IBL Core staff, a PI on the scientific board, on the Scientific Advisory Board, or a former team member (alumni) | 1, 2, 3 |
| Someone in a partner or affiliate lab | 1, 2, 4 |
| Both (a PI who also leads a partner lab) | 1, 2, 3, 4: one entry, named in both places |
| The lead of a research project who is not on the team | 1, then add their id to the project's `leads:`. Their entry goes in the "Research project leads" part of `data/people.yaml`, under a comment naming the project, usually with `photo: false`: they show by name only, in its Overview |

## What you get

- **The team** (staff, PIs, Advisory Board) appear on the Team page
  (`/about/team/`), in file order, by group. Every staff member and PI
  with a photo also appears as a photo on the About page (`/about/`). The
  Advisory Board also appears on Governance (`/about/governance/`).
- **Alumni** (former team members) appear in their own section at the
  bottom of the Team page, with the role they held, and nowhere else.
- **Lab members** appear under their lab on the project page, with their
  photo and name only. A lead is on the first line, larger, with a role
  line under the name, and is named in the page's Overview (Lead PI, Project
  lead or Point of contact).

## What to ask for

| Needed | Notes |
| --- | --- |
| Full name | As they write it, accents included (Diana Naglič) |
| A photo | Head and shoulders. Optional, but a missing photo must be said |
| Team: which group | Staff, Principal investigator, Advisory Board, or Alumni |
| Team: job title and place | Optional for staff and alumni ("Executive Director", "Rockville, United States"); for alumni, the role they held |
| Lab member: their title on the project | Optional ("Postdoc"): the line under their name |
| PI or Advisory Board: institution | Their role line on Team (Governance too, for the Advisory Board); no title or place. The Advisory Board also has a profile link |
| Lab member: which lab, and whether they lead it | A lead's role: Lead PI (the default), Project lead or Point of contact |

## Steps

### 1. Add the entry to `data/people.yaml`

The id is their name, lower case, hyphens for spaces, no accents:
`diana-naglic`. It never changes, even if the name later does (change
`name` only).

**Team member:** in the team part at the top, among their group. The
file's order is the order on the Team page: staff and PIs are in order
of surname (Black, Faulkner, Jenkins…), so put a new one in their place;
the Advisory Board is not, so add a new member at the end of it.
Alumni have a part of their own, after the Advisory Board.

```yaml
- id: jane-smith
  name: Jane Smith
  role: Data Engineer          # optional
  location: Geneva, Switzerland   # optional: city, country in full
  group: staff                 # staff, pi, sab or alumni (team-group in data/tags.yaml)
```

A PI has `institution:` (UCL) in place of `role` and `location`, and
`group: pi`. An Advisory Board member has `institution:` and `url:`
(their profile page), and `group: sab`.

**Lab member:** in the part headed "Partner and affiliate labs", under the
comment naming their lab and page, one line each. A new lab gets a new
comment line in the same form.

```yaml
# Cazettes Lab (/partners/projects/flexible-foraging)
- { id: fanny-cazettes, name: Fanny Cazettes }
- { id: jane-smith, name: Jane Smith }
```

### 2. Add the photo

Save it as `assets/img/people/<id>.webp`, `.jpg` or `.png`, named
exactly the id, whatever the file was called
(`maria garcia.png` becomes `assets/img/people/maria-garcia.png`). Keep
the format if it is one of those three; convert anything else (HEIC,
TIFF) to `.jpg`. Any shape: Hugo crops it square around the face and
makes the sizes it needs. Supply at least 400px on the short side.

No photo: write `photo: false` in the entry, in either form:

```yaml
- { id: jane-smith, name: Jane Smith, photo: false }

- id: tom-lee
  name: Tom Lee
  photo: false
  group: staff
```

The person is then shown without a picture on the Team and project
pages, and left out of the About page's photos. When the photo arrives,
add the file and delete `photo: false`. Without either the photo or
`photo: false`, the build stops and names the missing file.

### 3. Team: nothing more

The Team, About and Governance pages read `data/people.yaml` directly.

### 4. Lab member: name them on the project page

A new lab or project: [add-a-partner-project.md](add-a-partner-project.md).
In the project's page (`content/partners/projects/<name>.md` or
`content/partners/affiliates/<name>.md`), under that lab's `people:`,
leads first, in the order to show:

```yaml
labs:
  - name: Cazettes Lab
    ...
    people:
      - { person: fanny-cazettes, lead: true }
      - { person: jane-smith }
```

| Field | Value |
| --- | --- |
| `person` | The id from step 1 |
| `lead: true` | For whoever leads the lab or the collaboration |
| `lead_role` | A lead's role in Overview: `lead-pi` (the default, so usually left out), `project-lead` or `point-of-contact` (`lead-role` in `data/tags.yaml`) |
| `role` | Only for a lead: the line under their name on this project ("Postdoc"); a lead without one shows their lead role. Other members show their name only, so leave it out for them |

A lab can have several leads, with the same role or different ones:
Overview shows one row per role ("Lead PI: Fanny Cazettes", "Project
lead: Jane Smith"). When someone is both a lead and has a title ("make
the postdoc Jane a project lead"), give both: `lead: true`,
`lead_role: project-lead`, `role: Postdoc`. The line under her name then
says Postdoc, and Overview names her as Project lead.

## Changing or removing someone

- **Change a name, title or photo:** edit the entry or replace the file.
  Every page that names them follows.
- **Remove someone from the site:** delete their entry and photo, then
  every place that names their id (a project's `people:`, the case
  study's `quote.person`); `just check` lists any place still naming
  them. Then search the site for their name too (`grep -rn "Cazettes"
  content data`): a lab named after them, links to their own pages, or
  text about them are not tied to the id, and the check cannot see them.
- **Stop and ask before removing a lab's lead, or the person the case
  study quotes.** That is not a list edit: a lab without its lead loses
  its Lead PI row, and the case study's quote, when it has one, names
  someone on its project (the check fails if they are gone). Ask who replaces them, or whether the lab, project or
  case study changes too. Never pick a replacement yourself.
- **Move someone between groups** (staff to PI): change `group` and move
  the entry to its place in the order.
- **Someone leaves the team:** move their entry to the Alumni part and
  set `group: alumni`. Keep `role` as the role they held.

## Check

    just check

Then preview (`hugo server --renderToMemory`) and look at each page they
appear on (above): the photo's crop, the name and the role line.

## Common mistakes

- **Writing the person's name or photo into a page** instead of their
  id. Everyone goes through `data/people.yaml`, so a name is spelled and
  a photo chosen in one place.
- **A photo file named differently from the id**
  (`Jane_Smith.jpg`). The build stops: rename the file to the id.
- **Adding a second entry** for someone already there, for example a PI
  who also leads a partner lab. Search the file for their name first:
  one person, one entry.
- **Putting a lab member's job title in `name`.** The name is the name
  only; a title on a project goes in that project's `role`.
- **A group for a lab member.** `group` puts them on the Team page: lab
  members have none.
