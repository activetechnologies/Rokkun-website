/**
 * Link check: fails the build when any internal link points at a page or anchor that does not exist.
 * Reads the exported site in out/, including both layouts inside <template> elements, old addresses in page data and link strings inside the
 * site's own scripts (the menu is built by rk-nav.js). External links are listed, not fetched.
 * Usage: npm run check:links            (after npm run build)
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(import.meta.dirname, '../../out');
const files = fs.readdirSync(OUT, { recursive: true }).map(String);
const pages = files.filter((f) => f.endsWith('.html'));

const routeOf = (f: string) => '/' + f.replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
const ids = new Map<string, Set<string>>();
const html = new Map<string, string>();
for (const f of pages) {
  const src = fs.readFileSync(path.join(OUT, f), 'utf8');
  html.set(routeOf(f), src);
  ids.set(routeOf(f), new Set([...src.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

/** Ids that browsers handle without an element. */
const ALWAYS_OK = new Set(['', 'top']);
/** Anchors that a page's script handles instead of scrolling. Each needs a reason. */
const SCRIPT_ANCHORS: { route: string | RegExp; hash: string; why: string }[] = [
  { route: '/careers', hash: 'apply', why: 'careers.js opens the application form on [data-apply] links' },
  { route: /^\/insights\/guides|\/company-in-india$/, hash: 'contact', why: 'st-fold.js only looks for such links; these pages end in their own form, #enquiry' },
];
/** Asset and file paths that are not pages. */
const isFile = (p: string) => /^\/(_assets|images|_next)\//.test(p) || /\.(svg|png|jpe?g|webp|ico|xml|txt|pdf|css|js)$/.test(p);

const errors: string[] = [];
const external = new Set<string>();
let checked = 0;

function check(from: string, raw: string, where: string) {
  const href = raw.replace(/&amp;/g, '&').trim();
  if (!href || /^(mailto:|tel:|javascript:|data:|blob:)/i.test(href)) return;
  if (/^(https?:)?\/\//i.test(href)) {
    if (/^https?:\/\/(www\.)?rokkun\.io(\/|$)/i.test(href) && !/\/(privacy|terms)/.test(href)) {
      errors.push(`${from} (${where}): absolute link to own site ${href}; use a route path`);
    }
    external.add(href);
    return;
  }
  checked++;
  if (/\.html(#|$)/.test(href)) { errors.push(`${from} (${where}): legacy .html link ${href}`); return; }
  const [p, hash = ''] = href.split('#');
  const target = p === '' ? from : p.replace(/\/$/, '') || '/';
  if (p !== '' && isFile(p)) {
    if (!fs.existsSync(path.join(OUT, p))) errors.push(`${from} (${where}): missing file ${href}`);
    return;
  }
  if (!ids.has(target)) { errors.push(`${from} (${where}): no page at ${href}`); return; }
  if (SCRIPT_ANCHORS.some((a) => (typeof a.route === 'string' ? a.route === target : a.route.test(target)) && a.hash === hash)) return;
  if (!ALWAYS_OK.has(hash) && !ids.get(target)!.has(hash)) errors.push(`${from} (${where}): no #${hash} on ${target}`);
}

let emptyHash = 0;
for (const [route, src] of html) {
  // <a> and <area> links only: <link> tags are stylesheets, icons and the canonical URL, which is absolute by design.
  for (const m of src.matchAll(/<(?:a|area)\b[^>]*?\shref="([^"]*)"/g)) {
    if (m[1] === '#') { emptyHash++; continue; }
    check(route, m[1], 'html');
  }
  // Links kept in a page's data (JSON in an attribute), which a script puts on the page later: addresses of the first design pages.
  for (const m of src.matchAll(/(?:&quot;|")([\w/-]+\.html)(?:&quot;|")/g)) errors.push(`${route} (page data): legacy .html link ${m[1]}`);
  // Links built by the page's own scripts: route-like strings in each script the page loads.
  for (const m of src.matchAll(/<script[^>]*\ssrc="(\/_assets\/[^"]+\.js)"/g)) {
    const js = fs.readFileSync(path.join(OUT, m[1]), 'utf8');
    for (const s of js.matchAll(/href\s*[=:]\s*["'`]([^"'`$]+)["'`]|href="([^"$]+)"/g)) {
      const h = s[1] ?? s[2];
      if (h === '#' || /['"`+]/.test(h)) continue; // '#' toggles, or a link the script builds from data
      check(route, h, path.basename(m[1]));
    }
  }
}

const uniq = [...new Set(errors)];
console.log(`links: ${pages.length} pages, ${checked} internal links checked, ${external.size} external links (not fetched), ${emptyHash} href="#" placeholders`);
if (uniq.length) {
  console.error(`\n${uniq.length} broken link(s):\n` + uniq.slice(0, 200).map((e) => '  ' + e).join('\n'));
  process.exit(1);
}
console.log('links: OK');
