/* digital-twin-operations · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  under: true,
  id: 'run',
  grey: false,
  eyebrow: c.run.howWeWork,
  title: c.run.fromFirstRecordsTo,
  intro: c.run.oneWorkflowOneDecision,
  ownLabel: c.run.youOwn,
  steps: [
    {
      tag: c.run.startHere,
      title: c.run.scope,
      text: c.run.weAgreeTheWorkflow,
      rows: [
        { label: c.run.aISpeedsUp, text: c.run.pullsAFirstSample },
        { label: c.run.yourProcessOwner, text: c.run.agreesTheDecisionTo },
      ],
      own: c.run.aOnePageScope,
    },
    {
      title: c.run.map,
      text: c.run.weConnectReadOnly,
      rows: [
        { label: c.run.aISpeedsUp, text: c.run.matchesRecordsAcrossSystems },
        { label: c.run.yourProcessOwner, text: c.run.checksTheRoutesAnd },
      ],
      own: c.run.theEventLogAnd,
    },
    {
      title: c.run.modelAndTest,
      text: c.run.weBuildTheModel,
      rows: [
        { label: c.run.aISpeedsUp, text: c.run.replaysLastQuarterHundreds },
        { label: c.run.yourProcessOwner, text: c.run.confirmsTheAssumptionBehind },
      ],
      own: c.run.theModelTheReplay,
    },
    {
      title: c.run.decideAndTrack,
      text: c.run.yourOwnerDecidesAnd,
      rows: [
        { label: c.run.aISpeedsUp, text: c.run.flagsAnyWeekThat },
        { label: c.run.yourProcessOwner, text: c.run.makesTheCallThen },
      ],
      own: c.run.aDecisionNoteAnd,
    },
  ],
  note: c.run.indicativePlanForOne,
};
