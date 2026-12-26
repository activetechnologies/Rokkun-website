/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouBringIn} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.youHaveAnAI, f.youCanShareReal, f.someoneCanDecideWhat] },
        { name: f.notTheRightFit, list: [f.youNeedADemo, <FitLink key="l" text={f.yourDataIsntCollected} label={c.offer.dataEngineering} to="data-engineering" />] },
      ]}
      items={[
        { q: f.whoOwnsTheCode, a: f.youDoCodePrompts, link: { label: f.seeWhatYouGet, to: '#offer' } },
        { q: f.canYouWorkAlongside, a: f.yesWeJoinYour, link: { label: c.problem.seeWhatWeTake, to: '#feature' } },
        { q: f.whichModelsDoYou, a: f.whicheverPassesYourTests, link: { label: f.seeWhenWeUse, to: '#capabilities' } },
        { q: f.howDoYouStop, a: f.weGroundAnswersIn, link: { label: f.seeHowWeSet, to: '#feature' } },
        { q: f.howDoYouKeep, a: f.permissionsAreAppliedBefore, link: { label: f.seeHowWeReady, to: '#feature' } },
        { q: f.canAnAgentTake, a: f.onlyWithinLimitsYou, link: { label: f.seeAgentsAndAgentic, to: '#capabilities' } },
        { q: f.doYouUseAI, a: f.yesForDraftsTests, link: { label: f.seeWhoDecidesWhat, to: '#feature' } },
        { q: f.canTheModelsRun, a: f.yesWeCanRun, link: { label: f.privateAndSovereignAI, to: 'private-and-sovereign-ai' } },
        { q: f.howFastCanYou, a: f.signedContractToFirst, link: { label: c.top.discussYourProject, to: 'contact' } },
        { q: f.whatHappensAfterLaunch, a: f.weWatchQualityLatency, link: { label: f.seeReleaseAndImprove, to: '#feature' } },
      ]}
    />
  );
}
