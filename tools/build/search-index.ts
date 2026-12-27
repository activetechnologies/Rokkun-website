/**
 * The index behind "Ask our AI anything" (worker/search.ts), made after the build from the finished pages, so it always says what the site says.
 *   out/_search/index.json   the pages, the sections and which word stands in which section
 *   out/_search/<n>.json     the words of page n, section by section, for Claude to answer from
 * A long section is cut into parts of about 1,200 characters; every question of an FAQ is a part of its own.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parse, type DefaultTreeAdapterTypes as T } from 'parse5';
import { routes } from '../../src/config/routes';
import { words, type SearchIndex } from '../../worker/search';

const PART = 1200;
/** Not worth an answer: the closing form, the way on, and pages without words of their own. */
const SKIP_SECTION = /^(contact|enquiry|next|sources|rk-form)$/;
const SKIP_TAG = new Set(['script', 'style', 'svg', 'template', 'form', 'noscript', 'canvas']);
const BLOCK = /^(p|div|li|ul|ol|h[1-6]|section|tr|table|dt|dd|dl|article|header|figure|figcaption|button|td|th)$/;

const attr = (n: T.Element, name: string) => n.attrs.find((a) => a.name === name)?.value;
const isEl = (n: T.Node): n is T.Element => 'tagName' in n;
const has = (n: T.Element, cls: string) => (attr(n, 'class') ?? '').split(/\s+/).includes(cls);
function* all(n: T.Node): Generator<T.Element> {
  if (isEl(n)) { if (SKIP_TAG.has(n.tagName)) return; yield n; }
  if ('childNodes' in n) for (const c of n.childNodes) yield* all(c);
}
const raw = (n: T.Node): string => {
  if (n.nodeName === '#text') return (n as T.TextNode).value;
  if (!('childNodes' in n)) return '';
  if (isEl(n) && (SKIP_TAG.has(n.tagName) || attr(n, 'aria-hidden') === 'true')) return '';
  if (isEl(n) && has(n, 'gd-src')) return ' '; // the number of a source: "A$300,000" and its 1 are not A$300,0001
  const t = n.childNodes.map(raw).join('');
  return isEl(n) && BLOCK.test(n.tagName) ? `\n${t}\n` : t;
};
const text = (n: T.Node) => raw(n).split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter((l) => l.length > 1 && !/^\d+$/.test(l)).join('\n');
const heading = (n: T.Element) => { for (const e of all(n)) if (/^h[123]$/.test(e.tagName)) return text(e).replace(/\n/g, ' '); return ''; };
/** At the end of a line, never in the middle of a price. */
function cut(t: string): string[] {
  const out: string[] = []; let now = '';
  for (const l of t.split('\n')) { if (now && now.length + l.length > PART) { out.push(now); now = ''; } now += (now ? '\n' : '') + l; }
  return now ? [...out, now] : out;
}

export function searchIndex(out: string): SearchIndex {
  const index: SearchIndex = { pages: [], parts: [], words: {} }, dir = path.join(out, '_search');
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  for (const r of routes) {
    const file = path.join(out, r.path === '/' ? 'index.html' : `${r.path}.html`);
    if (r.status !== 'live' || !fs.existsSync(file)) continue;
    const every = [...all(parse(fs.readFileSync(file, 'utf8')))], main = every.find((e) => e.tagName === 'main');
    if (!main) continue;
    const n = index.pages.length, texts: string[] = [];
    index.pages.push(r.id);
    const add = (at: string, head: string, t: string) => cut(t).forEach((part) => {
      const i = index.parts.length, count = new Map<string, number>();
      // the heading counts three times, the page's name twice: they say what a section is about
      for (const w of [...words(part), ...words(`${head} ${head} ${head}`), ...words(`${r.title} ${r.title}`)]) count.set(w, (count.get(w) ?? 0) + 1);
      let size = 0;
      for (const [w, c] of count) { (index.words[w] ??= []).push(i, c); size += c; }
      index.parts.push([n, texts.length, at, head, size]);
      texts.push(part);
    });
    add('', r.title, r.summary);
    for (const s of all(main)) {
      const id = attr(s, 'id') ?? '';
      if (s.tagName !== 'section' || !id || SKIP_SECTION.test(id)) continue;
      const items = [...all(s)].filter((e) => has(e, 'faq-i'));
      if (items.length) for (const q of items) { const [head, ...rest] = text(q).split('\n'); add(attr(q, 'id') ?? id, head, rest.join('\n')); }
      else add(id, heading(s), text(s));
    }
    // the use cases of an industry page stand in the pop-up behind the page, and the address of each one opens it there
    for (const s of every) if (s.tagName === 'article' && has(s, 'cs')) add(attr(s, 'id') ?? '', `${attr(s, 'data-name')}: ${heading(s)}`, text(s));
    fs.writeFileSync(path.join(dir, `${n}.json`), JSON.stringify(texts));
  }
  fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(index));
  return index;
}

if (process.argv[1]?.endsWith('search-index.ts')) {
  const out = path.resolve(import.meta.dirname, '../../out'), x = searchIndex(out);
  console.log(`search: ${x.pages.length} pages, ${x.parts.length} sections, ${Object.keys(x.words).length} words, ${Math.round(fs.statSync(path.join(out, '_search/index.json')).size / 1024)} KB`);
}
