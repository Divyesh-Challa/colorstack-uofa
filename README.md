# ColorStack UofA website

Astro static site, hosted on GitHub Pages at https://divyesh-challa.github.io/colorstack-uofa/. Events, opportunities, prep links and class resources come from Google Sheets, so execs never touch code.

## For execs: what you can change yourself

| To change | Go to |
|---|---|
| Events | Google Sheet, **Events** tab |
| Internships, scholarships, programs | Google Sheet, **Opportunities** tab |
| Interview-prep links on Resources | Google Sheet, **Prep Links** tab |
| Class resources waiting for approval | *Class Stack submissions* sheet, tick **Approved** |
| Partnership package | In Drive, right-click the PDF → *File information → Manage versions → Upload new version*. The link stays the same. |

To take something down, untick **Published** (or **Approved**). There is no need to delete the row.

### Adding an event

1. Open the chapter's Google Sheet → **Events** tab → add a row.
2. Fill in at least **Event Name** and **Date and Time** (`2026-12-04 18:00`, Edmonton time).
3. Tick **Published** when it's ready to go public. Unticked rows never appear.
4. It shows up on the site by itself, usually within 15 to 30 minutes. Can't wait? GitHub → **Actions** → **Deploy site** → **Run workflow**.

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
| Image Description | LeetNite poster with a graph drawn on a whiteboard | optional; poster alt text on the event page. Blank = "Event Name poster" |
| Published | ☑ | checkbox |
| Raw Notes | | private scratch space, never shown on the site |

### Opportunities tab columns

`Title, Organization, Type, Deadline, Location, Who it's for, Link, Published`
Deadline is `YYYY-MM-DD` (blank = rolling). Anything within 14 days gets a "Closing soon" badge.

### Prep Links tab columns

`Title, By, Step, Description, Link, Published`
Step is `Foundations`, `Practice` or `Interview day`. A link starts with `https://`, or is a page on this site such as `/events/`.

### Approving class resources

Open the *Class Stack submissions* sheet, open the link in the row, and tick **Approved** if it is useful and follows the rules: no exams, assignment solutions or copyrighted material. Only the course, title, type, link and description go public. Names and emails stay in the private tab.

**Never publish that sheet as "Entire document".** Only its *Public* tab is meant to be on the web.

## One-time setup (web dev)

1. **Sheet:** create it with the Events, Opportunities and Prep Links tabs above (import the matching files in `src/data/` to start). Then *File → Share → Publish to web*, pick each tab, format **CSV**, and copy the links.
2. **Pages:** in the repo's *Settings → Pages*, set Source to **GitHub Actions**.
3. **Variables:** in *Settings → Secrets and variables → Actions → Variables*, set `EVENTS_CSV_URL`, `OPPORTUNITIES_CSV_URL` and `PREP_LINKS_CSV_URL` to those links. They are public, so never put a private link here. Set `PARTNERSHIP_PACKAGE_URL` to the PDF's Drive share link; its buttons stay hidden until then.
4. **Class Stack:** follow the steps at the top of `scripts/class-stack-form.gs`. Approve 10 to 15 resources before setting `CLASS_RESOURCES_CSV_URL`, because that is what adds the page to the menu.
5. **Deploy:** happens by itself on every merge to `main` and about every 15 minutes. A custom domain is set in *Settings → Pages*; the build picks it up from there.

Locally, without those variables, the site uses the seed CSVs in `src/data/`. If a sheet can't be fetched, the build fails on purpose and the last good version stays live. If edits stop appearing, look for a failed or disabled **Deploy site** under *Actions*.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm test         # CSV, time zone, calendar logic
npm run build
```

- `src/lib/data.ts`: sheet loading, parsing, .ics calendar
- `src/pages/`: Home, Events (+ one page and .ics per event, plus the `events.ics` feed), Class Stack (`stack.astro`), Resources, Get Involved, 404
- The home page's floors and the FAQ are hard-coded in their pages, since they rarely change.

## Licence

The code is under the [MIT licence](LICENSE). The ColorStack name and logo, and the photos and posters in `public/`, are not covered: please don't reuse them without asking the chapter. See [CONTRIBUTING.md](CONTRIBUTING.md) to help out.
