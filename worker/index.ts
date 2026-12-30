/**
 * The server side of the contact form, the white paper forms and the jobs on Careers. Everything else on the site is a static file that Cloudflare serves without this Worker.
 *   POST /api/enquiry/read  has Deskmate read a message with Claude: the need, industry, timing, a summary and one question with likely answers
 *   POST /api/guide         answers what a visitor types into the drawer of the next page row on phones, from our own pages, and names up to four of them (worker/guide.ts)
 *   POST /api/find          the pages for what someone is still typing there, without AI (worker/pages.ts)
 *   POST /api/enquiry/check says whether an email address's domain can receive mail, and which country the visitor is in
 *   POST /api/enquiry       has Deskmate email the enquiry to Rokkun; a job application from Careers goes to CAREERS_INBOX
 *   GET  /api/visit         says whether a visitor from this country has to be asked before Google Analytics may count (docs/ANALYTICS.md), and the currency a calculator starts in
 *   POST /api/visit         has Deskmate add a later visit to the lead of someone who enquired and allows the visit note, or forget them
 *   POST /api/paper         has Deskmate email a white paper to a work address
 *   GET  /api/jobs          the open jobs for Careers, kept in Deskmate (worker/jobs.ts)
 * An enquiry also carries the visitor's approximate place and local time, which Cloudflare derives from the connection (docs/CONTACT-FORM.md).
 * Deskmate (Rokkun's internal platform) holds the Claude and email keys, sends the visitor's confirmation and reports a bounce.
 * This Worker holds one secret, the key it shows Deskmate. It is set in Cloudflare, never in this repository or in the page: see docs/CONTACT-FORM.md.
 */
import { form } from '../src/content/pages/contact';
import { issuedText, papers } from '../src/content/pages/white-papers';
import { routes } from '../src/config/routes';
import { realCompany, realName } from '../src/lib/real-company';
import { deskmate, type Env } from './deskmate';
import { answer } from './guide';
import { pagesFor } from './pages';
import { openJobs } from './jobs';
import { ofCountry } from './prices';

export type { Env };

const NEEDS = form.topics.map((t) => t.label);
const INDUSTRIES = form.industries.map((t) => t.label);
const FILES = /\.(pdf|txt|docx?)$/i;
const ADDRESS = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;
const PERSONAL = new RegExp(form.details.personal, 'i');
const MAX_BODY = 6_000_000; // a 4 MB file grows by a third as base64

/** Whether an address belongs to a person rather than a company, by its domain. */
const personal = (email: string) => PERSONAL.test(email.slice(email.lastIndexOf('@') + 1));

const reply = (body: object, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
/** One line of visitor text: no line breaks or control characters, cut to length. */
const line = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/[\p{Cc}\p{Zl}\p{Zp}]+/gu, ' ').trim().slice(0, max) : '');
const block = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\r\n?/g, '\n').trim().slice(0, max) : '');

/** Where the visitor's connection seems to be: Cloudflare's estimate, without asking the browser. Often the right city, sometimes only the provider's or a VPN's. */
interface Place { country: string; region: string; city: string; zone: string }
/** The live site hands its forms to the staging Worker and names the place in this header, for when the estimate does not travel along. */
const PLACE = 'X-Visitor-Place';
function whereOf(request: Request): Record<string, unknown> {
  const cf = (request as Request & { cf?: Record<string, unknown> }).cf ?? {};
  if (cf.country) return { country: cf.country, region: cf.region, city: cf.city, zone: cf.timezone };
  try { return JSON.parse(decodeURIComponent(request.headers.get(PLACE) ?? '%7B%7D')) ?? {}; } catch { return {}; }
}
/** Two letters, or '' when unknown. */
const countryOf = (request: Request) => { const c = line(whereOf(request).country, 2); return /^[A-Z]{2}$/.test(c) && c !== 'XX' ? c : ''; };
function placeOf(request: Request): Place {
  const o = whereOf(request), code = countryOf(request);
  let country = '';
  try { if (code) country = new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? ''; } catch { /* a code without a name */ }
  return { country, region: line(o.region, 60), city: line(o.city, 60), zone: line(o.zone, 40) };
}
/** The visitor's clock when they sent the enquiry, so that a call back comes at a good hour. */
function clock(zone: string): string {
  try { return zone && `${new Intl.DateTimeFormat('en-GB', { timeZone: zone, weekday: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date())} (${zone})`; } catch { return ''; }
}
/** The place and the clock for the lead in our CRM. The IP address itself goes nowhere. */
function nearOf(request: Request) {
  const place = placeOf(request);
  return { location: [...new Set([place.city, place.region, place.country])].filter(Boolean).join(', '), local_time: clock(place.zone) };
}

