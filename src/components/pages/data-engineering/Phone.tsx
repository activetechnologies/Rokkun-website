/* data-engineering: the layout for phones and upright tablets (980px and below). Section order is the page order. Words live in src/content/pages/data-engineering.ts. */
import { content, offer, stack, stages, stageWords } from '@/content/pages/data-engineering';
import { Deck, Dock, Drawers, Faq, Head, Hero, Paragraph, Section, Swap, Ticks, Why } from '@/components/phone/kit';
import { Cases } from '@/components/phone/more';
import { Build, Chips, How, Note, Situations, Stack, StartupOffer } from '@/components/phone/startup';
import LinkedText from '@/components/shared/LinkedText';
import PaperFeature from '@/components/shared/PaperFeature';
import { phoneWords as w } from '@/content/site/phone';
import { href } from '@/lib/href';
import { howWeWork } from './howWeWork';

const c = content.sections;

function Problem() {
  return (
    <Situations eyebrow={c.problem.whereStartupsGetStuck} title={c.problem.theProductCreatesMore} lead={c.problem.mostFoundersAndCTOs} start={c.problem.whereWeStart} end={c.problem.oneSetOfNumbers} items={[
      [c.problem.numbersNobodyAgreesOn, c.problem.productSalesAndFinance, c.problem.buildTheFoundation, '#offer-1'],
      [c.problem.anAIFeatureWaiting, c.problem.theModelIsNot, c.problem.makeDataAIReady, '#offer-2'],
      [c.problem.pipelinesThatBreakQuietly, c.problem.aFieldChangesUpstream, c.problem.scaleWhatYouHave, '#offer-3'],
      [c.problem.aDataBillThat, c.problem.warehouseAndToolCosts, c.problem.scaleWhatYouHave, '#offer-3'],
    ]} />
  );
}

/** The stack at the chosen stage: what stands, what is a light version and what can wait. */
function Stage() {
  const s = c.stage;
  const parts = [s.eventTracking, s.connectorsAndDatabaseCopy, s.warehouse, s.testedMetricModels, s.dashboards, s.dataForAI, s.streaming, s.governanceAndCostControl];
  const size: Record<string, number> = { on: 1, lite: 0.5, off: 0 };
  return (
    <Section id="stage">
      <Head eyebrow={s.stageByStage} title={s.theDataStackYour} lead={s.mostStartupsEitherBuild} />
      <Deck look="seg" className="ps-sg" label={s.startupStages}
        top={(
          <figure className="ps-ly">
            <figcaption className="pk-cap"><b>{s.yourDataStack}</b><Swap of={stages.map((x) => x.w)} /></figcaption>
            <ul>{parts.map((name, i) => (
              <li key={name} style={{ '--s0': size[stages[0].l[i]], '--s1': size[stages[1].l[i]], '--s2': size[stages[2].l[i]], '--i': i }}>
                <b>{name}</b><Swap of={stages.map((x) => stageWords[x.l[i] as 'on' | 'lite' | 'off'])} /><i aria-hidden="true"><i /></i>
              </li>
            ))}</ul>
          </figure>
        )}
        items={stages.map((x, i) => ({
          name: x.n, tab: [s.seed, s.seriesA, s.seriesB][i],
          body: (
            <>
              <h3 className="in">{x.n}</h3>
              <p className="in">{x.d}</p>
              <div className="ps-in"><Drawers items={[{ q: w.stageDetails, title: x.n, a: (
                <>
                  <p className="pk-lb ps-dl">{stageWords.now}</p>
                  <Ticks items={x.b} />
                  <Note label={stageWords.skip}>{x.x}</Note>
                  <Note label={stageWords.next}>{x.nx}</Note>
                  <Chips label={stageWords.stack} names={x.t.split(' · ')} />
                </>
              ) }]} /></div>
            </>
          ),
        }))} />
    </Section>
  );
}

