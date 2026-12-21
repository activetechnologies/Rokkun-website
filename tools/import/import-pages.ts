/**
 * One-time importer (kept so a page can be re-imported from its claude.ai artifact snapshot).
 *
 *   npx tsx tools/import/import-pages.ts <snapshot-dir> [page-id ...]
 *
 * <snapshot-dir>/<page-id>/index.html plus its ds/ and local files is the exact published artifact.
 * For each page it writes:
 *   src/content/pages/<id>.ts                     every visible word, typed, shared by desktop and mobile
 *   src/components/pages/<id>/{desktop,mobile,single}/*.tsx   one component per section
 *   src/components/pages/<id>/{Desktop,Mobile,Single}.tsx      the layout roots
 *   src/components/pages/<id>/plan.ts             ordered head and body assets (keeps the cascade and script order)
 *   src/pages/<route>.tsx                         the Next.js page
 *   assets/css|js/pages/<id>/*                    the page's own styles and behaviour scripts
 *   assets/ds/*                                   shared design-system files (variants kept side by side)
 *   src/components/graphics/*.tsx                 large SVGs, deduplicated across pages
 *
 * After import, the repository is the source of truth: edit content files and components, not snapshots.
 */
import { parse, serializeOuter, type DefaultTreeAdapterMap } from 'parse5';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { routes, legacyMap, routeById } from '../../src/config/routes';

type Node = DefaultTreeAdapterMap['node'];
type Element = DefaultTreeAdapterMap['element'];
type TextNode = DefaultTreeAdapterMap['textNode'];

const ROOT = path.resolve(import.meta.dirname, '../..');
const SNAP = path.resolve(process.argv[2] ?? '.');
const ONLY = process.argv.slice(3);
const W = (p: string, s: string | Buffer) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const sha = (s: string | Buffer) => crypto.createHash('sha256').update(s).digest('hex');
const isEl = (n: Node): n is Element => 'tagName' in n;
const isText = (n: Node): n is TextNode => n.nodeName === '#text';
const attr = (e: Element, k: string) => e.attrs.find((a) => a.name === k)?.value;
const kids = (e: Element | DefaultTreeAdapterMap['documentFragment']): Node[] =>
  e.nodeName === 'template' ? (e as DefaultTreeAdapterMap['template']).content.childNodes : (e as Element).childNodes;