async function read(body: Record<string, unknown>, env: Env) {
  const message = block(body.message, 4000);
  if (message.length < 12) return reply({ error: 'too_short' }, 400);
  const r = await deskmate(env, 'read', { message, needs: NEEDS, industries: INDUSTRIES }, 8000);
  if (!r?.ok) return reply({ error: 'unavailable' }, 503); // the page then keeps the reading its own rules made
  const o = r.body, one = (v: unknown, from: string[]) => (from.includes(v as string) ? v : ''), question = line(o.question, 160);
  return reply({
    kind: o.kind === 'job' ? 'job' : 'enquiry',
    need: one(o.need, NEEDS),
    industry: one(o.industry, INDUSTRIES),
    timing: line(o.timing, 60),
    summary: line(o.summary, 240),
    question,
    answers: question && Array.isArray(o.answers) ? o.answers.map((a) => line(a, 40)).filter(Boolean).slice(0, 4) : [],
  });
}

/** Pages for what a visitor is still typing: no AI, and never sent on to another server. */
async function pagesWhileTyping(request: Request, env: Env) {
  let body: unknown;
  try { body = JSON.parse((await request.text()).slice(0, 2000)); } catch { return reply({ error: 'invalid' }, 400); }
  const text = line((body as Record<string, unknown> | null)?.text, 300);
  return reply({ pages: text.length < 2 ? [] : await pagesFor(text, env, countryOf(request)) });
}
/** What a visitor asked in "Ask our AI anything". */
async function guide(body: Record<string, unknown>, env: Env, request: Request) {
  const text = line(body.text, 300);
  if (text.length < 2) return reply({ error: 'too_short' }, 400);
  return reply(await answer(text, env, countryOf(request), body.check === true));
}

