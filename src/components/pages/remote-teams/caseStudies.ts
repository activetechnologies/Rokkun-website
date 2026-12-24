/* remote-teams · case studies. The section is shared (src/components/shared/CaseStudies.tsx); the words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';
import type { CaseStudiesProps } from '@/components/shared/CaseStudies';

const c = content.sections;

export const caseStudies: CaseStudiesProps = {
  studio: true,
  id: 'cases',
  eyebrow: c.cases.caseStudies,
  title: c.cases.startupsThatGrewTheir,
  intro: c.cases.oneForEachWay,
  cases: [
    {
      art: 'fintech',
      name: c.problem.extendYourTeam,
      client: c.cases.fintech,
      logo: c.cases.clientLogo,
      metrics: [
        { value: c.cases.s0Days, label: c.cases.metricEGContract },
        { value: "0", label: c.cases.metricEGReleases },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineSeniorEngineersIn,
      text: c.cases.oneOrTwoLines,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'health',
      name: c.problem.aDedicatedProductTeam,
      client: c.cases.healthAndFitness,
      logo: c.cases.clientLogo,
      metrics: [
        { value: "0", label: c.cases.metricEGApp },
        { value: c.cases.s0, label: c.cases.metricEGCrash },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineOneTeamThat,
      text: c.cases.oneOrTwoLines2,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
    {
      art: 'logistics',
      name: c.problem.buildOperateTransfer,
      client: c.cases.logisticsAndSupplyChain,
      logo: c.cases.clientLogo,
      metrics: [
        { value: "0", label: c.cases.metricEGEngineers },
        { value: c.cases.s0Mo, label: c.cases.metricEGBuild },
      ],
      status: c.cases.caseStudyToCome,
      title: c.cases.headlineFromAFirst,
      text: c.cases.oneOrTwoLines3,
      quote: { text: c.cases.aLineFromThe, by: c.cases.nameRoleClientName },
    },
  ],
  logosLabel: c.cases.startupsWeHaveWorked,
};
