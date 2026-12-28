/**
 * Design rules engine: checks every stylesheet and inline style against the design rule book
 * (docs/STYLE.md): colours, fonts, smallest text size, easing and spacing. It also refuses the names of retired designs.
 * The approved pages came in with some exceptions, recorded in tools/checks/baselines/rules.json.
 * The build fails when a file gains a new exception. Fix old ones, then run: npm run check:rules -- --update
 */
import fs from 'node:fs';
import path from 'node:path';
import { faqAndLines } from './check-faq';

const ROOT = path.resolve(import.meta.dirname, '../..');
const BASE = path.join(import.meta.dirname, 'baselines/rules.json');

/** Brand palette (lower-case hex). Anything else is reported as 'colour-off-palette'. */
const PALETTE = new Set([
  '#172c50', '#4a5872', '#6b7790', '#56627a', '#8590a4', '#143db2', '#386af8', '#7fa6fb', '#e9effe', '#d6e2fe',
  '#ffffff', '#fff', '#f7f8fb', '#f5f5f5', '#e5e5e5', '#d3dae6', '#c5cddb', '#c9d3e6', '#a9bffb', '#8a96ab',
  '#f4f7fe', '#fffbf1',
  '#e5f4e4', '#2f6b33', '#8a5a12', '#e8b04b', '#f5f8ff', '#000', '#000000',
  // the four soft cover colours: About kit and white papers (approved 23 Dec 2026)
  '#d5e1fe', '#fbe1bd', '#cdedf0', '#d9f0dc',
]);
/**
 * Studio theme (docs/STYLE.md, approved 24 Dec 2026): the new homepage and every page moved to its look.
 * Allowed only in the theme's own files, so the older pages keep to the palette above.
 */
const STUDIO_FILES = /^assets\/(ds\/st-|css\/pages\/homepage\/|css\/pages\/(?:digital-twin-(?:physical-assets|operations)|(?:ai|product|data|devops-cloud|qa|forward-deployment)-engineering|cybersecurity-ai-security|remote-teams)\/|css\/pages\/[^/]+\/studio)/;
const STUDIO_PALETTE = new Set([
  // brand blues: button gradient, icon squares, hover
  '#1d4cd0', '#2456de', '#3565f2', '#4478f5', '#5b86f2', '#5c8dff', '#2f62f0', '#0f2a6b', '#0c2154', '#123598',
  // sky tints: section backgrounds, panels, soft boxes, lines on blue
  '#f1f6ff', '#f1f5ff', '#edf3ff', '#eef3ff', '#eaf0ff', '#e4edff', '#dae5ff', '#dce8ff', '#dce9ff', '#d4e8ff', '#e6f1ff', '#c9d9ff', '#c3d5ff', '#b9cfff', '#b7ccff', '#a9c4ff', '#a9cbff', '#8fb4ff', '#bfebf5', '#a8e6f2',
  // yellow, for one accent in a picture
  '#fff7e6', '#fff1cf', '#ffe7ae', '#ffdc94', '#ffc44d', '#e09a12',
  // text on tints and the greys of the sample screens
  '#3d4c68', '#33446b', '#3e4b66', '#1d2838', '#f4f7fd', '#f6f7f9', '#e6e8ed', '#dfe6f3', '#dce5f6', '#dce3ef', '#b9c4d6',
  '#fffbf1', '#fdf1e2', // inner page banner, pale cream and pale apricot (Akshay, 24 Dec 2026)
]);
/** Dark theme (docs/STYLE.md, "Dark theme"): the colours set by hand. Allowed only in ds/st-dark.css, ds/st-phone-dark.css, a page's dark.css and the sideways stylesheet, which holds its light and dark colours together. */
const DARK_FILES = /^assets\/(ds\/st-(?:(?:phone-)?dark|sideways(?:-home|-move|-startup|-inner|-industry|-about|-guide|-enterprise|-insight)?)|css\/pages\/[^/]+\/dark|css\/site\/plain-dark)\.css$/;
const DARK_PALETTE = new Set([
  '#0b1120', '#0f182c', '#0d1529', '#101c3a', // the page, the quiet section, the footer, the core section
  '#121d3a', '#172750', '#1c3166', '#233e80', '#24365f', // panels, light to strong, and the open tab
  '#24489a', '#155463', // glows of the night sky
  '#1e3f86', '#13444f', '#1d3778', // the same glows, softer, on the inner pages
  '#162f7a', '#1b3c9c', // the banner of an inner page
  '#4a6bb8', '#5576c6', // a letter of MOVE not reached yet, on the page and on the banner
  '#131c30', '#18223a', '#b9c4d8', '#c5cfe0', '#a3afc6', // cards, near-white panels, sentences, lead lines, small labels
  '#8fb0ff', '#5b86ff', '#f1f4fa', '#f0b648', // links, active lines, headings, the yellow of a picture
]);
const STUDIO_EASINGS = new Set(['.6,0,.12,1']); // two tiles trading places
const FORBIDDEN_COLOURS = new Map([
  ['#0e1726', 'near-black ink: use navy #172C50'], ['#0a0a0a', 'near-black ink: use navy #172C50'],
  ['#f2f5fe', 'pale-blue sample background: use #F7F8FB or white'], ['#f5f7fb', 'near-grey sample background: use #F7F8FB'],
  ['#f7f9fc', 'near-grey sample background: use #F7F8FB'], ['#fafbfd', 'near-grey sample background: use #F7F8FB'],
]);
/** Colours of retired designs (docs/STYLE.md, "Turned down"). Rules that a newer file covers still hold them, counted in the baseline; a new use fails. */
for (const [why, list] of [
  ['the three-colour line is retired: use var(--st-line), blue', ['#f2c894', '#7fd0d8']],
  ['the sky gradient of the old banner is retired: the banner is flat #FFFBF1', ['#fff3e2', '#cdeff3', '#bfd5ff', '#ccddff', '#f7f6f2', '#eef2fa', '#f7f7f5', '#eef2f8']],
  ['grey bands are retired: use white, or #F7F8FB for a panel', ['#f2f4f7']],
] as const) for (const hex of list) FORBIDDEN_COLOURS.set(hex, why);
/** Names of retired designs and rule sources. Nothing that a designer or an agent reads here may point to them. */
const RETIRED = /horizon sky|rk-hero-sky|rk-hero-ribs|rokkun-website-ui-rules|rokkun-website-stage-page-template|rokkun-website-illustration-style|rokkun-site-navigation|rokkun-why-rokkun-block|rokkun-what-we-build-block|rokkun-onicx-stack-graphic|\/mnt\/project-files\/(?:hero-sky|design-system|component-library|emphasis)/gi;
const FONTS = /^(inter|space grotesk|sans-serif|serif|monospace|ui-monospace|sfmono-regular|menlo|consolas|monaco|courier new|system-ui|-apple-system|blinkmacsystemfont|segoe ui|roboto|helvetica|helvetica neue|arial|inherit|initial|unset)$/;
const EASINGS = new Set(['.25,.2,.15,1', '0.22,1,0.36,1', '.22,1,.36,1', '.32,.72,0,1', '0.32,0.72,0,1', '.4,0,.6,1', '0.4,0,0.6,1']); // the first is the accordions'

