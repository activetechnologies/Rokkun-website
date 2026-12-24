/* qa-engineering · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'cases',
  eyebrow: c.cases.caseStudies,
  title: c.cases.startupsThatReleaseEvery,
  intro: c.cases.oneForEachWay,
  cases: [
    {
      art: 'fintech',
      name: c.problem.automateYourTesting,
      client: c.catch.fintech,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s0Min, label: c.cases.metricEGFull },
        { value: c.cases.s0x, label: c.cases.metricEGMore },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineFromATwo,
      text: c.cases.oneOrTwoLines,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'health',
      name: c.problem.ownReleaseQuality,
      client: c.catch.healthAndFitness,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s0, label: c.cases.metricEGFewer },
        { value: "0", label: c.cases.metricEGHotfixes },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheAppRelease,
      text: c.cases.oneOrTwoLines2,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'logistics',
      name: c.problem.testYourAIFeatures,
      client: c.catch.logisticsAndSupplyChain,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s00, label: c.cases.metricEGAnswers },
        { value: "0", label: c.cases.metricEGRegressions },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheAIAssistant,
      text: c.cases.oneOrTwoLines3,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
  ],
  logosLabel: c.cases.startupsWeHaveWorked,
};
