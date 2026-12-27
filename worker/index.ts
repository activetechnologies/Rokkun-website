/**
 * The server side of the contact form, the white paper forms and the jobs on Careers. Everything else on the site is a static file that Cloudflare serves without this Worker.
 *   POST /api/enquiry/read  has Deskmate read a message with Claude: the need, industry, timing, a summary and one question with likely answers
 *   POST /api/guide         finds up to four pages for what a visitor types into the drawer of the next page row on phones: Claude through Deskmate, else simple words
 *   POST /api/enquiry/check says whether an email address's domain can receive mail, and which country the visitor is in
 *   POST /api/enquiry       has Deskmate email the enquiry to Rokkun; a job application from Careers goes to CAREERS_INBOX
 *   GET  /api/visit         says whether a visitor from this country has to be asked before Google Analytics may count (docs/ANALYTICS.md)
 *   POST /api/visit         has Deskmate add a later visit to the lead of someone who enquired and allows the visit note, or forget them
 *   POST /api/paper         has Deskmate email a white paper to a work address
 *   GET  /api/jobs          the open jobs for Careers, kept in Deskmate (worker/jobs.ts)
 * An enquiry also carries the visitor's approximate place and local time, which Cloudflare derives from the connection (docs/CONTACT-FORM.md).
 * Deskmate (Rokkun's internal platform) holds the Claude and email keys, sends the visitor's confirmation and reports a bounce.
 * This Worker holds one secret, the key it shows Deskmate. It is set in Cloudflare, never in this repository or in the page: see docs/CONTACT-FORM.md.
 */
