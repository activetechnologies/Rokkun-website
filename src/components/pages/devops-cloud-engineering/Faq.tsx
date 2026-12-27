/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouBringIn} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.yourProductHasPaying, f.youPlanAIFeatures, f.someoneOnYourSide] },
        { name: f.notTheRightFit, list: [f.youNeedOneServer, <FitLink key="l" text={f.youOnlyNeedThe} label={c.offer.aIEngineering} to="ai-engineering" />] },
      ]}
      items={[
        { q: f.doWeNeedKubernetes, a: f.usuallyNotEarlyOn, link: { label: f.seeContainersAndKubernetes, to: '#build' } },
        { q: f.doWeNeedA, a: f.notAtTheStart, link: { label: f.seeHowWeWork, to: '#feature' } },
        { q: f.canYouCutOur, a: f.usuallyYesACost, link: { label: f.seeWhereCloudBills, to: '#bill' } },
        { q: f.whichCloudShouldWe, a: f.theOneYourTeam, link: { label: f.seeOurStack, to: '#stack' } },
        { q: f.canYouRunOur, a: f.yesWeServeModels, link: { label: f.seeAIInProduction, to: '#build' } },
        { q: f.canYouGetUs, a: f.weSetUpThe, link: { label: f.cybersecurityAndAISecurity, to: 'cybersecurity-ai-security' } },
        { q: f.willMovingCloudsOr, a: f.noOldAndNew, link: { label: f.seeMigrations, to: '#build' } },
        { q: f.whoOwnsTheInfrastructure, a: f.youDoFromThe, link: { label: f.seeWhatYouGet, to: '#offer' } },
        { q: f.doYouUseAI, a: f.yesForDraftsOf, link: { label: f.seeWhoDecidesWhat, to: '#feature' } },
        { q: f.howFastCanYou, a: f.signedContractToFirst, link: { label: c.top.discussYourProject, to: 'contact' } },
      ]}
    />
  );
}
