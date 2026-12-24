/* product-engineering · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'cases',
  eyebrow: c.cases.caseStudies,
  title: c.cases.startupsBuildingAndScaling,
  intro: c.cases.oneForEachWay,
  cases: [
    {
      art: 'health',
      name: c.problem.buildYourProduct,
      client: c.cases.healthAndFitness,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s0Wk, label: c.cases.metricEGTime },
        { value: c.cases.s00k, label: c.cases.metricEGActive },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheProductWe,
      text: c.cases.oneOrTwoLines,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'fintech',
      name: c.problem.scaleTheProduct,
      client: c.cases.fintech,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s0, label: c.cases.metricEGRelease },
        { value: "00", label: c.cases.metricEGFeatures },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheRoadmapWe,
      text: c.cases.oneOrTwoLines2,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'logistics',
      name: c.problem.reEngineerIt,
      client: c.cases.logisticsAndSupplyChain,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s00, label: c.cases.metricEGFaster },
        { value: "0", label: c.cases.metricEGDowntime },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineACodebaseRebuilt,
      text: c.cases.oneOrTwoLines3,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
  ],
  logosLabel: c.cases.startupsWeHaveWorked,
};
