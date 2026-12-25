/* put-ai-to-work · case studies. The section is shared (src/components/shared/CaseStudies.tsx); headline and lead line: src/content/pages/put-ai-to-work.ts; the projects: src/content/pages/case-picks.ts. */
import { pickWords } from '@/content/pages/case-picks';
import { content } from '@/content/pages/put-ai-to-work';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';
import { storiesFor } from '@/components/shared/caseStories';

const c = content.sections.proof;

export const caseStudies: CaseStudiesProps = {
  id: 'proof',
  eyebrow: c.caseStudies,
  title: c.title,
  intro: c.intro,
  short: pickWords.short['put-ai-to-work'],
  cases: storiesFor('put-ai-to-work'),
};
