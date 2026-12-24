/* modernise-existing-systems · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  id: 'run',
  under: true,
  eyebrow: c.run.howWeWork,
  title: c.run.fourStepsTheBusiness,
  intro: (
    <>
      {c.run.weUseThe}{' '}
      <a href="https://martinfowler.com/bliki/StranglerFigApplication.html" target="_blank" rel="noopener">{c.run.stranglerFigPattern}</a>
      {c.run.theNewSystemGrows}
    </>
  ),
  ownLabel: c.run.youOwn,
  steps: [
    {
      tag: c.run.startHere,
      title: c.run.understand,
      text: c.run.weMapTheSystem,
      rows: [
        { label: c.run.status, text: c.run.oldSystemRunsEverything },
      ],
      own: c.run.theModernisationMapAnd,
    },
    {
      title: c.run.plan,
      text: c.run.weChooseTheOption,
      rows: [
        { label: c.run.status, text: c.run.nothingChangesForUsers },
      ],
      own: c.run.aStagedPlanWith,
    },
    {
      title: c.run.moderniseSliceBySlice,
      text: c.run.oldAndNewRun,
      rows: [
        { label: c.run.status, text: c.run.usersMoveAcrossA },
      ],
      own: c.run.workingReleasesAndThe,
    },
    {
      title: c.run.cutOverAndRetire,
      text: c.run.usersMoveInGroups,
      rows: [
        { label: c.run.status, text: c.run.oldSystemSwitchedOff },
      ],
      own: c.run.allCodeAndIP,
    },
  ],
  note: c.run.cutoverIsPlannedTo,
};
