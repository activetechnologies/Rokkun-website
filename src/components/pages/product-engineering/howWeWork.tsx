/* product-engineering · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  under: true,
  id: 'feature',
  eyebrow: c.feature.howWeWork,
  title: c.feature.fourStepsFromFirst,
  intro: c.feature.aIToolsSpeedUp,
  ownLabel: c.feature.youOwn,
  steps: [
    {
      tag: c.feature.startHere,
      title: c.feature.shapeTheRelease,
      text: c.feature.weAgreeTheUsers,
      rows: [
        { label: c.reeng.aISpeedsUp, text: c.feature.draftsSpecsAndClickable },
        { label: c.reeng.ourEngineerDecides, text: c.feature.cutsScopeSetsArchitecture },
      ],
      own: c.feature.scopeDesignsAndPlan,
    },
    {
      title: c.feature.buildInSprints,
      text: c.feature.twoWeekSprintsEach,
      rows: [
        { label: c.reeng.aISpeedsUp, text: c.feature.draftsCodeTestsAnd },
        { label: c.reeng.ourEngineerDecides, text: c.feature.reviewsEveryChange },
      ],
      own: c.feature.codeInYourRepository,
    },
    {
      title: c.feature.testAndRelease,
      text: c.feature.everyChangeIsTested,
      rows: [
        { label: c.reeng.aISpeedsUp, text: c.feature.writesTestCasesFlags },
        { label: c.reeng.ourEngineerDecides, text: c.feature.decidesWhatShips },
      ],
      own: c.feature.testSuiteAndPipeline,
    },
    {
      title: c.feature.runAndGrow,
      text: c.feature.weWatchErrorsSpeed,
      rows: [
        { label: c.reeng.aISpeedsUp, text: c.feature.groupsErrorsDraftsFixes },
        { label: c.reeng.ourEngineerDecides, text: c.feature.setsPrioritiesWithYou },
      ],
      own: c.feature.runbooksDashboardsDocs,
    },
  ],
  note: c.feature.fixedFeeForA,
};
