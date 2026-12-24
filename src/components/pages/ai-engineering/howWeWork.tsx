/* ai-engineering · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';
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
      title: c.feature.setTheBar,
      text: c.feature.weAgreeWhatGood,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.draftsTestsRunsModels },
        { label: c.feature.ourEngineerDecides, text: c.feature.setsTheBaseline },
      ],
      own: c.feature.testSetAndRelease,
    },
    {
      title: c.feature.readyTheData,
      text: c.feature.weCleanWhatIt,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.readsScansAndTables },
        { label: c.feature.ourEngineerDecides, text: c.feature.setsTheAccessRules },
      ],
      own: c.feature.cleanPermissionedData,
    },
    {
      title: c.feature.buildAndTest,
      text: c.feature.itGoesIntoYour,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.draftsCodeAndTests },
        { label: c.feature.ourEngineerDecides, text: c.feature.reviewsEveryChange },
      ],
      own: c.feature.theFeatureInYour,
    },
    {
      title: c.feature.releaseAndImprove,
      text: c.feature.aFewAccountsFirst,
      rows: [
        { label: c.feature.aISpeedsUp, text: c.feature.groupsFailuresByCause },
        { label: c.feature.ourEngineerDecides, text: c.feature.decidesWhatShips },
      ],
      own: c.feature.allCodePromptsAnd,
    },
  ],
  note: c.feature.fixedFeeOrTime,
};
