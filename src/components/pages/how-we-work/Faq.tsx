/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';
import Shared from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeWeStartWorking} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      items={[
        { q: f.whatHappensAfterThe, a: f.aSpecialistListensTo, link: { label: c.move.seeTheWaysTo, to: '#ways' } },
        { q: f.howSoonCanWork, a: f.aDiscoveryOrProject, link: { label: c.move.seeTheWaysTo, to: '#ways' } },
        { q: f.howDoYouPrice, a: f.aFixedFeeFor, link: { label: f.seeOurRates, to: 'guide-software-development-rates' } },
        { q: f.whatIfTheScope, a: f.newIdeasGoOn, link: { label: f.seeTheRhythm, to: '#rhythm' } },
        { q: f.willThePeopleWho, a: f.notAlwaysScopingNeeds, link: { label: f.seeWhoYouWork, to: '#people' } },
        { q: f.doYouWorkOn, a: f.mostWorkRunsFrom, link: { label: f.seeTheRhythm, to: '#rhythm' } },
        { q: f.howDoYourEngineers, a: f.aIDraftsCodeTests, link: { label: f.seeEveryCheck, to: '#checks' } },
        { q: f.whatIfTheAI, a: f.weDontStopAt, link: { label: f.seeRokkunMOVE, to: '#move' } },
        { q: f.whoOwnsTheCode, a: f.youDoByContract, link: { label: f.seeWhatYouOwn, to: '#own' } },
        { q: f.howDoYouKeep, a: f.rokkunIsISO27001, link: { label: c.checks.trustAndSecurity, to: 'trust-and-security' } },
        { q: f.whatSupportIsThere, a: f.supportIsOptionalAnd, link: { label: f.seeTheHandover, to: '#own' } },
        { q: f.canWeTakeThe, a: f.yesHandoverIsPlanned, link: { label: c.ways.remoteTeams, to: 'remote-teams' } },
      ]}
    />
  );
}
