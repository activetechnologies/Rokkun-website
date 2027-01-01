/**
 * "Ask our AI anything" (POST /api/guide): one short line and the pages that fit, for what a visitor types into the drawer of the next page row.
 *   1. look()        our own search and list say which pages fit (pages.ts)
 *   2. sectionsFor() the best sections of those pages, with their prices in the visitor's currency
 *   3. deskmate()    Claude answers from these sections only
 *   4. verify()      an answer stays only when it is short and every number in it stands in our sections
 *   5. answer()      the page or pages that go with it
 * An answer that a person saved in Deskmate (Website CMS, AI search) is said word for word. Nothing is stored here: Deskmate keeps a question that nothing
 * answers, reworded. Design: docs/superpowers/specs/2026-12-27-ai-search-design.md
 */
import { content as story } from '../src/content/pages/our-story';
import { find } from '../src/content/site/find-page';
import { company, facts } from '../src/content/site/company';
import { prices } from '../src/content/site/prices';
import { industries } from '../src/content/site/industries';
import { kindOf } from '../src/config/page-kind';
import { routeById, routes } from '../src/config/routes';
import { deskmate, type Env } from './deskmate';
import { numbers } from './numbers';
import { cards, COST, fitsMarket, has, listed, look, pagesOf, QUESTION } from './pages';
import { convert, convertSaved, type Currency } from './prices';
import { firstOf, openIndex, textsOf, words, type Found } from './search';

/** A part of one of our pages, as Claude reads it. */
interface Section { page: string; at: string; head: string; words: string }
type Look = Awaited<ReturnType<typeof look>>;

/** One line or less was asked for (Akshay, 27 Dec 2026); this is the most a phone shows in three. */
const SENT = 8, LINE = 130;
const { people } = story.sections;
const FACTS = `${company.name}: founded in ${facts.foundedYear.value}. ${facts.teamSize.value} engineers and project managers. ${people.founderAndChiefExecutive}: ${people.akshayAgarwal}. Offices: Fremont in the San Francisco Bay Area, United States; London, United Kingdom; and Bengaluru, India (none is called the headquarters). Phone ${company.phoneDisplay}.`;

/** We never call one place our headquarters (Akshay, 30 Dec 2026), but Claude at times picks one of the three. A line that does so gives way to this one. */
const PLACES = 'We work out of the San Francisco Bay Area, London and Bengaluru.';
const OURS = ['fremont|bay area', 'london', 'bengaluru|bangalore'];
const picksOnePlace = (said: string) => {
  const named = OURS.filter((city) => has(city, said)).length;
  if (has('headquarter\\w*|hqs?|(head|main|primary|principal|central) offices?', said)) return named > 0 || has('rokkun|we|our', said);
  // where our engineers work and where the jobs are may be one city
  if (!named || has('engineers?|roles?|jobs?|hiring', said)) return false;
  return has('(main|home|primary|principal|central) (base|location|hub|site|studio)|primarily|mainly|mostly|with (\\w+ ){0,2}offices( \\w+)? in', said)
    || (named < OURS.length && has('(based|located|operates?|operating|works?) (in|from|out of)', said));
};

/** What we charge, in the visitor's currency. A question about money brings it to Claude, as a section of the page that explains it. */
const MONEY = `${COST}|pay|paid|billing|billed|bills?|invoices?|retainers?|hourly|per hour|an hour|minimum|smallest|small project|day rate`;
const [pricePath, priceAt] = prices.page.split('#');
const pricePage = { id: routes.find((r) => r.path === pricePath)!.id, at: priceAt };
const ourPrices = (currency: Currency) => prices.lines.map((l) => convertSaved(l, currency)).join(' ');

/** The hourly rate was asked for, and the saved answer is a price for a month: another question's answer, or one saved with the wrong unit. */
const HOURLY = 'hour|hourly|hours|rates?|day|daily', MONTHLY = 'months?|monthly';
const wrongUnit = (text: string, says: string) => has(HOURLY, text) && !has(MONTHLY, text) && /[₹$£€]|AED/.test(says) && has(MONTHLY, says) && !has('hour|day', says);

/** The parts of our pages that fit best, best first: three of one page at most, so that one long page does not fill the list. */
async function partsFor({ found, list }: Look, env: Env): Promise<Found[]> {
  // "What do you do?" has no word to search for, but our own list knows the page: Claude always gets the two that lead there
  let ours: Found[] = [];
  try { const index = await openIndex(env.ASSETS); ours = list.slice(0, 2).flatMap((id) => found.find((f) => f.page === id) ?? firstOf(index, id) ?? []); } catch { /* logged by look() */ }
  const first = found.slice(0, 3), all = [...new Set([...first, ...ours, ...found.slice(3)])], count = new Map<string, number>();
  return all.filter((f) => { const n = (count.get(f.page) ?? 0) + 1; count.set(f.page, n); return n <= 3; }).slice(0, SENT + 5);
}

/** What Claude gets to read: the best sections, our own prices when money comes up, and the company facts, as a section so that Claude can name it as its source. */
async function sectionsFor(text: string, seen: Look, env: Env): Promise<{ sections: Section[]; /** Some prices came from rupees. */ converted: boolean }> {
  const { currency, local, list } = seen, parts = await partsFor(seen, env), money = has(MONEY, text);
  let read: Section[] = [];
  try { read = (await textsOf(env.ASSETS, parts)).map((t, i) => ({ page: parts[i].page, at: parts[i].at, head: parts[i].head, words: t })); } catch (e) { console.error('search texts', (e as Error).message); }
  const rupees = (s: Section) => s.words.includes('₹');
  return {
    converted: !local && currency !== 'INR' && read.some(rupees),
    sections: [
      ...read.filter((s) => !local || !rupees(s)).slice(0, SENT - (money ? 2 : 1)).map((s) => ({ ...s, words: convert(s.words, currency) })),
      ...(money ? [{ page: pricePage.id, at: pricePage.at, head: 'What Rokkun charges', words: ourPrices(currency) }] : []),
      { page: list.includes('contact') ? 'contact' : 'our-story', at: '', head: 'Company facts', words: FACTS },
    ],
  };
}

