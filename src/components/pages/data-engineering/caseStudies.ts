/* data-engineering · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'cases',
  eyebrow: c.cases.caseStudies,
  title: c.cases.startupsBuildingOnData,
  intro: c.cases.oneForEachWay,
  cases: [
    {
      art: 'health',
      name: c.problem.buildTheFoundation,
      client: c.cases.healthAndFitness,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s0Days, label: c.cases.metricEGTime },
        { value: "00", label: c.cases.metricEGSources },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheDataFoundation,
      text: c.cases.oneOrTwoLines,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'fintech',
      name: c.problem.makeDataAIReady,
      client: c.cases.fintech,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s00, label: c.cases.metricEGPrediction },
        { value: c.cases.s0Wk, label: c.cases.metricEGTime2 },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheDataWe,
      text: c.cases.oneOrTwoLines2,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'logistics',
      name: c.problem.scaleWhatYouHave,
      client: c.cases.logisticsAndSupplyChain,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s00, label: c.cases.metricEGLower },
        { value: c.cases.s0S, label: c.cases.metricEGData },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlinePipelinesRebuiltFor,
      text: c.cases.oneOrTwoLines3,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
  ],
  logosLabel: c.cases.startupsWeHaveWorked,
};
