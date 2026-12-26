/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouBuild} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.aTeamWorksAround, f.youPayForSaaS, f.youWantAIInside] },
        { name: f.notTheRightFit, list: [f.aProductOnThe, <FitLink key="l" text={f.youNeedAnOlder} label={c.offer.moderniseExistingSystems} to="modernise-existing-systems" />] },
      ]}
      items={[
        { q: f.whatIsAIFirst, a: f.softwareBuiltWithAI, link: { label: f.seeAIFirstExplained, to: '#ready' } },
        { q: f.isntCustomSoftwareToo, a: f.lessThanItUsed, link: { label: f.seeWhyNow, to: '#signs' } },
        { q: f.howQuicklyCanYou, a: f.within2WeeksOf, link: { label: f.seeHowWeWork, to: '#run' } },
        { q: f.howMuchDoesIt, a: f.aFixedFeeFor, link: { label: f.talkToASpecialist, to: 'contact' } },
        { q: f.whyNotHireOur, a: f.youCanASmall, link: { label: f.seeWhosThereWhen, to: '#ai' } },
        { q: f.whereIsTheTeam, a: f.ourEngineersAreIn, link: { label: f.seeWhyRokkun, to: '#rokkun' } },
        { q: f.isAIWrittenCode, a: f.aSeniorEngineerReviews, link: { label: f.seeTheFoundations, to: '#scope' } },
        { q: f.canYouMoveOur, a: f.yesWeMapIt, link: { label: f.seeHowWeWork, to: '#run' } },
        { q: f.whoOwnsTheCode, a: f.youOwnAllThe, link: { label: f.talkToASpecialist, to: 'contact' } },
      ]}
    />
  );
}