function Rokkun() {
  return (
    <Why c={c.rokkun} title={c.rokkun.dataEngineersWhoBuild} end={[c.rokkun.checkedAgainst, c.rokkun.yourDataRoadmap]}
      reasons={[[c.rokkun.seniorByDefault, c.rokkun.engineersWhoHaveBuilt], [c.rokkun.aISpeedsUsUp, c.offer.aIDraftsPipelinesModels], [c.rokkun.readyForWhatComes, c.rokkun.dataIsModelledSo], [c.rokkun.yoursFromDayOne, c.rokkun.pipelinesWarehouseAndDocumentation]]} />
  );
}

function Questions() {
  return (
    <Faq c={c.faq} title={c.faq.beforeYouBringIn}
      fit={[[c.faq.theRightFitWhen, [c.faq.yourProductHasUsers, c.faq.youPlanAIFeatures, c.faq.someoneOnYourSide]], [c.faq.notTheRightFit, [c.faq.youNeedAOne, <>{c.faq.youOnlyNeedThe} <a className="rk-il" href={href('ai-engineering')}>{c.offer.aIEngineering}</a>)</>]]]}
      items={([
        [c.faq.doWeNeedA, c.faq.oftenNotOnDay, c.faq.seeTheStackFor, '#stage'],
        [c.faq.isOurDataReady, c.faq.itDependsOnWhat, c.faq.seeDataForAI, '#build'],
        [c.faq.whoOwnsTheData, c.faq.youDoFromThe, c.faq.seeWhatYouGet, '#offer'],
        [c.faq.canYouWorkWith, c.faq.yesWeBuildOn, c.faq.seeOurStack, '#tech'],
        [c.faq.batchOrRealTime, c.faq.batchForMostReporting, c.faq.seeRealTimeData, '#build'],
        [c.faq.howDoYouKeep, c.faq.weSizeTheWarehouse, c.faq.seeScaleWhatYou, '#offer'],
        [c.faq.howDoYouHandle, c.faq.personalDataIsMasked, c.faq.seePrivacyAndCompliance, '#build'],
        [c.faq.doYouUseAI, c.faq.yesForDraftsOf, c.faq.seeWhoDecidesWhat, '#feature'],
        [c.faq.canYouBuildAnalytics, c.faq.yesWeBuildDashboards, c.offer.productAndSoftwareEngineering, href('product-engineering')],
        [c.faq.howFastCanYou, c.faq.signedContractToFirst, c.top.discussYourProject, href('contact')],
      ] as const).map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['problem', c.problem.whereStartupsGetStuck], ['offer', offer.eyebrow], ['build', c.build.whatWeBuild], ['stage', c.stage.stageByStage], ['tech', c.tech.technologies], ['feature', c.feature.howWeWork], ['cases', c.cases.caseStudies], ['paper', w.whitePaper], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  return (
    <main className="pk-m" id="m">
      <Hero eyebrow={c.top.dataEngineering} title={`${c.top.dataYouCanTrust} ${c.top.fromReportToAI}`} lead={c.top.pipelinesWarehousesAnalyticsAnd} button={c.top.discussYourProject} />
      <Problem />
      <StartupOffer offer={offer} ask={c.top.discussYourProject} />
      <Build page="data-engineering" id="build" eyebrow={c.build.whatWeBuild} title={c.build.theDataWorkStartups} lead={c.build.fromTheNumbersYour} />
      <Stage />
      <Stack eyebrow={c.tech.technologies} title={c.tech.ourDataEngineeringStack} lead={c.tech.openSourceWhereIt} areas={stack} />
      <How of={howWeWork} />
      <Cases page="data-engineering" id="cases" eyebrow={c.cases.caseStudies} title={c.cases.title} lead={<LinkedText text={c.cases.intro} />} />
      <Section id="paper"><PaperFeature page="data-engineering" /></Section>
      <Rokkun />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
