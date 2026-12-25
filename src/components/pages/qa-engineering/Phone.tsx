/* qa-engineering: the layout for phones and upright tablets (980px and below). Section order is the page order. Words live in src/content/pages/qa-engineering.ts. */
import { content, offer } from '@/content/pages/qa-engineering';
import { Deck, Dock, Drawers, Faq, Go, Head, Hero, Paragraph, Section, Tick, Why } from '@/components/phone/kit';
import { Cases } from '@/components/phone/more';
import { Build, How, Lanes, Partner, Situations, StartupOffer } from '@/components/phone/startup';
import CovlantLogo from '@/components/graphics/SvgGraphic06a14cc7';
import LinkedText from '@/components/shared/LinkedText';
import { fold } from '@/content/site/fold';
import { href } from '@/lib/href';
import { howWeWork } from './howWeWork';

const c = content.sections;

function Problem() {
  return (
    <Situations eyebrow={c.problem.whereStartupsGetStuck} title={c.problem.shippingGotFasterTesting} lead={c.problem.mostFoundersAndCTOs} start={c.problem.whereWeStart} end={c.problem.catchBugsBeforeYour} items={[
      [c.problem.customersFindTheBugs, c.problem.everyReleaseIsFollowed, c.problem.ownReleaseQuality, '#offer-2'],
      [c.problem.everyReleaseWaitsOn, c.problem.someoneClicksThroughThe, c.problem.automateYourTesting, '#offer-1'],
      [c.problem.aTestSuiteNobody, c.problem.testsFailAtRandom, c.problem.automateYourTesting, '#offer-1'],
      [c.problem.aIWritesCodeFaster, c.problem.codingAssistantsMeanMore, c.problem.testYourAIFeatures, '#offer-3'],
    ]} />
  );
}

/** The way of a bug: it is found by a customer today, and moves up to where our test catches it. */
function Catch() {
  const k = c.catch;
  const at = [k.pullRequest, k.endToEnd, k.releaseCheck, k.production, k.customer];
  const bugs = [
    [k.aDiscountCodeIs, k.hospitality, k.theTestThatCatches2, k.aGuestWhoWas, 0, k.writesTheCasesFrom, k.addsTheRulesThat],
    [k.loginFailsAfterAn, k.healthAndFitness, k.theTestThatCatches3, k.oneStarReviewsIn, 1, k.runsTheJourneyAcross, k.picksTheDevicesYour],
    [k.theDashboardTimesOut, k.logisticsAndSupplyChain, k.theTestThatCatches4, k.yourBiggestCustomerDuring, 2, k.buildsRealisticTestData, k.setsTheLimitThe],
    [k.aScreenReaderCant, k.fintech, k.theTestThatCatches5, k.aUserComplaintOr, 1, k.flagsIssuesOnEvery, k.testsByHandWhat],
    [k.theAIAssistantQuotes, k.realEstate, k.theTestThatCatches6, k.aScreenshotACustomer, 2, k.scoresEveryAnswer, k.decidesWhatCountsAs],
  ] as const;
  return (
    <Section id="catch">
      <Head eyebrow={k.whereBugsGetCaught} title={k.everyBugGetsCaught} lead={k.pickABugSee} />
      <Deck look="nums" className="ps-cg" label={k.bugs}
        top={(
          <figure className="ps-cf" style={{ '--b0': bugs[0][4], '--b1': bugs[1][4], '--b2': bugs[2][4], '--b3': bugs[3][4], '--b4': bugs[4][4] }}>
            <p className="pk-cap"><b>{k.bugReport}</b><span>{k.today}</span><span>{k.withUs}</span></p>
            <ol>{at.map((x) => <li key={x}><b>{x}</b><i /><i /></li>)}</ol>
            <i className="us" aria-hidden="true"><Bug /></i><i className="td" aria-hidden="true"><Bug /></i>
          </figure>
        )}
        items={bugs.map(([name, field, test, found, place, ai, engineer], i) => ({
          name, tab: String(i + 1).padStart(2, '0'),
          body: (
            <>
              <p className="pk-lb in">{field}</p>
              <h3 className="in">{name}</h3>
              <dl className="ps-2 in"><div><dt>{k.todayFoundBy}</dt><dd>{found}</dd></div><div><dt>{k.withUsCaughtAt}</dt><dd>{at[place]}</dd></div></dl>
              <p className="in">{test}</p>
              <Lanes items={[[k.aIDrafts, ai], [k.engineerDecides, engineer]]} />
            </>
          ),
        }))} />
    </Section>
  );
}
const Bug = () => <svg viewBox="0 0 16 16"><rect x="4.5" y="4.5" width="7" height="9" rx="3.5" /><path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" /></svg>;

