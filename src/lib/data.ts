// Loads events and opportunities at build time: from the published Google Sheet when
// EVENTS_CSV_URL / OPPORTUNITIES_CSV_URL are set, otherwise from the seed CSVs in src/data.
import { readFile } from 'node:fs/promises';

export const TZ = 'America/Edmonton';
export const DISCORD = 'https://discord.gg/kuAVAyB6N7';

/** The home-page floor each event type belongs to, as its colour. Types not listed count as Community. */
const FLOOR: Record<string, 'teal' | 'gold'> = { 'Coding Session': 'teal', Career: 'teal', Workshop: 'gold', Competition: 'gold' };
export const floorOf = (type: string) => FLOOR[type] ?? 'green';

export type Event = {
  slug: string; name: string; start: Date; end: Date; type: string; location: string;
  summary: string; details: string; link: string; image: string; past: boolean;
};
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
      details: r['Details'] ?? '', link: safeUrl(r['Registration Link']), image: image(r['Image'] ?? '', type), past: end < now,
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

async function load(envKey: string, seed: string): Promise<Record<string, string>[]> {
  const url = process.env[envKey];
  // cwd, not import.meta.url: the bundled build runs from dist/.prerender
  if (!url) return parseCsv(await readFile(`${process.cwd()}/src/data/${seed}`, 'utf8'));
  // A configured sheet that fails should fail the build, so the last good deploy stays live.
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${envKey}: ${res.status} fetching sheet`);
  const text = await res.text();
  if (/^\s*</.test(text)) throw new Error(`${envKey}: got HTML, not CSV. Use File → Share → Publish to web → CSV.`);
  return parseCsv(text);
}

let cache: Promise<{ events: Event[]; opportunities: Opportunity[] }> | undefined;
export function getData() {
  return (cache ??= (async () => ({
    events: toEvents(await load('EVENTS_CSV_URL', 'events.csv')),
    opportunities: toOpportunities(await load('OPPORTUNITIES_CSV_URL', 'opportunities.csv')),
  }))());
}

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
