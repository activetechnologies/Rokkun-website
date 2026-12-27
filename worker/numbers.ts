/** The numbers in a text, so that guide.ts can check that every number Claude gives stands in our own pages. */
/** Every number with its currency and unit, so that ₹4 lakh is not taken for the 4 of "four steps". 25,000 and 25000 are one, and "₹3 to 8 lakh" is ₹3 lakh to ₹8 lakh. */
const RANGE = /(₹|US\$|A\$|€|£|AED)\s?(\d[\d,]*(?:\.\d+)?)(\s(?:lakh|crore|million))?(\s?(?:to|–|-)\s?)(₹|US\$|A\$|€|£|AED)?\s?(\d[\d,]*(?:\.\d+)?)(\s(?:lakh|crore|million))?/g;
export const numbers = (t: string) => [...t.replace(RANGE, (_, c: string, a: string, u = '', to: string, d = c, b: string, v = '') => `${c}${a}${u || v} to ${d}${b}${v}`).matchAll(/(₹|US\$|A\$|€|£|AED)?\s?(\d[\d,]*(?:\.\d+)?)\s?(lakh|crore|million|%)?/g)].map((m) => `${m[1] ?? ''}${Number(m[2].replace(/,/g, ''))}${m[3] ?? ''}`);
