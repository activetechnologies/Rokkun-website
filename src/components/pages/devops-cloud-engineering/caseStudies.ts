/* devops-cloud-engineering · case studies. The section is shared (src/components/shared/CaseStudies.tsx); headline and lead line: src/content/pages/devops-cloud-engineering.ts; the projects: src/content/pages/case-picks.ts. */
import { pickWords } from '@/content/pages/case-picks';
import { content } from '@/content/pages/devops-cloud-engineering';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';
import { storiesFor } from '@/components/shared/caseStories';

const c = content.sections.cases;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'cases',
  eyebrow: c.caseStudies,
  title: c.title,
  intro: c.intro,
  short: pickWords.short['devops-cloud-engineering'],
  cases: storiesFor('devops-cloud-engineering'),
};
