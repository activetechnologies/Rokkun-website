/* data-and-systems · What we do: the three offerings, in the shared tabs. */
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import StudioTabs from '@/components/shared/StudioTabs';
import { content } from '@/content/pages/data-and-systems';
import { href } from '@/lib/href';
import { Log, OneNumber, Platform } from './OfferPictures';

const c = content.sections.offer;
const tabs = [
  {
    name: c.dataEngineering, title: c.canAIReachAnd, text: c.weConnectYourSources,
    points: [c.batchAndStreamingPipelines, c.warehousesAndLakehousesWith, c.qualityChecksLineageAnd, c.documentsIndexedForAI],
    gets: [[c.youGet, c.aGovernedDataPlatform], [c.builtWith, c.snowflakeDatabricksBigQueryDbt.split(' · ')]] as const,
    link: c.askAboutDataEngineering, picture: <Platform />,
  },
  {
    name: c.bIAndAnalytics, title: c.willEveryoneUseThe, text: c.weAgreeOneSet,
    points: [c.kPIDefinitionsAgreedWith, c.dashboardsAndOperationalAlerts, c.aBaselineReportBefore],
    gets: [[c.youGet, c.kPIDefinitionsAGoverned], [c.builtWith, c.tableauPowerBIApache.split(' · ')]] as const,
    link: c.askAboutBIAnd, picture: <OneNumber />,
  },
  {
    name: c.systemsIntegration, title: c.canAIWorkInside, text: c.weConnectAITo,
    points: [c.aPIIntegrationWithYour, c.eventsAndQueuesSo, c.controlledWritebackEveryWrite, c.whereAnOlderSystem],
    gets: [[c.youGet, c.integrationsAICanRead], [c.builtWith, c.nodeJsPythonREST.split(' · ')]] as const,
    link: c.askAboutSystemsIntegration, picture: <Log />,
  },
];

export default function Offer({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="offer" core under chapter={c.whatWeDo} eyebrow={c.whatWeDo} title={v === 'd' ? c.threeOfferingsTogetherData : c.threeOfferingsTogether} lead={c.weRecommendTheMix2}>
      <StudioTabs tabs={tabs.map((t) => ({ ...t, pointsLabel: c.weDeliver, href: '/contact' }))} />
      <p className="stb-n">
        <span><b>{c.vendorNeutral}</b> {c.weRecommendThePlatform}</span>
        <span className="of-q">{c.newAppsOrPortals}<a className="stb-l" href={href('build-ai-first-software')}><span>{c.buildAIFirstSoftware}</span> <b aria-hidden="true">→</b></a></span>
        <span className="of-q">{c.replacingASystem}<a className="stb-l" href={href('modernise-existing-systems')}><span>{c.moderniseExistingSystems}</span> <b aria-hidden="true">→</b></a></span>
      </p>
    </StudioSection>
  );
}
