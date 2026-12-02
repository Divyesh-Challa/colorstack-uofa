import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCsv, parseLocal, toEvents, toOpportunities, toIcs } from './data.ts';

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