type Hit = { rule: string; line: number; text: string };

function checkCss(css: string, studio = false, dark = false): Hit[] {
  const hits: Hit[] = [];
  const lineAt = (i: number) => css.slice(0, i).split('\n').length;
  const add = (rule: string, i: number, text: string) => hits.push({ rule, line: lineAt(i), text });
  for (const m of css.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    const before = css.slice(Math.max(0, m.index - 1), m.index);
    if (/[\w-]/.test(before)) continue; // part of an id selector or url
    const hex = m[0].toLowerCase();
    if (FORBIDDEN_COLOURS.has(hex)) add('colour-forbidden', m.index, `${m[0]}: ${FORBIDDEN_COLOURS.get(hex)}`);
    else if (![3, 4, 6, 8].includes(hex.length - 1)) continue;
    else if (!PALETTE.has(hex.length === 9 ? hex.slice(0, 7) : hex) && !(studio && STUDIO_PALETTE.has(hex)) && !(dark && (STUDIO_PALETTE.has(hex) || DARK_PALETTE.has(hex)))) add('colour-off-palette', m.index, m[0]);
  }
  for (const m of css.matchAll(/(?:^|[;{\s])color\s*:\s*#386af8\b/gi)) add('blue-text', m.index, 'Rokkun blue #386AF8 is never text: use #143DB2');
  for (const m of css.matchAll(/font-family\s*:\s*([^;}]+)/gi)) {
    for (const f of m[1].split(',').map((s) => s.trim().replace(/^["']|["']$/g, '').replace(/\s*!important$/, '').toLowerCase())) {
      if (f && !f.startsWith('var(') && !FONTS.test(f)) add('font-family', m.index, f);
    }
  }
  for (const m of css.matchAll(/font(?:-size)?\s*:[^;}]*?(?<![\d.])(\d+(?:\.\d+)?)px/gi)) {
    const v = Number(m[1]);
    if (v > 0 && v < 12 && /font-size|font\s*:/.test(m[0])) add('text-under-12px', m.index, `${v}px`);
  }
  for (const m of css.matchAll(/cubic-bezier\(([^)]*)\)/gi)) {
    if (!EASINGS.has(m[1].replace(/\s+/g, '')) && !(studio && STUDIO_EASINGS.has(m[1]))) add('easing', m.index, m[0]);
  }
  for (const m of css.matchAll(/(?:^|[;{\s])(?:margin|padding|gap|row-gap|column-gap)(?:-[a-z]+)?\s*:\s*([^;}]+)/gi)) {
    for (const px of m[1].matchAll(/(?<![\d.])(\d+(?:\.\d+)?)px/g)) {
      const v = Number(px[1]);
      if (v > 2 && v % 2 !== 0) add('spacing-off-scale', m.index, `${v}px`);
    }
  }
  return hits;
}

const files: string[] = [];
for (const dir of ['assets', 'src']) {
  for (const f of fs.readdirSync(path.join(ROOT, dir), { recursive: true }).map(String)) {
    if (f.endsWith('.css') || f.endsWith('.tsx')) files.push(path.join(dir, f));
  }
}
const now: Record<string, number> = {};
const where: Record<string, string[]> = {};
for (const f of files) {
  let src = fs.readFileSync(path.join(ROOT, f), 'utf8');
  if (f.endsWith('.tsx')) {
    // inline styles: style={{ color: '#..' }} and <style> strings; convert camelCase keys to CSS
    src = [...src.matchAll(/style=\{\{([^}]*)\}\}/g)].map((m) => m[1].replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase().replace(/["']/g, '').replace(/,/g, ';')).join('\n');
  }
  for (const h of checkCss(src, STUDIO_FILES.test(f), DARK_FILES.test(f))) {
    const k = `${f} :: ${h.rule}`;
    now[k] = (now[k] ?? 0) + 1;
    (where[k] ??= []).push(`${f}:${f.endsWith('.tsx') ? '(inline style)' : h.line} ${h.rule}: ${h.text}`);
  }
}
const retired: string[] = [];
const readFrom = (dir: string): string[] => fs.readdirSync(path.join(ROOT, dir), { recursive: true }).map((f) => path.join(dir, String(f)));
for (const f of ['AGENTS.md', 'CLAUDE.md', 'README.md', ...['assets', 'src', 'docs', 'tests'].flatMap(readFrom)]) {
  if (!/\.(?:css|js|mjs|ts|tsx|md|json|html)$/.test(f)) continue;
  fs.readFileSync(path.join(ROOT, f), 'utf8').split('\n').forEach((text, i) => { for (const m of text.matchAll(RETIRED)) retired.push(`${f}:${i + 1} ${m[0]}`); });
}
if (retired.length) {
  console.error('Design rules: names of retired designs. The only source of design rules is docs/STYLE.md:\n' + retired.map((l) => '  ' + l).join('\n'));
  process.exit(1);
}
// The rule book stays clean: no dates (Git keeps the history), no rule twice, and no file or test that is gone.
const book = fs.readFileSync(path.join(ROOT, 'docs/STYLE.md'), 'utf8').split('\n');
const known = new Set(['assets', 'src', 'docs', 'tests', 'tools'].flatMap(readFrom).map((f) => path.basename(f)));
const titles = new Set<string>();
const untidy = book.flatMap((text, i) => {
  const out: string[] = [];
  const say = (what: string) => out.push(`docs/STYLE.md:${i + 1} ${what}`);
  for (const m of text.matchAll(/\b\d{1,2} (?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* \d{4}\b/g)) say(`a date: ${m[0]}`);
  for (const m of text.matchAll(/`[^`\s]*?([\w.-]+\.(?:tsx?|css|js|md))`/g)) if (!known.has(m[1])) say(`a file that does not exist: ${m[1]}`);
  const title = /^(?:#{2,3} |- \*\*)([^*]+)/.exec(text)?.[1].trim();
  if (title && title.length > 12) { if (titles.has(title)) say(`the same title twice: ${title}`); titles.add(title); }
  return out;
});
if (untidy.length) {
  console.error('The rule book: each rule once, without history (docs/STYLE.md, "Before you design"):\n' + untidy.map((l) => '  ' + l).join('\n'));
  process.exit(1);
}
const broken = ['assets', 'src'].flatMap(readFrom).filter((f) => /\.(?:css|js|tsx)$/.test(f)).sort().flatMap((f) => faqAndLines(f, fs.readFileSync(path.join(ROOT, f), 'utf8')));
if (broken.length) {
  console.error('Design rules: one FAQ, and no upright line beside a row (docs/STYLE.md, "Questions" and "Lines"):\n' + broken.map((l) => '  ' + l).join('\n'));
  process.exit(1);
}
const total = Object.values(now).reduce((a, b) => a + b, 0);
if (process.argv.includes('--update')) {
  fs.writeFileSync(BASE, JSON.stringify(Object.fromEntries(Object.entries(now).sort()), null, 2) + '\n');
  console.log(`rules baseline updated: ${total} known exceptions in ${files.length} files`);
  process.exit(0);
}
const base: Record<string, number> = fs.existsSync(BASE) ? JSON.parse(fs.readFileSync(BASE, 'utf8')) : {};
const fresh = Object.keys(now).filter((k) => now[k] > (base[k] ?? 0));
if (fresh.length) {
  console.error('Design rules: new exceptions (see docs/STYLE.md):\n' + fresh.flatMap((k) => where[k]).slice(0, 200).map((l) => '  ' + l).join('\n'));
  process.exit(1);
}
const byRule: Record<string, number> = {};
for (const [k, v] of Object.entries(now)) { const r = k.split(' :: ')[1]; byRule[r] = (byRule[r] ?? 0) + v; }
console.log(`rules: OK (${files.length} files; known exceptions in approved CSS: ${JSON.stringify(byRule)})`);