/** One pull request through its three steps: what it touches, the tests picked and written, and the sign-off. */
function Covlant() {
  const v = c.covlant;
  const flows = [[v.checkout, 1], [v.bookingSummary, 1], [v.refunds, 1], [v.search, 0], [v.profile, 0]] as const;
  const tests = [[v.unit, v.s14Selected], [v.integration, v.s9Selected], [v.aPI, v.s11Selected, v.s2New], [v.uIEndToEnd, v.s4Selected, v.s2New]] as const;
  const steps = [
    [v.mapTheChange, v.covlant, v.itsCodeGraphALive, v.codeGraph3Of5, <><p className="ps-fl"><b>{v.pricing}{v.discountsTs}</b><em>{v.changed}</em></p><ul className="ps-tr">{flows.map(([n, on]) => <li key={n} className={on ? 'on' : undefined}><b>{n}</b><span>{on ? v.affected : v.notAffected}</span></li>)}</ul></>],
    [v.pickAndWriteTests, v.covlant, v.qualityAgentsPickThe, v.s38Of1240, <ul className="ps-ts" key="t">{tests.map(([n, x, more]) => <li key={n}><b>{n}</b>{more && <em>{more}</em>}<span>{x}</span></li>)}</ul>],
    [v.reviewAndShip, v.rokkunEngineer, v.ourQAEngineerReviews, v.s4NewTestsReviewed, <><ul className="ps-ts">{tests.map(([n]) => <li key={n}><b>{n}</b><span className="ok"><Tick />{v.passed}</span></li>)}</ul><p className="ps-ok"><Tick /><span><b>{v.readyToMerge}</b>{v.signedOffByA}</span></p></>],
  ] as const;
  return (
    <Section id="covlant">
      <Head eyebrow={v.endToEndTesting} title={v.testWhatChangedOn} lead={v.wePartnerWithCovlant} />
      <Deck look="nums" className="ps-cv" label={v.howAPullRequest}
        top={<p className="ps-pr"><small>{v.pullRequest482Sample}</small><b>{v.changeHowDiscountsAre}</b></p>}
        items={steps.map(([name, who, text, sum, picture], i) => ({
          name, tab: String(i + 1).padStart(2, '0'),
          body: (
            <>
              <div className="ps-pc in">{picture}<p className="ps-sm">{sum}</p></div>
              <p className="ps-tg in">{who}</p>
              <h3 className="in">{name}</h3>
              <p className="in">{text}</p>
            </>
          ),
        }))} />
      <Partner label={v.inPartnershipWith} href="https://covlant.ai" name={v.covlantOpensCovlantAi} logo={<CovlantLogo />}>
        <Drawers items={[{ q: fold.covlant, a: <><dl className="ph-cm ps-cm">{[[v.everyLayer, v.unitIntegrationAPIAnd], [v.yourRepository, v.gitHubGitLabOrBitbucket], [v.yourLanguages, v.javaScriptTypeScriptPythonC], [v.yourSetup, v.managedCloudOrOn]].map(([k, t]) => <div key={k}><dt>{k}</dt><dd>{t}</dd></div>)}</dl><p className="pk-src">{v.covlantIsAnIndependent}</p></> }]} />
      </Partner>
      <Go to="#offer-1">{v.seeTestAutomation}</Go>
    </Section>
  );
}

