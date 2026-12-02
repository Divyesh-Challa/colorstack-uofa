import type { APIRoute } from 'astro';
import { getData, toIcs, type Event } from '../../lib/data';
import { u } from '../../lib/url';

export async function getStaticPaths() {
  const { events } = await getData();
  return events.map(event => ({ params: { slug: event.slug }, props: { event } }));
}

export const GET: APIRoute = ({ props, site }) =>
  new Response(toIcs([props.event as Event], new URL(u(), site).href), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
