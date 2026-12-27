/** Shape of every page content file in src/content/pages. */
export interface PageMeta {
  /** Browser tab and search result title. */
  title: string;
  /** Search result description (also used for social cards). */
  description: string;
}

/** Strings of one section, keyed by a short name made from the words. */
export type SectionStrings = Readonly<Record<string, string>>;

export interface PageContent {
  meta: PageMeta;
  sections: Readonly<Record<string, SectionStrings>>;
}

/** What we do on the For tech startups pages: three ways in, each with a small sample (src/components/shared/StartupOffer.tsx). */
export type StartupSample = {
  /** What a screen reader hears instead of the drawing. */
  label: string;
  name: string;
  /** The word in the corner while the sample plays, and when it has finished. */
  from: string;
  to: string;
  foot?: string;
} & (
  | { kind: 'sorted'; rows: readonly { name: string; tag: string; tone: 'done' | 'on' | 'later'; step?: string; who?: 'you' | 'rokkun' }[] }
  | { kind: 'progress'; rows: readonly { name: string; value: number }[] }
  | { kind: 'change'; rows: readonly { name: string; before: string; after: string }[] }
);

export type StartupOfferContent = {
  eyebrow: string;
  title: string;
  lead: string;
  pointsLabel: string;
  youGet: string;
  builtWith: string;
  tabs: readonly { name: string; title: string; text: string; points: readonly string[]; youGet: readonly string[]; builtWith: readonly string[]; sample: StartupSample }[];
  note: { strong: string; text: string };
  /** `to` is a route id, or a section of the same page ("#design"). */
  links: readonly { lead: string; name: string; to: string }[];
  /** The technologies, behind a link beside the two ways on. */
  stack?: ToolStackContent;
};

/** The technologies of a page, in named groups (components/shared/ToolStack.tsx). */
export type ToolStackContent = {
  lead: string;
  name: string;
  text: string;
  groups: readonly { name: string; areas: readonly { name: string; text: string; tools: readonly string[] }[] }[];
};

/** A question of a page's FAQ. `to` is a route id, or a section of the same page ("#grow"). */
export interface Question { q: string; a: string; link?: { label: string; to: string } }