import { form } from '../src/content/pages/contact';
import { papers } from '../src/content/pages/white-papers';
import { cases } from '../src/content/pages/case-studies';
import { find, solutions } from '../src/content/site/find-page';
import { industries, industryRoute } from '../src/content/site/industries';
import { kindOf } from '../src/config/page-kind';
import { routeById, routes } from '../src/config/routes';
import { deskmate, type Env } from './deskmate';
import { openJobs } from './jobs';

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
function placeOf(request: Request): Place {
  const cf = (request as Request & { cf?: Record<string, unknown> }).cf ?? {};
  let o: Record<string, unknown> = { country: cf.country, region: cf.region, city: cf.city, zone: cf.timezone };
  if (!cf.country) { try { o = JSON.parse(decodeURIComponent(request.headers.get(PLACE) ?? '%7B%7D')) ?? {}; } catch { o = {}; } }
  const code = line(o.country, 2);
  let country = '';
  try { if (/^[A-Z]{2}$/.test(code) && code !== 'XX') country = new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? ''; } catch { /* a code without a name */ }
  return { country, region: line(o.region, 60), city: line(o.city, 60), zone: line(o.zone, 40) };
}
/** The visitor's clock when they sent the enquiry, so that a call back comes at a good hour. */
function clock(zone: string): string {
  try { return zone && `${new Intl.DateTimeFormat('en-GB', { timeZone: zone, weekday: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date())} (${zone})`; } catch { return ''; }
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

const SHOWN = 4;
/** Service pages first, then the industry, the company, and what there is to read. */
const RANK = ['enterprise', 'twins', 'software', 'startups', 'industries', 'about', 'insights'];
const has = (words: string, text: string) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${words})(?![\\p{L}\\p{N}])`, 'iu').test(text);
const industryPages = (name: unknown) => {
  const i = industries.find((x) => x.name === name), story = i && cases.find((c) => c.route && (c.sectors as string[]).includes(i.id));
  return i ? { page: industryRoute(i.id) as string, solutions: solutions[i.id], project: story ? [story.route!] : [] } : null;
};
const rank = (id: string) => (id.startsWith('case-') && id !== 'case-studies' ? 9 : RANK.indexOf(routeById(id).group));
/** The marker says what kind of page it is, so the name does not say it again. */
const nameOf = (id: string) => routeById(id).title.replace(/^Case study: (.)/, (_, c: string) => c.toUpperCase());
/**
 * The pages that answer what a visitor typed, four at most. Deskmate has Claude read it as it reads an enquiry, with what people look for on this site in
 * place of the topics, so it needs nothing new there. Our own list turns Claude's choice into pages (content/site/find-page.ts); simple words and the industry add to it. Nothing is stored.
 */
async function guide(body: Record<string, unknown>, env: Env) {
  const text = line(body.text, 300);
  if (text.length < 2) return reply({ error: 'too_short' }, 400);
  const r = await deskmate(env, 'read', { message: `I am looking for the page of your website about this: ${text}`, needs: find.map((f) => f.need), industries: INDUSTRIES }, 8000);
  const o = r?.ok ? r.body : null;
  const chosen = o?.kind === 'job' ? find.find((f) => f.ids[0] === 'careers') : o ? find.find((f) => f.need === o.need) : undefined;
  const hits = find.filter((f) => has(f.match, text)), trade = industryPages(o?.industry || industries.find((i) => has(`${i.name}|${i.match}`, text))?.name);
  const about = chosen ?? hits[0];
  let ids: string[];
  if (trade && (!about || about.wide)) ids = [trade.page, ...trade.solutions, ...trade.project]; // the industry is all they named: its page, what we build for it, a project
  else {
    // the words may add the first page of another thing they name; a wide word ("AI", "software") must not crowd a clear answer
    const lead = about?.ids ?? [], more = chosen ? hits.slice(0, 1).flatMap((f) => f.ids) : hits.slice(1, 2).map((f) => f.ids[0]);
    ids = [lead[0], ...[...lead.slice(1), ...more, ...(trade ? [trade.page, ...trade.project] : [])].sort((a, b) => rank(a) - rank(b))];
  }
  ids = [...new Set(ids)].filter(Boolean).slice(0, SHOWN);
  const pages = ids.map((id) => ({ path: routeById(id).path, title: nameOf(id), kind: kindOf(id) }));
  return reply({ ai: !!chosen || !!(o?.industry && pages.length), pages, page: pages[0] ?? null }); // `page`: for a page that was open before 27 Dec 2026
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
  const need = line(body.need, 60), place = placeOf(request);
  // always an estimate, so it never stands in for the country the visitor chose. A job application carries neither
  const near = need === 'Job application' ? {} : { location: [...new Set([place.city, place.region, place.country])].filter(Boolean).join(', '), local_time: clock(place.zone) };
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
async function paper(body: Record<string, unknown>, env: Env) {
  if (line(body.website, 10)) return reply({ sent: true }); // hidden field: only bots fill it in
  const email = line(body.email, 200), p = papers.find((x) => x.id === body.paper);
  if (!p || !ADDRESS.test(email)) return reply({ error: 'invalid' }, 400);
  if (personal(email)) return reply({ error: 'work_only' }, 400);
  if ((await takesMail(email)) === false) return reply({ error: 'email_domain' }, 400);
  if (!env.DESKMATE_URL || !env.DESKMATE_KEY) return env.SITE_ENV === 'staging' ? reply({ sent: false, preview: true }) : reply({ error: 'unavailable' }, 503);
  const r = await deskmate(env, 'paper', { file: p.file, title: p.title.replace(/‑/g, '-'), email, updates: body.updates === true }, 20000);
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
  return Response.json({ ask: !known || ASK.has(country) }, { headers: { 'Cache-Control': 'private, max-age=86400', 'X-Robots-Tag': 'noindex' } });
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
    if (!handler) return url.pathname.startsWith('/api/') ? reply({ error: 'not_found' }, 404) : env.ASSETS.fetch(request);
    if (request.method !== 'POST') return reply({ error: 'method' }, 405);
    if (request.headers.get('Origin') !== url.origin) return reply({ error: 'origin' }, 403);
    if (Number(request.headers.get('Content-Length') ?? MAX_BODY + 1) > MAX_BODY) return reply({ error: 'too_large' }, 413);
    if (!env.DESKMATE_KEY && env.FORMS) {
      const on = new Request(request), { cf } = request as Request & { cf?: Record<string, unknown> };
      on.headers.set(PLACE, encodeURIComponent(JSON.stringify({ country: cf?.country, region: cf?.region, city: cf?.city, zone: cf?.timezone })));
      return env.FORMS.fetch(on);
    }
    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
    if (env.LIMIT && !(await env.LIMIT.limit({ key: `${url.pathname}:${ip}` })).success) return reply({ error: 'slow_down' }, 429);
    let body: unknown;
    try { body = await request.json(); } catch { return reply({ error: 'invalid' }, 400); }
    return body && typeof body === 'object' ? handler(body as Record<string, unknown>, env, request) : reply({ error: 'invalid' }, 400);
  },
};
export default worker;
