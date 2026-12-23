/* put-ai-to-work · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  id: 'proof',
  eyebrow: c.proof.caseStudies,
  title: c.proof.onePilotFromBaseline,
  intro: c.proof.detailsAreAdded,
  cases: [
    {
      art: 'fintech',
      name: c.proof.aiPilot,
      client: c.proof.sector,
      logo: c.proof.clientLogo,
      metrics: [
        { value: c.proof.s00, label: c.proof.measuredResult },
        { value: c.proof.s00, label: c.proof.costPerCorrectOutcome },
      ],
      status: c.proof.caseStudyToCome,
      title: c.proof.headlineTheOutcome,
      text: c.proof.theStoryInShort,
      quote: { text: c.proof.aShortQuoteFrom, by: c.proof.nameRole },
    },
  ],
};
