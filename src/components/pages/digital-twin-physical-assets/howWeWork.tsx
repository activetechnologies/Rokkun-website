/* digital-twin-physical-assets · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  under: true,
  id: 'run',
  grey: false,
  eyebrow: c.run.howWeWork,
  title: c.run.oneMachineOneNumber,
  intro: c.run.weAgreeTheOne,
  ownLabel: c.run.youOwn,
  steps: [
    {
      tag: c.run.startHere,
      title: c.run.choose,
      text: c.run.wePickTheMachine,
      own: c.run.aPlanForThe,
    },
    {
      title: c.run.connect,
      text: c.run.weConnectTheReadings,
      own: c.run.liveMachineDataAnd,
    },
    {
      title: c.run.prove,
      text: c.run.theTwinReplaysYour,
      own: c.run.aReportShowingHow,
    },
    {
      title: c.run.putToWork,
      text: c.run.yourTeamUsesThe,
      own: c.run.theTwinInDaily,
    },
  ],
  note: <><b>{c.run.thenMakeMoreAnd}</b> {c.run.addMachinesProductsAnd} {c.run.howLongEachStep}</>,
};
