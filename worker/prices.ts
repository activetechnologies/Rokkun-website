/** Prices in the visitor's own currency, for the answers of worker/guide.ts. Converted in code, so the AI never calculates. */
import { currencies, type Currency } from '../src/content/guides/currencies';
import { prices } from '../src/content/site/prices';
export type { Currency };

const EURO = new Set('AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK'.split(' '));
const GULF = new Set('AE SA OM QA KW BH'.split(' '));
export const ofCountry = (c: string): Currency => (!c || c === 'IN' ? 'INR' : c === 'AU' ? 'AUD' : c === 'GB' ? 'GBP' : GULF.has(c) ? 'AED' : EURO.has(c) ? 'EUR' : 'USD');
/** A currency or a country that the question names says more than where the visitor is. */
const NAMED: [RegExp, Currency][] = [
  [/a\$|\baud\b|australia|sydney|melbourne|brisbane/i, 'AUD'], [/£|\bgbp\b|\bpounds?\b|\b(uk|britain|england|london)\b/i, 'GBP'], [/€|\beuros?\b|\beur\b/i, 'EUR'],
  [/\baed\b|dirhams?|dubai|abu dhabi|\buae\b|emirates|saudi|riyadh|oman|muscat|\bgulf\b/i, 'AED'], [/\$|\busd\b|dollars?|\b(usa|united states)\b/i, 'USD'], [/₹|\binr\b|rupees?|lakhs?|crores?|\bindia\b/i, 'INR'],
];
export const currencyFor = (text: string, country: string): Currency => NAMED.find(([re]) => re.test(text))?.[1] ?? ofCountry(country);

/** Our own guide with the prices of that market. The rupee prices of AI work are left out there, because a converted one would be far too low. */
export const localGuide: Partial<Record<Currency, string>> = { AUD: 'guide-ai-consulting-australia', GBP: 'guide-ai-consultancy-uk', AED: 'guide-ai-consulting-uae-saudi-arabia-oman' };

/** ₹3 lakh becomes US$3,200: two figures are enough for a range. */
function inCurrency(rupees: number, to: Currency) {
  const n = Number((rupees / currencies[to].rupees).toPrecision(2)), [by, unit] = to !== 'INR' || n < 1e5 ? [1, ''] : n < 1e7 ? [1e5, ' lakh'] : [1e7, ' crore'];
  return currencies[to].sign + (n / by).toLocaleString('en-GB') + unit;
}
export function convert(text: string, to: Currency): string {
  if (to === 'INR') return text;
  // our smallest project is ₹10 lakh in India and a price of its own elsewhere, so the guides' "₹10 lakh in India" stays as it is
  return text.replace(/₹10 lakh in India|₹\s?([\d,]*\d(?:\.\d+)?)(\s(?:lakh|crore))?/g, (all, n: string | undefined, unit = '') =>
    n === undefined ? all : inCurrency(Number(n.replace(/,/g, '')) * (/crore/.test(unit) ? 1e7 : /lakh/.test(unit) ? 1e5 : 1), to));
}
/** A line of our own, or an answer that a person saved in Deskmate, with a price in rupees or in US dollars. "About" says that it was converted. */
export function convertSaved(said: string, to: Currency): string {
  const text = said.replace(/(?:US)?\$10,000(?!,?\d)/g, (usd) => prices.smallest[to] ?? usd);
  const dollar = /(?:US|(?<![A-Z]))\$\s?(\d+(?:,\d+)*(?:\.\d+)?)/g;
  const about = (from: RegExp, t: string) => (/\babout\s+(?:₹|US\$|\$)/i.test(t) ? t : t.replace(from, 'about $&'));
  const rupees = to === 'INR' ? text : convert(about(/₹(?!10 lakh in India)/, text), to);
  return to === 'USD' ? rupees.replace(dollar, 'US$$$1') : about(/(?:US|(?<![A-Z]))\$(?=\s?\d)/, rupees).replace(dollar, (_, n: string) => inCurrency(Number(n.replace(/,/g, '')) * currencies.USD.rupees, to));
}
