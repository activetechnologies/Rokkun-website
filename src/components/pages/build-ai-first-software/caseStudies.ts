/* build-ai-first-software · case studies. The section is shared (src/components/shared/CaseStudies.tsx); headline and lead line: src/content/pages/build-ai-first-software.ts; the projects: src/content/pages/case-picks.ts. */
import { pickWords } from '@/content/pages/case-picks';
import { content } from '@/content/pages/build-ai-first-software';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';
import { storiesFor } from '@/components/shared/caseStories';

const c = content.sections.proof;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'proof',
  eyebrow: c.caseStudies,
  title: c.title,
  intro: c.intro,
  short: pickWords.short['build-ai-first-software'],
  cases: storiesFor('build-ai-first-software'),
};
