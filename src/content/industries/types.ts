/** Shape of the words of an industry page (one file per industry in this folder). */
import type { PageMeta } from '../types';

export interface IndustryLink { label: string; route?: string; hash?: string; href?: string }

/** One line of a sample screen. `ok` shows a green pill, `check` an amber one, none plain text. */
export interface SampleRow { label: string; value: string; state?: 'ok' | 'check' }

/** The sample screen beside a use case. It shows made-up data and is always labelled "Sample". */
export type Sample = { title: string } & (
  | { kind: 'rows'; rows: SampleRow[] }
  /** Messages in turn: the assistant first, then the person. */
  | { kind: 'chat'; messages: string[] }
  /** A line that crosses an alert level: `line` is an SVG path in 400 x 140, `dot` the crossing point. */
  | { kind: 'trend'; line: string; dot: [number, number]; row: SampleRow }
  /** A voice recording above the rows. */
  | { kind: 'wave'; rows: SampleRow[] }
  /** `count` tiles, some `marked`. */
  | { kind: 'grid'; count: number; marked: number[]; alt: string; rows: SampleRow[] }
  /** Four stops on a line; `step` (0 to 3) is where things are now. */
  | { kind: 'route'; step: number; rows: SampleRow[] }
  /** Figures with a small line: lines 0 and 3 rise, 1 and 2 fall. */
  | { kind: 'dash'; figures: { label: string; value: string; line: 0 | 1 | 2 | 3 }[] }
  /** Bars by day or month; the highest is marked. */
  | { kind: 'bars'; values: [string, number][]; alt: string; rows: SampleRow[] }
  /** A drawing from src/components/graphics/industries/<id>.tsx; `from` is when the first row appears (order in the entrance). */
  | { kind: 'drawing'; drawing: string; from: number; rows: SampleRow[] }
);

export interface UseCase {
  /** Also makes the address of the use case: "Contract review" is #use-contract-review. */
  name: string;
  headline: string;
  today: string;
  /** Follows "We would build". */
  build: string;
  steps: string[];
  sample: Sample;
  /** A published result or cost, with its source as [name](address). */
  fact?: { label: string; text: string };
  /** A page of the site that explains more. */
  more?: IndustryLink;
}

/** One of the eight boxes of the What we build bento. `sample.draw` is a function of assets/js/pages/industries/bento.js. */
export interface SoftwareItem {
  key: string; name: string; short: string; outcome: string; builds: string[]; ai: string; tools: string;
  sample: { draw: 'list' | 'chat' | 'bars' | 'prog' | 'wire' | 'app' | 'video' | 'plan'; data: object };
}

/** The five problems shared by every industry, on the overview page. */
export type SharedProblem = 'calls' | 'docs' | 'early' | 'plan' | 'data';

/** What a founder's need is about. Picks its drawing (src/components/graphics/industries/founders.tsx). */
export type FounderNeed = 'idea' | 'ai' | 'demo' | 'data' | 'trust' | 'device' | 'team' | 'live';

export interface IndustryContent {
  meta: PageMeta;
  name: string;
  hero: { line1: string; line2: string; lead: string };
  problem: { heading: string; cards: { title: string; text: string; help: string }[] };
  /** The use cases by kind: up to six in each. Kinds keep the same names and order on every page where they fit (docs/INDUSTRIES.md, "Kinds of use case"). `text` says in a few words what is in it. */
  useCases: { heading: string; /** what it costs, when we have a price for this industry */ price?: string; groups: { name: string; text: string; items: UseCase[] }[] };
  /** `heading` replaces the shared headline, here and in `control`. */
  software: { heading?: string; intro: string; items: SoftwareItem[] };
  control: { heading?: string; intro: string; rows: { work: string; ai: string; team: string }[] };
  systems: { eyebrow: string; intro: string; items: { name: string; text: string }[] };
  data: { heading: string; intro: string; laws: { region: string; law: string; text: string }[] };
  /** Two kinds of organisation; each step has one text for each of them, in the same order. */
  start: { intro: string; note: string; options: { name: string; example: string }[]; steps: { title: string; text: string[] }[] };
  /** Left out on a page that is only for companies in the industry, such as Manufacturing. */
  founders?: { heading: string; intro: string; proof: string; needs: { kind: FounderNeed; need: string; answer: string; link: IndustryLink }[] };
  why: { heading: string; points: { title: string; text: string }[] };
  faq: { fit: string[]; notFit: string; questions: { q: string; a: string; link?: IndustryLink }[] };
  closing: { heading: string; text: string };
  /** The card on the Industries overview page. `top` and `same` hold names of use cases above. */
  overview: { who: string; top: string[]; same: Partial<Record<SharedProblem, string>> };
}
