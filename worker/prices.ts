/** Prices in the visitor's own currency, for the answers of worker/guide.ts. Converted in code, so the AI never calculates. */
import { currencies, type Currency } from '../src/content/guides/currencies';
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
export const localGuide: Partial<Record<Currency, string>> = { AUD: 'guide-ai-consulting-australia', AED: 'guide-ai-consulting-uae-saudi-arabia-oman' };

/** ₹3 lakh becomes US$3,200: two figures are enough for a range. */
export function convert(text: string, to: Currency): string {
  if (to === 'INR') return text;
  return text.replace(/₹\s?([\d,]*\d(?:\.\d+)?)(\s(?:lakh|crore))?/g, (_, n: string, unit = '') => {
    const rupees = Number(n.replace(/,/g, '')) * (/crore/.test(unit) ? 1e7 : /lakh/.test(unit) ? 1e5 : 1);
    return currencies[to].sign + Number((rupees / currencies[to].rupees).toPrecision(2)).toLocaleString('en-GB');
  });
}
