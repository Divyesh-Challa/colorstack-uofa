// Loads site content on each build: from the published Google Sheet tabs when their *_CSV_URL
// variables are set, otherwise from the seed CSVs in src/data.
import { readFile } from 'node:fs/promises';

export const TZ = 'America/Edmonton';
export const DISCORD = 'https://discord.gg/kuAVAyB6N7';
export const INSTAGRAM = 'https://www.instagram.com/colorstackuofa/';

/** The accent colour of each event type. Types not listed are green. */
const FLOOR: Record<string, 'teal' | 'gold'> = { 'Coding Session': 'teal', Career: 'teal', Workshop: 'gold', Competition: 'gold' };
export const floorOf = (type: string) => FLOOR[type] ?? 'green';

export type Event = {
  slug: string; name: string; start: Date; end: Date; type: string; location: string;
  summary: string; details: string; link: string; image: string; imageDescription: string; past: boolean;
};
export type PrepLink = { id: string; title: string; by: string; step: string; text: string; href: string };
export type ClassResource = { course: string; title: string; type: string; text: string; link: string };
export type Opportunity = {
  title: string; org: string; type: string; deadline: Date | null; location: string;
  who: string; link: string; closingSoon: boolean;
};

/** RFC 4180 CSV: quoted fields may hold commas, doubled quotes and newlines. */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [[]];
  let field = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { rows.at(-1)!.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      rows.at(-1)!.push(field); field = ''; rows.push([]);
    } else field += c;
  }
  rows.at(-1)!.push(field);
  const [head, ...body] = rows;
  const keys = head.map(h => h.trim().replace(/^\uFEFF/, ''));
  return body
    .filter(r => r.some(v => v.trim()))
    .map(r => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? '').trim()])));
}

/** Minutes Edmonton is ahead of UTC at instant t (negative: -420 MST, -360 MDT). */
function tzOffset(t: number): number {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: TZ, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(t);
  const g = (k: string) => +p.find(x => x.type === k)!.value;
  return (Date.UTC(g('year'), g('month') - 1, g('day'), g('hour'), g('minute')) - t) / 60000;
}

/** Parse an Edmonton wall-clock time. Accepts "2026-12-04 18:00" and Sheets' "12/4/2026 18:00:00" or "12/4/2026 6:00 PM". */
export function parseLocal(date: string, time = ''): Date | null {
  const s = `${date} ${time}`.trim();
  let y, mo, d, rest;
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})\s*(.*)$/);
  if (m) [, y, mo, d, rest] = m;
  else if ((m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s*(.*)$/))) [, mo, d, y, rest] = m;
  else return null;
  const tm = rest.match(/^T?(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap]\.?m\.?)?/i);
  if (rest && !tm) return null;
  let h = tm ? +tm[1] : 0;
  const ap = tm?.[3]?.[0].toLowerCase();
  if (ap === 'p' && h < 12) h += 12;
  if (ap === 'a' && h === 12) h = 0;
  const wall = Date.UTC(+y, +mo - 1, +d, h, tm ? +tm[2] : 0);
  // two passes so times next to a DST switch land on the right offset
  const t = wall - tzOffset(wall) * 60000;
  return new Date(wall - tzOffset(t) * 60000);
}

const yes = (v = '') => /^(true|yes|y|x|✓|✔|1)$/i.test(v.trim());
// Sheet cells are untrusted: only https links reach an href.
const safeUrl = (v = '') => (/^https:\/\/\S+$/i.test(v) ? v : '');
const slugify = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
// Fallbacks are undated photos: an old poster would show the wrong date on a new event.
const TYPE_IMAGE: Record<string, string> = { 'Coding Session': 'members.jpg', Workshop: 'members.jpg', Competition: 'stackedup.jpg', Career: 'job.jpg', Community: 'signs.jpg', Social: 'food.jpg' };

function image(v: string, type: string): string {
  if (safeUrl(v)) return v;
  const file = /^[\w-]+\.(jpe?g|png|webp|gif)$/i.test(v) ? v : TYPE_IMAGE[type] ?? 'members.jpg';
  return `img/${file}`;
}

export function toEvents(rows: Record<string, string>[], now = new Date()): Event[] {
  const seen = new Set<string>();
  const out: Event[] = [];
  for (const r of rows) {
    if (!yes(r['Published'])) continue;
    const [date, time = ''] = (r['Date and Time'] ?? '').split(/\s+(?=\d{1,2}:)/);
    const start = parseLocal(date, time);
    const name = r['Event Name'];
    if (!name || !start) { console.warn(`[data] skipped event row "${name ?? ''}": needs Event Name and a valid Date and Time`); continue; }
    const endT = r['End Time'] ? parseLocal(date, r['End Time']) : null;
    const end = endT && endT > start ? endT : new Date(+start + 2 * 3600e3);
    let slug = slugify(`${name}-${date.replace(/\//g, '-')}`);
    while (seen.has(slug)) slug += '-2';
    seen.add(slug);
    const type = r['Event Type'] || 'Community';
    out.push({
      slug, name, start, end, type, location: r['Location'] ?? '', summary: r['Short Description'] ?? '',
      details: r['Details'] ?? '', link: safeUrl(r['Registration Link']), image: image(r['Image'] ?? '', type),
      imageDescription: r['Image Description'] ?? '', past: end < now,
    });
  }
  return out.sort((a, b) => +a.start - +b.start);
}

