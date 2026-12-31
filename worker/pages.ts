/**
 * Which of our pages fit what a visitor typed: from our own search (search.ts) and our own list of needs (content/site/find-page.ts). No AI, so it answers while
 * someone types. guide.ts adds Claude's reading of the question.
 */
import { cases } from '../src/content/pages/case-studies';
import { find, solutions } from '../src/content/site/find-page';
import { industries, industryRoute } from '../src/content/site/industries';
import { kindOf } from '../src/config/page-kind';
import { routeById } from '../src/config/routes';
import type { Env } from './deskmate';
import { currencyFor, localGuide, type Currency } from './prices';
import { openIndex, search, words, type Found } from './search';

/** Whether one of these words stands in the text, as a word of its own. */
export const has = (words: string, text: string) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${words})(?![\\p{L}\\p{N}])`, 'iu').test(text);
export const COST = 'costs?|prices?|pricing|priced|charges?|fees?|rates?|budget|quotes?|how much|expensive|cheap';
/** A question wants the place that answers it. Anything else names a topic, and our own list knows its pages best. */
export const QUESTION = /\?\s*$|^\s*(how|what|which|who|whom|where|when|why|can|could|do|does|did|is|are|will|would|should|have|has)\b|\b(costs?|prices?|difference|versus|vs)\b/i;
/** Service pages first, then the industry, the company, and what there is to read. */
const RANK = ['enterprise', 'twins', 'software', 'startups', 'industries', 'about', 'insights'];
const rank = (id: string) => (id.startsWith('case-') && id !== 'case-studies' ? 9 : RANK.indexOf(routeById(id).group));

const industryPages = (name: unknown) => {
  const i = industries.find((x) => x.name === name), story = i && cases.find((c) => c.route && (c.sectors as string[]).includes(i.id));
  return i ? { page: industryRoute(i.id) as string, solutions: solutions[i.id], project: story ? [story.route!] : [] } : null;
};
/** The pages that our own list names, best first: from what Claude picked, else from the visitor's words. */
export function listed(text: string, picked?: { need?: unknown; industry?: unknown; job?: boolean; /** The pages Claude took its answer from. */ from: string[] }): string[] {
  const hits = find.filter((f) => has(f.match, text)), clear = hits.find((f) => !f.wide), named = industries.find((i) => has(`${i.name}|${i.match}`, text))?.name;
  const trade = industryPages(picked?.industry || named);
  let chosen = picked?.job ? find.find((f) => f.ids[0] === 'careers') : find.find((f) => f.need === picked?.need);
  // Claude names the need less well than it finds the answer: what neither the words, nor the industry, nor its own sources bear out is dropped
  if (chosen && !picked!.job && !hits.includes(chosen) && (clear || trade) && !chosen.ids.some((id) => picked!.from.includes(id) || trade?.solutions.includes(id))) chosen = undefined;
  // In a few words that name one of our subjects ("RAG or fine tuning") there is nothing to interpret, so they go before Claude's reading.
  const about = chosen && clear && words(text).length <= 4 && !(chosen.wide && trade) ? clear : chosen ?? hits[0];
  if (trade && (!about || about.wide || (named && !clear))) return [trade.page, ...trade.solutions, ...trade.project]; // the industry is all they named: its page, what we build for it, a project
  // the words may add the first page of another thing they name; a wide word ("AI", "software") must not crowd a clear answer
  const lead = about?.ids ?? [], more = chosen ? hits.slice(0, 1).flatMap((f) => f.ids) : hits.slice(1, 2).map((f) => f.ids[0]);
  return [...new Set([lead[0], ...[...lead.slice(1), ...more, ...(trade ? [trade.page, ...trade.project] : [])].sort((a, b) => rank(a) - rank(b))])].filter(Boolean);
}

/** The marker says what kind of page it is, so the name does not say it again. */
const nameOf = (id: string) => routeById(id).title.replace(/^Case study: (.)/, (_, c: string) => c.toUpperCase());
const cardOf = (id: string, at = '') => ({ path: routeById(id).path + (at && at !== 'top' ? `#${at}` : ''), title: nameOf(id), kind: kindOf(id) });
export const cards = (list: { id: string; at?: string }[], most: number) => list.filter((x, i) => list.findIndex((y) => y.id === x.id) === i).slice(0, most).map((x) => cardOf(x.id, x.at));

