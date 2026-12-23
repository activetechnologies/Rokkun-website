/**
 * Shape of the legal pages (privacy policy, terms). Both render through src/components/site/LegalPage.tsx.
 * Text can hold **bold** and links written [label](target), where target is a route id (`contact`) or an https address.
 */
export interface LegalRow { title: string; what: string; why: string; keep: string }
export type LegalBlock =
  | string
  | { list: string[] }
  | { rows: LegalRow[] }
  /** Our registered name and the offices from the contact page. */
  | { offices: true };
export interface LegalSection { id: string; title: string; blocks: LegalBlock[] }
export interface LegalDoc {
  meta: { title: string; description: string };
  title: string;
  lead: string;
  /** ISO date of the last change to the text. */
  updated: string;
  short: string[];
  sections: LegalSection[];
  contact: { title: string; text: string };
}
