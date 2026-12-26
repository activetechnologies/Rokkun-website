/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';
import Shared from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouBuildA} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.aWorkflowCrossesTwo, f.theSystemsInvolvedKeep, f.aProcessOwnerWill] },
        { name: f.notTheRightFit, list: [f.youWantAProcess, f.theWorkLeavesNo, f.nobodyOwnsTheWorkflow] },
      ]}
      items={[
        { q: f.whichWorkflowShouldWe, a: f.oneThatCrossesTwo, link: { label: c.top.seeItWork, to: '#see' } },
        { q: f.weAlreadyHaveDashboards, a: f.dashboardsShowWhatHappened, link: { label: f.seeWhatItIs, to: '#what' } },
        { q: f.whatDataDoYou, a: f.forEachStepWhich, link: { label: f.seeUnderTheHood, to: '#hood' } },
        { q: f.whichSystemsCanIt, a: f.anySystemThatRecords, link: { label: f.seeHowItConnects, to: '#hood' } },
        { q: f.howFarCanWe, a: f.asFarAsIts, link: { label: c.act.seeWhatWeBuild, to: '#offer' } },
        { q: f.howLongDoesA, a: f.aPilotOnOne, link: { label: f.seeThePlan, to: '#run' } },
      ]}
    />
  );
}
