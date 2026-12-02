/** Prefix a site path with the deploy base (GitHub Pages serves the site under /<repo>/). External URLs pass through. */
export const u = (p = '') => (/^https?:/.test(p) ? p : import.meta.env.BASE_URL.replace(/\/?$/, '/') + p.replace(/^\//, ''));

export const fmtDate = (d: Date, opts: Intl.DateTimeFormatOptions) => d.toLocaleString('en-CA', { timeZone: 'America/Edmonton', ...opts });
export const when = (d: Date) => fmtDate(d, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
