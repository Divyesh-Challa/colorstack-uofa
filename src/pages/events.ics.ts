import type { APIRoute } from 'astro';
import { getData, toIcs } from '../lib/data';
import { u } from '../lib/url';

// Subscribable feed of every published event (Google Calendar: Other calendars → From URL).
export const GET: APIRoute = async ({ site }) =>
  new Response(toIcs((await getData()).events, new URL(u(), site).href), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
