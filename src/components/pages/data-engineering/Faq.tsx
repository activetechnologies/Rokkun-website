/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouBringIn} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.yourProductHasUsers, f.youPlanAIFeatures, f.someoneOnYourSide] },
        { name: f.notTheRightFit, list: [f.youNeedAOne, <FitLink key="l" text={f.youOnlyNeedThe} label={c.offer.aIEngineering} to="ai-engineering" />] },
      ]}
      items={[
        { q: f.doWeNeedA, a: f.oftenNotOnDay, link: { label: f.seeTheStackFor, to: '#stage' } },
        { q: f.isOurDataReady, a: f.itDependsOnWhat, link: { label: f.seeDataForAI, to: '#build' } },
        { q: f.whoOwnsTheData, a: f.youDoFromThe, link: { label: f.seeWhatYouGet, to: '#offer' } },
        { q: f.canYouWorkWith, a: f.yesWeBuildOn, link: { label: f.seeOurStack, to: '#stack' } },
        { q: f.batchOrRealTime, a: f.batchForMostReporting, link: { label: f.seeRealTimeData, to: '#build' } },
        { q: f.howDoYouKeep, a: f.weSizeTheWarehouse, link: { label: f.seeScaleWhatYou, to: '#offer' } },
        { q: f.howDoYouHandle, a: f.personalDataIsMasked, link: { label: f.seePrivacyAndCompliance, to: '#build' } },
        { q: f.doYouUseAI, a: f.yesForDraftsOf, link: { label: f.seeWhoDecidesWhat, to: '#feature' } },
        { q: f.canYouBuildAnalytics, a: f.yesWeBuildDashboards, link: { label: c.offer.productAndSoftwareEngineering, to: 'product-engineering' } },
        { q: f.howFastCanYou, a: f.signedContractToFirst, link: { label: c.top.discussYourProject, to: 'contact' } },
      ]}
    />
  );
}
