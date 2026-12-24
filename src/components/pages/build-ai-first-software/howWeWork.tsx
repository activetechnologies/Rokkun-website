/* build-ai-first-software · How we work. The section is shared (src/components/shared/HowWeWork.tsx); the words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  id: 'run',
  under: true,
  eyebrow: c.run.howWeWork,
  title: c.run.fourStepsFromIdea,
  intro: c.run.weStartWithin2,
  ownLabel: c.run.youOwn,
  steps: [
    {
      tag: c.run.startHere,
      title: c.run.discovery,
      text: c.run.weFrameTheProblem,
      rows: [
        { label: c.run.status, text: c.run.scopeAndPriceAgreed },
      ],
      own: c.run.scopeArchitectureAndA,
    },
    {
      title: c.run.design,
      text: c.run.aClickablePrototypeTested,
      rows: [
        { label: c.run.status, text: c.run.testedWithYourUsers },
      ],
      own: c.run.aTestedPrototypeAnd,
    },
    {
      title: c.run.buildInReleases,
      text: c.run.workingSoftwareEveryTwo,
      rows: [
        { label: c.run.status, text: c.run.workingSoftwareInReleases },
      ],
      own: c.run.workingReleasesAndThe,
    },
    {
      title: c.run.launchAndHandOver,
      text: c.run.dataMovedAndChecked,
      rows: [
        { label: c.run.status, text: c.run.liveAndFullyYours },
      ],
      own: c.run.allCodeAndIP,
    },
  ],
  note: c.run.newIdeasMidProject,
};
