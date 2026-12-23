/* data-and-systems · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  id: 'proof',
  eyebrow: c.proof.caseStudies,
  title: c.proof.fromScatteredDataTo,
  intro: c.proof.detailsAreAdded,
  cases: [
    {
      art: 'logistics',
      name: c.proof.dataAndSystems,
      client: c.proof.sector,
      logo: c.proof.clientLogo,
      metrics: [{ value: c.proof.s00, label: c.proof.oneMeasuredResultAgreed }],
      status: c.proof.caseStudyToCome,
      title: c.proof.headlineTheOutcome,
      text: c.proof.theStoryInShort,
      quote: { text: c.proof.aShortQuoteFrom, by: c.proof.nameRole },
    },
  ],
};
