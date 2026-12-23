/**
 * Design rules engine: checks every stylesheet and inline style against the Rokkun website UI rules
 * (skill rokkun-website-ui-rules): colours, fonts, smallest text size, easing and spacing.
 * The approved pages came in with some exceptions, recorded in tools/checks/baselines/rules.json.
 * The build fails when a file gains a new exception. Fix old ones, then run: npm run check:rules -- --update
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '../..');
const BASE = path.join(import.meta.dirname, 'baselines/rules.json');

/** Brand palette (lower-case hex). Anything else is reported as 'colour-off-palette'. */
const PALETTE = new Set([
  '#172c50', '#4a5872', '#6b7790', '#56627a', '#8590a4', '#143db2', '#386af8', '#7fa6fb', '#e9effe', '#d6e2fe',
  '#ffffff', '#fff', '#f2f4f7', '#f7f8fb', '#f5f5f5', '#e5e5e5', '#d3dae6', '#c5cddb', '#c9d3e6', '#a9bffb', '#8a96ab',
  '#f2c894', '#7fd0d8', '#fff3e2', '#cdeff3', '#bfd5ff', '#ccddff', '#f7f6f2', '#eef2fa', '#f7f7f5', '#eef2f8', '#f4f7fe',
  '#e5f4e4', '#2f6b33', '#8a5a12', '#e8b04b', '#f5f8ff', '#000', '#000000',
  // the four soft cover colours: About kit and white papers (approved 23 Dec 2026)
  '#d5e1fe', '#fbe1bd', '#cdedf0', '#d9f0dc',
]);
/** Colours approved for one stylesheet only. They stay off the palette everywhere else. */
const APPROVED_IN: Record<string, Set<string>> = {
  // For enterprises and For tech startups keep the exact styling of the new homepage design (asked for by Akshay, 23 Dec 2026)
  'assets/css/pages/home/enterprise-startups.css': new Set([
    // blues: gradient lines, the section background and the sample screens
    '#a9c4ff', '#0c2154', '#123598', '#2456de', '#4478f5', '#8fb4ff', '#eff4ff', '#f7f9fe', '#f4f6fa', '#f0f3f8',
    '#e4e9f2', '#33425f', '#e1e8f5', '#dce3ef', '#e9edf5',
    // turquoise, yellow and green: only inside the sample screens
    '#7fdce9', '#c6f2f7', '#0b3e4a', '#1d9db3', '#e3f6fa', '#ffc73a', '#ffe08a', '#3f2d00', '#ffe7a3', '#5f4300',
    '#f2ae00', '#ffd152', '#ffe48f', '#127a43', '#2da866',
  ]),
};
const FORBIDDEN_COLOURS = new Map([
  ['#0e1726', 'near-black ink: use navy #172C50'], ['#0a0a0a', 'near-black ink: use navy #172C50'],
  ['#f2f5fe', 'pale-blue sample background: use #F7F8FB or white'], ['#f5f7fb', 'near-grey sample background: use #F7F8FB'],
  ['#f7f9fc', 'near-grey sample background: use #F7F8FB'], ['#fafbfd', 'near-grey sample background: use #F7F8FB'],
]);
const FONTS = /^(inter|space grotesk|sans-serif|serif|monospace|ui-monospace|sfmono-regular|menlo|consolas|monaco|courier new|system-ui|-apple-system|blinkmacsystemfont|segoe ui|roboto|helvetica|helvetica neue|arial|inherit|initial|unset)$/;
const EASINGS = new Set(['0.22,1,0.36,1', '.22,1,.36,1', '.32,.72,0,1', '0.32,0.72,0,1', '.4,0,.6,1', '0.4,0,0.6,1']);

type Hit = { rule: string; line: number; text: string };

function checkCss(css: string, approved?: Set<string>): Hit[] {
  const hits: Hit[] = [];
  const lineAt = (i: number) => css.slice(0, i).split('\n').length;
  const add = (rule: string, i: number, text: string) => hits.push({ rule, line: lineAt(i), text });
  for (const m of css.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) {
    const before = css.slice(Math.max(0, m.index - 1), m.index);
    if (/[\w-]/.test(before)) continue; // part of an id selector or url
    const hex = m[0].toLowerCase();
    if (FORBIDDEN_COLOURS.has(hex)) add('colour-forbidden', m.index, `${m[0]}: ${FORBIDDEN_COLOURS.get(hex)}`);
    else if (![3, 4, 6, 8].includes(hex.length - 1)) continue;
    else if (approved?.has(hex)) continue;
    else if (!PALETTE.has(hex.length === 9 ? hex.slice(0, 7) : hex)) add('colour-off-palette', m.index, m[0]);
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
    if (!EASINGS.has(m[1].replace(/\s+/g, ''))) add('easing', m.index, m[0]);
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
  for (const h of checkCss(src, APPROVED_IN[f])) {
    const k = `${f} :: ${h.rule}`;
    now[k] = (now[k] ?? 0) + 1;
    (where[k] ??= []).push(`${f}:${f.endsWith('.tsx') ? '(inline style)' : h.line} ${h.rule}: ${h.text}`);
  }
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
  console.error('Design rules: new exceptions (see rokkun-website-ui-rules):\n' + fresh.flatMap((k) => where[k]).slice(0, 200).map((l) => '  ' + l).join('\n'));
  process.exit(1);
}
const byRule: Record<string, number> = {};
for (const [k, v] of Object.entries(now)) { const r = k.split(' :: ')[1]; byRule[r] = (byRule[r] ?? 0) + v; }
console.log(`rules: OK (${files.length} files; known exceptions in approved CSS: ${JSON.stringify(byRule)})`);
