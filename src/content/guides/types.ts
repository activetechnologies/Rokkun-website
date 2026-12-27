/** The shape of a guide (/insights/guides) and of the two overview service pages. The leads and notes of blocks may hold links to other pages of this site, written as [words](route id). A page is a list of blocks; src/components/pages/guides/Guide.tsx draws them in order. */
import type { PageMeta, Question } from '../types';
import type { Currency } from './currencies';

interface Head { id: string; /** Its name in the list of chapters on phones. */ chapter: string; eyebrow: string; title: string; lead: string; /** Number of a source, from 1. */ leadSource?: number }

/** Prices or shares as bars, drawn to scale from `from` to `to`. */
export interface Bars extends Head { type: 'bars'; unit: string; max: number; ticks: number[]; rows: { name: string; text: string; price: string; time?: string; from: number; to: number; source?: number }[]; notes?: { title: string; text: string; source?: number }[] }
/** Two, three or four columns. The first cell of a row is its name; `strong` is the column whose words stand out. */
export interface Table extends Head { type: 'table'; head: string[]; strong?: number; /** Two columns that weigh the same. */ even?: boolean; rows: { cells: string[]; sources?: number[] }[]; note?: string; noteSource?: number }
/** Steps in a row, one after the other. */
export interface Flow extends Head { type: 'flow'; items: { name: string; text: string; time?: string }[]; note?: string }
/** Numbered questions or rules, two columns. */
export interface Ask extends Head { type: 'ask'; items: { q: string; why: string }[] }
/** `{cur}` in a label is the sign of the chosen currency, and makes the field an amount of money. */
export interface Field { id: string; label: string; help: string; value: number; max?: number }
/** The payback calculator. `currency` is the one its values are in; the visitor can choose another (currencies.ts). `example` is what the script works out from the values, so that the page is right before it runs (tests/guides.spec.ts). */
export interface Calc extends Head { type: 'calc'; currency: Currency; fields: Field[]; example: Record<'big' | 'saved' | 'net' | 'need', string>; result: Record<'label' | 'months' | 'never' | 'neverText' | 'empty' | 'saved' | 'net' | 'need' | 'needValue' | 'needOver' | 'send' | 'sentence' | 'caveat', string> }
/** A list to tick. `levels` go from the lowest score up; the first whose `upTo` is not passed is shown. */
export interface Check extends Head { type: 'check'; items: { text: string; help: string; /** What is missing, when it is not ticked. */ gap: string }[]; levels: { upTo: number; title: string; text: string }[]; count: string; missing: string; none: string; send: string; chip: string; sentence: string; caveat: string }
export interface Stats extends Head { type: 'stats'; items: { value: string; text: string }[] }
/** Rows that lead to other pages of this site. `to` is a route id, with a `#section` if it leads to one part of the page. */
export interface Links extends Head { type: 'links'; items: { name: string; text: string; to: string }[] }

export type Block = Bars | Table | Flow | Ask | Calc | Check | Stats | Links;

export interface GuideContent {
  meta: PageMeta;
  /** What the enquiry email calls the topic when the AI finds none. */
  need: string;
  hero: { eyebrow: string; title: string; lead: string; leadSource?: number; button: string; facts: string[] };
  blocks: Block[];
  faq: { eyebrow: string; title: string; items: Question[] };
  sources?: { eyebrow: string; title: string; lead: string; items: { by: string; what: string }[] };
  enquiry: { title: string; text: string; question: string; example: string };
}

/** The words of the calculator that are the same in every guide. */
export const calcWords = {
  label: 'It pays back in',
  months: '{n} months',
  never: 'It does not pay back',
  empty: 'Fill in every field',
  saved: 'Saved a year',
  net: 'Left after the yearly cost',
  send: 'Send us these numbers',
};

/** The words of a check that are the same in every guide. */
export const checkWords = {
  count: '{n} of {total}',
  missing: 'What to do next',
  none: 'Nothing is missing from this list.',
  send: 'Send us these answers',
  chip: 'Your answers',
  caveat: 'Nothing is sent unless you send it to us.',
};
