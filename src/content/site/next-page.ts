/**
 * Words of the row above the chapter bar on phones and of its drawer (components/shared/NextPage.tsx).
 * Rule: every line says where a tap leads. The row names the page; the drawer names the section and what a client gets there.
 */
export const nextPage = {
  /** Above the name of the next page. */
  step: 'Next: step {n} of Rokkun MOVE™',
  within: 'Next in {section}',
  guide: 'Next guide',
  guideOn: 'Next guide: {topic}',
  story: 'Next case study',
  storyIn: 'Next case study: {industry}',
  industry: 'Next industry',
  fromIndustry: 'Case study: {industry}',
  page: 'Next',
  /** Beside the next page: the drawer with everything else. */
  more: 'More',
  moreLong: 'More pages, or ask our AI',
  /** At the end of a section. */
  askSmall: 'Choose a service or ask our AI',
  ask: 'Where to next?',
  /** In the drawer, under a page of the reader's own section that comes before this one and is still unread. */
  earlier: 'Earlier in this section',
} as const;

/** The marker over each page that the AI suggests (config/page-kind.ts). A section page carries the name of its section. */
export const kinds = {
  step: 'Rokkun MOVE™ step {n}', enterprise: 'For enterprises', guide: 'Guide', story: 'Case study', industry: 'Industry', insights: 'Insights', about: 'About Rokkun', contact: 'Contact',
} as const;

/** The sections a visitor can go on to, under the two headings of the menu. The order is the menu's. */
export const sections = {
  stages: { name: 'AI transformation', line: 'Four steps, from the first plan to daily use' },
  sov: { name: 'Private and sovereign AI', line: 'AI that keeps your data in your own hands' },
  twins: { name: 'Digital twins', line: 'See breakdowns coming and test decisions first' },
  soft: { name: 'AI-first software', line: 'Build a new product or modernise an old system' },
  eng: { name: 'Engineering', line: 'AI, product, data, cloud, testing and security' },
  ways: { name: 'Teams and deployment', line: 'Our engineers in your team or at your customers' },
} as const;
export type SectionId = keyof typeof sections;
export const audiences: { name: string; sections: SectionId[] }[] = [
  { name: 'For enterprises', sections: ['stages', 'sov', 'twins', 'soft'] },
  { name: 'For tech startups', sections: ['eng', 'ways'] },
];

/** Shorter names for guides whose titles would need three lines in the row. */
export const shortNames: Record<string, string> = {
  'guide-digital-twin-existing-plc-data': 'Digital twin using existing machine data',
  'guide-digital-twin-in-manufacturing': 'Digital twin: types and examples',
  'guide-ai-consulting-australia': 'AI consulting in Australia',
  'guide-ai-consulting-uae-saudi-arabia-oman': 'AI consulting in the Gulf',
};
