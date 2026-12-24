/* modernise-existing-systems · What we do: the three parts of a modernisation in the shared tabs. */
import StudioSection, { type Layout } from '@/components/shared/StudioSection';
import StudioTabs, { type StudioTab } from '@/components/shared/StudioTabs';
import { content } from '@/content/pages/modernise-existing-systems';
import { href } from '@/lib/href';
import { OldAndNew, Rehearsal, SystemMap } from './Samples';

const { offer: o } = content.sections;

const tabs: StudioTab[] = [
  {
    name: o.assessAndMap, title: o.whatDoWeHave, text: o.weMapTheSystem, pointsLabel: o.weDeliver,
    points: [o.aMapOfThe, o.whatItDoesToday, o.howPeopleUseIt, o.optionsForEachPart],
    gets: [[o.youGet, o.aSystemMapA], [o.builtWith, [o.aICodeAnalysis, o.architectureReview, o.dataProfiling]]],
    picture: <SystemMap />,
  },
  {
    name: o.reEngineerTab, title: o.howDoWeChange, text: o.weRebuildTheSystem, pointsLabel: o.weDeliver,
    points: [o.backEndsRebuiltAs, o.uXAndUIRedesigned, o.aPIsSoAIAnd, o.aIReadsOldCode],
    gets: [[o.youGet, o.modernServicesRedesigned], [o.builtWith, [o.nET, o.java, o.nodeJs, o.react, o.flutter, o.aWSAzureAndGoogle]]],
    picture: <OldAndNew />,
  },
  {
    name: o.dataAndCutover, title: o.willOurDataAnd, text: o.weMoveYourData, pointsLabel: o.weDeliver,
    points: [o.sourceToTargetMapping, o.cleansingAndDeDuplication, o.migrationRehearsedOnReal, o.reconciliationReportParityAnd],
    gets: [[o.youGet, o.migratedAndReconciledDataMatching], [o.builtWith, [o.postgreSQL, o.sQLServer, o.snowflake, o.bigQuery, o.dbt]]],
    picture: <Rehearsal />,
  },
];

export default function Offer({ v }: { v: Layout }) {
  return (
    <StudioSection v={v} id="offer" core under chapter={o.whatWeDo} eyebrow={o.whatWeDo} title={o.threePartsOfEvery} lead={v === 'd' ? o.forWebAndMobile : o.forWebApplicationsMobile}>
      <StudioTabs tabs={tabs} />
      <p className="stb-n">
        <span><b>{o.connectBeforeYouRebuild}</b> {o.wellTellYouIf}</span>
        <span className="of-q">{o.dataNotReadyYet}<a className="stb-l" href={href('data-and-systems')}><span>{o.prepareYourDataAnd}</span> <b aria-hidden="true">→</b></a></span>
        <span className="of-q">{o.newAppsOrPortals}<a className="stb-l" href={href('build-ai-first-software')}><span>{o.buildAIFirstSoftware}</span> <b aria-hidden="true">→</b></a></span>
      </p>
    </StudioSection>
  );
}
