/* private-and-sovereign-ai · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  id: 'cases',
  studio: true,
  eyebrow: c.cases.caseStudies,
  title: c.cases.sovereignAIInPractice,
  intro: c.cases.resultsAreShared,
  short: c.cases.resultsOnceLive,
  cases: [
    {
      art: 'logistics',
      name: c.cases.sovereignAI,
      client: c.cases.cloudProviderAsia,
      status: c.cases.inProgress,
      title: c.cases.sovereignAIForA,
      text: c.cases.weAreBuilding,
    },
  ],
};
