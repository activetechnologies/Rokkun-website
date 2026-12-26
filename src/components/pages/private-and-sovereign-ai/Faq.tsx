/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouDecideWhere} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.youHaveAnAI, f.itInvolvesConfidentialPersonal, f.someoneCanMakeThe] },
        { name: f.notTheRightFit, list: [f.youWantACertificate, <FitLink key="l" text={f.noAIUseCase} label={c.journey.aIStrategy} to="ai-strategy" />] },
      ]}
      items={[
        { q: f.doWeNeedSovereign, a: f.rarelyMostCompaniesRun, link: { label: f.seeTheThreeSetups, to: '#levels' } },
        { q: f.willAIProvidersTrain, a: f.notOnTheBusiness, link: { label: f.seeWhoCanSee, to: '#levels' } },
        { q: f.isKeepingOurData, a: f.itCoversDataResidency, link: { label: f.compareTheThreeSetups, to: '#levels' } },
        { q: f.whatDoDataAnd, a: f.whereverYouOperateAI, link: { label: f.seeTestAndProve, to: '#offer' } },
        { q: f.areOpenModelsAs, a: f.closeOnAverageThe, link: { label: f.seeWhatWeBuild, to: '#offer' } },
        { q: f.whenDoesRunningAI, a: f.whenUsageIsHigh, link: { label: f.compareRunningCosts, to: '#levels' } },
        { q: f.doWeHaveTo, a: f.noLyzrIsOur, link: { label: f.seeTheLyzrPartnership, to: '#lyzr' } },
        { q: f.howIsItPriced, a: f.theDataRiskReview, link: { label: f.seeHowItFits, to: '#journey' } },
      ]}
    />
  );
}
