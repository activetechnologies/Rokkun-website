/* The questions of this page. How they look and open: components/shared/Faq.tsx. Words: src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';
import Shared from '@/components/shared/Faq';

const c = content.sections;
const f = c.faq;

export default function Faq() {
  return (
    <Shared
      eyebrow={f.questionsLeadersAsk} title={f.beforeYouBringIn} ask={{ label: f.stillHaveAQuestion, to: 'contact' }}
      fit={[
        { name: f.theRightFitWhen, list: [f.youHaveAProduct, f.youWantSeniorEngineers, f.someoneOnYourSide] },
        { name: f.notTheRightFit, list: [f.youNeedAQuick, f.youNeedALogo] },
      ]}
      items={[
        { q: f.whoOwnsTheCode, a: f.youDoFromThe, link: { label: f.seeWhatYouGet, to: '#offer' } },
        { q: f.canYouWorkAlongside, a: f.yesWeJoinYour, link: { label: f.seeHowWeWork, to: '#feature' } },
        { q: f.howFastCanYou, a: f.signedContractToFirst, link: { label: c.top.discussYourProject, to: 'contact' } },
        { q: f.howDoYouKeep, a: f.everyChangeGetsAutomated, link: { label: f.seeTestAndRelease, to: '#feature' } },
        { q: f.doYouUseAI, a: f.yesForDraftsTests, link: { label: f.seeWhoDecidesWhat, to: '#feature' } },
        { q: f.shouldWeRewriteOur, a: f.rarelyFullRewritesStall, link: { label: f.seeHowWeRe, to: '#reeng' } },
        { q: f.willOurUsersNotice, a: f.theyShouldNoticeFaster, link: { label: f.seeTheFourStages, to: '#reeng' } },
        { q: f.doYouBuildFull, a: f.fullStackOneTeam, link: { label: f.seeEveryLayerWe, to: '#build' } },
        { q: f.doYouDesignThe, a: f.bothOurDesignersRun, link: { label: f.seeDesignAndUX, to: '#design' } },
        { q: f.monolithMicroservicesOrServerless, a: f.forMostStartupsA, link: { label: f.seeAPIsAndBackend, to: '#build' } },
        { q: f.doWeNeedA, a: f.itDependsOnWhat, link: { label: f.seeWebAndMobile, to: '#build' } },
        { q: f.canYouAddAI, a: f.yesWeDesignThe, link: { label: c.problem.aIEngineering, to: 'ai-engineering' } },
        { q: f.canYouHelpWhen, a: f.yesWeBuildWith, link: { label: f.seeSecurityAndCompliance, to: '#build' } },
      ]}
    />
  );
}
