/* private-and-sovereign-ai · Part of your AI journey, in the shared How we work section (src/components/shared/HowWeWork.tsx). */
import { content } from '@/content/pages/private-and-sovereign-ai';
import type { HowWeWorkProps } from '@/components/shared/HowWeWork';
import { href } from '@/lib/href';

const c = content.sections;

export const howWeWork: HowWeWorkProps = {
  id: 'journey',
  under: true,
  eyebrow: c.journey.partOfYourAI,
  title: c.journey.securityPlannedFromDay,
  intro: c.journey.privateAndSovereignAI,
  ownLabel: c.journey.youOwn,
  steps: [
    {
      title: c.journey.decideWhatEachUse,
      text: c.journey.whenWeChooseWhere,
      own: c.journey.aRecommendedSetupPer,
      link: { href: href('ai-strategy'), label: c.journey.aIStrategy },
    },
    {
      title: c.journey.prepareYourDataSafely,
      text: c.journey.beforeAnyAISees,
      own: c.journey.labelledDataAccessRules,
      link: { href: href('data-and-systems'), label: c.journey.prepareYourData },
    },
    {
      title: c.journey.buildItWhereIt,
      text: c.journey.weBuildTheAI,
      own: c.journey.theWorkingSystemAnd,
      link: { href: href('put-ai-to-work'), label: c.journey.putAIToWork },
    },
    {
      title: c.journey.proveItAndKeep,
      text: c.journey.weTestForAttacks,
      own: c.journey.testReportsAuditEvidence,
      link: { href: href('run-and-scale'), label: c.journey.runAndScale },
    },
  ],
  note: c.journey.alreadyPartWayThrough,
};
