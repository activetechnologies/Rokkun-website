/**
 * Dark theme: writes one dark stylesheet per page that names its folder in `dark` in its plan (docs/STYLE.md, "Dark theme").
 *
 * It reads the page's own stylesheets in their order and repeats every rule that sets a colour, with the dark colour from
 * assets/ds/st-dark-map.js, under [data-theme=dark]. Every rule gains the same weight, so what wins in the light theme wins
 * in the dark one. A page that changes needs nothing done for the dark theme; only what the map cannot know is written by
 * hand: assets/ds/st-dark.css for every page, assets/css/pages/<id>/dark.css for one page.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import postcss, { type AtRule, type Container, type Rule } from 'postcss';
import type { PagePlan } from '../../src/components/site/plan-types';

const ROOT = path.resolve(import.meta.dirname, '../..');
const ASSETS = path.join(ROOT, 'assets');
const PAGES = path.join(ROOT, 'src/components/pages');
const ON = '[data-theme=dark]';

createRequire(import.meta.url)(path.join(ASSETS, 'ds/st-dark-map.js'));
const map = (globalThis as unknown as { rkDarkMap: { declaration(prop: string, value: string, clip?: boolean): string | null } }).rkDarkMap;

/** The deep blue hero looks the same in both themes, so its colours are repeated as they are. So are the buttons': their dark look is by hand in ds/st-dark.css. */
const SAME = /\.(btn|rk-gt|nx-btn|btn-lb|fld|f-deep|hero|hrow|rate|hx-lead)\b/;

/** `sel` under the dark theme, one attribute heavier. */
const under = (sel: string) => {
  const s = sel.trim();
  if (s.startsWith(':root')) return `:root${ON}${s.slice(5)}`;
  if (/^html(?![\w-])/.test(s)) return `html${ON}${s.slice(4)}`;
  return `${ON} ${s}`;
};

function darken(css: string, file: string): string {
  const root = postcss.parse(css, { from: file });
  root.walkComments((c) => { c.remove(); });
  root.walkAtRules(/^(font-face|import|charset|-webkit-keyframes|keyframes)$/, (at: AtRule) => {
    if (/keyframes/.test(at.name) && /#[0-9a-f]{3,8}\b|rgba?\(/i.test(at.toString())) console.warn(`dark: ${file}: @keyframes ${at.params} sets a colour; write its dark version by hand`);
    at.remove();
  });
  const rules: Rule[] = [];
  root.walkRules((r) => { rules.push(r); });
  for (const rule of rules) {
    const clip = rule.nodes.some((n) => n.type === 'decl' && /background-clip$/.test(n.prop) && n.value === 'text');
    const make = (selectors: string[], same: boolean) => {
      if (!selectors.length) return;
      const copy = rule.clone({ selectors: selectors.map(under) });
      copy.walkDecls((d) => {
        const value = map.declaration(d.prop, d.value, clip);
        if (value === null) d.remove(); else if (!same) d.value = value;
      });
      if (copy.nodes.length) rule.before(copy);
    };
    make(rule.selectors.filter((s) => SAME.test(s)), true);
    make(rule.selectors.filter((s) => !SAME.test(s)), false);
    rule.remove();
  }
  const prune = (c: Container) => { [...(c.nodes ?? [])].forEach((n) => { if (n.type === 'atrule' && n.nodes) { prune(n); if (!n.nodes.length) n.remove(); } }); };
  prune(root);
  return root.toString().replace(/\n\s*/g, '\n').trim();
}

/** The dark stylesheets, by the name asset() finds them under. */
export async function darkSheets(): Promise<Record<string, string>> {
  const sheets: Record<string, string> = {};
  const read = (rel: string) => fs.readFileSync(path.join(ASSETS, rel), 'utf8');
  for (const id of fs.readdirSync(PAGES).sort()) {
    const file = path.join(PAGES, id, 'plan.ts');
    if (!fs.existsSync(file) || !/\bdark\b"?: ['"]/.test(fs.readFileSync(file, 'utf8'))) continue;
    const { plan } = (await import(file)) as { plan: PagePlan };
    // the same order as PageShell: head, shared footer, body, theme
    const css = [...plan.head, { kind: 'css' as const, src: 'ds/rk-foot-map.css' }, ...plan.body.filter((b) => b.kind === 'css'), { kind: 'css' as const, src: 'ds/st-theme.css' }]
      .flatMap((it) => (it.kind === 'css' ? [{ src: it.src, media: 'media' in it ? it.media : undefined }] : []));
    const own = `css/pages/${id}/dark.css`;
    sheets[`css/dark/${id}.css`] = [
      ...css.map(({ src, media }) => { const d = darken(read(src), src); return media && d ? `@media ${media}{${d}}` : d; }),
      read('ds/st-dark.css'),
      fs.existsSync(path.join(ASSETS, own)) ? read(own) : '',
    ].filter(Boolean).join('\n');
  }
  return sheets;
}