/** Whether a domain accepts mail, from public DNS. Only the domain is looked up, never the address. null when DNS does not answer in time. */
async function takesMail(email: string): Promise<boolean | null> {
  let host: string;
  try { host = new URL(`http://${email.slice(email.lastIndexOf('@') + 1)}`).hostname; } catch { return false; }
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(host)) return false;
  const ask = async (type: string) => {
    const r = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=${type}`, { headers: { Accept: 'application/dns-json' }, signal: AbortSignal.timeout(1500) });
    if (!r.ok) throw new Error('dns');
    return (await r.json()) as { Status: number; Answer?: { type: number; data: string }[] };
  };
  try {
    const mx = await ask('MX');
    if (mx.Status === 3) return false; // the domain does not exist
    if (mx.Status !== 0) return null;
    const servers = (mx.Answer ?? []).filter((a) => a.type === 15);
    if (servers.length) return servers.some((a) => !/^\d+\s+\.$/.test(a.data)); // "0 ." means it takes no mail
    const records = await Promise.all([ask('A'), ask('AAAA')]); // without mail servers, mail goes to the domain itself
    return records.some((r) => r.Status !== 0 && r.Status !== 3) ? null : records.some((r) => (r.Answer ?? []).some((a) => a.type === 1 || a.type === 28));
  } catch { return null; }
}

async function check(body: Record<string, unknown>, _env: Env, request: Request) {
  const email = line(body.email, 200), country = (request as Request & { cf?: { country?: string } }).cf?.country ?? '';
  return reply({ country, mail: ADDRESS.test(email) ? await takesMail(email) : null });
}

const PAGES = new Map(routes.filter((r) => r.status !== 'system').map((r) => [r.path, r.title]));
/** Pages of our own by name; anything else a browser sends is dropped. */
const pagesOf = (v: unknown) => (Array.isArray(v) ? v : []).slice(0, 40).map((p) => (typeof p === 'string' && p.length > 1 ? p.replace(/\/$/, '') : p)).filter((p): p is string => PAGES.has(p)).slice(0, 20).map((path) => ({ path, title: PAGES.get(path)! }));
/** Staging may already have a page that the live site does not have yet: no link to it. */
async function ownPages(r: Response) {
  const o = (await r.json()) as { pages?: { path: string }[] }, pages = (o.pages ?? []).filter((p) => PAGES.has(p.path.split('#')[0]));
  return reply({ ...o, pages, page: pages[0] ?? null });
}
const day = (v: unknown) => (typeof v === 'string' && /^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(v) ? v : '');
const NOTE_ID = /^[0-9a-f]{32}$/;
/** The visit note of someone who allows it (assets/js/site/visits.js), checked. undefined when there is none. Without a number their later visits stay unknown. */
function visitNote(v: unknown) {
  if (!v || typeof v !== 'object') return undefined;
  const o = v as Record<string, unknown>;
  return { id: NOTE_ID.test(String(o.id)) ? o.id : undefined, at: day(o.at), since: day(o.since), visits: Math.max(1, Math.min(999, Math.trunc(Number(o.visits)) || 1)), found: line(o.found, 120), first: pagesOf([o.first])[0], pages: pagesOf(o.pages) };
}
/** What an application adds to its message, for Jobs in Deskmate: the job, and what the applicant filled in. */
function application(v: unknown) {
  if (!v || typeof v !== 'object') return undefined;
  const a = v as Record<string, unknown>, job = typeof a.job === 'string' && /^[a-z0-9-]{1,120}$/.test(a.job) ? a.job : '';
  const link = typeof a.link === 'string' && a.link.length <= 300 && /^https?:\/\/\S+$/i.test(a.link) ? a.link : '';
  const fit = typeof a.fit === 'number' && a.fit >= 0 && a.fit <= 100 ? Math.round(a.fit) : null;
  const other = link ? '' : line(a.link, 300), note = block(a.note, 2500); // a link that cannot be opened still reaches HR, as words
  return { job, link, note: other ? `Link: ${other}\n\n${note}`.trim().slice(0, 2500) : note, fit, keep: a.keep === true };
}
/** A later visit of someone who enquired, or their wish to be forgotten. Deskmate knows them by the note's random number. */
async function visited(body: Record<string, unknown>, env: Env) {
  if (!NOTE_ID.test(String(body.id))) return reply({ error: 'invalid' }, 400);
  const r = await deskmate(env, 'visit', body.forget === true ? { id: body.id, forget: true } : { id: body.id, at: day(body.at), pages: pagesOf(body.pages) }, 8000);
  return r?.ok ? reply({ known: r.body.known === true }) : reply({ error: 'unavailable' }, 502);
}

async function send(body: Record<string, unknown>, env: Env, request: Request) {
  if (line(body.website, 10)) return reply({ sent: true }); // hidden field: only bots fill it in
  const name = line(body.name, 100), email = line(body.email, 200), message = block(body.message, 4000);
  if (!name || !ADDRESS.test(email)) return reply({ error: 'invalid' }, 400);
  let file: { name: string; data: string } | undefined;
  if (body.file && typeof body.file === 'object') {
    const f = body.file as Record<string, unknown>;
    if (!FILES.test(line(f.name, 120)) || typeof f.data !== 'string' || !/^[A-Za-z0-9+/]+=*$/.test(f.data)) return reply({ error: 'file' }, 400);
    file = { name: line(f.name, 120), data: f.data };
  }
  if (!message && !file) return reply({ error: 'invalid' }, 400);

  if ((await takesMail(email)) === false) return reply({ error: 'email_domain' }, 400);

  if (!env.DESKMATE_URL || !env.DESKMATE_KEY) {
    // Staging without the key shows the last screen and says that nothing was sent. Production reports the failure.
    return env.SITE_ENV === 'staging' ? reply({ sent: false, preview: true }) : reply({ error: 'unavailable' }, 503);
  }
  const need = line(body.need, 60);
  // always an estimate, so it never stands in for the country the visitor chose. A job application carries neither
  const near = need === 'Job application' ? {} : nearOf(request);
  const r = await deskmate(env, 'enquiry', {
    ...(need === 'Job application' && env.CAREERS_INBOX ? { to: env.CAREERS_INBOX } : {}), // set here, never by the page
    ...(need === 'Job application' ? { application: application(body.application) } : {}),
    name, email, message, file, email_type: personal(email) ? 'Personal' : 'Work',
    company: line(body.company, 120), phone: line(body.phone, 40), country: line(body.country, 60), need, ...near,
    industry: line(body.industry, 60), timing: line(body.timing, 60), question: line(body.question, 160), answer: line(body.answer, 400),
    visit: need === 'Job application' ? undefined : visitNote(body.visit),
  }, 20000);
  return r?.ok && r.body.sent === true ? reply({ sent: true }) : reply({ error: 'unavailable' }, 502);
}

/** Emails a white paper. The visitor names a paper on our own list; its title and file come from that list, never from the request. */
async function paper(body: Record<string, unknown>, env: Env, request: Request) {
  if (line(body.website, 10)) return reply({ sent: true }); // hidden field: only bots fill it in
  const email = line(body.email, 200), p = papers.find((x) => x.id === body.paper);
  if (!p || !ADDRESS.test(email)) return reply({ error: 'invalid' }, 400);
  // The live page before the release of 30 Dec 2026 asks for the address only, and its forms reach this Worker too: no name, and the paper still goes out.
  const old = body.name === undefined && body.company === undefined, name = line(body.name, 100), company = line(body.company, 120);
  if (!old && !realName(name)) return reply({ error: 'name' }, 400);
  if (personal(email)) return reply({ error: 'work_only' }, 400);
  if (!old && !realCompany(company, email)) return reply({ error: 'company' }, 400);
  if ((await takesMail(email)) === false) return reply({ error: 'email_domain' }, 400);
  if (!env.DESKMATE_URL || !env.DESKMATE_KEY) return env.SITE_ENV === 'staging' ? reply({ sent: false, preview: true }) : reply({ error: 'unavailable' }, 503);
  const r = await deskmate(env, 'paper', { file: p.file, title: p.title.replace(/‑/g, '-'), email, updates: body.updates === true,
    ...(old ? {} : { name, company, ...nearOf(request), visit: visitNote(body.visit),
      line: p.line, short: p.short, issued: issuedText(p), topics: p.topics, picture: new URL(`/images/pages/white-papers/${p.id}.jpg`, request.url).href }) }, 20000);
  if (r?.ok && r.body.sent === true) return reply({ sent: true });
  return r?.body.error === 'not_ready' ? reply({ error: 'not_ready' }, 409) : reply({ error: 'unavailable' }, 502);
}

/** Where analytics cookies need a yes first: the EU with its outer regions, Iceland, Liechtenstein, Norway, the UK with Gibraltar, Jersey, Guernsey and the Isle of Man, Switzerland. */
const ASK = new Set(('AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE AX GF GP MQ RE YT MF ' +
  'IS LI NO GB GI JE GG IM CH').split(' '));
/** Nothing is stored here. An unknown country (XX, Tor's T1, none) is asked. The visitor's own browser keeps the answer for a day. */
function visit(request: Request): Response {
  const country = (request as Request & { cf?: { country?: string } }).cf?.country ?? '';
  const known = /^[A-Z]{2}$/.test(country) && country !== 'XX';
  return Response.json({ ask: !known || ASK.has(country), currency: ofCountry(known ? country : '') }, { headers: { 'Cache-Control': 'private, max-age=86400', 'X-Robots-Tag': 'noindex' } });
}

/** A file of the site, else the 404 page. That page is never kept: the headers of /_assets/ would give it a year, and a browser that asks for a new
 *  stylesheet in the first minutes of a release would go on without it. So `not_found_handling` stays out of wrangler.jsonc: it answers before this does. */
async function file(request: Request, env: Env) {
  const found = await env.ASSETS.fetch(request);
  if (found.status !== 404) return found;
  const page = await env.ASSETS.fetch(new Request(new URL('/404', request.url)));
  const headers = new Headers(page.headers);
  headers.set('Cache-Control', 'no-store');
  return new Response(request.method === 'HEAD' ? null : page.body, { status: 404, headers });
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/jobs') {
      if (request.method !== 'GET') return reply({ error: 'method' }, 405);
      const { jobs, known } = await openJobs(env);
      return reply(known ? { jobs } : { jobs, known });
    }
    if (url.pathname === '/api/visit' && request.method === 'GET') return visit(request);
    const handler = { '/api/enquiry/read': read, '/api/enquiry/check': check, '/api/enquiry': send, '/api/paper': paper, '/api/guide': guide, '/api/visit': visited }[url.pathname];
    if (!handler && url.pathname !== '/api/find') return url.pathname.startsWith('/api/') ? reply({ error: 'not_found' }, 404) : file(request, env);
    if (request.method !== 'POST') return reply({ error: 'method' }, 405);
    if (request.headers.get('Origin') !== url.origin) return reply({ error: 'origin' }, 403);
    if (Number(request.headers.get('Content-Length') ?? MAX_BODY + 1) > MAX_BODY) return reply({ error: 'too_large' }, 413);
    if (url.pathname === '/api/find') return pagesWhileTyping(request, env);
    if (!env.DESKMATE_KEY && env.FORMS) {
      const on = new Request(request), { cf } = request as Request & { cf?: Record<string, unknown> };
      on.headers.set(PLACE, encodeURIComponent(JSON.stringify({ country: cf?.country, region: cf?.region, city: cf?.city, zone: cf?.timezone })));
      const r = await env.FORMS.fetch(on);
      return url.pathname === '/api/guide' && r.ok ? ownPages(r) : r;
    }
    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
    if (env.LIMIT && !(await env.LIMIT.limit({ key: `${url.pathname}:${ip}` })).success) return reply({ error: 'slow_down' }, 429);
    let body: unknown;
    try { body = await request.json(); } catch { return reply({ error: 'invalid' }, 400); }
    return body && typeof body === 'object' ? handler!(body as Record<string, unknown>, env, request) : reply({ error: 'invalid' }, 400);
  },
};
export default worker;
