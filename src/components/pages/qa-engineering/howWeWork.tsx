/* qa-engineering · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  under: true,
  id: 'feature',
  eyebrow: c.feature.howWeWork,
  title: c.feature.fourStepsFromFragile,
  intro: c.feature.aIToolsSpeedUp,
  ownLabel: c.feature.youOwn,
  steps: [
    {
      tag: c.feature.startHere,
      title: c.feature.mapTheRisk,
      text: c.feature.weLookAtYour,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.readsTicketsLogsAnd },
        { label: c.feature.ourEngineerDecides, text: c.feature.picksWhatToTest },
      ],
      own: c.feature.aRiskBasedTest,
    },
    {
      title: c.feature.automateWhatMatters,
      text: c.feature.twoWeekSprintsThat,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.draftsTestsFromStories },
        { label: c.feature.ourEngineerDecides, text: c.feature.reviewsEveryTestRemoves },
      ],
      own: c.feature.testsInYourRepository,
    },
    {
      title: c.feature.testEveryChange,
      text: c.feature.testsRunOnEvery,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.selectsAndWritesTests },
        { label: c.feature.ourEngineerDecides, text: c.feature.setsTheReleaseGates },
      ],
      own: c.feature.qualityGatesInCI,
    },
    {
      title: c.feature.releaseAndKeepWatch,
      text: c.feature.weSignOffReleases,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.groupsErrorsDraftsBug },
        { label: c.feature.ourEngineerDecides, text: c.feature.triagesAndSignsOff },
      ],
      own: c.feature.releaseReportsAndDashboards,
    },
  ],
  note: c.feature.fixedFeeForA,
};
