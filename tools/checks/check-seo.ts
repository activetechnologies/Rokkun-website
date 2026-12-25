/**
 * SEO and go-live check on the exported site (out/). Fails the build when a page is missing what search engines and
 * AI crawlers need, or when staging could be indexed.
 *   Every page: one <title> (10 to 70 characters), a description (50+, noted above 160), exactly one <h1>,
 *   lang="en", a canonical URL on the production domain, valid JSON-LD, Open Graph title and URL.
 *   Staging (SITE_ENV not production): every page noindex, robots.txt disallows everything, X-Robots-Tag header set.
 *   Production: no noindex, robots.txt allows crawling and names the sitemap.
 *   _redirects: old addresses lead to live pages and never cover one.
 *   sitemap.xml lists every live route and nothing else; llms.txt exists.
 */
import fs from 'node:fs';
import path from 'node:path';
import { routes } from '../../src/config/routes';

const OUT = path.resolve(import.meta.dirname, '../../out');
const PROD = process.env.SITE_ENV === 'production';
const SITE = (process.env.SITE_URL ?? 'https://rokkun.io').replace(/\/$/, '');
const errors: string[] = [];
const err = (m: string) => errors.push(m);
const warnings: string[] = [];
const read = (f: string) => (fs.existsSync(path.join(OUT, f)) ? fs.readFileSync(path.join(OUT, f), 'utf8') : null);
const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

for (const r of routes.filter((x) => x.status !== 'system')) {
  const file = r.path === '/' ? 'index.html' : r.path.slice(1) + '.html';
  const html = read(file);
  if (!html) { err(`${r.path}: page not exported (${file})`); continue; }
  const title = decode(html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  if (title.length < 10 || title.length > 70) err(`${r.path}: title is ${title.length} characters (10 to 70): "${title}"`);
  if (desc.length < 50) err(`${r.path}: description is ${desc.length} characters (at least 50)`);
  if (desc.length > 160) warnings.push(`${r.path}: description is ${desc.length} characters; search results cut it near 160`);
  if (!/<html lang="en"/.test(html)) err(`${r.path}: missing lang="en"`);
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  if (canon !== SITE + r.path && !(r.path === '/' && canon === SITE + '/')) err(`${r.path}: canonical is ${canon}`);
  if (!/property="og:title"/.test(html) || !/property="og:url"/.test(html)) err(`${r.path}: Open Graph tags missing`);
  const share = html.match(/property="og:image" content="([^"]*)"/)?.[1];
  if (!share?.startsWith(SITE) || !fs.existsSync(path.join(OUT, share.slice(SITE.length)))) err(`${r.path}: share picture missing (og:image is ${share})`);
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  if (!PROD && !noindex) err(`${r.path}: staging page is indexable (no noindex)`);
  if (PROD && noindex) err(`${r.path}: production page has noindex`);
  // one h1 in the file; the desktop layout in the template has its own as <div data-h1>, which the loader turns into the h1
  const count = (re: RegExp, t = html) => (t.match(re) ?? []).length;
  if (count(/<h1[\s>]/g) !== 1) err(`${r.path}: expected one <h1>, found ${count(/<h1[\s>]/g)}`);
  const tpl = html.match(/<template id="rk-vd">([\s\S]*?)<\/template>/)?.[1];
  if (tpl !== undefined && count(/<div data-h1[\s>]/g, tpl) !== 1) err(`${r.path}: the desktop layout has no main heading (<div data-h1>)`);
  if (r.parent === 'guides') {
    if (!/"author":\{"@type":"Person"/.test(html) || !/<li>By [^<]+<\/li>/.test(html)) err(`${r.path}: no author (src/content/guides/authors.ts)`);
    const md = read(`${r.path.slice(1)}.md`);
    if (!md?.startsWith('# ') || /undefined|\[object|\{cur\}/.test(md)) err(`${r.path}: its markdown copy is missing or broken`);
    if (!html.includes(`<link rel="alternate" type="text/markdown" href="${SITE}${r.path}.md"`)) err(`${r.path}: no link to its markdown copy`);
    if (!read('llms.txt')?.includes(`${SITE}${r.path}.md`)) err(`${r.path}: llms.txt does not list its markdown copy`);
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { err(`${r.path}: JSON-LD does not parse`); }
  }
  if (!/application\/ld\+json/.test(html)) err(`${r.path}: no structured data`);
}

const robots = read('robots.txt') ?? '';
if (!PROD && !/User-agent: \*\s*\nDisallow: \/\s*$/m.test(robots)) err('robots.txt: staging must disallow all crawling');
if (PROD && (/Disallow: \/\s*$/m.test(robots) || !/Sitemap:/.test(robots))) err('robots.txt: production must allow crawling and name the sitemap');
const headers = read('_headers') ?? '';
if (!PROD && !/X-Robots-Tag: noindex/.test(headers)) err('_headers: staging must send X-Robots-Tag: noindex');
const sitemap = read('sitemap.xml') ?? '';
const locs = new Set([...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]));
for (const r of routes) {
  const u = SITE + (r.path === '/' ? '/' : r.path);
  if (r.status === 'live' && !locs.has(u)) err(`sitemap.xml: missing ${u}`);
  if (r.status !== 'live' && locs.has(u)) err(`sitemap.xml: lists ${r.status} route ${u}`);
}
// redirects from the previous site: each leads to a live page, none covers one
for (const line of (read('_redirects') ?? '').split('\n').filter(Boolean)) {
  const [from, to] = line.split(' ');
  if (!routes.some((r) => r.status === 'live' && r.path === to)) err(`_redirects: ${from} leads to ${to}, which is not a live page`);
  const hit = routes.find((r) => (from.endsWith('*') ? r.path.startsWith(from.slice(0, -1)) : r.path === from));
  if (hit) err(`_redirects: ${from} would hide the page ${hit.path}`);
}
if (!read('llms.txt')) err('llms.txt missing');

if (warnings.length) console.warn(`SEO notes (not failures):\n` + warnings.map((w) => '  ' + w).join('\n'));
if (errors.length) { console.error(`SEO check: ${errors.length} problem(s)\n` + errors.map((e) => '  ' + e).join('\n')); process.exit(1); }
console.log(`seo: OK (${routes.length} routes, ${PROD ? 'production' : 'staging, noindex everywhere'})`);
