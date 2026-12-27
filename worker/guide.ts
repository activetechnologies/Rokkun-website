/**
 * "Ask our AI anything" (POST /api/guide): the pages, and a short answer, for what a visitor types into the drawer of the next page row.
 *   pagesFor()  pages only, from our own index and our list of needs. No AI, so it answers while someone types.
 *   answer()    gives Claude, through Deskmate, the sections that fit best, and checks what comes back: only our sections, only numbers that stand in them.
 *               An answer that a person saved in Deskmate (Website CMS, AI search) is said word for word.
 * Nothing is stored here. Deskmate keeps a question that nothing answers, reworded. Design: docs/superpowers/specs/2026-12-27-ai-search-design.md
 */
import { cases } from '../src/content/pages/case-studies';
import { content as story } from '../src/content/pages/our-story';
import { find, solutions } from '../src/content/site/find-page';
import { company, facts } from '../src/content/site/company';
import { prices } from '../src/content/site/prices';
import { industries, industryRoute } from '../src/content/site/industries';
import { kindOf } from '../src/config/page-kind';
import { routeById, routes } from '../src/config/routes';
import { deskmate, type Env } from './deskmate';
import { convert, convertSaved, currencyFor, localGuide, type Currency } from './prices';
import { firstOf, openIndex, search, textsOf, words, type Found } from './search';

