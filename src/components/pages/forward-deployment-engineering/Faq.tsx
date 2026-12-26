/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouBringIn} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.youSellToLarger, f.yourCoreEngineersSpend, f.yourProductMustRun] },
        { name: f.notTheRightFit, list: [f.yourProductIsSelf, <FitLink key="l" text={f.youNeedMoreEngineers} label={c.offer.productAndSoftwareEngineering} to="product-engineering" />] },
      ]}
      items={[
        { q: f.whatIsForwardDeployment, a: f.engineersWhoWorkAt, link: { label: f.seeTheThreeWays, to: '#offer' } },
        { q: f.howIsThisDifferent, a: f.aRemoteTeamBuilds, link: { label: c.offer.productAndSoftwareEngineering, to: 'product-engineering' } },
        { q: f.whoDoesMyCustomer, a: f.youYouKeepThe, link: { label: f.seeWhyFoundersChoose, to: '#rokkun' } },
        { q: f.wontThisTurnMy, a: f.thatIsTheMain, link: { label: f.seeHowWeSort, to: '#loop' } },
        { q: f.howDoesAIChange, a: f.aIDraftsInstallCode, link: { label: f.seeHowWeWork, to: '#feature' } },
        { q: f.canYouDeployAn, a: f.yesWeInstallIn, link: { label: c.feature.aIEngineering, to: 'ai-engineering' } },
        { q: f.canYouHandleThe, a: f.yesWeAnswerQuestionnaires, link: { label: c.offer.cybersecurityAndAISecurity, to: 'cybersecurity-ai-security' } },
        { q: f.doYourEngineersGo, a: f.mostDeploymentWorkRuns, link: { label: c.top.discussYourProject, to: 'contact' } },
        { q: f.canYouBuildCustom, a: f.yesWorkflowsFieldsReports, link: { label: f.seeCustomiseAndConnect, to: '#offer-2' } },
        { q: f.whoOwnsTheCode, a: f.youDoInstallKits, link: { label: f.seeWhatWeBuild, to: '#build' } },
        { q: f.howDoYouBill, a: f.twoWaysDedicatedForward, link: { label: c.top.discussYourProject, to: 'contact' } },
        { q: f.howDoWeStart, a: f.usuallyWithOneCustomer, link: { label: c.top.discussYourProject, to: 'contact' } },
      ]}
    />
  );
}