/** Whether Claude's line may be shown: short enough, and every number in it stands in the question or in our sections. `used`: the sections it comes from. */
function verify(text: string, said: string, named: Section[], sections: Section[], gap: boolean): { sound: boolean; used: Section[]; why: string } {
  const missing = (from: Section[]) => { const known = new Set(numbers([FACTS, text, ...from.map((s) => s.words)].join('\n'))); return numbers(said).filter((n) => !known.has(n)); };
  if (!said) return { sound: false, used: named, why: gap ? 'nothing answers it' : 'Claude gave none' };
  if (said.length > LINE) return { sound: false, used: named, why: `too long: ${said.length}` };
  if (!missing(named).length) return { sound: true, used: named, why: '' };
  // Claude sometimes names the section beside the one it read: one that has every number of the answer is the source
  const real = sections.find((s) => !missing([s]).length);
  if (real) return { sound: true, used: [real, ...named], why: '' };
  const nowhere = missing(sections); // or it joins two of them: the market's price and ours
  return { sound: !nowhere.length, used: named, why: `a number that stands in no section: ${nowhere.join(', ')}` };
}

/** What a person saved in Deskmate: their sentence, and the page they chose if it is still one of ours. */
function savedAnswer(x: unknown, currency: Currency) {
  const { says, page } = (x && typeof x === 'object' ? x : {}) as { says?: unknown; page?: unknown };
  if (typeof says !== 'string' || !says) return null;
  const [path, at] = String(page).split('#');
  return { says: convertSaved(says, currency), id: routes.find((r) => r.path === path && r.status === 'live')?.id, at };
}

/** `check`: one of our own test questions (tools/checks/ask-guide.ts), which Deskmate must not keep. */
export async function answer(text: string, env: Env, country: string, check = false) {
  const seen = await look(text, env, country, false), { currency, local } = seen, { sections, converted } = await sectionsFor(text, seen, env);
  const r = await deskmate(env, 'answer', {
    question: text, check, needs: find.map((f) => f.need), industries: industries.map((i) => i.name), facts: '',
    note: converted ? 'The prices are what this work costs from India, converted to the visitor’s currency. Say "about" and "from India" when you give one.' : '',
    sections: sections.map((s, i) => ({ n: i + 1, path: routeById(s.page).path, page: routeById(s.page).title, kind: kindOf(s.page), heading: s.head, text: s.words })),
  }, 9000);
  if (!r?.ok) return { ai: false, answer: '', pages: pagesOf(text, seen) };

  const o = r.body, named = (Array.isArray(o.sources) ? o.sources : []).map((n) => sections[Number(n) - 1]).filter(Boolean);
  const said = typeof o.answer === 'string' ? o.answer.replace(/\s+/g, ' ').trim() : '';
  const { sound, used, why } = verify(text, said, named, sections, o.gap === true);
  if (said && !sound) console.error(`guide: no answer, ${why}`);
  const told = check && !sound ? { why } : {}; // only for our own test questions

  // the pages of our own list, those for the visitor's own market first; and the sections that hold the answer, first the one on a page that our list names too
  const picked = [...(local ? [local] : []), ...listed(text, { need: o.need, industry: o.industry, job: o.kind === 'job', from: used.map((s) => s.page) }).filter((id) => fitsMarket(id, local))].map((id) => ({ id, at: '' }));
  const known = (id: string) => Number(picked.some((p) => p.id === id)), from = used.map((s) => ({ id: s.page, at: s.at })).sort((a, b) => known(b.id) - known(a.id));
  // one or two words name a topic, also when Claude takes them for a question or for nothing of ours ("contact")
  const short = !QUESTION.test(text) && words(text).length <= 2, question = o.asks === 'question' && !short;
  const away = o.kind === 'other' && !(short && picked.length), saved = away ? null : savedAnswer(o.saved, currency); // away: not for us
  if (saved && wrongUnit(text, saved.says)) {
    console.error('guide: a saved price for a month was matched with a question about the hourly rate');
    return { ai: true, answer: convertSaved(prices.hourly, currency), pages: cards([pricePage], 1) };
  }
  if (saved) return { ai: true, answer: saved.says, pages: cards([...(saved.id ? [{ id: saved.id, at: saved.at }] : []), ...from, ...picked], 1) };
  // nothing answers it, and Deskmate has kept it for a person: only a page that is about it, else Get in touch. "Who are you" has no word of its own to doubt our list by
  if (o.gap === true) return { ai: true, ...told, answer: '', pages: cards(question && words(text).length ? from : [...picked, ...from], question ? 1 : 4) };
  if (away) return { ai: true, ...told, answer: '', pages: [] };
  if (sound && picksOnePlace(said)) return { ai: true, ...told, answer: PLACES, pages: cards([{ id: 'contact', at: 'offices' }], 1) };
  // a question leads to the one page that answers it; a topic to every page that fits (Akshay, 27 Dec 2026)
  return { ai: true, ...told, answer: sound ? said : '', pages: question ? cards(sound ? [...from, ...picked] : [...picked, ...from], 1) : cards([...picked, ...from], 4) };
}
