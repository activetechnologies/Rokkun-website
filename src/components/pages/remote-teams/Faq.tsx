/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';
import Shared, { FitLink } from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouAddEngineers} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.yourRoadmapNeedsMore, f.youWantEngineersInside, f.youWantAIFirst] },
        { name: f.notTheRightFit, list: [<FitLink key="l" text={f.youWantAFixed} label={c.offer.productAndSoftwareEngineering} to="product-engineering" />, <FitLink key="l" text={f.youNeedEngineersAt} label={c.offer.forwardDeploymentEngineering} to="forward-deployment-engineering" />] },
      ]}
      items={[
        { q: f.howIsARemote, a: f.withOutsourcingYouHand, link: { label: f.seeTheThreeWays, to: '#offer' } },
        { q: f.whoManagesTheEngineers, a: f.youDoLikeThe, link: { label: c.feature.seeSampleTeams, to: '#team' } },
        { q: f.howFastCanEngineers, a: f.signedContractToFirst, link: { label: f.seeHowWeWork, to: '#feature' } },
        { q: f.whereDoTheEngineers, a: f.fromOurBengaluruOffice, link: { label: f.seeBuildOperateTransfer, to: '#offer-3' } },
        { q: f.canTheyWorkFrom, a: f.yesForAVisit, link: { label: c.top.discussYourProject, to: 'contact' } },
        { q: f.whatAboutTimeZones, a: f.ourEngineersShiftTheir, link: { label: c.feature.seeASampleDay, to: '#hours' } },
        { q: f.howDoYourEngineers, a: f.everyEngineerWorksWith, link: { label: f.seeWhatOurTeams, to: '#build' } },
        { q: f.whatIfAnEngineer, a: f.tellUsAndWe, link: { label: f.seeWhyFoundersChoose, to: '#rokkun' } },
        { q: f.whoOwnsTheCode, a: f.youDoByContract, link: { label: c.top.discussYourProject, to: 'contact' } },
        { q: f.howDoYouKeep, a: f.rokkunIsISO27001, link: { label: f.cybersecurityAndAISecurity, to: 'cybersecurity-ai-security' } },
        { q: f.canWeScaleThe, a: f.yesWithTwoWeeks, link: { label: f.seeExtendYourTeam, to: '#offer-1' } },
        { q: f.canWeHireThe, a: f.yesBuildOperateTransfer, link: { label: f.seeBuildOperateTransfer, to: '#offer-3' } },
        { q: f.howDoYouBill, a: f.monthlyForEachDedicated, link: { label: c.top.discussYourProject, to: 'contact' } },
        { q: f.howIsThisDifferent, a: f.aRemoteTeamBuilds, link: { label: c.offer.forwardDeploymentEngineering, to: 'forward-deployment-engineering' } },
      ]}
    />
  );
}
