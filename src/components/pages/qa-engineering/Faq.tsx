/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouBringIn} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.customersFindBugsBefore, f.releasesWaitOnA, f.youShipAIFeatures] },
        { name: f.notTheRightFit, list: [f.youWantAOne, <FitLink key="l" text={f.youNeedTheProduct} label={c.offer.productAndSoftwareEngineering} to="product-engineering" />] },
      ]}
      items={[
        { q: f.whenShouldAStartup, a: f.usuallyOnceCustomersPay, link: { label: f.seeHowWeAutomate, to: '#offer-1' } },
        { q: f.canAIWriteOur, a: f.itCanDraftMost, link: { label: f.seeHowWeTest, to: '#covlant' } },
        { q: f.whatDoesCovlantAdd, a: f.itMapsEachPull, link: { label: f.seeEndToEnd, to: '#covlant' } },
        { q: f.howDoYouTest, a: f.withEvaluationSetsBuilt, link: { label: f.seeHowWeTest2, to: '#offer-3' } },
        { q: f.ourTestsAreFlaky, a: f.rarelyWeFindWhich, link: { label: f.seeHowWeAutomate, to: '#offer-1' } },
        { q: f.doYouTestMobile, a: f.yesAutomatedRunsOn, link: { label: f.seeWhatWeBuild, to: '#build' } },
        { q: f.doYouCoverPerformance, a: f.performanceAndAccessibilityYes, link: { label: f.cybersecurityAndAISecurity, to: 'cybersecurity-ai-security' } },
        { q: f.willTestingSlowOur, a: f.notWhenItIs, link: { label: f.seeHowWeWork, to: '#feature' } },
        { q: f.doWeNeedOur, a: f.notAtTheStart, link: { label: f.seeHowWeWork, to: '#feature' } },
        { q: f.whoOwnsTheWork, a: f.youDoFromThe, link: { label: f.seeWhatYouGet, to: '#offer' } },
        { q: f.howFastCanYou, a: f.signedContractToFirst, link: { label: c.top.discussYourProject, to: 'contact' } },
      ]}
    />
  );
}
