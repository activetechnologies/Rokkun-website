/* put-ai-to-work · What we do: the three offerings, in the shared tabs. Each opens on its words and the techniques it uses. */
import LinkedText from '@/components/shared/LinkedText';
import { Up } from '@/components/shared/Up';
import type { Layout } from '@/components/shared/StudioSection';
import StudioTabs from '@/components/shared/StudioTabs';
import { content } from '@/content/pages/put-ai-to-work';
import { href } from '@/lib/href';
import { AgentRun, Invoice, ReleaseGate } from './Samples';
import Techniques, { type Technique } from './Techniques';

const { build: b, flow, offer: o, stack } = content.sections;

const applied: Technique[] = [
  [b.documentAIAndOCR, b.readScansPDFsAnd, b.pullTotalsAndLine],
  [b.computerVision, b.inspectDetectAndClassify, b.spotDefectsOnA],
  [b.rAGAndEnterpriseSearch, b.answersFromYourApproved, b.aPolicyQuestionAnswered],
  [b.conversationalAndVoiceAI, b.chatAndVoiceThat, b.supplierQueriesAnsweredBy],
  [b.predictiveML, b.forecastingScoringAndAnomaly, b.flagTransactionsLikelyTo],
  [b.reinforcementLearningAndFine, b.modelsThatImproveFrom, b.anAgentLearnsWhich],
];
const agents: Technique[] = [
  [b.multiStepAgents, b.agentsThatCarryA, b.checkAClaimQuery],
  [b.deepAgents, b.agentsThatPlanInvestigate, b.traceWhyAMachine],
  [b.multiAgentSystems, b.severalSpecialisedAgentsThat, b.oneAgentReadsContracts],
  [b.humanInTheLoop, b.approvalsReviewQueuesAnd, b.paymentsAboveALimit],
  [b.mCPAndToolConnections, b.agentsConnectedToYour, b.anAgentReadsThe],
];
const platform: Technique[] = [
  [b.evaluationGates, b.aReleaseGoesOut, b.version14BlockedUntil],
  [b.stagedReleaseAndRollback, b.newVersionsReachA, b.s10OfCasesOn],
  [b.versionedPromptsAndModels, b.codePromptsModelSettings, b.knowExactlyWhatProduced],
  [b.tracingAndCostTracking, b.everyCaseTracedAcross, b.costPerCorrectCase],
  [b.yourCloudOrOn, b.environmentsInYourCloud, b.dataStaysInYour],
];

const tabs = [
  {
    name: b.appliedAIAndML, title: b.isItAccurateEnough, text: b.modelsThatReadDocuments,
    points: [o.modelsTestedOnYour, o.accuracySpeedAndCost], tools: b.pyTorchHuggingFaceOpenAI,
    link: o.askAboutAppliedAI, label: b.whatWeBuild6, items: applied, sample: <Invoice />,
  },
  {
    name: flow.agents, title: b.canItActSafely, text: b.agentsThatRunMulti,
    points: [o.agentsRunningInYour, o.approvalStepsAtYour, o.testsForEveryPath], tools: b.langGraphMCPCrewAIAutoGen,
    link: o.askAboutAgents, label: b.whatWeBuild5, items: agents, sample: <AgentRun />,
  },
  {
    name: b.platformAndDevOps, title: b.willItRunReliably, text: b.whereYourAIRuns,
    points: [o.productionSetupInYour, o.releasePipelineWithTest, o.rollbackAndRecoveryRunbooks], tools: b.kubernetesTerraformGitHubActions,
    link: o.askAboutPlatformAnd, label: b.whatWeBuild5, items: platform, sample: <ReleaseGate />,
  },
];

function Body({ v }: { v: Layout }) {
  return (
    <>
      <StudioTabs
        tabs={tabs.map(({ tools, label, items, sample, ...t }, i) => ({
          ...t, pointsLabel: b.youGet, gets: [[b.builtWith, tools.split(' · ')]] as const, href: href('contact'),
          picture: <>{v === 'm' && sample}<Techniques id={`tq${i + 1}`} label={label} items={items} /></>,
        }))}
      />
      <p className="stb-n">
        <span><b>{b.modelNeutral}</b> <LinkedText text={b.weWorkWithOpenAI} /></span>
        <span className="of-q">{b.dataCantLeaveYour}<a className="stb-l" href={href('private-and-sovereign-ai')}><span>{b.privateAndSovereignAI}</span> <b aria-hidden="true">→</b></a></span>
        <span className="of-q">{stack.whereDoesItSit}<button type="button" className="stb-l tls-o" data-stack="" aria-haspopup="dialog"><span>{stack.rokkunONICX}</span> <b aria-hidden="true">→</b><Up /></button></span>
      </p>
    </>
  );
}

export default function Offer({ v }: { v: Layout }) {
  if (v === 'm') {
    return (
      <section className="s st-core" id="offer" data-ch={b.whatWeDo}>
        <div className="w">
          <div className="hd">
            <span className="eb rv">{b.whatWeDo}</span>
            <h2 className="h2 kt">{b.everyKindOfAI}</h2>
            <p className="ld rv st-lead">{b.threeOfferingsOneFor}</p>
          </div>
          <Body v={v} />
        </div>
      </section>
    );
  }
  return (
    <section className="sec st-core" id="offer">
      <div className="wrap">
        <div className="head st-head" data-short="">
          <div>
            <p className="eb" data-rv="">{b.whatWeDo}</p>
            <h2 className="h2" data-rv="">{b.everyKindOfAI}</h2>
          </div>
          <p className="st-lead" data-rv="">{b.threeOfferingsOneFor}</p>
        </div>
        <Body v={v} />
      </div>
    </section>
  );
}
