/**
 * Runs before `next build` (and `npm run dev`):
 *  1. builds the navigation component from src/content/site/navigation.ts
 *  2. copies assets/ (css, js, ds) to public/_assets with a content hash and writes src/generated/asset-manifest.json
 *  3. writes robots.txt, _headers, sitemap.xml and llms.txt for the build environment (staging blocks all crawling)
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { buildNav } from '../nav/build-nav';
import { darkSheets } from './dark';
import { routes } from '../../src/config/routes';
import { company, facts } from '../../src/content/site/company';

const ROOT = path.resolve(import.meta.dirname, '../..');
const SITE_ENV = process.env.SITE_ENV ?? 'staging';
const SITE_URL = (process.env.SITE_URL ?? 'https://www.rokkun.io').replace(/\/$/, '');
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

// 1c · What we build on the phone pages: the boxes of each page's bento.js as data, so their words stand in one place
const boxes: Record<string, unknown> = {};
for (const id of fs.readdirSync(path.join(ROOT, 'assets/js/pages'))) {
  const file = path.join(ROOT, 'assets/js/pages', id, 'bento.js');
  if (id === 'industries' || !fs.existsSync(file)) continue; // the industry pages read their boxes from the page itself
  const window: { rkBento?: { ai: string; ask: string[]; items: unknown[]; short: Record<string, string> } } = {};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window });
  if (window.rkBento) boxes[id] = { ai: window.rkBento.ai, ask: window.rkBento.ask, items: window.rkBento.items, short: window.rkBento.short };
}
W(path.join(ROOT, 'src/generated/build-boxes.json'), JSON.stringify(boxes, null, 1));

// 2 · hashed assets
const out = path.join(ROOT, 'public/_assets');
fs.rmSync(out, { recursive: true, force: true });
const manifest: Record<string, string> = {};
const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const publish = (rel: string, buf: Buffer) => {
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
  '',
].join('\n'));
const today = new Date().toISOString().slice(0, 10);
W(path.join(ROOT, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${live.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
const group = (g: string, title: string) => {
  const rs = live.filter((r) => r.group === g);
  return rs.length ? `\n## ${title}\n\n${rs.map((r) => `- [${r.title}](${SITE_URL}${r.path}): ${r.summary}`).join('\n')}\n` : '';
};
W(path.join(ROOT, 'public/llms.txt'), `# ${company.name}\n\n> ${company.description}\n\nRokkun is based in ${company.city}, India. Contact: the contact page at /contact, or ${company.phoneDisplay}.\n` +
  group('home', 'Start here') + group('enterprise', 'For enterprises: AI transformation') + group('twins', 'For enterprises: digital twins') +
  group('software', 'For enterprises: AI-first software') + group('startups', 'For tech startups') + group('industries', 'Industries') + group('about', 'About Rokkun'));

console.log(`prepare: ${Object.keys(manifest).length} assets, env ${SITE_ENV}, nav ${nav.js.length} bytes`);
