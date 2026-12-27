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
import { PHONE_KEEPS } from '../../src/components/phone/styles';
import type { PagePlan } from '../../src/components/site/plan-types';

const ROOT = path.resolve(import.meta.dirname, '../..');
const ASSETS = path.join(ROOT, 'assets');
const PAGES = path.join(ROOT, 'src/components/pages');
const ON = '[data-theme=dark]';

createRequire(import.meta.url)(path.join(ASSETS, 'ds/st-dark-map.js'));
const map = (globalThis as unknown as { rkDarkMap: { declaration(prop: string, value: string, clip?: boolean, wide?: boolean): string | null } }).rkDarkMap;

/** The deep blue hero looks the same in both themes, so its colours are repeated as they are. So are the buttons': their dark look is by hand in ds/st-dark.css. */
const SAME = /\.(btn|rk-gt|nx-btn|btn-lb|fld|f-deep)\b/;
/** `:not(.btn)` speaks of everything but a button. */
const bare = (sel: string) => sel.replace(/:not\([^()]*\)/g, '');
/** What else stands on the homepage's hero. On other pages these names belong to a light hero, which does get dark. */
const SAME_HOME = /\.(btn|rk-gt|nx-btn|btn-lb|fld|f-deep|hero|hrow|rate|hx-lead)\b/;
/** A whole section, or the page itself. */
const WIDE = /(^|[\s>+~])(html|body|main|section|header)(?![\w-])[^\s>+~]*$/;

