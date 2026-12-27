/**
 * "Ask our AI anything" (POST /api/guide): the pages, and a short answer, for what a visitor types into the drawer of the next page row.
 *   pagesFor()  pages only, from our own index and our list of needs. No AI, so it answers while someone types.
 *   answer()    gives Claude, through Deskmate, the sections that fit best, and checks what comes back: only our sections, only numbers that stand in them.
 *               An answer that a person saved in Deskmate (Website CMS, AI search) is said word for word.
 * Nothing is stored here. Deskmate keeps a question that nothing answers, reworded. Design: docs/superpowers/specs/2026-12-27-ai-search-design.md
 */
import { cases } from '../src/content/pages/case-studies';
import { find, solutions } from '../src/content/site/find-page';
import { company, facts } from '../src/content/site/company';
import { industries, industryRoute } from '../src/content/site/industries';
import { kindOf } from '../src/config/page-kind';
import { routeById, routes } from '../src/config/routes';
import { deskmate, type Env } from './deskmate';
import { convert, currencyFor, localGuide, type Currency } from './prices';
import { openIndex, search, textsOf, words, type Found } from './search';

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
function listed(text: string, picked?: { need?: unknown; industry?: unknown; job?: boolean }): string[] {
  const chosen = picked?.job ? find.find((f) => f.ids[0] === 'careers') : find.find((f) => f.need === picked?.need);
  const hits = find.filter((f) => has(f.match, text)), trade = industryPages(picked?.industry || industries.find((i) => has(`${i.name}|${i.match}`, text))?.name);
  const about = chosen ?? hits[0];
  if (trade && (!about || about.wide)) return [trade.page, ...trade.solutions, ...trade.project]; // the industry is all they named: its page, what we build for it, a project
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

/** What a visitor in this country should be shown when they ask for a price. */
function market(text: string, country: string) {
  const currency = currencyFor(text, country), local = has(COST, text) && !has('twins?', text) ? localGuide[currency] : undefined;
  return { currency, local };
}
async function look(text: string, env: Env, country: string, typing: boolean) {
  const { local, currency } = market(text, country), list = listed(text);
  let found: Found[] = [];
  try { found = search(await openIndex(env.ASSETS), local ? `${text} ${routeById(local).title}` : text, typing); } catch (e) { console.error('search index', (e as Error).message); }
  if (local) { list.unshift(local); found = found.filter((f) => f.page !== 'guide-ai-implementation-cost-india'); }
  return { found, currency, local, list: list.filter((id) => !local || id !== 'guide-ai-implementation-cost-india') };
}

export async function pagesFor(text: string, env: Env, country: string, typing = true) {
  const { found, list } = await look(text, env, country, typing);
  if (list.length && !QUESTION.test(text)) return cards([...list.map((id) => ({ id })), ...best(text, found, []).slice(0, 2)], 4);
  return cards(best(text, found, list), list.length || QUESTION.test(text) ? 3 : 4);
}

const FACTS = `${company.name}: founded in ${facts.foundedYear.value}. ${facts.teamSize.value} engineers and project managers. Offices: Bengaluru, India (headquarters), London, United Kingdom, and Fremont, California, United States. Phone ${company.phoneDisplay}.`;
/** Every number with its currency and unit, so that ₹4 lakh is not taken for the 4 of "four steps". 25,000 and 25000 are one. */
const numbers = (t: string) => [...t.matchAll(/(₹|US\$|A\$|€|£|AED)?\s?(\d[\d,]*(?:\.\d+)?)\s?(lakh|crore|million|%)?/g)].map((m) => `${m[1] ?? ''}${Number(m[2].replace(/,/g, ''))}${m[3] ?? ''}`);
/** One line or less was asked for (Akshay, 27 Dec 2026); this is the most a phone shows in three. */
const SENT = 8, LINE = 130;

/** What a person saved in Deskmate: their sentence, and the page they chose if it is still one of ours. */
function savedAnswer(x: unknown, currency: Currency) {
  const { says, page } = (x && typeof x === 'object' ? x : {}) as { says?: unknown; page?: unknown };
  if (typeof says !== 'string' || !says) return null;
  const said = convert(says, currency), [path, at] = String(page).split('#'), id = routes.find((r) => r.path === path && r.status === 'live')?.id;
  return { says: said === says || /\babout\s+₹/i.test(says) ? said : convert(says.replace('₹', 'about ₹'), currency), id, at };
}

/** `check`: one of our own test questions (tools/checks/ask-guide.ts), which Deskmate must not keep. */
export async function answer(text: string, env: Env, country: string, check = false) {
  const { found, currency, local } = await look(text, env, country, false);
  // three parts of one page at most, so that one long page does not fill the list
  const count = new Map<string, number>(), few = found.filter((f) => { const n = (count.get(f.page) ?? 0) + 1; count.set(f.page, n); return n <= 3; }).slice(0, SENT + 6);
  let sections: { f: Found; words: string }[] = [];
  try { sections = (await textsOf(env.ASSETS, few)).map((t, i) => ({ f: few[i], words: t })); } catch (e) { console.error('search texts', (e as Error).message); }
  const rupees = sections.some((s) => s.words.includes('₹')) && currency !== 'INR';
  sections = sections.filter((s) => !local || !s.words.includes('₹')).slice(0, SENT).map((s) => ({ ...s, words: convert(s.words, currency) }));

  const r = await deskmate(env, 'answer', {
    question: text, check, needs: find.map((f) => f.need), industries: industries.map((i) => i.name), facts: FACTS,
    note: rupees && !local ? 'The prices are what this work costs from India, converted to the visitor’s currency. Say "about" and "from India" when you give one.' : '',
    sections: sections.map(({ f, words: t }, i) => ({ n: i + 1, path: routeById(f.page).path, page: routeById(f.page).title, kind: kindOf(f.page), heading: f.head, text: t })),
  }, 9000);
  if (!r?.ok) return { ai: false, answer: '', pages: await pagesFor(text, env, country, false) };

  const o = r.body, used = (Array.isArray(o.sources) ? o.sources : []).map((n) => sections[Number(n) - 1]).filter(Boolean);
  const said = typeof o.answer === 'string' ? o.answer.replace(/\s+/g, ' ').trim() : '';
  const known = new Set(numbers([FACTS, text, ...used.map((s) => s.words)].join('\n')));
  const sound = !!said && said.length <= LINE && numbers(said).every((n) => known.has(n));
  if (said && !sound) console.error('guide: the answer is too long, or a number in it stands in none of the sections');

  const picked = listed(text, { need: o.need, industry: o.industry, job: o.kind === 'job' }).filter((id) => !local || id !== 'guide-ai-implementation-cost-india').map((id) => ({ id, at: '' }));
  const from = used.map(({ f }) => ({ id: f.page, at: f.at }));
  const saved = o.kind === 'other' ? null : savedAnswer(o.saved, currency);
  if (saved) return { ai: true, answer: saved.says, pages: cards([...(saved.id ? [{ id: saved.id, at: saved.at }] : []), ...from, ...picked], 1) };
  // nothing answers it, and Deskmate has kept it for a person: only a page that Claude read it on, else Get in touch
  if (o.gap === true) return { ai: true, answer: '', pages: cards(from, 1) };
  // a question leads to the one page that answers it; a topic to every page that fits (Akshay, 27 Dec 2026)
  const pages = o.kind === 'other' ? [] : o.asks === 'question' ? cards([...from, ...picked], 1) : cards([...picked, ...from], 4);
  return { ai: true, answer: sound && o.kind !== 'other' ? said : '', pages };
}
