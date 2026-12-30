/**
 * Runs before `next build` (and `npm run dev`):
 *  1. builds the navigation component from src/content/site/navigation.ts
 *  2. copies assets/ (css, js, ds) to public/_assets with a content hash and writes src/generated/asset-manifest.json;
 *     hover styles are kept away from fingers on the way (touch.ts), and comments stay out of the published files (comments.ts)
 *  3. writes robots.txt, _headers, _redirects, sitemap.xml, llms.txt and a markdown copy of every guide (guides-md.ts) for the build environment (staging blocks all crawling)
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { buildNav } from '../nav/build-nav';
import { darkSheets } from './dark';
import { plainCss, plainJs } from './comments';
import { touch } from './touch';
import { routeById, routes } from '../../src/config/routes';
import { redirects } from '../../src/config/redirects';
import { guideMarkdown, guideRoutes, mdPath } from './guides-md';
import { company, facts } from '../../src/content/site/company';

const ROOT = path.resolve(import.meta.dirname, '../..');
const SITE_ENV = process.env.SITE_ENV ?? 'staging';
const SITE_URL = (process.env.SITE_URL ?? 'https://rokkun.io').replace(/\/$/, '');
const W = (p: string, s: string | Buffer) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };

// 1 · navigation
const nav = buildNav();
W(path.join(ROOT, 'assets/ds/rk-nav.js'), nav.js);
W(path.join(ROOT, 'assets/ds/rk-nav-css.css'), nav.css);

// 1b · open facts: production cannot be built while a fact is unconfirmed
const open = Object.entries(facts).filter(([, f]) => f.open).map(([key, f]) => ({ key, note: f.note ?? '' }));
if (SITE_ENV === 'production' && open.length) {
  throw new Error(`Go-live blocked: confirm these facts in src/content/site/company.ts first:\n${open.map((f) => `  ${f.key}: ${f.note}`).join('\n')}`);
}

// 2 · hashed assets
const out = path.join(ROOT, 'public/_assets');
fs.rmSync(out, { recursive: true, force: true });
const manifest: Record<string, string> = {};
const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const publish = (rel: string, raw: Buffer) => {
  const buf = rel.endsWith('.css') ? Buffer.from(plainCss(touch(raw.toString(), rel), rel)) : rel.endsWith('.js') ? Buffer.from(plainJs(raw.toString(), rel)) : raw;
  const h = crypto.createHash('sha256').update(buf).digest('hex').slice(0, 10);
  const hashed = rel.replace(/(\.[a-z0-9]+)$/i, `.${h}$1`);
  W(path.join(out, hashed), buf);
  manifest[rel] = `/_assets/${hashed}`;
};
for (const f of walk(path.join(ROOT, 'assets'))) publish(path.relative(path.join(ROOT, 'assets'), f).split(path.sep).join('/'), fs.readFileSync(f));
// the dark stylesheet of every page with `dark` in its plan, made from the page's own stylesheets
for (const [rel, css] of Object.entries(await darkSheets())) publish(rel, Buffer.from(css));
W(path.join(ROOT, 'src/generated/asset-manifest.json'), JSON.stringify(manifest, null, 1));

// 3 · crawling rules, sitemap, llms.txt
const live = routes.filter((r) => r.status === 'live');
W(path.join(ROOT, 'public/robots.txt'), SITE_ENV === 'production'
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  : `# Staging: not for search engines or AI crawlers.\nUser-agent: *\nDisallow: /\n`);
W(path.join(ROOT, 'public/_headers'), [
  '/*',
  ...(SITE_ENV === 'production' ? [] : ['  X-Robots-Tag: noindex, nofollow, noarchive, nosnippet, noimageindex']),
  '  X-Content-Type-Options: nosniff',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  '  X-Frame-Options: SAMEORIGIN',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=()',
  '/_assets/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  // the page stays the one address that search engines show
  ...guideRoutes.flatMap((r) => [mdPath(r.path), '  Content-Type: text/markdown; charset=utf-8', `  Link: <${SITE_URL}${r.path}>; rel="canonical"`]),
  '',
].join('\n'));
// old addresses: exact ones first, then those that end in * (Cloudflare reads them in this order).
// Each exact one also with a slash at the end: Cloudflare matches the address as it is written, and the old site accepted both
const moved = Object.entries(redirects).flatMap(([id, from]) => from.flatMap((f) => (f.endsWith('*') ? [f] : [f, `${f}/`])).map((f) => `${f} ${routeById(id).path} 301`));
W(path.join(ROOT, 'public/_redirects'), [...moved.filter((l) => !l.includes('*')), ...moved.filter((l) => l.includes('*'))].join('\n') + '\n');
// no <lastmod>: the build date on every page is not a real change date, and search engines stop trusting such dates
W(path.join(ROOT, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${live.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`).join('\n')}\n</urlset>\n`);
const group = (g: string, title: string) => {
  const rs = live.filter((r) => r.group === g && !guideRoutes.includes(r));
  return rs.length ? `\n## ${title}\n\n${rs.map((r) => `- [${r.title}](${SITE_URL}${r.path}): ${r.summary}`).join('\n')}\n` : '';
};
for (const r of guideRoutes) W(path.join(ROOT, 'public', mdPath(r.path)), guideMarkdown(r.id, SITE_URL));
const guideList = `\n## Guides, as markdown\n\n${guideRoutes.map((r) => `- [${r.title}](${SITE_URL}${mdPath(r.path)}): ${r.summary}`).join('\n')}\n`;
// the facts that older listings of the company get wrong, in one place for AI assistants
const companyFacts = `\n## Company facts\n\n- Founded: ${facts.foundedYear.value}\n- Team: ${facts.teamSize.value} engineers and project managers\n- Offices: Fremont in the San Francisco Bay Area, United States; London, United Kingdom; and Bengaluru, India\n- Legal name: ${company.legalName}\n- Former name: ${company.formerName}\n`;
W(path.join(ROOT, 'public/llms.txt'), `# ${company.name}\n\n> ${company.description}\n\nRokkun operates out of the San Francisco Bay Area, London and Bengaluru. Contact: ${SITE_URL}${routeById('contact').path} or ${company.phoneDisplay}.\n` +
  companyFacts +
  group('home', 'Start here') + group('enterprise', 'For enterprises: AI transformation') + group('twins', 'For enterprises: digital twins') +
  group('software', 'For enterprises: AI-first software') + group('startups', 'For tech startups') + group('industries', 'Industries') + guideList + group('insights', 'Case studies and white papers') + group('about', 'About Rokkun'));

console.log(`prepare: ${Object.keys(manifest).length} assets, env ${SITE_ENV}, nav ${nav.js.length} bytes`);