/** Yellow labels stay yellow, so the words on them stay navy. */
const YELLOW = /^(#(ffdc94|ffc44d|ffd27a|f7c65a)\b|var\(--yel2?\))/i;

/** The two strokes of a plus or a cross that opens and closes: a strong blue sinks into its dark square, so they take the light blue of links. */
const PLUS = /(\.sf-b>i|\.stb-x|\.txg-i|\.pm|\.faq-[im] i|\.rk-row-x|\.rf-b|\.sh-x|\.rk-pop-x)\)?::?(before|after)$/;
const STRONG_BLUE = /^(#(143db2|1d4cd0|2456de)|var\(--blue\))$/i;

/** `sel` under the dark theme, one attribute heavier. */
const under = (sel: string) => {
  const s = sel.trim();
  if (s.startsWith(':root')) return `:root${ON}${s.slice(5)}`;
  if (/^html(?![\w-])/.test(s)) return `html${ON}${s.slice(4)}`;
  if (/^\.(sfon|sfd|sfe|zoomed)\b/.test(s)) return `html${ON}${s}`; // classes the scripts put on <html> itself
  return `${ON} ${s}`;
};

/** Like a browser: a closing brace too many makes the rule after it invalid, and both are left out. */
export function valid(css: string): string {
  let depth = 0;
  for (let i = 0; i < css.length; i += 1) {
    if (css.startsWith('/*', i)) { i = css.indexOf('*/', i) + 1; continue; }
    if (css[i] === '{') depth += 1;
    if (css[i] !== '}') continue;
    if (depth) { depth -= 1; continue; }
    const from = css.indexOf('{', i);
    let end = from, open = 0;
    do { if (css[end] === '{') open += 1; if (css[end] === '}') open -= 1; end += 1; } while (open);
    return valid(css.slice(0, i) + css.slice(end));
  }
  return css;
}

function darken(css: string, file: string): string {
  const root = postcss.parse(valid(css), { from: file });
  root.walkComments((c) => { c.remove(); });
  root.walkAtRules(/^(font-face|import|charset|-webkit-keyframes|keyframes)$/, (at: AtRule) => {
    // a movement between colours is repeated whole under its own name; the browser switches this stylesheet off in the light theme
    if (/^keyframes$/.test(at.name) && /#[0-9a-f]{3,8}\b|rgba?\(/i.test(at.toString())) {
      at.walkDecls((d) => { d.value = map.declaration(d.prop, d.value) ?? d.value; });
      return;
    }
    at.remove();
  });
  const fixed = file.includes('/homepage/') ? SAME_HOME : SAME;
  const rules: Rule[] = [];
  root.walkRules((r) => { if (!(r.parent?.type === 'atrule' && /keyframes$/.test((r.parent as AtRule).name))) rules.push(r); });
  for (const rule of rules) {
    const clip = rule.nodes.some((n) => n.type === 'decl' && /background-clip$/.test(n.prop) && n.value === 'text');
    const make = (selectors: string[], same: boolean, wide = false) => {
      if (!selectors.length) return;
      const copy = rule.clone({ selectors: selectors.map(under) });
      const yellow = !same && rule.nodes.some((n) => n.type === 'decl' && /^background(-color)?$/.test(n.prop) && YELLOW.test(n.value));
      // white words on a blue blend: the blend keeps its strong blues, so the words stay readable
      const strong = !same && !clip && rule.nodes.some((n) => n.type === 'decl' && n.prop === 'color' && /^(#fff|#ffffff|white)\b/i.test(n.value));
      copy.walkDecls((d) => {
        if (strong && /^background(-image)?$/.test(d.prop) && /gradient\(/.test(d.value) && !/#f{3,6}\b|rgba/i.test(d.value)) return;
        if (yellow && d.prop === 'color') { if (d.value.startsWith('var(')) d.value = '#172C50'; return; }
        if (!same && /^background(-color)?$/.test(d.prop) && STRONG_BLUE.test(d.value) && rule.selectors.every((x) => PLUS.test(x.trim()))) { d.value = '#8FB0FF'; return; }
        // words drawn in a picture take the colours of words
        const prop = d.prop === 'fill' && rule.selectors.every((x) => /(^|[\s>+~])t(ext|span)(?![\w-])[^\s>+~]*$/.test(x.trim())) ? 'color' : d.prop;
        const value = map.declaration(prop, d.value, clip, wide);
        if (value === null) d.remove(); else if (!same) d.value = value;
      });
      if (yellow && !copy.nodes.some((n) => n.type === 'decl' && n.prop === 'color')) copy.append({ prop: 'color', value: '#172C50' });
      if (copy.nodes.length) rule.before(copy);
    };
    const own = rule.selectors.filter((s) => !fixed.test(bare(s)));
    make(rule.selectors.filter((s) => fixed.test(bare(s))), true);
    make(own.filter((s) => WIDE.test(s.trim())), false, true);
    make(own.filter((s) => !WIDE.test(s.trim())), false);
    rule.remove();
  }
  const prune = (c: Container) => { [...(c.nodes ?? [])].forEach((n) => { if (n.type === 'atrule' && n.nodes) { prune(n); if (!n.nodes.length) n.remove(); } }); };
  prune(root);
  return root.toString().replace(/\n\s*/g, '\n').trim();
}

/** Colours written on the elements themselves (fill="…", style="color:…") in a page's parts, scripts and pictures. */
function inline(sources: string[]): string {
  const rules = new Set<string>();
  const say = (sel: string, prop: string, value: string, loud = '') => { const dark = map.declaration(prop, value); if (dark && dark.toLowerCase() !== value.toLowerCase()) rules.add(`${sel}{${prop}:${dark}${loud}}`); };
  for (const text of sources) {
    for (const [, prop, , value] of text.matchAll(/\b(fill|stroke)=(\\?["'])(#[0-9a-f]{3,6})\2/gi)) {
      // white shapes are marks on a strong colour as often as sheets of paper: they stay, and a page says so itself where one should not
      if (!/^#f{3,6}$/i.test(value)) say(`:where(${ON}) svg [${prop.toLowerCase()}="${value}" i]`, prop.toLowerCase(), value);
    }
    for (const [, prop, value] of text.matchAll(/["';\s{](color|background|border(?:-top|-bottom|-left|-right|Top|Bottom|Left|Right)?)"?: ?"?((?:[\d.]+px \w+ )?(?:#[0-9a-f]{3,6}|rgba?\([\d,.\s]+\)))(?=["';`}])/gi)) {
      const p = prop.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
      say(['^="', '*=";', '*="; '].map((o) => `${ON} [style${o}${p}:${value}" i]`).join(','), p, value, '!important');
    }
  }
  return [...rules].join('\n');
}

/** The dark stylesheets, by the name asset() finds them under. */
export async function darkSheets(): Promise<Record<string, string>> {
  const sheets: Record<string, string> = {};
  const read = (rel: string) => fs.readFileSync(path.join(ASSETS, rel), 'utf8');
  const tsx = (dir: string) => (fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.tsx')).map((f) => fs.readFileSync(path.join(dir, f), 'utf8')) : []);
  const pictures = tsx(path.join(ROOT, 'src/components/graphics'));
  const files = [
    ...fs.readdirSync(PAGES).sort().map((id) => ({ file: path.join(PAGES, id, 'plan.ts'), parts: path.join(PAGES, id), own: `css/pages/${id}/dark.css` })),
    // the plain pages: legal, page not found, pages still to come
    ...['legal', 'placeholder'].map((id) => ({ file: path.join(ROOT, `src/components/site/${id}.plan.ts`), parts: '', own: 'css/site/plain-dark.css' })),
  ].filter(({ file }) => fs.existsSync(file));
  // one file can hold more than one plan (an industry, and the overview of all industries)
  const plans = (await Promise.all(files.map(async (f) => Object.values((await import(f.file)) as Record<string, PagePlan>).map((plan) => ({ ...f, plan }))))).flat();
  for (const { plan, parts, own } of plans) {
    if (!plan.dark) continue;
    // the same order as PageShell: head, shared footer, body, theme
    const css = [...plan.head, { kind: 'css' as const, src: 'ds/rk-foot-map.css' }, ...plan.body.filter((b) => b.kind === 'css'), ...(plan.theme === 'studio' ? [{ kind: 'css' as const, src: 'ds/st-theme.css' }] : [])]
      .flatMap((it) => (it.kind === 'css' ? [{ src: it.src, media: 'media' in it ? it.media : undefined }] : []));
    const write = (list: typeof css) => list.map(({ src, media }) => { const d = darken(read(src), src); return media && d ? `@media ${media}{${d}}` : d; }).filter(Boolean).join('\n');
    // a page with a layout of its own on phones and upright tablets: there the page's other styles are not loaded, so neither are their dark ones (PageShell)
    const phone = parts !== '' && fs.existsSync(path.join(parts, 'Phone.tsx'));
    // PageShell adds these to every page without a phone layout of its own; the chapter bar's file does nothing on a page without one
    const folds = [{ src: 'ds/rk-pop.css', media: undefined }, { src: 'ds/rk-about-m.css', media: '(max-width:980px)' }, { src: 'ds/st-fold.css', media: undefined }, { src: 'ds/st-faq.css', media: undefined }, { src: 'ds/st-tel.css', media: undefined }, { src: 'ds/st-ask.css', media: undefined }, { src: 'ds/st-next.css', media: undefined }];
    const page = [
      write(phone ? [...css, { src: 'ds/st-faq.css', media: undefined }, { src: 'ds/st-tel.css', media: undefined }, { src: 'ds/st-ask.css', media: undefined }, { src: 'ds/st-next.css', media: undefined }] : [...css.filter(({ src }) => !folds.some((f) => f.src === src)), ...folds]),
      inline([...pictures, ...(parts ? tsx(parts) : []), ...[...plan.head, ...plan.body].flatMap((it) => (it.kind === 'js' ? [read(it.src)] : []))]),
      read('ds/st-dark.css'),
      fs.existsSync(path.join(ASSETS, own)) ? read(own) : '',
    ].filter(Boolean).join('\n');
    sheets[`css/dark/${plan.dark}.css`] = !phone ? page : [
      `@media (min-width:981px){${page}}`,
      `@media (max-width:980px){${[write([...css.filter(({ src }) => PHONE_KEEPS.test(src) || /rk-foot-map|st-theme/.test(src)), { src: 'ds/rk-pop.css', media: undefined }, { src: 'ds/st-phone.css', media: undefined }, { src: 'ds/st-faq.css', media: undefined }, { src: 'ds/st-tel.css', media: undefined }, { src: 'ds/st-ask.css', media: undefined }, { src: 'ds/st-next.css', media: undefined }]), read('ds/st-dark.css'), read('ds/st-phone-dark.css')].join('\n')}}`,
    ].join('\n');
  }
  return sheets;
}
