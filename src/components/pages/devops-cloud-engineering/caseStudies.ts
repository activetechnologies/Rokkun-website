/* devops-cloud-engineering · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'cases',
  eyebrow: c.cases.caseStudies,
  title: c.cases.startupsShippingFasterOn,
  intro: c.cases.oneForEachWay,
  cases: [
    {
      art: 'health',
      name: c.problem.buildThePlatform,
      client: c.cases.healthAndFitness,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s0x, label: c.cases.metricEGMore },
        { value: c.cases.s0Min, label: c.cases.metricEGTime },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineThePlatformWe,
      text: c.cases.oneOrTwoLines,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'fintech',
      name: c.offer.runAIInProduction,
      client: c.cases.fintech,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s00, label: c.cases.metricEGLower },
        { value: c.cases.s0Ms, label: c.cases.metricEGResponse },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheAIFeature,
      text: c.cases.oneOrTwoLines2,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'logistics',
      name: c.problem.scaleAndCutCosts,
      client: c.cases.logisticsAndSupplyChain,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s00, label: c.cases.metricEGLower2 },
        { value: c.cases.s000, label: c.cases.metricEGUptime },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineASmallerCloud,
      text: c.cases.oneOrTwoLines3,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
  ],
  logosLabel: c.cases.startupsWeHaveWorked,
};
