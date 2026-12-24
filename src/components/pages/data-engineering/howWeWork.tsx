/* data-engineering · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  under: true,
  id: 'feature',
  eyebrow: c.feature.howWeWork,
  title: c.feature.fourStepsFromScattered,
  intro: c.feature.aIToolsSpeedUp,
  ownLabel: c.feature.youOwn,
  steps: [
    {
      tag: c.feature.startHere,
      title: c.feature.auditAndAgree,
      text: c.feature.weMapYourSources,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.profilesEveryTableFinds },
        { label: c.feature.ourEngineerDecides, text: c.feature.setsTheModelAnd },
      ],
      own: c.feature.dataMapAndMetric,
    },
    {
      title: c.feature.buildThePipelines,
      text: c.feature.twoWeekSprintsEach,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.draftsConnectorsModelsAnd },
        { label: c.feature.ourEngineerDecides, text: c.feature.reviewsEveryChange },
      ],
      own: c.feature.pipelinesInYourRepository,
    },
    {
      title: c.feature.testTheData,
      text: c.feature.everyLoadIsChecked,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.writesDataTestsFlags },
        { label: c.feature.ourEngineerDecides, text: c.feature.decidesWhatBlocksA },
      ],
      own: c.feature.testsAndDataContracts,
    },
    {
      title: c.feature.runAndGrow,
      text: c.feature.weWatchFreshnessFailures,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.groupsFailuresFindsCostly },
        { label: c.feature.ourEngineerDecides, text: c.feature.setsPrioritiesWithYou },
      ],
      own: c.feature.runbooksLineageAndDocs,
    },
  ],
  note: c.feature.fixedFeeForA,
};
