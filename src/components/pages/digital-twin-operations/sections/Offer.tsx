/* digital-twin-operations · What we do: the three parts of an operations twin, in the shared tabs. */
import LinkedText from '@/components/shared/LinkedText';
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import StudioTabs, { type StudioTab } from '@/components/shared/StudioTabs';
import { Feeds, Lines, Note } from '@/components/shared/TwinSamples';
import { content } from '@/content/pages/digital-twin-operations';
import { href } from '@/lib/href';

const { offer: o, what } = content.sections;

const tabs: StudioTab[] = [
  {
    name: o.workflowMapping, title: o.whereDoesTheWork, text: o.weJoinTheTime, pointsLabel: o.whatWeDeliver,
    points: [o.readOnlyConnectionsTo, o.oneEventLogCase, o.theRealRoutesWith, o.eachRouteCheckedWith],
    gets: [[o.youGet, [o.eventLog, o.routeMap, o.ownerChecks].join(' · ')], [o.builtWith, o.pythonSQLDbtPM4Py.split(' · ')]],
    picture: (
      <Feeds label={o.illustrationFourSystemsRead} caption={o.recordsReadIntoThe} state={o.s4Of4Read} ok={o.read}
        rows={[[what.eRP, o.ordersAndInvoices], [what.helpdesk, o.ticketsAndHandoffs], [o.warehouseSystem, o.picksAndShipments], [what.hRSystem, o.joinersAndAccessRequests]]} />
    ),
  },
  {
    name: o.simulationAndForecasting, title: o.canWeTrustWhat, text: o.weTurnTheMap, pointsLabel: o.whatWeDeliver,
    points: [o.arrivalRatesRoutingRules, o.staffApproversAndWorking, o.aReplayOfLast, o.forecastsOfQueuesAnd],
    gets: [[o.youGet, [o.simulationModel, o.replayCheck, o.forecasts].join(' · ')], [o.builtWith, o.pythonSimPyApromoreMLflow.split(' · ')]],
    picture: (
      <Lines label={o.illustrationTheModelsReplay} caption={o.ticketsResolvedPerDay} state={o.lastQuarter}
        keys={[o.actual, o.replay, o.likelyRange]} result={o.within3OfLast}
        band="M0 98 C40 90 70 104 110 86 S170 70 210 78 S290 58 330 66 S380 52 400 54 L400 82 C380 80 360 94 330 92 S250 104 210 104 S150 96 110 112 S40 118 0 124Z"
        actual="M0 112 C40 104 70 118 110 98 S170 84 210 92 S290 70 330 80 S380 66 400 68"
        model="M0 110 C40 102 72 114 110 100 S172 82 210 90 S288 72 330 78 S378 64 400 66" />
    ),
  },
  {
    name: o.decisionTestingAndTracking, title: o.whichChangeAndDid, text: o.weTestTheChanges, pointsLabel: o.whatWeDeliver,
    points: [o.scenariosForEachChange, o.aDecisionNoteYour, o.alertsWhenAQueue, o.weeklyTrackingOfThe],
    gets: [[o.youGet, [o.scenarios, o.decisionNotes, o.trackingAgainstToday].join(' · ')], [o.builtWith, o.pythonReactPowerBI.split(' · ')]],
    picture: (
      <Note label={o.illustrationATestedChange} caption={o.decisionNoteSample} state={o.needsSignOff}
        title={o.raiseTheApprovalLimit} text={o.simulatedOnLastQuarter}
        facts={[[o.stepItActsOn, o.approval], [o.assumption, o.repeatSuppliersMake60], [o.tracked, o.daysToPurchaseOrder]]}
        yes={o.signOff} no={o.sendBack} done={o.signedOffByThe} />
    ),
  },
];

export default function Offer({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="offer" core under chapter={o.whatWeDo} eyebrow={o.whatWeDo} title={o.threePartsOfEvery} lead={o.weMapTheReal}>
      <StudioTabs tabs={tabs} />
      <p className="stb-n">
        <span><b>{o.notSureWhereTo}</b> <LinkedText text={o.wellTellYouWhich} /></span>
        <span className="of-q">{o.dataNotReadyYet}<a className="stb-l" href={href('data-and-systems')}><span>{o.prepareYourDataAnd}</span> <b aria-hidden="true">→</b></a></span>
        <span className="of-q">{o.readyToTakeAI}<a className="stb-l" href={href('put-ai-to-work')}><span>{o.putAIToWork}</span> <b aria-hidden="true">→</b></a></span>
      </p>
    </StudioSection>
  );
}
