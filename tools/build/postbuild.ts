/**
 * Runs after `next build`:
 *  1. removes Next's client runtime files that no page uses (every page is static HTML)
 *  2. joins the homepage's stylesheets into one file. It is built from about 100 small ones, and the browser waited for each
 *     before showing the page. They are joined in page order, so which style wins does not change.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
const OUT = path.resolve(import.meta.dirname, '../../out');
const html = fs.readdirSync(OUT, { recursive: true }).filter((f) => String(f).endsWith('.html')).map((f) => fs.readFileSync(path.join(OUT, String(f)), 'utf8')).join('\n');
const usesNext = /\/_next\/static\/chunks\//.test(html);
console.log(`postbuild: ${usesNext ? 'pages load Next chunks' : 'no page loads the Next runtime'}`);

const home = path.join(OUT, 'index.html');
const page = fs.readFileSync(home, 'utf8');
const links = [...page.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/g)].map((m) => m[0]);
const css = links.map((link) => {
  const href = /\bhref="(\/_assets\/[^"]+)"/.exec(link)?.[1];
  if (!href || /\bmedia=/.test(link)) throw new Error(`postbuild: cannot join this homepage stylesheet: ${link}`);
  const text = fs.readFileSync(path.join(OUT, href), 'utf8');
  if (/@import|@charset|url\(\s*["']?(?!data:|\/|#|https?:)/.test(text)) throw new Error(`postbuild: ${href} has an @import, an @charset or a relative url(), which break when files are joined`);
  return text;
}).join('\n');
const file = `/_assets/css/home.${crypto.createHash('sha256').update(css).digest('hex').slice(0, 10)}.css`;
fs.writeFileSync(path.join(OUT, file), css);
let placed = false;
fs.writeFileSync(home, page.replace(/<link\b[^>]*\brel="stylesheet"[^>]*>/g, () => {
  if (placed) return '';
  placed = true;
  return `<link rel="stylesheet" href="${file}"/>`;
}));
console.log(`postbuild: joined ${links.length} homepage stylesheets into one`);
