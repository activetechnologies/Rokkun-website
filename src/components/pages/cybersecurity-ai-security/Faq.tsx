/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/cybersecurity-ai-security.ts. */
import { content } from '@/content/pages/cybersecurity-ai-security';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouBringIn} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.youAreSellingTo, f.youShipAIFeatures, f.youWantSecurityBuilt] },
        { name: f.notTheRightFit, list: [f.youOnlyNeedA, <FitLink key="l" text={f.youNeedTheAI} label={c.offer.aIEngineering} to="ai-engineering" />] },
      ]}
      items={[
        { q: f.whenDoesAStartup, a: f.usuallyWhenYourFirst, link: { label: f.seeHowWeGet, to: '#offer-3' } },
        { q: f.doYouRunThe, a: f.noAuditsAndCertified, link: { label: f.seeHowWePrepare, to: '#offer-3' } },
        { q: f.ourProductDoesNot, a: f.becauseAttackersUseIt, link: { label: f.seeHowAttacksWork, to: '#attack' } },
        { q: f.whatIsPromptInjection, a: f.itIsTextTyped, link: { label: f.seeHowWeSecure, to: '#offer-2' } },
        { q: f.canYouSecureThe, a: f.yesWeGiveEach, link: { label: f.seeHowWeSecure, to: '#offer-2' } },
        { q: f.whatDoesTrustModelAdd, a: f.anIndependentCheckWe, link: { label: f.seeAIAssuranceWith, to: '#trust' } },
        { q: f.whyWorkWithThreatWorx, a: f.eachDoesOneJob, link: { label: f.seeExposureManagement, to: '#exposure' } },
        { q: f.willSecuritySlowOur, a: f.notWhenItIs, link: { label: f.seeHowWeWork, to: '#feature' } },
        { q: f.doWeNeedA, a: f.notAtTheStart, link: { label: f.seeHowWeWork, to: '#feature' } },
        { q: f.whoOwnsTheWork, a: f.youDoFromThe, link: { label: f.seeWhatYouGet, to: '#offer' } },
        { q: f.howFastCanYou, a: f.signedContractToFirst, link: { label: c.top.discussYourProject, to: 'contact' } },
      ]}
    />
  );
}
