/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';
import Shared from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

/** `wide`: the computer layout, where these answers stand in other sections. */
export default function Faq({ wide }: { wide?: boolean }) {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouStart} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.aSeniorSponsorOwns, f.thereIsABusiness, f.theTeamsWhoRun] },
        { name: f.notTheRightFit, list: [f.youWantASpecific, f.aIIsTheGoal, f.leadershipCantTakePart] },
      ]}
      items={[
        { q: f.whatDoServices, a: f.threePartsA, link: { label: f.seeTheThreeParts, to: '#offer' } },
        { q: f.howLongDoesIt, a: f.typically46Weeks, link: { label: f.seeHowItWorks, to: '#method' } },
        { q: f.howIsItPriced, a: f.aFixedFeeAgreed, link: { label: f.seeHowItWorks, to: '#method' } },
        { q: f.howIsThisDifferent, a: f.aWorkshopProducesIdeas, link: { label: f.seeOurMethod, to: '#method' } },
        { q: f.whatDoYouNeed, a: f.anExecutiveSponsorAccess, link: { label: f.seeWhatYouLeave, to: '#outcomes' } },
        { q: f.weAlreadyHavePilots, a: f.yesWeAssessWhether, link: { label: c.top.findYourStartingPoint, to: wide ? '#ways' : '#start' } },
        { q: f.whatHappensAfter, a: f.youReceiveAPilot, link: { label: f.seeThePathForward, to: '#move' } },
      ]}
    />
  );
}
