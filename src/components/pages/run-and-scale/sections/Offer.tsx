/* run-and-scale · What we do: the three offerings, in the shared tabs. On desktop the five things we build open one at a time beside the words, with
   the sample under them; on phones and tablets the five are a list and the sample follows. Behaviour: assets/js/pages/run-and-scale/studio.js. */
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import StudioTabs from '@/components/shared/StudioTabs';
import { content } from '@/content/pages/run-and-scale';
import { href } from '@/lib/href';
import { Corrections, Registry, Rollout } from './OfferSamples';

const { build: b, offer: o, gap, top } = content.sections;

type Item = { name: string; text: string; parts: readonly string[] };
const offerings: { name: string; title: string; text: string; gets: readonly string[]; items: readonly Item[]; sample: React.ReactNode }[] = [
  {
    name: b.governance, title: b.canWeTrustIt, text: o.everyAISystemGets, sample: <Registry />,
    gets: [o.riskRegister, o.assuranceReports, o.releaseCriteria],
    items: [
      { name: b.agentRegistry, text: b.oneListOfEvery, parts: [b.owner, b.version, b.whatItCanReach, b.autonomyLevel] },
      { name: b.identityAndLeastPrivilege, text: b.eachAgentHasIts, parts: [b.ownIdentity, b.shortLivedCredentials, b.leastPrivilegeAccess, b.fieldMasking] },
      { name: b.policyEnforcementAndAutonomy, text: b.approvalGatesAndLimits, parts: [b.approvalGates, b.limitsAtTheGateway, b.autonomyRaisedInSteps] },
      { name: b.releaseTesting, text: b.promptInjectionDataLeakage, parts: [b.promptInjection, b.dataLeakage, b.unsafeToolUse, b.pastFailures, b.modelUpgrades] },
      { name: b.auditTrail, text: b.everyActionRecordedWith, parts: [b.agent, b.version, b.ruleApplied, b.approver] },
    ],
  },
  {
    name: b.rollout, title: b.howDoesTheNext, text: o.aIRolledOutTeam, sample: <Rollout />,
    gets: [o.rolloutPlan, o.trainingMaterials, o.handoverDocuments],
    items: [
      { name: b.sharedPlatform, text: b.connectorsMCPServersRetrieval, parts: [b.connectors, b.mCPServers, b.retrieval, b.testSets, b.deploymentTemplates] },
      { name: b.stagedRollout, text: b.shadowThenAssistThen, parts: [b.shadow, b.assist, b.liveWithinLimits, b.featureFlags, b.oneSwitchRollback] },
      { name: b.adoptionAndTraining, text: b.roleBasedTrainingOn, parts: [b.reviewing, b.correcting, b.escalating, b.internalChampions, b.feedbackChannel] },
      { name: b.operatingModelAndOwnership, text: b.whoOwnsEachSystem, parts: [b.systemOwners, b.changeApproval, b.incidentResponse, b.useCaseIntake] },
      { name: b.handover, text: b.codeInfrastructureAsCode, parts: [b.code, b.infrastructureAsCode, b.runbooks, b.testSets, b.documentation] },
    ],
  },
  {
    name: top.operations, title: b.howDoWeSee, text: o.everyStepOfEvery, sample: <Corrections />,
    gets: [o.liveDashboardsPerUse, o.aIGatewayInYour, o.improvementBacklog],
    items: [
      { name: b.tracingAndObservability, text: b.everyRunRecordedStep, parts: [b.inputs, b.sources, b.modelAndToolCalls, b.approvals, gap.cost, b.time, b.outcome] },
      { name: b.monitoringAndAlerts, text: b.qualityDriftLatencyAnd, parts: [b.quality, b.drift, b.latency, gap.cost, b.alertsToOwners] },
      { name: b.orchestrationAndAIGateway, text: b.routesWorkBetweenAgents, parts: [b.agentRouting, b.rightSizedModels, b.providerFailover, b.budgetsPerTeam] },
      { name: b.continuousImprovement, text: b.correctionsBecomeTestsThe, parts: [b.prompt, b.retrieval, b.routing, b.fineTuning, b.distillation, b.reinforcementLearning] },
      { name: b.managedOperations, text: b.onCallIncidentResponse, parts: [b.onCall, b.incidentResponse, b.sLAsPerUseCase, b.costAndPerformanceReviews] },
    ],
  },
];

/** What we build: five rows, one of them always open. */
function Builds({ items, id }: { items: readonly Item[]; id: string }) {
  return (
    <div className="bd">
      <p className="bd-k">{b.whatWeBuild}</p>
      {items.map((x, i) => (
        <div className={i === 0 ? 'bd-i on' : 'bd-i'} key={x.name}>
          <button type="button" aria-expanded={i === 0} aria-controls={`${id}-${i}`}><small>{`0${i + 1}`}</small><span>{x.name}</span><i aria-hidden="true" /></button>
          <div className="bd-a" id={`${id}-${i}`}><div><p>{x.text}</p><ul>{x.parts.map((p) => <li key={p}>{p}</li>)}</ul></div></div>
        </div>
      ))}
    </div>
  );
}

export default function Offer({ v }: { v: Layout }) {
  const d = v === 'd';
  const tabs = offerings.map(({ name, title, text, gets, items, sample }, i) => ({
    name, title, text, gets: [[o.youGet, gets]] as const,
    points: d ? [] : items.map((x) => x.name),
    pointsLabel: d ? undefined : b.whatWeBuild,
    sample: d ? sample : undefined,
    picture: d ? <Builds items={items} id={`builds-${i + 1}`} /> : sample,
  }));
  return (
    <StudioSection v={v} id={d ? 'build' : 'offer'} core chapter={b.whatWeDo} eyebrow={b.whatWeDo} title={o.takeAIFromOne} lead={o.scalingAIBreaksIn}>
      <StudioTabs tabs={tabs} />
      <p className="stb-n">
        <span><b>{b.sizedToWhereYou}</b> {b.mostClientsStartWith}</span>
        <span className="of-q">{b.dataCantLeaveYour}<a className="stb-l" href={href('private-and-sovereign-ai')}><span>{b.privateAndSovereignAI}</span> <b aria-hidden="true">→</b></a></span>
        <span className="of-q">{b.runningPhysicalAssets}<a className="stb-l" href={href('digital-twin-physical-assets')}><span>{d ? b.digitalTwins : b.seeDigitalTwins}</span> <b aria-hidden="true">→</b></a></span>
      </p>
    </StudioSection>
  );
}
