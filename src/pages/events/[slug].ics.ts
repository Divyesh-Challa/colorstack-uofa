import type { APIRoute } from 'astro';
import { getData, toIcs } from '../../lib/data';
import { u } from '../../lib/url';

export const GET: APIRoute = async ({ params, site }) => {
  const event = (await getData()).events.find(e => e.slug === params.slug);
  if (!event) return new Response(null, { status: 404 });
  return new Response(toIcs([event], new URL(u(), site).href), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