const has = (words: string, text: string) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${words})(?![\\p{L}\\p{N}])`, 'iu').test(text);
const COST = 'costs?|prices?|pricing|priced|charges?|fees?|rates?|budget|quotes?|how much|expensive|cheap';
/** A question wants the place that answers it. Anything else names a topic, and our own list knows its pages best. */
const QUESTION = /\?\s*$|^\s*(how|what|which|who|whom|where|when|why|can|could|do|does|did|is|are|will|would|should|have|has)\b|\b(costs?|prices?|difference|versus|vs)\b/i;
/** Service pages first, then the industry, the company, and what there is to read. */
const RANK = ['enterprise', 'twins', 'software', 'startups', 'industries', 'about', 'insights'];
const rank = (id: string) => (id.startsWith('case-') && id !== 'case-studies' ? 9 : RANK.indexOf(routeById(id).group));

const industryPages = (name: unknown) => {
  const i = industries.find((x) => x.name === name), story = i && cases.find((c) => c.route && (c.sectors as string[]).includes(i.id));
  return i ? { page: industryRoute(i.id) as string, solutions: solutions[i.id], project: story ? [story.route!] : [] } : null;
};
/** The pages that our own list names, best first: from what Claude picked, else from the visitor's words. */
function listed(text: string, picked?: { need?: unknown; industry?: unknown; job?: boolean; /** The pages Claude took its answer from. */ from: string[] }): string[] {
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
const cards = (list: { id: string; at?: string }[], most: number) => list.filter((x, i) => list.findIndex((y) => y.id === x.id) === i).slice(0, most).map((x) => cardOf(x.id, x.at));

/** The best section of each page, best page first. A page on our own list needs less to come up; the first on it, least. */
function best(text: string, found: Found[], list: string[]) {
  const enough = words(text).length > 2 ? 0.5 : 1; // "pizza recipes" is not about the recipes of a factory
  const seen = new Map<string, { id: string; at: string; score: number }>();
  for (const f of found) if (!seen.has(f.page) && (f.share >= enough && f.score > 4 || list.includes(f.page))) seen.set(f.page, { id: f.page, at: f.at, score: f.score });
  list.forEach((id, i) => { const x = seen.get(id) ?? { id, at: '', score: 0 }; x.score += i ? 3 : 7; seen.set(id, x); });
  return [...seen.values()].sort((a, b) => b.score - a.score);
}

/** Pages for one market. Elsewhere the general page goes first, and they come up only when nothing else says it as well. The cost guide keeps its place when the question is about price: its prices are converted. */
const MARKET: Record<string, Currency> = {
  'ai-transformation-india': 'INR', 'digital-twin-india': 'INR', 'guide-ai-implementation-cost-india': 'INR', 'guide-digital-twin-uk-manufacturers': 'GBP', 'guide-ai-consulting-australia': 'AUD', 'guide-ai-consulting-uae-saudi-arabia-oman': 'AED',
};
/** What a visitor in this country should be shown when they ask for a price. */
function market(text: string, country: string) {
  const currency = currencyFor(text, country), local = has(COST, text) && !has('twins?', text) ? localGuide[currency] : undefined;
  return { currency, local };
}
/** One agent for a recruitment agency has a price of its own, £300 a month. Nobody else may take it for theirs, so its pages answer a question about price only when it names that business. */
const otherTrade = (page: string, text: string) => /recruitment/.test(page) && has(COST, text) && !has('recruit\\p{L}*|staffing|hir(?:e|es|ing)|agency|agencies|candidates?|cvs?', text);
async function look(text: string, env: Env, country: string, typing: boolean) {
  const { local, currency } = market(text, country), list = listed(text);
  // "How much is one AI agent?" asks for a price without the word that our price sections have
  const asks = has('how much|expensive|cheap', text) && !has('costs?|prices?|pricing', text) ? `${text} cost` : text;
  let found: Found[] = [];
  try { found = search(await openIndex(env.ASSETS), local ? `${asks} ${routeById(local).title}` : asks, typing)
    .map((f) => ({ ...f, score: f.score * (MARKET[f.page] && MARKET[f.page] !== currency && !(f.page === 'guide-ai-implementation-cost-india' && has(COST, text)) ? 0.6 : 1) })).sort((a, b) => b.score - a.score); } catch (e) { console.error('search index', (e as Error).message); }
  found = found.filter((f) => !otherTrade(f.page, text));
  if (local) { list.unshift(local); found = found.filter((f) => f.page !== 'guide-ai-implementation-cost-india'); }
  return { found, currency, local, list: list.filter((id) => !local || id !== 'guide-ai-implementation-cost-india') };
}

export async function pagesFor(text: string, env: Env, country: string, typing = true) {
  const { found, list } = await look(text, env, country, typing);
  if (list.length && !QUESTION.test(text)) return cards([...list.map((id) => ({ id })), ...best(text, found, []).slice(0, 2)], 4);
  return cards(best(text, found, list), list.length || QUESTION.test(text) ? 3 : 4);
}

const { people } = story.sections;
const FACTS = `${company.name}: founded in ${facts.foundedYear.value}. ${facts.teamSize.value} engineers and project managers. ${people.founderAndChiefExecutive}: ${people.akshayAgarwal}. Offices: Bengaluru, India (headquarters), London, United Kingdom, and Fremont, California, United States. Phone ${company.phoneDisplay}.`;
/** What we charge, in the visitor's currency. A question about money brings it to Claude, as a section of the page that explains it. */
const MONEY = `${COST}|pay|paid|billing|billed|bills?|invoices?|retainers?|hourly|per hour|an hour|minimum|smallest|small project|day rate`;
const ourPrices = (currency: Currency) => prices.lines.map((l) => convertSaved(l, currency)).join(' ');
/** The hourly rate was asked for, and the saved answer is a price for a month: another question's answer, or one saved with the wrong unit. */
const HOURLY = 'hour|hourly|hours|rates?|day|daily', MONTHLY = 'months?|monthly';
const wrongUnit = (text: string, says: string) => has(HOURLY, text) && !has(MONTHLY, text) && /[₹$£€]|AED/.test(says) && has(MONTHLY, says) && !has('hour|day', says);
/** Every number with its currency and unit, so that ₹4 lakh is not taken for the 4 of "four steps". 25,000 and 25000 are one, and "₹3 to 8 lakh" is ₹3 lakh to ₹8 lakh. */
const RANGE = /(₹|US\$|A\$|€|£|AED)\s?(\d[\d,]*(?:\.\d+)?)(\s(?:lakh|crore|million))?(\s?(?:to|–|-)\s?)(₹|US\$|A\$|€|£|AED)?\s?(\d[\d,]*(?:\.\d+)?)(\s(?:lakh|crore|million))?/g;
const numbers = (t: string) => [...t.replace(RANGE, (_, c: string, a: string, u = '', to: string, d = c, b: string, v = '') => `${c}${a}${u || v} to ${d}${b}${v}`).matchAll(/(₹|US\$|A\$|€|£|AED)?\s?(\d[\d,]*(?:\.\d+)?)\s?(lakh|crore|million|%)?/g)].map((m) => `${m[1] ?? ''}${Number(m[2].replace(/,/g, ''))}${m[3] ?? ''}`);
/** One line or less was asked for (Akshay, 27 Dec 2026); this is the most a phone shows in three. */
const SENT = 8, LINE = 130;

/** What a person saved in Deskmate: their sentence, and the page they chose if it is still one of ours. */
function savedAnswer(x: unknown, currency: Currency) {
  const { says, page } = (x && typeof x === 'object' ? x : {}) as { says?: unknown; page?: unknown };
  if (typeof says !== 'string' || !says) return null;
  const [path, at] = String(page).split('#');
  return { says: convertSaved(says, currency), id: routes.find((r) => r.path === path && r.status === 'live')?.id, at };
}

/** `check`: one of our own test questions (tools/checks/ask-guide.ts), which Deskmate must not keep. */
export async function answer(text: string, env: Env, country: string, check = false) {
  const { found, currency, local, list } = await look(text, env, country, false);
  // "What do you do?" has no word to search for, but our own list knows the page: Claude always gets the two that lead there
  let ours: Found[] = [];
  try { const index = await openIndex(env.ASSETS); ours = list.slice(0, 2).flatMap((id) => found.find((f) => f.page === id) ?? firstOf(index, id) ?? []); } catch { /* logged by look() */ }
  // three parts of one page at most, so that one long page does not fill the list
  const count = new Map<string, number>(), few = [...found.slice(0, 3), ...ours.filter((f) => found.indexOf(f) < 0 || found.indexOf(f) > 2), ...found.slice(3).filter((f) => !ours.includes(f))].filter((f) => { const n = (count.get(f.page) ?? 0) + 1; count.set(f.page, n); return n <= 3; }).slice(0, SENT + 5);
  let sections: { f: Found; words: string }[] = [];
  try { sections = (await textsOf(env.ASSETS, few)).map((t, i) => ({ f: few[i], words: t })); } catch (e) { console.error('search texts', (e as Error).message); }
  const money = has(MONEY, text), rupees = sections.some((s) => s.words.includes('₹')) && currency !== 'INR';
  sections = sections.filter((s) => !local || !s.words.includes('₹')).slice(0, SENT - (money ? 2 : 1)).map((s) => ({ ...s, words: convert(s.words, currency) }));
  const [priced, part] = prices.page.split('#');
  if (money) sections.push({ f: { page: routes.find((r) => r.path === priced)!.id, at: part, head: 'What Rokkun charges', score: 0, share: 0, n: -1, part: 0 }, words: ourPrices(currency) });
  sections.push({ f: { page: list.includes('contact') ? 'contact' : 'our-story', at: '', head: 'Company facts', score: 0, share: 0, n: -1, part: 0 }, words: FACTS }); // a section, so that Claude names it as its source

  const r = await deskmate(env, 'answer', {
    question: text, check, needs: find.map((f) => f.need), industries: industries.map((i) => i.name), facts: '',
    note: rupees && !local ? 'The prices are what this work costs from India, converted to the visitor’s currency. Say "about" and "from India" when you give one.' : '',
    sections: sections.map(({ f, words: t }, i) => ({ n: i + 1, path: routeById(f.page).path, page: routeById(f.page).title, kind: kindOf(f.page), heading: f.head, text: t })),
  }, 9000);
  if (!r?.ok) return { ai: false, answer: '', pages: await pagesFor(text, env, country, false) };

  const o = r.body, used = (Array.isArray(o.sources) ? o.sources : []).map((n) => sections[Number(n) - 1]).filter(Boolean);
  const said = typeof o.answer === 'string' ? o.answer.replace(/\s+/g, ' ').trim() : '';
  const holds = (...s: string[]) => { const known = new Set(numbers([FACTS, text, ...s].join('\n'))); return numbers(said).every((n) => known.has(n)); };
  let sound = !!said && said.length <= LINE && holds(...used.map((s) => s.words));
  if (said && !sound && said.length <= LINE) { // Claude sometimes names the section beside the one it read: one that has every number of the answer is the source
    const real = sections.find((s) => holds(s.words));
    if (real) used.unshift(real);
    sound = !!real || holds(...sections.map((s) => s.words)); // or it joins two of them: the market's price and ours
  }
  const every = new Set(numbers([FACTS, text, ...sections.map((s) => s.words)].join('\n')));
  const why = !said ? (o.gap === true ? 'nothing answers it' : 'Claude gave none') : said.length > LINE ? `too long: ${said.length}` : `a number that stands in no section: ${numbers(said).filter((n) => !every.has(n)).join(', ')}`;
  if (said && !sound) console.error(`guide: no answer, ${why}`);
  const told = check && !sound ? { why } : {}; // only for our own test questions

  const picked = listed(text, { need: o.need, industry: o.industry, job: o.kind === 'job', from: used.map((s) => s.f.page) }).filter((id) => !local || id !== 'guide-ai-implementation-cost-india').map((id) => ({ id, at: '' }));
  if (local) picked.unshift({ id: local, at: '' }); // the prices of their own market
  // among the sections that hold the answer, one on a page that our list names goes first
  const from = used.map(({ f }) => ({ id: f.page, at: f.at })).sort((a, b) => Number(picked.some((p) => p.id === b.id)) - Number(picked.some((p) => p.id === a.id)));
  // one or two words name a topic, also when Claude takes them for a question or for nothing of ours ("contact")
  const short = !QUESTION.test(text) && words(text).length <= 2, question = o.asks === 'question' && !short, away = o.kind === 'other' && !(short && picked.length);
  const saved = away ? null : savedAnswer(o.saved, currency);
  if (saved && wrongUnit(text, saved.says)) {
    console.error('guide: a saved price for a month was matched with a question about the hourly rate');
    return { ai: true, answer: convertSaved(prices.hourly, currency), pages: cards([{ id: routes.find((r) => r.path === priced)!.id, at: part }], 1) };
  }
  if (saved) return { ai: true, answer: saved.says, pages: cards([...(saved.id ? [{ id: saved.id, at: saved.at }] : []), ...from, ...picked], 1) };
  // nothing answers it, and Deskmate has kept it for a person: only a page that is about it, else Get in touch. "Who are you" has no word of its own to doubt our list by
  if (o.gap === true) return { ai: true, ...told, answer: '', pages: cards(question && words(text).length ? from : [...picked, ...from], question ? 1 : 4) };
  // a question leads to the one page that answers it; a topic to every page that fits (Akshay, 27 Dec 2026)
  const pages = away ? [] : question ? cards(sound ? [...from, ...picked] : [...picked, ...from], 1) : cards([...picked, ...from], 4);
  return { ai: true, ...told, answer: sound && !away ? said : '', pages };
}