export function toOpportunities(rows: Record<string, string>[], now = new Date()): Opportunity[] {
  return rows
    .filter(r => r['Title'] && (r['Published'] === undefined || yes(r['Published'])))
    .map(r => {
      const deadline = r['Deadline'] ? parseLocal(r['Deadline'], '23:59') : null;
      const days = deadline ? (+deadline - +now) / 864e5 : Infinity;
      return { title: r['Title'], org: r['Organization'] ?? '', type: r['Type'] || 'Program', deadline, location: r['Location'] ?? '',
        who: r["Who it's for"] ?? '', link: safeUrl(r['Link']), closingSoon: days >= 0 && days <= 14 };
    })
    .filter(o => !o.deadline || o.deadline >= now)
    .sort((a, b) => (+(a.deadline ?? Infinity)) - (+(b.deadline ?? Infinity)));
}

/** Past events, newest first, grouped by academic year (September to August, Edmonton time): "2026–27". */
export function bySeason(events: Event[]): [string, Event[]][] {
  const seasons = new Map<string, Event[]>();
  for (const e of events.filter(e => e.past).sort((a, b) => +b.start - +a.start)) {
    const [y, m] = e.start.toLocaleDateString('en-CA', { timeZone: TZ }).split('-').map(Number);
    const first = m >= 9 ? y : y - 1;
    const key = `${first}–${String(first + 1).slice(2)}`;
    seasons.set(key, [...(seasons.get(key) ?? []), e]);
  }
  return [...seasons];
}

export const PREP_STEPS = ['Foundations', 'Practice', 'Interview day'];
export function toPrepLinks(rows: Record<string, string>[]): PrepLink[] {
  return rows.filter(r => r['Title'] && yes(r['Published'])).map(r => ({
    id: slugify(r['Title']), title: r['Title'], by: r['By'] ?? '', text: r['Description'] ?? '',
    step: PREP_STEPS.find(s => s.toLowerCase() === r['Step']?.toLowerCase()) ?? 'Practice',
    // a page on this site is written as a path, such as /events/
    href: /^\/(?!\/)[\w/#-]*$/.test(r['Link'] ?? '') ? r['Link'] : safeUrl(r['Link']),
  })).filter(r => r.href);
}

/** "cmput201" and "CMPUT-201" both become "CMPUT 201", so one course never gets two spines. */
export const courseCode = (s: string) => s.trim().toUpperCase().replace(/\s+/g, ' ').replace(/^([A-Z][A-Z ]*?)[ -]*(\d{3}[A-Z]?)$/, '$1 $2');

/** Submissions come from the public, so a row shows only when an exec has ticked Approved. */
export function toCourses(rows: Record<string, string>[]): [string, ClassResource[]][] {
  const courses = new Map<string, ClassResource[]>();
  for (const r of rows) {
    const link = safeUrl(r['Link']);
    if (!yes(r['Approved']) || !r['Course'] || !r['Title'] || !link) continue;
    const course = courseCode(r['Course']);
    courses.set(course, [...(courses.get(course) ?? []), { course, title: r['Title'], type: r['Type'] || 'Other', text: r['Description'] ?? '', link }]);
  }
  return [...courses].sort(([a], [b]) => a.localeCompare(b));
}

async function load(envKey: string, seed: string): Promise<Record<string, string>[]> {
  const url = process.env[envKey];
  if (!url) return parseCsv(await readFile(`${process.cwd()}/src/data/${seed}`, 'utf8'));
  // A configured sheet that fails should fail the build, so the last good site stays up.
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${envKey}: ${res.status} fetching sheet`);
  const text = await res.text();
  if (/^\s*</.test(text)) throw new Error(`${envKey}: got HTML, not CSV. Use File → Share → Publish to web → CSV.`);
  return parseCsv(text);
}

export async function getData() {
  const [events, opportunities] = await Promise.all([load('EVENTS_CSV_URL', 'events.csv'), load('OPPORTUNITIES_CSV_URL', 'opportunities.csv')]);
  return { events: toEvents(events), opportunities: toOpportunities(opportunities) };
}

// Kept apart from getData because only their own pages need them.
export const getPrepLinks = async () => toPrepLinks(await load('PREP_LINKS_CSV_URL', 'prep-links.csv'));
export const getCourses = async () => toCourses(await load('CLASS_RESOURCES_CSV_URL', 'class-resources.csv'));

// Optional links, set as repository variables on GitHub; what they belong to stays hidden until they are.
export const partnershipPackage = () => safeUrl(process.env.PARTNERSHIP_PACKAGE_URL);
export const classForm = () => safeUrl(process.env.CLASS_FORM_URL);
/** The Class Stack joins the menu once its sheet is connected. */
export const classStackOpen = () => !!process.env.CLASS_RESOURCES_CSV_URL;

const icsText = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const icsDate = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
// RFC 5545: lines over 75 octets continue on the next line after a space
const fold = (line: string) => {
  const out: string[] = []; let cur = '', bytes = 0;
  for (const ch of line) {
    const b = Buffer.byteLength(ch);
    if (bytes + b > (out.length ? 74 : 75)) { out.push(cur); cur = ''; bytes = 0; }
    cur += ch; bytes += b;
  }
  return [...out, cur].join('\r\n ');
};

export function toIcs(events: Event[], site: string): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ColorStack UofA//Events//EN', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:ColorStack UofA'];
  for (const e of events) {
    const url = `${site}events/${e.slug}/`;
    lines.push('BEGIN:VEVENT', `UID:${e.slug}@colorstack-uofa`, `DTSTAMP:${icsDate(new Date())}`, `DTSTART:${icsDate(e.start)}`, `DTEND:${icsDate(e.end)}`,
      `SUMMARY:${icsText(e.name)}`, `DESCRIPTION:${icsText(`${e.summary}\n\n${e.link || url}`)}`, `LOCATION:${icsText(e.location)}`, `URL:${url}`, 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}
