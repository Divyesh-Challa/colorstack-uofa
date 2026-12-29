import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv, parseLocal, toEvents, toOpportunities, toIcs, bySeason, toPrepLinks, toCourses } from './data.ts';

test('csv handles quotes, commas, newlines and CRLF', () => {
  const rows = parseCsv('A,B\r\n"x, ""y""","line1\nline2"\r\n,\r\nlast,1');
  assert.deepEqual(rows, [{ A: 'x, "y"', B: 'line1\nline2' }, { A: 'last', B: '1' }]);
});

// Offsets come from the tz database (Alberta's rules have changed), so check the round trip, not a fixed offset.
const wall = (d: Date) => d.toLocaleString('en-CA', { timeZone: 'America/Edmonton', hourCycle: 'h23', dateStyle: 'short', timeStyle: 'short' });
test('Edmonton wall clock round-trips in winter and summer', () => {
  for (const day of ['2026-01-15', '2026-07-04', '2026-12-04']) assert.equal(wall(parseLocal(day, '18:00')!), `${day}, 18:00`);
  const ref = +parseLocal('2026-12-04', '18:00')!;
  assert.equal(+parseLocal('12/4/2026', '6:00 PM')!, ref);
  assert.equal(+parseLocal('12/4/2026 18:00:00')!, ref);
  assert.equal(parseLocal('next thursday'), null);
});

test('events: unpublished skipped, unsafe links dropped, end defaults to +2h, past flagged', () => {
  const now = new Date('2026-12-01T00:00:00Z');
  const ev = toEvents([
    { 'Event Name': 'Draft', 'Date and Time': '2026-12-04 18:00', Published: 'FALSE' },
    { 'Event Name': 'LeetNite', 'Date and Time': '2026-12-04 18:00', Published: 'TRUE', 'Registration Link': 'javascript:alert(1)', Image: '../x.jpg', 'Event Type': 'Social' },
    { 'Event Name': 'Old', 'Date and Time': '2026-09-11 18:00', 'End Time': '20:00', Published: 'TRUE' },
  ], now);
  assert.deepEqual(ev.map(e => e.name), ['Old', 'LeetNite']);
  assert.equal(ev[1].link, '');
  assert.equal(ev[1].image, 'img/food.jpg');
  assert.equal(+ev[1].end - +ev[1].start, 2 * 3600e3);
  assert.equal(ev[0].past, true);
  assert.equal(ev[1].slug, 'leetnite-2026-12-04');
});

test('events: image description is kept, blank stays empty for the page fallback', () => {
  const ev = toEvents([
    { 'Event Name': 'LeetNite', 'Date and Time': '2026-12-04 18:00', Published: 'TRUE', 'Image Description': 'Students at laptops solving graph problems' },
    { 'Event Name': 'Plain', 'Date and Time': '2026-12-05 18:00', Published: 'TRUE' },
  ], new Date('2026-12-01T00:00:00Z'));
  assert.equal(ev[0].imageDescription, 'Students at laptops solving graph problems');
  assert.equal(ev[1].imageDescription, '');
});

test('opportunities: expired hidden, closing soon flagged', () => {
  const now = new Date('2026-12-01T12:00:00Z');
  const o = toOpportunities([
    { Title: 'Gone', Deadline: '2026-11-30' },
    { Title: 'Soon', Deadline: '2026-12-10', Link: 'https://a.b' },
    { Title: 'Rolling' },
  ], now);
  assert.deepEqual(o.map(x => [x.title, x.closingSoon]), [['Soon', true], ['Rolling', false]]);
});

test('ics escapes text and folds long lines', () => {
  const [e] = toEvents([{ 'Event Name': 'A, B; C', 'Date and Time': '2026-12-04 18:00', Published: 'TRUE', 'Short Description': 'é'.repeat(80) }]);
  const ics = toIcs([e], 'https://x.test/');
  assert.match(ics, /SUMMARY:A\\, B\\; C\r\n/);
  assert.match(ics, new RegExp(`DTSTART:${e.start.toISOString().replace(/[-:]|\.\d+/g, '')}\r\n`));
  for (const line of ics.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75, line);
});

test('seasons run September to August in Edmonton time, newest first', () => {
  const row = (name: string, date: string) => ({ 'Event Name': name, 'Date and Time': date, Published: 'TRUE' });
  const ev = toEvents([row('Aug 31 night', '2026-08-31 20:00'), row('Sep 1', '2026-09-01 18:00'), row('Jan', '2027-01-10 18:00'), row('Soon', '2027-03-01 18:00')], new Date('2027-02-01T00:00:00Z'));
  assert.deepEqual(bySeason(ev).map(([s, l]) => [s, l.map(e => e.name)]), [['2026–27', ['Jan', 'Sep 1']], ['2025–26', ['Aug 31 night']]]);
});

test('prep links: site paths and https only, unknown step falls back to Practice', () => {
  const row = (Title: string, Link: string, Step = 'interview day', Published = 'TRUE') => ({ Title, Link, Step, Published });
  const p = toPrepLinks([row('A', '/events/'), row('B', 'https://b.test', 'Typo'), row('C', '//evil.test'), row('D', 'javascript:alert(1)'), row('E', 'https://e.test', '', 'FALSE')]);
  assert.deepEqual(p.map(x => [x.title, x.step]), [['A', 'Interview day'], ['B', 'Practice']]);
});

test('class resources: only approved https rows, course codes merged', () => {
  const row = (Course: string, Title: string, Approved?: string, Link = 'https://a.test') => ({ Course, Title, Link, ...(Approved === undefined ? {} : { Approved }) });
  const c = toCourses([row('cmput201', 'A', 'TRUE'), row('CMPUT-201', 'B', 'TRUE'), row('int d 100', 'C', 'TRUE'), row('CMPUT 174', 'Pending', 'FALSE'), row('CMPUT 174', 'No column'), row('CMPUT 174', 'Bad link', 'TRUE', 'javascript:alert(1)')]);
  assert.deepEqual(c.map(([k, l]) => [k, l.map(r => r.title)]), [['CMPUT 201', ['A', 'B']], ['INT D 100', ['C']]]);
});