const textOf = (e: Element) => kids(e).filter(isText).map((t) => t.value).join('');
const pascal = (s: string) => s.replace(/[^A-Za-z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('') || 'X';
const camel = (s: string) => { const p = pascal(s); return /^[0-9]/.test(p) ? 's' + p : p[0].toLowerCase() + p.slice(1); };

const report: Record<string, unknown> = {};
const unknownLinks = new Map<string, Set<string>>();

/* ------------------------------------------------------------------ links */
function rewriteHref(pageId: string, href: string): string {
  const m = href.match(/^([A-Za-z0-9_.-]+\.html)(#.*)?$/);
  if (!m) return href;
  const target = legacyMap[m[1]];
  if (!target) { (unknownLinks.get(m[1]) ?? unknownLinks.set(m[1], new Set()).get(m[1])!).add(pageId); return href; }
  return target === '/' && m[2] ? '/' + m[2] : target + (m[2] ?? '');
}
/** Legacy links inside page scripts (menus and cards built in JS). */
function rewriteJs(pageId: string, js: string): string {
  return js.replace(/(["'`])([A-Za-z0-9_-]+\.html)(#[A-Za-z0-9_-]*)?\1/g, (all, q, file, hash) => {
    const t = legacyMap[file];
    if (!t) { (unknownLinks.get(file) ?? unknownLinks.set(file, new Set()).get(file)!).add(pageId + ' (js)'); return all; }
    return q + (t === '/' && hash ? '/' + hash : t + (hash ?? '')) + q;
  }).replace(/(href=\\?["'])([A-Za-z0-9_-]+\.html)(#[A-Za-z0-9_-]*)?/g, (all, pre, file, hash) => {
    const t = legacyMap[file];
    return t ? pre + (t === '/' && hash ? '/' + hash : t + (hash ?? '')) : all;
  });
}

/* ------------------------------------------------------------------ assets */
interface PlanItem { kind: string; [k: string]: unknown }
const dsSeen = new Map<string, string>(); // asset path -> sha
function dsAsset(file: string, buf: Buffer): string {
  // shared design-system file; identical bytes share one path, a different version gets its own name
  const h = sha(buf).slice(0, 8);
  let rel = `ds/${file}`;
  const prev = dsSeen.get(rel);
  if (prev && prev !== h) rel = `ds/${file.replace(/(\.[a-z]+)$/, `.v-${h}$1`)}`;
  if (!dsSeen.has(rel)) {
    dsSeen.set(rel, h);
    const out = path.join(ROOT, 'assets', rel);
    let data: string | Buffer = buf;
    if (file.endsWith('.js')) data = rewriteJs('ds', buf.toString('utf8'));
    W(out, data);
  }
  return rel;
}

/* ------------------------------------------------------------------ content */
class ContentBook {
  groups = new Map<string, Map<string, string>>(); // group -> key -> text
  byText = new Map<string, string>(); // text -> "group.key"
  add(group: string, raw: string): string {
    const text = raw.replace(/\s+/g, ' ').trim();
    const hit = this.byText.get(text);
    if (hit) return hit;
    const g = this.groups.get(group) ?? this.groups.set(group, new Map()).get(group)!;
    const words = text.replace(/[’']/g, '').match(/[A-Za-z0-9]+/g) ?? ['text'];
    let base = camel(words.slice(0, 4).join(' ')).slice(0, 40) || 'text';
    if (/^[0-9]/.test(base)) base = 't' + base;
    let key = base, i = 2;
    while (g.has(key)) key = `${base}${i++}`;
    g.set(key, text);
    const ref = `${group}.${key}`;
    this.byText.set(text, ref);
    return ref;
  }
}
const worthy = (t: string) => /[A-Za-z]/.test(t) || (/[0-9]/.test(t) && !/^\s*0?\d\s*$/.test(t) && t.trim().length > 1);

/* ------------------------------------------------------------------ svg registry */
const svgDone = new Map<string, string>(); // hash -> component name
const SVG_MIN = 1500;

/* ------------------------------------------------------------------ jsx */
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const HTML_ATTR: Record<string, string> = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', minlength: 'minLength',
  colspan: 'colSpan', rowspan: 'rowSpan', crossorigin: 'crossOrigin', srcset: 'srcSet', autocomplete: 'autoComplete', autofocus: 'autoFocus',
  enterkeyhint: 'enterKeyHint', inputmode: 'inputMode', novalidate: 'noValidate', spellcheck: 'spellCheck', contenteditable: 'contentEditable',
  datetime: 'dateTime', frameborder: 'frameBorder', allowfullscreen: 'allowFullScreen', playsinline: 'playsInline', referrerpolicy: 'referrerPolicy',
  fetchpriority: 'fetchPriority', 'accept-charset': 'acceptCharset', 'http-equiv': 'httpEquiv', usemap: 'useMap', cellpadding: 'cellPadding',
  cellspacing: 'cellSpacing', charset: 'charSet', enctype: 'encType', formaction: 'formAction', hreflang: 'hrefLang', accesskey: 'accessKey',
  popovertarget: 'popoverTarget', popovertargetaction: 'popoverTargetAction', itemscope: 'itemScope', itemprop: 'itemProp', itemtype: 'itemType',
  value: 'defaultValue', checked: 'defaultChecked', nomodule: 'noModule', 'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', 'xmlns:xlink': 'xmlnsXlink',
  'xml:lang': 'xmlLang', 'xlink:title': 'xlinkTitle',
};
const BOOL = new Set(['hidden', 'disabled', 'defaultChecked', 'selected', 'readOnly', 'required', 'multiple', 'autoFocus', 'open', 'noValidate', 'inert',
  'playsInline', 'muted', 'loop', 'autoPlay', 'controls', 'defer', 'async', 'itemScope', 'allowFullScreen', 'default', 'reversed', 'noModule', 'novalidate']);
const NUMERIC = new Set(['tabIndex', 'colSpan', 'rowSpan', 'maxLength', 'minLength', 'rows', 'cols', 'size', 'span', 'start', 'aria-valuemin', 'aria-valuemax', 'aria-valuenow', 'aria-level', 'aria-colcount', 'aria-rowcount', 'aria-colindex', 'aria-rowindex', 'aria-posinset', 'aria-setsize']);
const SVG_KEEP = new Set(['viewBox', 'preserveAspectRatio']);

function styleObj(s: string): string {
  const parts: string[] = []; let cur = '', depth = 0, q = '';
  for (const ch of s) {
    if (q) { cur += ch; if (ch === q) q = ''; continue; }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === '(') depth++; if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += ch;
  }
  parts.push(cur);
  const entries = parts.map((p) => p.trim()).filter(Boolean).map((p) => {
    const i = p.indexOf(':'); const k = p.slice(0, i).trim(); const v = p.slice(i + 1).trim();
    const key = k.startsWith('--') ? k : k.toLowerCase().replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    return `${JSON.stringify(key)}: ${JSON.stringify(v)}`;
  });
  return `{{ ${entries.join(', ')} }}`;
}

interface Ctx {
  pageId: string; variant: string; group: string; book: ContentBook; inSvg: boolean; svgDepthText: boolean;
  imports: Set<string>; usesContent: { v: boolean }; assetsDir: string; partIndex: { n: number };
}

function jsxAttrs(el: Element, ctx: Ctx): string {
  const out: string[] = [];
  const svg = ctx.inSvg || el.tagName === 'svg';
  for (const a of el.attrs) {
    const name = a.name; let v = a.value;
    if (name.startsWith('on')) { if (name === 'onsubmit' && v.trim() === 'return false') { out.push('data-rk-nosubmit=""'); } continue; }
    if (name === 'href') v = rewriteHref(ctx.pageId, v);
    if ((name === 'src' || name === 'srcset' || name === 'poster') && !/^(https?:|data:|\/)/.test(v)) v = localAsset(ctx, v, name === 'srcset');
    if (name === 'style') { out.push(`style=${styleObj(v)}`); continue; }
    const extract = ['alt', 'aria-label', 'title', 'placeholder', 'aria-description', 'aria-roledescription', 'aria-valuetext'].includes(name);
    let jsxName = HTML_ATTR[name] ?? name;
    if (svg && !name.startsWith('data-') && !name.startsWith('aria-') && name.includes('-') && !HTML_ATTR[name]) jsxName = name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    if (svg && name.includes(':') && !HTML_ATTR[name]) jsxName = name.replace(/:([a-z])/g, (_, c) => c.toUpperCase());
    if (SVG_KEEP.has(name)) jsxName = name;
    if (jsxName === 'defaultValue' && !['input', 'textarea', 'select'].includes(el.tagName)) jsxName = 'value';
    if (jsxName === 'defaultChecked' && el.tagName !== 'input') jsxName = 'checked';
    if (BOOL.has(jsxName) && (v === '' || v.toLowerCase() === jsxName.toLowerCase())) { out.push(jsxName); continue; }
    if (NUMERIC.has(jsxName) && /^-?\d+(\.\d+)?$/.test(v.trim())) { out.push(`${jsxName}={${Number(v)}}`); continue; }
    if (extract && worthy(v) && !ctx.inSvg) { ctx.usesContent.v = true; out.push(`${jsxName}={c.${ctx.book.add(ctx.group, v)}}`); continue; }
    out.push(`${jsxName}=${JSON.stringify(v).replace(/^"(.*)"$/s, (m) => (m.includes('\\') ? `{${m}}` : m))}`);
  }
  return out.length ? ' ' + out.join(' ') : '';
}

const copiedLocal = new Set<string>();
function localAsset(ctx: Ctx, v: string, srcset: boolean): string {
  const fix = (u: string) => {
    const clean = u.split(/[?#]/)[0];
    const src = path.join(ctx.assetsDir, clean);
    if (!fs.existsSync(src)) return u;
    const rel = `images/pages/${ctx.pageId}/${clean}`;
    if (!copiedLocal.has(rel)) { copiedLocal.add(rel); W(path.join(ROOT, 'public', rel), fs.readFileSync(src)); }
    return '/' + rel;
  };
  return srcset ? v.split(',').map((p) => { const [u, ...d] = p.trim().split(/\s+/); return [fix(u), ...d].join(' '); }).join(', ') : fix(v);
}

const SKIP_WS = new Set(['table', 'tbody', 'thead', 'tfoot', 'tr', 'colgroup', 'select', 'svg', 'g', 'defs', 'linearGradient', 'radialGradient', 'clipPath', 'mask', 'pattern', 'symbol', 'filter', 'marker', 'head', 'html', 'datalist', 'optgroup']);

function toJsx(n: Node, ctx: Ctx, depth: number, parentTag: string): string {
  const pad = '  '.repeat(depth);
  if (isText(n)) {
    const v = n.value;
    if (!v.trim()) return SKIP_WS.has(parentTag) ? '' : '{" "}';
    if (parentTag === 'style' || parentTag === 'script') return '';
    const lead = /^\s/.test(v) ? '{" "}' : '', trail = /\s$/.test(v) ? '{" "}' : '';
    if (!ctx.inSvg && worthy(v)) { ctx.usesContent.v = true; return `${lead}{c.${ctx.book.add(ctx.group, v)}}${trail}`; }
    return `${lead}{${JSON.stringify(v.replace(/\s+/g, ' ').trim())}}${trail}`;
  }
  if (!isEl(n)) return '';
  const tag = n.tagName;
  if (tag === 'script') {
    const src = attr(n, 'src');
    if (src) return `\n${pad}<script src=${JSON.stringify(src)} />`;
    const rel = writePageJs(ctx.pageId, `inline-${ctx.variant}-${ctx.partIndex.n++}`, rewriteJs(ctx.pageId, textOf(n)));
    ctx.imports.add(`import { asset } from '@/lib/assets';`);
    return `\n${pad}<script src={asset(${JSON.stringify(rel)})}${attr(n, 'type') ? ` type=${JSON.stringify(attr(n, 'type'))}` : ''} />`;
  }
  if (tag === 'style') {
    const rel = writePageCss(ctx.pageId, `inline-${ctx.variant}-${ctx.partIndex.n++}`, textOf(n));
    ctx.imports.add(`import { asset } from '@/lib/assets';`);
    return `\n${pad}<link rel="stylesheet" href={asset(${JSON.stringify(rel)})} />`;
  }
  // big SVGs become shared graphics components
  if (tag === 'svg') {
    const html = serializeOuter(n);
    if (html.length > SVG_MIN) {
      const h = sha(html).slice(0, 8);
      let name = svgDone.get(h);
      if (!name) {
        const hint = attr(n, 'aria-label') ?? attr(n, 'id') ?? attr(n, 'class')?.split(/\s+/)[0] ?? 'Graphic';
        name = `Svg${pascal(hint).slice(0, 28)}${h}`;
        svgDone.set(h, name);
        const sub: Ctx = { ...ctx, inSvg: true, imports: new Set(), usesContent: { v: false } };
        const body = toJsxEl(n, sub, 2, true);
        W(path.join(ROOT, 'src/components/graphics', `${name}.tsx`),
          `/* Generated from an imported page: a graphic shared by every page that shows it. */\nexport default function ${name}() {\n  return (${body}\n  );\n}\n`);
      }
      ctx.imports.add(`import ${name} from '@/components/graphics/${name}';`);
      return `\n${pad}<${name} />`;
    }
  }
  return toJsxEl(n, ctx, depth, false);
}

function toJsxEl(n: Element, ctx: Ctx, depth: number, forceSvg: boolean): string {
  const pad = '  '.repeat(depth);
  const tag = n.tagName;
  const svg = forceSvg || ctx.inSvg || tag === 'svg';
  const sub: Ctx = { ...ctx, inSvg: svg };
  const a = jsxAttrs(n, sub);
  if (VOID.has(tag)) return `\n${pad}<${tag}${a} />`;
  if (tag === 'textarea') return `\n${pad}<textarea${a} defaultValue=${JSON.stringify(textOf(n))} />`;
  const inner = kids(n).map((k) => toJsx(k, sub, depth + 1, tag)).join('');
  if (!inner) return `\n${pad}<${tag}${a} />`;
  return `\n${pad}<${tag}${a}>${inner}\n${pad}</${tag}>`;
}

/* ------------------------------------------------------------------ page files */
const pageCounters = new Map<string, number>();
function nextName(pageId: string, name: string) {
  const n = (pageCounters.get(pageId) ?? 0) + 1; pageCounters.set(pageId, n);
  return `${String(n).padStart(2, '0')}-${name.replace(/[^A-Za-z0-9-]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'part'}`;
}
function writePageCss(pageId: string, name: string, css: string) {
  const rel = `css/pages/${pageId}/${nextName(pageId, name)}.css`;
  W(path.join(ROOT, 'assets', rel), css.trim() + '\n');
  return rel;
}
/**
 * Small, named fixes to approved page scripts, needed because the site replaces a part those scripts expected.
 * Each one must leave the approved behaviour unchanged.
 */
const OLD_HEADER_START = "$('#pnav').innerHTML=NAV.map(";
const OLD_HEADER_END = "addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open'))setMenu(false)});";
/** Wraps a pre-v2 header and menu block (pages 4 and 5) so it only runs when that header exists. */
function guardOldHeader(js: string) {
  const a = js.indexOf(OLD_HEADER_START), b = js.indexOf(OLD_HEADER_END);
  if (a < 0 || b < a) return js;
  const end = b + OLD_HEADER_END.length;
  return js.slice(0, a) + "if($('#hdr')&&$('#menu')){/* pre-v2 header retired: the site header replaces it */\n" + js.slice(a, end) + '\n}' + js.slice(end);
}
const SCRIPT_PATCHES: { page: string; find: string; replace: string; why: string }[] = [
  { page: 'home', find: "var n=document.querySelector('header.nav');function f(){", replace: "var n=document.querySelector('header.nav');if(!n)return;function f(){", why: 'the pre-v2 home header is retired; the site header replaces it' },
];
function writePageJs(pageId: string, name: string, js: string) {
  for (const p of SCRIPT_PATCHES) if (p.page === pageId && js.includes(p.find)) js = js.replace(p.find, p.replace);
  js = guardOldHeader(js);
  const rel = `js/pages/${pageId}/${nextName(pageId, name)}.js`;
  W(path.join(ROOT, 'assets', rel), js.trim() + '\n');
  return rel;
}

const RETIRED = (e: Element) => {
  const id = attr(e, 'id') ?? '', cls = attr(e, 'class') ?? '';
  // #hdr and #menu stay: on stage pages 4 and 5 the approved page still shows the sticky section strip (#pnav) from them.
  return ['rk-mega', 'rk-sheet', 'mm'].includes(id) || /\brk-cur\b/.test(cls)
    || (e.tagName === 'header' && id !== 'rk-hd' && /\bnav\b/.test(cls)); // pre-v2 home header and its phone menu
};

/** A site footer placed inside <main> (the home page) moves to just after <main>, where the standard footer goes. */
function liftFooterOutOfMain(body: Element) {
  const main = kids(body).filter(isEl).find((e) => e.tagName === 'main');
  if (!main) return;
  const f = kids(main).filter(isEl).find((e) => e.tagName === 'footer');
  if (!f) return;
  main.childNodes.splice(main.childNodes.indexOf(f), 1);
  body.childNodes.splice(body.childNodes.indexOf(main) + 1, 0, f);
  (f as unknown as { parentNode: Element }).parentNode = body;
};

function sectionName(e: Element, i: number, used: Set<string>) {
  const id = attr(e, 'id'); const cls = (attr(e, 'class') ?? '').split(/\s+/).filter(Boolean);
  let n = pascal(id ?? cls.find((c) => c.length > 2) ?? `${e.tagName}${i}`);
  if (/^[0-9]/.test(n)) n = 'S' + n;
  let k = n, j = 2; while (used.has(k)) k = `${n}${j++}`; used.add(k);
  return k;
}

function emitVariant(pageId: string, variant: 'desktop' | 'mobile' | 'single', nodes: Node[], book: ContentBook, assetsDir: string, partIndex: { n: number }) {
  // split into section components; a <main> wrapper is opened up one level
  const dir = path.join(ROOT, 'src/components/pages', pageId, variant);
  const used = new Set<string>();
  const rootImports = new Set<string>();
  const parts: string[][] = [[]]; // for single pages: content parts separated by body-level scripts
  const emitSection = (el: Element, i: number) => {
    const name = sectionName(el, i, used);
    const group = camel(attr(el, 'id') ?? name);
    const ctx: Ctx = { pageId, variant, group, book, inSvg: false, svgDepthText: false, imports: new Set(), usesContent: { v: false }, assetsDir, partIndex };
    const body = toJsx(el, ctx, 2, 'body');
    const imp = [...ctx.imports];
    if (ctx.usesContent.v) imp.unshift(`import { content } from '@/content/pages/${pageId}';`);
    W(path.join(dir, `${name}.tsx`), `/* ${pageId} · ${variant} · section "${attr(el, 'id') ?? name}". Words live in src/content/pages/${pageId}.ts. */\n${imp.join('\n')}${imp.length ? '\n' : ''}${ctx.usesContent.v ? '\nconst c = content.sections;\n' : ''}\nexport default function ${name}() {\n  return (${body}\n  );\n}\n`);
    rootImports.add(`import ${name} from './${variant}/${name}';`);
    return `<${name} />`;
  };
  nodes.forEach((n, i) => {
    if (isEl(n) && n.tagName === 'main' && kids(n).filter(isEl).length > 1) {
      const inner = kids(n).filter(isEl).map((k, j) => emitSection(k, j));
      const ctx: Ctx = { pageId, variant, group: 'main', book, inSvg: false, svgDepthText: false, imports: new Set(), usesContent: { v: false }, assetsDir, partIndex };
      parts[parts.length - 1].push(`<main${jsxAttrs(n, ctx)}>\n      ${inner.join('\n      ')}\n    </main>`);
    } else if (isEl(n)) parts[parts.length - 1].push(emitSection(n, i));
    else if ((n.nodeName as string) === '#part-break') parts.push([]);
  });
  const Root = pascal(variant);
  const partFns = parts.map((p, k) => `export function ${Root}Part${k}() {\n  return (\n    <>\n      ${p.join('\n      ')}\n    </>\n  );\n}`).join('\n\n');
  W(path.join(ROOT, 'src/components/pages', pageId, `${Root}.tsx`),
    `/* ${pageId}: the ${variant} layout. Section order is the page order. */\n${[...rootImports].join('\n')}\n\n${partFns}\n\nexport const parts = [${parts.map((_, k) => `${Root}Part${k}`).join(', ')}];\n`);
  return parts.length;
}

/* ------------------------------------------------------------------ main */
function importPage(pageId: string) {
  const route = routeById(pageId);
  const dir = path.join(SNAP, pageId);
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const doc = parse(html);
  const htmlEl = doc.childNodes.find(isEl)!;
  const head = kids(htmlEl).filter(isEl).find((e) => e.tagName === 'head')!;
  const body = kids(htmlEl).filter(isEl).find((e) => e.tagName === 'body')!;
  fs.rmSync(path.join(ROOT, 'src/components/pages', pageId), { recursive: true, force: true });
  fs.rmSync(path.join(ROOT, 'assets/css/pages', pageId), { recursive: true, force: true });
  fs.rmSync(path.join(ROOT, 'assets/js/pages', pageId), { recursive: true, force: true });
  pageCounters.set(pageId, 0);

  const book = new ContentBook();
  const meta = { title: '', description: '' };
  const headPlan: PlanItem[] = [];
  const cssLink = (e: Element): PlanItem | null => {
    const href = attr(e, 'href') ?? '';
    const media = attr(e, 'media'); const id = attr(e, 'id');
    if (/^https?:/.test(href)) return { kind: 'ext-css', href, ...(media ? { media } : {}) };
    if (href.startsWith('ds/')) return { kind: 'css', src: dsAsset(href.slice(3), fs.readFileSync(path.join(dir, href))), ...(media ? { media } : {}), ...(id ? { id } : {}) };
    // page-local stylesheet (About kit pages)
    const css = fs.readFileSync(path.join(dir, href), 'utf8');
    return { kind: 'css', src: writePageCss(pageId, path.basename(href, '.css'), css), ...(media ? { media } : {}), ...(id ? { id } : {}) };
  };
  const jsItem = (e: Element, where: string): PlanItem => {
    const src = attr(e, 'src'); const type = attr(e, 'type'); const id = attr(e, 'id');
    const gate = type === 'text/rk-d' ? 'd' : type === 'text/rk-m' ? 'm' : undefined;
    let rel: string;
    if (src?.startsWith('ds/')) rel = dsAsset(src.slice(3), fs.readFileSync(path.join(dir, src)));
    else if (src && !/^https?:/.test(src)) rel = writePageJs(pageId, path.basename(src, '.js'), rewriteJs(pageId, fs.readFileSync(path.join(dir, src), 'utf8')));
    else if (src) return { kind: 'ext-js', src };
    else rel = writePageJs(pageId, id ?? `${where}-script`, rewriteJs(pageId, textOf(e)));
    return { kind: 'js', src: rel, ...(gate ? { gate } : {}), ...(id ? { id } : {}) };
  };

  for (const e of kids(head).filter(isEl)) {
    if (e.tagName === 'title') meta.title = textOf(e).trim();
    else if (e.tagName === 'meta' && attr(e, 'name') === 'description') meta.description = attr(e, 'content') ?? '';
    else if (e.tagName === 'meta') continue; // charset, viewport, theme-color, preview-only tags: set once in the shell
    else if (e.tagName === 'link' && attr(e, 'rel') === 'stylesheet') { const it = cssLink(e); if (it) headPlan.push(it); }
    else if (e.tagName === 'link' && attr(e, 'rel') === 'preconnect') headPlan.push({ kind: 'preconnect', href: attr(e, 'href'), ...(e.attrs.some((a) => a.name === 'crossorigin') ? { crossOrigin: true } : {}) });
    else if (e.tagName === 'style') headPlan.push({ kind: 'css', src: writePageCss(pageId, attr(e, 'id') ?? 'head', textOf(e)), ...(attr(e, 'media') ? { media: attr(e, 'media') } : {}) });
    else if (e.tagName === 'script') headPlan.push(jsItem(e, 'head'));
  }

  const bodyPlan: PlanItem[] = [];
  const partIndex = { n: 0 };
  const singleNodes: Node[] = [];
  let singleStarted = false;
  let layouts = 0;
  liftFooterOutOfMain(body);
  const bodyKids = kids(body);
  for (let i = 0; i < bodyKids.length; i++) {
    const e = bodyKids[i];
    if (!isEl(e)) continue;
    if (RETIRED(e)) continue;
    const id = attr(e, 'id');
    if (e.tagName === 'header' && id === 'rk-hd') { bodyPlan.push({ kind: 'header', fixed: /\brk-fixed\b/.test(attr(e, 'class') ?? '') }); continue; }
    if (e.tagName === 'template' && (id === 'rk-vd' || id === 'rk-vm')) {
      const v = id === 'rk-vd' ? 'desktop' : 'mobile';
      emitVariant(pageId, v, kids(e), book, dir, partIndex); layouts++;
      bodyPlan.push({ kind: 'layout', variant: v }); continue;
    }
    if (e.tagName === 'script' && id === 'rk-view') { bodyPlan.push({ kind: 'loader' }); continue; }
    if (e.tagName === 'script' && !attr(e, 'src') && textOf(e).trim() === 'RKV.run()') { bodyPlan.push({ kind: 'run' }); continue; }
    if (e.tagName === 'footer') { bodyPlan.push({ kind: 'footer' }); continue; }
    if (e.tagName === 'script') { bodyPlan.push(jsItem(e, 'body')); if (singleStarted) singleNodes.push({ nodeName: '#part-break' } as unknown as Node); continue; }
    if (e.tagName === 'style') { bodyPlan.push({ kind: 'css', src: writePageCss(pageId, id ?? 'body', textOf(e)) }); continue; }
    if (e.tagName === 'link' && attr(e, 'rel') === 'stylesheet') { const it = cssLink(e); if (it) bodyPlan.push(it); continue; }
    // page content outside templates (single-layout pages)
    if (!singleStarted || bodyPlan[bodyPlan.length - 1]?.kind !== 'content') {
      const part = singleNodes.filter((n) => (n.nodeName as string) === '#part-break').length;
      if (!bodyPlan.some((p) => p.kind === 'content' && p.part === part)) bodyPlan.push({ kind: 'content', part });
    }
    singleStarted = true; singleNodes.push(e);
  }
  // drop trailing part breaks and renumber
  while (singleNodes.length && (singleNodes[singleNodes.length - 1].nodeName as string) === '#part-break') singleNodes.pop();
  const nParts = singleNodes.length ? emitVariant(pageId, 'single', singleNodes, book, dir, partIndex) : 0;
  for (const p of bodyPlan) if (p.kind === 'content' && (p.part as number) >= nParts) p.part = nParts - 1;
  const seen = new Set<number>();
  const plan = { head: headPlan, body: bodyPlan.filter((p) => { if (p.kind !== 'content') return true; if (seen.has(p.part as number)) return false; seen.add(p.part as number); return true; }) };

  // content file
  const groups = [...book.groups].map(([g, m]) => `    ${g}: {\n${[...m].map(([k, v]) => `      ${k}: ${JSON.stringify(v)},`).join('\n')}\n    },`).join('\n');
  W(path.join(ROOT, 'src/content/pages', `${pageId}.ts`),
    `/**\n * ${route.title}: every word on the page, for desktop and for phone and tablet.\n * Both layouts read from here, so a change here shows on every screen size.\n * Imported from the published claude.ai artifact ${route.sourceArtifact ?? ''}.\n */\nimport type { PageContent } from '@/content/types';\n\nexport const content = {\n  meta: {\n    title: ${JSON.stringify(meta.title)},\n    description: ${JSON.stringify(meta.description)},\n  },\n  sections: {\n${groups}\n  },\n} as const satisfies PageContent;\n`);

  // plan
  W(path.join(ROOT, 'src/components/pages', pageId, 'plan.ts'),
    `/* ${pageId}: head and body assets in their original order (keeps the CSS cascade and script order). Generated by the importer. */\nimport type { PagePlan } from '@/components/site/plan-types';\n\nexport const plan: PagePlan = ${JSON.stringify(plan, null, 2)};\n`);

  // next page
  const pageFile = route.path === '/' ? 'index' : route.path.slice(1);
  const hasD = fs.existsSync(path.join(ROOT, 'src/components/pages', pageId, 'Desktop.tsx'));
  const hasM = fs.existsSync(path.join(ROOT, 'src/components/pages', pageId, 'Mobile.tsx'));
  const hasS = fs.existsSync(path.join(ROOT, 'src/components/pages', pageId, 'Single.tsx'));
  W(path.join(ROOT, 'src/pages', `${pageFile}.tsx`),
    `import PageShell from '@/components/site/PageShell';\nimport { content } from '@/content/pages/${pageId}';\nimport { plan } from '@/components/pages/${pageId}/plan';\n${hasD ? `import { parts as desktop } from '@/components/pages/${pageId}/Desktop';\n` : ''}${hasM ? `import { parts as mobile } from '@/components/pages/${pageId}/Mobile';\n` : ''}${hasS ? `import { parts as single } from '@/components/pages/${pageId}/Single';\n` : ''}\n/* Static HTML only: the page's behaviour comes from its own scripts in the plan, not from React in the browser. */\nexport const config = { unstable_runtimeJS: false };\n\nexport default function Page() {\n  return <PageShell routeId="${pageId}" meta={content.meta} plan={plan}${hasD ? ' desktop={desktop}' : ''}${hasM ? ' mobile={mobile}' : ''}${hasS ? ' single={single}' : ''} />;\n}\n`);

  report[pageId] = { strings: [...book.groups.values()].reduce((a, m) => a + m.size, 0), groups: book.groups.size, layouts, parts: nParts, head: headPlan.length, body: plan.body.length };
}

/** Converts an HTML fragment (for shared site parts such as the footer) to JSX. Big SVGs become graphics components. */
export function fragmentToJsx(html: string, pageId = 'site') {
  const frag = parse(`<!doctype html><html><body>${html}</body></html>`);
  const body = kids(kids(frag.childNodes.find(isEl)!).filter(isEl).find((e) => e.tagName === 'body')!);
  const book = new ContentBook();
  const ctx: Ctx = { pageId, variant: 'site', group: 'site', book, inSvg: false, svgDepthText: false, imports: new Set(), usesContent: { v: false }, assetsDir: '.', partIndex: { n: 0 } };
  const jsx = body.map((n) => toJsx(n, ctx, 2, 'body')).join('');
  return { jsx, imports: [...ctx.imports], strings: book.groups.get('site') ?? new Map<string, string>() };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const ids = ONLY.length ? ONLY : routes.filter((r) => r.status === 'live').map((r) => r.id);
  for (const id of ids) { process.stdout.write(id + ' '); importPage(id); }
  console.log('\n' + JSON.stringify(report, null, 1));
  console.log('unknown legacy links:', JSON.stringify(Object.fromEntries([...unknownLinks].map(([k, v]) => [k, [...v]]))));
  W(path.join(ROOT, 'tools/import/last-import.json'), JSON.stringify({ at: new Date().toISOString(), report, ds: Object.fromEntries(dsSeen) }, null, 1));
}
