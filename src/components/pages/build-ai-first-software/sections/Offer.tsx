/* build-ai-first-software · What we build: three kinds of software in the shared tabs. */
import LinkedText from '@/components/shared/LinkedText';
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import StudioTabs, { type StudioTab } from '@/components/shared/StudioTabs';
import { content } from '@/content/pages/build-ai-first-software';
import { href } from '@/lib/href';
import { Board, Contract, Portal } from './Samples';

const { offer: o } = content.sections;

const tabs: StudioTab[] = [
  {
    name: o.customerApps, title: o.canCustomersPartnersAnd, text: o.weDesignAndBuild, pointsLabel: o.weDeliver,
    points: [o.customerAndPartnerPortals, o.iOSAndAndroidApps, o.connectedToYourCRM, o.aIThatAnswersFrom],
    gets: [[o.youGet, o.aLiveWebOr], [o.builtWith, [o.react, o.nextJs, o.flutter, o.reactNative]]],
    picture: <Portal />,
  },
  {
    name: o.teamTools, title: o.canYourTeamsStop, text: o.weReplaceSpreadsheetsAnd, pointsLabel: o.weDeliver,
    points: [o.operationsPortalsApprovalWorkflows, o.customCRMCaseManagement, o.dashboardsOnOneAgreed, o.aIThatScoresRisk],
    gets: [[o.youGet, o.internalToolsAndSystem], [o.builtWith, [o.nET, o.java, o.nodeJs, o.python]]],
    picture: <Board />,
  },
  {
    name: o.aIProducts, title: o.canAIDoThe, text: o.weBuildProductsWhere, pointsLabel: o.weDeliver,
    points: [o.agentWorkspacesAndCopilots, o.agentsThatDraftAnd, o.saaSProductsWithUsage, o.everyAgentActionLogged],
    gets: [[o.youGet, o.anAINativeProduct], [o.builtWith, [o.python, o.langGraph, o.mCP, o.aWS]]],
    picture: <Contract />,
  },
];

export default function Offer({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="offer" core under chapter={o.whatWeBuild} eyebrow={o.whatWeBuild} title={o.enterpriseWebAndMobile} lead={o.designedBuiltTestedAnd}>
      <StudioTabs tabs={tabs} />
      <p className="stb-n">
        <span><b>{o.buildBuyOrConnect}</b> <LinkedText text={o.ifAProductAlready} /></span>
        <span className="of-q">{o.dataNotReadyYet}<a className="stb-l" href={href('data-and-systems')}><span>{o.prepareYourDataAnd}</span> <b aria-hidden="true">→</b></a></span>
        <span className="of-q">{o.replacingASystem}<a className="stb-l" href={href('modernise-existing-systems')}><span>{o.moderniseExistingSystems}</span> <b aria-hidden="true">→</b></a></span>
      </p>
    </StudioSection>
  );
}
