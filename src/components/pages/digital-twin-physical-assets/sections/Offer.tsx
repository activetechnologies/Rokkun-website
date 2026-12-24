/* digital-twin-physical-assets · What we do: the three pieces of a machine's twin, in the shared tabs. */
import LinkedText from '@/components/shared/LinkedText';
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import StudioTabs, { type StudioTab } from '@/components/shared/StudioTabs';
import { Feeds, Lines, Note } from '@/components/shared/TwinSamples';
import { content } from '@/content/pages/digital-twin-physical-assets';
import { href } from '@/lib/href';

const { offer: o, twin, top } = content.sections;

const tabs: StudioTab[] = [
  {
    name: o.connectYourMachines, title: o.canWeSeeEvery, text: o.weBringTheReadings, pointsLabel: o.whatWeDeliver,
    points: [o.linksToYourPLCs, o.energyMaintenanceAndSpares, o.aMapOfEach, o.checksThatFlagA],
    gets: [[o.youGet, [o.liveMachineFeeds, o.assetModel, o.dataChecks].join(' · ')], [o.builtWith, o.oPCUAMQTTPython.split(' · ')]],
    picture: (
      <Feeds label={o.illustrationDataFeedsInto} caption={o.dataFeedsSample} state={o.s5Of5Fresh} ok={o.fresh}
        rows={[[o.pLCTags, o.currentPressureRunHours], [twin.vibrationSensor, o.driveEndBearing], [o.energyMeter, o.kWhPerShift], [twin.maintenanceLog, o.jobsAndParts], [o.eRP, o.sparesInStock]]} />
    ),
  },
  {
    name: o.modelsThatUnderstandThem, title: o.howHealthyIsEach, text: o.weBuildModelsThat, pointsLabel: o.whatWeDeliver,
    points: [o.aHealthScoreAnd, o.processModelsThatLink, o.simulationsOfNewSettings, o.accuracyCheckedAgainstYour],
    gets: [[o.youGet, [o.healthScores, o.processModels, o.accuracyReport].join(' · ')], [o.builtWith, o.pythonScikitLearnPyTorch.split(' · ')]],
    picture: (
      <Lines label={o.illustrationAForecastLine} caption={o.bearingVibrationNext14} state={top.forecast}
        keys={[o.actual, top.forecast, o.likelyRange]} result={twin.alarmInAbout9} look now={220}
        band="M220 70 C260 60 300 50 340 34 L400 22 L400 96 L340 98 C300 104 260 108 220 104Z"
        actual="M0 120 C30 112 60 118 90 100 S150 96 180 88 S210 90 220 87"
        model="M220 87 C260 82 300 74 340 64 L400 56" />
    ),
  },
  {
    name: o.screensAlertsAndAgents, title: o.whoActsOnIt, text: o.wePutTheTwin, pointsLabel: o.whatWeDeliver,
    points: [o.aClearScreenFor, o.alertsThatReachThe, o.agentsThatSuggestThe, o.oneLiveViewAcross],
    gets: [[o.youGet, [o.machineScreens, o.alertsAndAgents, o.multiPlantView].join(' · ')], [o.builtWith, o.langGraphReactNodeJs.split(' · ')]],
    picture: (
      <Note label={o.illustrationAnAgentSuggests} caption={o.maintenanceAgentSample} state={o.needsApproval}
        title={o.changeTheDriveEnd} text={o.vibrationIsRisingAnd}
        facts={[[o.riskOfAStop, o.avoided], [o.plannedWork, o.about6Hours], [o.sparePart, o.inStock]]}
        yes={twin.approve} no={o.reject} done={twin.approvedByMaintenanceLead} />
    ),
  },
];

export default function Offer({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="offer" core under chapter={o.whatWeDo} eyebrow={o.whatWeDo} title={o.whatWeBuildFor} lead={o.threePiecesSizedTo}>
      <StudioTabs tabs={tabs} />
      <p className="stb-n">
        <span><b>{o.notSureWhereTo}</b> <LinkedText text={o.wellTellYouWhich} /></span>
        <span className="of-q">{o.dataNotReadyYet}<a className="stb-l" href={href('data-and-systems')}><span>{o.prepareYourDataAnd}</span> <b aria-hidden="true">→</b></a></span>
        <span className="of-q">{o.readyToTakeAI}<a className="stb-l" href={href('put-ai-to-work')}><span>{o.putAIToWork}</span> <b aria-hidden="true">→</b></a></span>
      </p>
    </StudioSection>
  );
}
