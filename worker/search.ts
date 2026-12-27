/**
 * Finds the sections of our own pages that a visitor's words are about. The index comes from tools/build/search-index.ts and is read from the site's own files.
 * No service and no AI: it answers while someone types.
 */
export interface SearchIndex {
  /** Route ids. */
  pages: string[];
  /** Page, place in that page's file, the id of the section on the page ('' for the page itself), heading, number of words. */
  parts: [page: number, part: number, at: string, head: string, size: number][];
  /** Word to part, count, part, count … */
  words: Record<string, number[]>;
}
export interface Found { page: string; at: string; head: string; score: number; /** How many of the visitor's words it has, 0 to 1. */ share: number; n: number; part: number }

const STOP = new Set('a an and are as at be been but by can could did do does for from get had has have how i if in into is it its just like me my need of on or our please should so some tell than that the their them there these they this to too us want was we were what when where which who why will with would you your about any am much many'.split(' '));
/** What people type and the word we use for it. */
const SAME: Record<string, string> = {
  price: 'cost', pric: 'cost', charge: 'cost', fee: 'cost', budget: 'cost', quote: 'cost', rate: 'cost', expensive: 'cost', cheap: 'cost',
  bot: 'chatbot', dubai: 'uae', emirat: 'uae', dhabi: 'uae', sydney: 'australia', melbourne: 'australia', brisbane: 'australia', australian: 'australia',
  britain: 'uk', british: 'uk', england: 'uk', america: 'us', american: 'us', usa: 'us',
  duration: 'long', week: 'long', month: 'long', timeline: 'long', quick: 'long', fast: 'long',
  developer: 'engineer', programmer: 'engineer', coder: 'engineer', dev: 'engineer', staff: 'team',
  breakdown: 'downtime', stop: 'downtime', stopping: 'downtime', finetun: 'tun', llm: 'model', gpt: 'model', chatgpt: 'model',
  resum: 'cv', safe: 'secur', safety: 'secur', office: 'offic', located: 'offic', location: 'offic',
};
/** A light stem: agents and agent, pricing and price, are one word. */
const stem = (w: string) => {
  let s = w.length > 4 ? w.replace(/ies$/, 'y').replace(/(?:ing|ed)$/, '') : w;
  if (s.length < 3) s = w;
  s = s.length > 3 ? s.replace(/([^su])s$/, '$1') : s;
  s = s.length > 4 ? s.replace(/e$/, '') : s;
  return SAME[w] ?? SAME[s] ?? SAME[`${s}e`] ?? s;
};
export const words = (text: string) => (text.toLowerCase().normalize('NFKC').match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).filter((w) => !STOP.has(w) && (w.length > 1 || /\d/.test(w))).map(stem);

/** Long texts that touch every subject. */
const LEGAL = /^(privacy|terms)$/;
const K = 1.2, B = 0.5;
/** The parts that fit best, best first. `typing`: the last word counts as a beginning, because it may still be typed. */
export function search(index: SearchIndex, text: string, typing = false): Found[] {
  const asked = [...new Set(words(text))], total = index.parts.length, mean = index.parts.reduce((n, p) => n + p[4], 0) / total;
  const score = new Map<number, number>(), hit = new Map<number, number>();
  asked.forEach((w, i) => {
    let lists = Object.hasOwn(index.words, w) ? [index.words[w]] : [];
    if (!lists.length && typing && i === asked.length - 1 && w.length > 2) lists = Object.keys(index.words).filter((x) => x.startsWith(w)).slice(0, 12).map((x) => index.words[x]);
    const seen = new Set<number>();
    for (const l of lists) {
      const idf = Math.log(1 + (total - l.length / 2 + 0.5) / (l.length / 2 + 0.5));
      for (let j = 0; j < l.length; j += 2) {
        const p = l[j], c = l[j + 1];
        score.set(p, (score.get(p) ?? 0) + idf * (c * (K + 1)) / (c + K * (1 - B + B * index.parts[p][4] / mean)));
        if (!seen.has(p)) { seen.add(p); hit.set(p, (hit.get(p) ?? 0) + 1); }
      }
    }
  });
  return [...score].map(([i, s]) => {
    const [n, part, at, head] = index.parts[i];
    const share = (hit.get(i) ?? 0) / (asked.length || 1);
    // a section with all the words, and a page whose name has them all, stand above one that repeats a single word
    return { page: index.pages[n], at, head, n, part, share, score: s * (0.4 + 0.6 * share) * (LEGAL.test(index.pages[n]) && !/privacy|policy|terms|cookie/i.test(text) ? 0.5 : 1) * (!at && share === 1 ? 1.5 : 1) };
  }).sort((a, b) => b.score - a.score);
}

/** The beginning of a page. */
export function firstOf(index: SearchIndex, id: string): Found | undefined {
  const n = index.pages.indexOf(id), p = n < 0 ? undefined : index.parts.find((x) => x[0] === n);
  return p && { page: id, at: p[2], head: p[3], n, part: p[1], share: 0, score: 0 };
}

let kept: Promise<SearchIndex> | undefined;
type Assets = { fetch(request: Request): Promise<Response> };
const file = async <X>(assets: Assets, name: string): Promise<X> => {
  const r = await assets.fetch(new Request(`https://site/_search/${name}.json`));
  if (!r.ok) throw new Error(`_search/${name}.json: ${r.status}`);
  return r.json() as Promise<X>;
};
export const openIndex = (assets: Assets) => (kept ??= file<SearchIndex>(assets, 'index').catch((e) => { kept = undefined; throw e; }));
/** The words of the parts found, in the same order. */
export async function textsOf(assets: Assets, found: Found[]): Promise<string[]> {
  const pages = new Map([...new Set(found.map((f) => f.n))].map((n) => [n, file<string[]>(assets, String(n))]));
  return Promise.all(found.map(async (f) => (await pages.get(f.n)!)[f.part]));
}
