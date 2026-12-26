/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';
import Shared, { FitLink } from '@/components/shared/Faq';

const f = content.sections.faq;

/** `wide`: the computer layout, where these answers stand in other sections. */
export default function Faq({ wide }: { wide?: boolean }) {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouStart} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.theDataAndSystems, f.aBusinessOwnerAnd, f.someoneCanSetApproval] },
        { name: f.notTheRightFit, list: [f.youWantADemo, <FitLink key="l" text={f.theDataIsntReady} label={f.prepareYourDataAnd} to="data-and-systems" />, <FitLink key="l" text={f.theresNoUseCase} label={f.aIStrategy} to="ai-strategy" />] },
      ]}
      items={[
        { q: f.howLongDoesA, a: f.fromAFewWeeks, link: { label: f.seeHowWeDesign, to: '#flow' } },
        { q: f.howIsAPilot, a: f.eitherAFixedFee, link: { label: f.talkToASpecialist, to: 'contact' } },
        { q: f.whatIfThePilot, a: f.youSeeWhyThe, link: { label: f.seeHowWeDecide, to: wide ? '#decide' : '#prove' } },
        { q: f.whichModelDoYou, a: f.theOneThatDoes, link: { label: f.seeTheOfferings, to: '#offer' } },
        { q: f.howDoYouStop, a: f.answersComeFromYour, link: { label: f.seeHowWeProve, to: wide ? '#score' : '#prove' } },
        { q: f.isOurDataUsed, a: f.noWeUseProvider },
        { q: f.canWeRollBack, a: f.yesEveryReleaseIs },
      ]}
    />
  );
}
