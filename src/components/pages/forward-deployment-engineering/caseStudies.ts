/* forward-deployment-engineering · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'cases',
  eyebrow: c.cases.caseStudies,
  title: c.cases.startupsThatWentLive,
  intro: c.cases.oneForEachWay,
  cases: [
    {
      art: 'health',
      name: c.problem.deployAtYourCustomers,
      client: c.fit.healthAndFitness,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s0Wk, label: c.cases.metricEGSignature },
        { value: "0", label: c.cases.metricEGCustomers },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineFromSignedContract,
      text: c.cases.oneOrTwoLines,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'logistics',
      name: c.problem.customiseAndConnect,
      client: c.fit.logisticsAndSupplyChain,
      logo: c.cases.clientLogo,
      metrics: [
        { value: "0", label: c.cases.metricEGConnectors },
        { value: c.cases.s0Days, label: c.cases.metricEGIntegration },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineOneConnectorReused,
      text: c.cases.oneOrTwoLines2,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'fintech',
      name: c.problem.runTheRollout,
      client: c.fit.fintech,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s0, label: c.cases.metricEGEngineer },
        { value: "0", label: c.cases.metricEGRenewals },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineTheCoreTeam,
      text: c.cases.oneOrTwoLines3,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
  ],
  logosLabel: c.cases.startupsWeHaveWorked,
};