function Rokkun() {
  return (
    <Why c={c.rokkun} title={c.rokkun.qAEngineersWhoShip} end={[c.rokkun.checkedAgainst, c.rokkun.yourNextRelease]}
      reasons={[[c.rokkun.qualityBuiltInNot, c.rokkun.weJoinSprintPlanning], [c.rokkun.aIWritesTestsEngineers, c.rokkun.aIDraftsAndPicks], [c.rokkun.weHoldOurselvesTo, c.rokkun.rokkunIsISO9001], [c.rokkun.yoursFromDayOne, c.rokkun.testsPipelinesReportsAnd]]} />
  );
}

function Questions() {
  return (
    <Faq c={c.faq} title={c.faq.beforeYouBringIn}
      fit={[[c.faq.theRightFitWhen, [c.faq.customersFindBugsBefore, c.faq.releasesWaitOnA, c.faq.youShipAIFeatures]], [c.faq.notTheRightFit, [c.faq.youWantAOne, <>{c.faq.youNeedTheProduct} <a className="rk-il" href={href('product-engineering')}>{c.offer.productAndSoftwareEngineering}</a>)</>]]]}
      items={([
        [c.faq.whenShouldAStartup, c.faq.usuallyOnceCustomersPay, c.faq.seeHowWeAutomate, '#offer-1'],
        [c.faq.canAIWriteOur, c.faq.itCanDraftMost, c.faq.seeHowWeTest, '#covlant'],
        [c.faq.whatDoesCovlantAdd, c.faq.itMapsEachPull, c.faq.seeEndToEnd, '#covlant'],
        [c.faq.howDoYouTest, c.faq.withEvaluationSetsBuilt, c.faq.seeHowWeTest2, '#offer-3'],
        [c.faq.ourTestsAreFlaky, c.faq.rarelyWeFindWhich, c.faq.seeHowWeAutomate, '#offer-1'],
        [c.faq.doYouTestMobile, c.faq.yesAutomatedRunsOn, c.faq.seeWhatWeBuild, '#build'],
        [c.faq.doYouCoverPerformance, c.faq.performanceAndAccessibilityYes, c.faq.cybersecurityAndAISecurity, href('cybersecurity-ai-security')],
        [c.faq.willTestingSlowOur, c.faq.notWhenItIs, c.faq.seeHowWeWork, '#feature'],
        [c.faq.doWeNeedOur, c.faq.notAtTheStart, c.faq.seeHowWeWork, '#feature'],
        [c.faq.whoOwnsTheWork, c.faq.youDoFromThe, c.faq.seeWhatYouGet, '#offer'],
        [c.faq.howFastCanYou, c.faq.signedContractToFirst, c.top.discussYourProject, href('contact')],
      ] as const).map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['problem', c.problem.whereStartupsGetStuck], ['offer', offer.eyebrow], ['build', c.build.whatWeBuild], ['catch', c.catch.whereBugsGetCaught], ['covlant', c.covlant.endToEndTesting], ['feature', c.feature.howWeWork], ['cases', c.cases.caseStudies], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  return (
    <main className="pk-m" id="m">
      <Hero eyebrow={c.top.qAEngineering} title={`${c.top.releaseWithProof} ${c.top.notWithHope}`} lead={c.top.aIWritesAndRuns} button={c.top.discussYourProject} />
      <Problem />
      <StartupOffer offer={offer} ask={c.top.discussYourProject} />
      <Build page="qa-engineering" id="build" eyebrow={c.build.whatWeBuild} title={c.build.theTestingWorkStartups} lead={c.build.fromTheFirstAutomated} />
      <Catch />
      <Covlant />
      <How of={howWeWork} />
      <Cases page="qa-engineering" id="cases" eyebrow={c.cases.caseStudies} title={c.cases.title} lead={<LinkedText text={c.cases.intro} />} />
      <Rokkun />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
