/* ai-engineering · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'cases',
  eyebrow: c.cases.caseStudies,
  title: c.cases.startupsShippingAIWith,
  intro: c.cases.oneForEachWay,
  cases: [
    {
      art: 'health',
      name: c.problem.buildAINative,
      client: c.cases.healthAndFitness,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s00, label: c.cases.metricEGAnswer },
        { value: c.cases.s0, label: c.cases.metricEGCost },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheAINative,
      text: c.cases.oneOrTwoLines,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'fintech',
      name: c.problem.addAIToYour,
      client: c.cases.fintech,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s00, label: c.cases.metricEGFeature },
        { value: c.cases.s0S, label: c.cases.metricEGResponse },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheAIFeature,
      text: c.cases.oneOrTwoLines2,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'logistics',
      name: c.problem.prototypeToProduction,
      client: c.cases.logisticsAndSupplyChain,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s00, label: c.cases.metricEGFailures },
        { value: c.cases.s00, label: c.cases.metricEGCost2 },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineAPrototypeThat,
      text: c.cases.oneOrTwoLines3,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
  ],
  logosLabel: c.cases.startupsWeHaveWorked,
};
