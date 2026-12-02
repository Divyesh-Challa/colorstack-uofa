# ColorStack UofA website

Astro static site, deployed to GitHub Pages. Events and opportunities come from a Google Sheet, so execs never touch code.

## For execs: adding an event

1. Open the chapter's Google Sheet → **Events** tab → add a row.
2. Fill in at least **Event Name** and **Date and Time** (`2026-12-04 18:00`, Edmonton time).
3. Tick **Published** when it's ready to go public. Unticked rows never appear.
4. It shows up on the site within an hour. Can't wait? GitHub → **Actions** → **Deploy site** → **Run workflow**.

Past events move to "Past events" by themselves. Expired opportunities disappear by themselves.

### Events tab columns (row 1, exact names)

| Column | Example | Notes |
|---|---|---|
| Event Name | LeetNite: Graphs Edition | required |
| Date and Time | 2026-12-04 18:00 | required, Edmonton time |
| End Time | 20:00 | optional, defaults to 2 hours |
| Event Type | Coding Session | Workshop · Coding Session · Competition · Community · Career · Social |
| Location | CAB 273 | |
| Short Description | Trees and graphs practice… | card text, 1–2 sentences |
| Details | | optional longer text for the event page; blank line = new paragraph |
| Registration Link | https://luma.com/… | optional; must start with `https://` |
| Image | leetnite.jpg *or* https://… | optional; a file in `public/img/` or a public image URL. Blank = a chapter photo |
| Published | ☑ | checkbox |
| Raw Notes | | private scratch space, never shown on the site |

### Opportunities tab columns

`Title, Organization, Type, Deadline, Location, Who it's for, Link, Published`
Deadline is `YYYY-MM-DD` (blank = rolling). Anything within 14 days gets a "Closing soon" badge.

## One-time setup (web dev)

1. **Sheet:** create it with the two tabs above (import `src/data/events.csv` and `src/data/opportunities.csv` to start). Then *File → Share → Publish to web*, pick each tab, format **CSV**, and copy the two links.
2. **Repo:** push this folder to GitHub. In *Settings → Pages*, set Source to **GitHub Actions**.
3. **Variables:** *Settings → Secrets and variables → Actions → Variables*, add `EVENTS_CSV_URL` and `OPPORTUNITIES_CSV_URL`.
4. Run the **Deploy site** workflow once.

Without those variables the site builds from the seed CSVs in `src/data/`. If a sheet *is* configured but can't be fetched, the build fails on purpose and the last good version stays live.

GitHub pauses scheduled workflows after 60 days with no commits. If edits stop appearing, re-enable the workflow under *Actions*.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm test         # CSV, time zone, calendar logic
npm run build
```

- `src/lib/data.ts`: sheet loading, parsing, .ics calendar
- `src/pages/`: Home, Events (+ one page and .ics per event, plus the `events.ics` feed), Resources, Get Involved, 404
- Program cards, FAQ and interview-prep links are hard-coded in their pages, since they rarely change.
