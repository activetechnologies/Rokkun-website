/* cybersecurity-ai-security · case studies. The section is shared (src/components/shared/CaseStudies.tsx); headline and lead line: src/content/pages/cybersecurity-ai-security.ts; the projects: src/content/pages/case-picks.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';
import { storiesFor } from '@/components/shared/caseStories';

const c = content.sections.cases;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'cases',
  eyebrow: c.caseStudies,
  title: c.title,
  intro: c.intro,
  cases: storiesFor('cybersecurity-ai-security'),
};
