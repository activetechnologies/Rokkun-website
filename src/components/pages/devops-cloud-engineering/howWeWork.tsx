/* devops-cloud-engineering · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  under: true,
  id: 'feature',
  eyebrow: c.feature.howWeWork,
  title: c.feature.fourStepsFromA,
  intro: c.feature.aIToolsSpeedUp,
  ownLabel: c.feature.youOwn,
  steps: [
    {
      tag: c.feature.startHere,
      title: c.feature.reviewAndPlan,
      text: c.feature.weMapWhatRuns,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.mapsResourcesFindsIdle },
        { label: c.feature.ourEngineerDecides, text: c.feature.setsThePlanAnd },
      ],
      own: c.feature.infrastructureMapAndPlan,
    },
    {
      title: c.feature.buildInCode,
      text: c.feature.twoWeekSprintsEach,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.draftsTerraformAndPipeline },
        { label: c.feature.ourEngineerDecides, text: c.feature.reviewsEveryChange },
      ],
      own: c.feature.infrastructureInYourRepository,
    },
    {
      title: c.feature.moveAndHarden,
      text: c.feature.servicesMoveAcrossOne,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.writesTestsChecksSecurity },
        { label: c.feature.ourEngineerDecides, text: c.feature.decidesWhenTrafficMoves },
      ],
      own: c.feature.testedBackupsAndRollbacks,
    },
    {
      title: c.feature.runAndImprove,
      text: c.feature.weWatchUptimeReleases,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.groupsAlertsDraftsWrite },
        { label: c.feature.ourEngineerDecides, text: c.feature.setsPrioritiesWithYou },
      ],
      own: c.feature.runbooksDashboardsAndDocs,
    },
  ],
  note: c.feature.fixedFeeForA,
};
