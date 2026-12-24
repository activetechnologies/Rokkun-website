/* cybersecurity-ai-security · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'cases',
  eyebrow: c.cases.caseStudies,
  title: c.cases.startupsThatPassedThe,
  intro: c.cases.oneForEachWay,
  cases: [
    {
      art: 'fintech',
      name: c.problem.secureTheProduct,
      client: c.cases.fintech,
      logo: c.cases.clientLogo,
      metrics: [
        { value: "0", label: c.cases.metricEGOpen },
        { value: c.cases.s0Days, label: c.cases.metricEGTime },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheRisksWe,
      text: c.cases.oneOrTwoLines,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'health',
      name: c.problem.secureYourAI,
      client: c.cases.healthAndFitness,
      logo: c.cases.clientLogo,
      metrics: [
        { value: "00", label: c.cases.metricEGTrust },
        { value: "0", label: c.cases.metricEGData },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheAIFeature,
      text: c.cases.oneOrTwoLines2,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'logistics',
      name: c.problem.passTheSecurityReview,
      client: c.cases.logisticsAndSupplyChain,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s0Wks, label: c.cases.metricEGTo },
        { value: c.cases.s0Days, label: c.cases.metricEGTo2 },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineFromAStalled,
      text: c.cases.oneOrTwoLines3,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
  ],
  logosLabel: c.cases.startupsWeHaveWorked,
};
