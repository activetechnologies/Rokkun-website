/** Words of the phone patterns (980px and below) that shorten long sections on every page: assets/ds/st-fold.js. `{n}` is a number. */
export const fold = {
  close: 'Close',
  previous: 'Previous',
  next: 'Next',
  of: '{k} of {n}',
  cards: 'Cards',
  moreQuestions: '{n} more questions',
  deliver: 'What you get',
  itSignsOff: 'What your IT team signs off',
  levelDetails: 'Compare in detail',
  modernise: 'Three ways to modernise',
  moreRisks: '{n} more risks we cover',
  morePairs: '{n} more pairs',
  moreIndustries: '{n} more industries',
  threatworx: 'How we work with ThreatWorx',
  covlant: 'What Covlant covers',
  boxDetails: 'See what we build',
} as const;

/** Chapters of the pages with one layout, for their bar on phones: the section's id and its name. */
export const homeChapters = [
  { id: 'who', label: 'Who we are' },
  { id: 'enterprise', label: 'For enterprises' },
  { id: 'startups', label: 'For tech startups' },
  { id: 'why', label: 'Why Rokkun' },
  { id: 'work', label: 'Case studies' },
  { id: 'insights', label: 'Insights' },
];
export const industriesChapters = [
  { id: 'industries', label: 'All industries' },
  { id: 'problems', label: 'Shared problems' },
  { id: 'rokkun', label: 'Why Rokkun' },
];