/** The best section of each page, best page first. A page on our own list needs less to come up; the first on it, least. */
function best(text: string, found: Found[], list: string[]) {
  const enough = words(text).length > 2 ? 0.5 : 1; // "pizza recipes" is not about the recipes of a factory
  const seen = new Map<string, { id: string; at: string; score: number }>();
  for (const f of found) if (!seen.has(f.page) && (f.share >= enough && f.score > 4 || list.includes(f.page))) seen.set(f.page, { id: f.page, at: f.at, score: f.score });
  list.forEach((id, i) => { const x = seen.get(id) ?? { id, at: '', score: 0 }; x.score += i ? 3 : 7; seen.set(id, x); });
  return [...seen.values()].sort((a, b) => b.score - a.score);
}

/** The cost guide, with its prices in rupees. Where a guide has the prices of the visitor's own market, it stays out. */
const COSTS = 'guide-ai-implementation-cost-india';
export const fitsMarket = (id: string, local?: string) => !local || id !== COSTS;
/** Pages for one market. Elsewhere the general page goes first, and they come up only when nothing else says it as well. */
const MARKET: Record<string, Currency> = {
  'ai-transformation-india': 'INR', 'digital-twin-india': 'INR', [COSTS]: 'INR', 'guide-digital-twin-uk-manufacturers': 'GBP', 'guide-ai-consultancy-uk': 'GBP', 'guide-ai-companies-bangalore': 'INR', 'guide-ai-consulting-australia': 'AUD', 'guide-ai-consulting-uae-saudi-arabia-oman': 'AED',
};
/** What a visitor in this country should be shown when they ask for a price. */
function market(text: string, country: string) {
  const currency = currencyFor(text, country), local = has(COST, text) && !has('twins?', text) ? localGuide[currency] : undefined;
  return { currency, local };
}
/** One agent for a recruitment agency has a price of its own, £300 a month. Nobody else may take it for theirs, so its pages answer a question about price only when it names that business. */
const otherTrade = (page: string, text: string) => /recruitment/.test(page) && has(COST, text) && !has('recruit\\p{L}*|staffing|hir(?:e|es|ing)|agency|agencies|candidates?|cvs?', text);
/** What our own search and our own list say about these words, and the currency of the prices. */
export async function look(text: string, env: Env, country: string, typing: boolean) {
  const { local, currency } = market(text, country), list = listed(text);
  // "How much is one AI agent?" asks for a price without the word that our price sections have
  const asks = has('how much|expensive|cheap', text) && !has('costs?|prices?|pricing', text) ? `${text} cost` : text;
  let found: Found[] = [];
  try { found = search(await openIndex(env.ASSETS), local ? `${asks} ${routeById(local).title}` : asks, typing); } catch (e) { console.error('search index', (e as Error).message); }
  // a page for another market counts for less, but the cost guide keeps its place when the question is about price
  const weight = (id: string) => (MARKET[id] && MARKET[id] !== currency && !(id === COSTS && has(COST, text)) ? 0.6 : 1);
  found = found.map((f) => ({ ...f, score: f.score * weight(f.page) })).sort((a, b) => b.score - a.score).filter((f) => !otherTrade(f.page, text) && fitsMarket(f.page, local));
  return { found, currency, local, list: [...(local ? [local] : []), ...list].filter((id) => fitsMarket(id, local)) };
}

/** The pages for these words, without the AI. */
export function pagesOf(text: string, { found, list }: { found: Found[]; list: string[] }) {
  if (list.length && !QUESTION.test(text)) return cards([...list.map((id) => ({ id })), ...best(text, found, []).slice(0, 2)], 4);
  return cards(best(text, found, list), list.length || QUESTION.test(text) ? 3 : 4);
}
/** The same while someone types (POST /api/find). */
export const pagesFor = async (text: string, env: Env, country: string) => pagesOf(text, await look(text, env, country, true));
