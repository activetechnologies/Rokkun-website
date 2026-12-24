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
  moreEngineered: '{n} more things we engineered',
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

/** Chapters of a case study page. An enterprise story opens with the result, a startup story with the product. */
const story = {
  project: 'The project', result: 'The result', how: 'How it works', control: 'Who decides', product: 'The product', build: 'The build', offerings: 'What we engineered',
  built: 'What we built', technologies: 'Technologies', decisions: 'The decisions', rollout: 'The rollout', today: 'What it runs today', next: 'Next case study',
};
export const caseChapters = (...ids: (keyof typeof story)[]) => ids.map((id) => ({ id, label: story[id] }));
