/* data-and-systems · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  id: 'run',
  eyebrow: c.run.howItRuns,
  title: c.run.fourStepsFromMap,
  short: true,
  intro: c.run.eachStepLeavesYou,
  ownLabel: c.run.youOwn,
  steps: [
    {
      tag: c.run.startHereFixedScope,
      title: c.run.map,
      text: c.run.weMapTheData,
      own: c.run.aSourceMapAnd,
    },
    {
      title: c.run.fix,
      text: c.run.weBuildOrRepair,
      own: c.run.pipelinesAndCodeMetric,
    },
    {
      title: c.run.connectAndTest,
      text: c.run.weConnectTheSystems,
      own: c.run.integrationTestsAndInterface,
    },
    {
      title: c.run.confirmAndHandOver,
      text: c.run.weRecordTheBaseline,
      own: c.run.aBaselineReportAnd,
    },
  ],
  note: c.run.supportAfterwardsIsOptional,
};
