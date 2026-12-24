/* remote-teams · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  under: true,
  id: 'feature',
  eyebrow: c.problem.howWeWork,
  title: c.feature.fromFirstCallTo,
  intro: c.feature.youChooseThePeople,
  ownLabel: c.feature.youOwn,
  steps: [
    {
      tag: c.offer.day1,
      title: c.feature.shapeTheTeam,
      text: c.feature.weLearnYourProduct,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.readsYourReposAnd },
        { label: c.feature.ourEngineerDecides, text: c.feature.theTeamShapeWe },
      ],
      own: c.feature.theTeamPlan,
    },
    {
      tag: c.feature.days2To4,
      title: c.feature.meetYourEngineers,
      text: c.feature.ourLeadsShortlistEngineers,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.matchesEngineersToYour },
        { label: c.feature.ourEngineerDecides, text: c.feature.whoMakesTheShortlist },
      ],
      own: c.feature.whoJoins,
    },
    {
      tag: c.team.day5,
      title: c.feature.firstStandup,
      text: c.feature.engineersJoinYourSlack,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.indexesYourCodebaseSo },
        { label: c.feature.ourEngineerDecides, text: c.feature.aISetupWithinYour },
      ],
      own: c.feature.yourBacklogAndPriorities,
    },
    {
      tag: c.feature.everyWeek,
      title: c.feature.shipScaleOrTransfer,
      text: c.feature.weeklyDeliveryAMonthly,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.tracksDeliveryAcrossPull },
        { label: c.feature.ourEngineerDecides, text: c.feature.flagsRisksEarlyReplaces },
      ],
      own: c.feature.theCodeTheIP,
    },
  ],
  note: c.feature.dedicatedEngineersBilledMonthly,
};
