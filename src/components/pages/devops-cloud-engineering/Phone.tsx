/* devops-cloud-engineering: the layout for phones and upright tablets (980px and below). Section order is the page order. Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content, leaks, offer, stack } from '@/content/pages/devops-cloud-engineering';
import { Dock, Drawers, Faq, Head, Hero, Paragraph, Section, Ticks, Why } from '@/components/phone/kit';
import { Cases } from '@/components/phone/more';
import { Build, Chips, How, Note, Situations, Stack, StartupOffer } from '@/components/phone/startup';
import LinkedText from '@/components/shared/LinkedText';
import { href } from '@/lib/href';
import { howWeWork } from './howWeWork';

const c = content.sections;

function Problem() {
  return (
    <Situations eyebrow={c.problem.whereStartupsGetStuck} title={c.problem.theProductGrewThe} lead={c.problem.mostFoundersAndCTOs} start={c.problem.whereWeStart} end={c.problem.releasesAnyEngineerCan} items={[
      [c.problem.releasesOnlyOnePerson, c.problem.deploysAreManualAnd, c.problem.buildThePlatform, '#offer-1'],
      [c.problem.outagesCustomersFindFirst, c.problem.thereAreNoUseful, c.problem.scaleAndCutCosts, '#offer-3'],
      [c.problem.aCloudBillThat, c.problem.idleServersOversizedDatabases, c.problem.scaleAndCutCosts, '#offer-3'],
      [c.problem.aSecurityReviewThat, c.problem.aLargeCustomerSends, c.problem.buildThePlatform, '#offer-1'],
    ]} />
  );
}

/** The bill as a document: 29 of its 100 squares are waste, and each of the six places opens what it is and how we fix it. */
function Bill() {
  const b = c.bill;
  return (
    <Section id="bill">
      <Head eyebrow={b.cloudCost} title={b.yourCloudBillIs} lead={b.companiesEstimate29Of} />
      <div className="pk-card ps-bl">
        <p className="pk-cap"><b>{b.monthlyCloudBill}</b><span>{c.offer.sample}</span></p>
        <div className="ps-29" aria-hidden="true">{Array.from({ length: 100 }, (_, i) => <i key={i} className={i > 70 ? 'y' : undefined} style={{ '--i': i }} />)}</div>
        <p className="ps-29t"><b><span data-n="">29</span>%</b> <span>{b.ofCloudSpendIs}</span></p>
        <Drawers items={leaks.map((x) => ({ q: x.q, a: (
          <>
            <p className="ps-tl">{x.c}</p>
            <Note label={b.whyItMatters}>{x.f}{x.u && <> <a className="rk-il" href={x.u} target="_blank" rel="noopener">{x.s}</a></>}</Note>
            <p className="pk-lb ps-dl">{b.howWeFixIt}</p>
            <Ticks items={x.b} />
            <p className="pk-lb ps-dl">{b.howItStaysFixed}</p>
            <Ticks items={x.p} />
            <Chips label={b.oftenBuiltWith} names={x.t.split(' · ')} />
          </>
        ) }))} />
        <div className="ps-tot"><p>{c.problem.whereWeStart}</p><p>{b.aCostReviewIn}</p></div>
      </div>
      <p className="pk-src">{b.sourceForThe29} <a href={leaks[2].u} target="_blank" rel="noopener">{b.flexera2026StateOf}</a></p>
    </Section>
  );
}

function Rokkun() {
  return (
    <Why c={c.rokkun} title={c.rokkun.cloudEngineersWhoBuild} end={[c.rokkun.checkedAgainst, c.rokkun.yourProductRoadmap]}
      reasons={[[c.rokkun.seniorByDefault, c.rokkun.engineersWhoHaveRun], [c.rokkun.aISpeedsUsUp, c.offer.aIDraftsInfrastructureCode], [c.rokkun.sizedForYourStage, c.rokkun.weBuildWhatYour], [c.rokkun.yoursFromDayOne, c.rokkun.infrastructureCodePipelinesAnd]]} />
  );
}

function Questions() {
  return (
    <Faq c={c.faq} title={c.faq.beforeYouBringIn}
      fit={[[c.faq.theRightFitWhen, [c.faq.yourProductHasPaying, c.faq.youPlanAIFeatures, c.faq.someoneOnYourSide]], [c.faq.notTheRightFit, [c.faq.youNeedOneServer, <>{c.faq.youOnlyNeedThe} <a className="rk-il" href={href('ai-engineering')}>{c.offer.aIEngineering}</a>)</>]]]}
      items={([
        [c.faq.doWeNeedKubernetes, c.faq.usuallyNotEarlyOn, c.faq.seeContainersAndKubernetes, '#build'],
        [c.faq.doWeNeedA, c.faq.notAtTheStart, c.faq.seeHowWeWork, '#feature'],
        [c.faq.canYouCutOur, c.faq.usuallyYesACost, c.faq.seeWhereCloudBills, '#bill'],
        [c.faq.whichCloudShouldWe, c.faq.theOneYourTeam, c.faq.seeOurStack, '#tech'],
        [c.faq.canYouRunOur, c.faq.yesWeServeModels, c.faq.seeAIInProduction, '#build'],
        [c.faq.canYouGetUs, c.faq.weSetUpThe, c.faq.cybersecurityAndAISecurity, href('cybersecurity-ai-security')],
        [c.faq.willMovingCloudsOr, c.faq.noOldAndNew, c.faq.seeMigrations, '#build'],
        [c.faq.whoOwnsTheInfrastructure, c.faq.youDoFromThe, c.faq.seeWhatYouGet, '#offer'],
        [c.faq.doYouUseAI, c.faq.yesForDraftsOf, c.faq.seeWhoDecidesWhat, '#feature'],
        [c.faq.howFastCanYou, c.faq.signedContractToFirst, c.top.discussYourProject, href('contact')],
      ] as const).map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['problem', c.problem.whereStartupsGetStuck], ['offer', offer.eyebrow], ['build', c.build.whatWeBuild], ['bill', c.bill.cloudCost], ['tech', c.tech.technologies], ['feature', c.feature.howWeWork], ['cases', c.cases.caseStudies], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  return (
    <main className="pk-m" id="m">
      <Hero eyebrow={c.top.devOpsAndCloudEngineering} title={`${c.top.shipEveryDay} ${c.top.runAtAnyScale}`} lead={c.top.cloudReleasesAndOn} button={c.top.discussYourProject} />
      <Problem />
      <StartupOffer offer={offer} ask={c.top.discussYourProject} />
      <Build page="devops-cloud-engineering" id="build" eyebrow={c.build.whatWeBuild} title={c.build.theInfrastructureWorkStartups} lead={c.build.fromTheFirstDeploy} />
      <Bill />
      <Stack eyebrow={c.tech.technologies} title={c.tech.ourDevOpsAndCloud} lead={c.tech.managedServicesWhereThey} areas={stack} />
      <How of={howWeWork} />
      <Cases page="devops-cloud-engineering" id="cases" eyebrow={c.cases.caseStudies} title={c.cases.title} lead={<LinkedText text={c.cases.intro} />} />
      <Rokkun />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
