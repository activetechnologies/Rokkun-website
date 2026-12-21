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
