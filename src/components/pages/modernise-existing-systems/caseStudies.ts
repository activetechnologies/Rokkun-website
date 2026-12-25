/* modernise-existing-systems · case studies. The section is shared (src/components/shared/CaseStudies.tsx); headline and lead line: src/content/pages/modernise-existing-systems.ts; the projects: src/content/pages/case-picks.ts. */
import { pickWords } from '@/content/pages/case-picks';
import { content } from '@/content/pages/modernise-existing-systems';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';
import { storiesFor } from '@/components/shared/caseStories';

const c = content.sections.proof;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'proof',
  eyebrow: c.caseStudies,
  title: c.title,
  intro: c.intro,
  short: pickWords.short['modernise-existing-systems'],
  cases: storiesFor('modernise-existing-systems'),
};
