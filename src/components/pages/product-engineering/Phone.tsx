/* product-engineering: the layout for phones and upright tablets (980px and below). Section order is the page order. Words live in src/content/pages/product-engineering.ts. */
import { content, layers, offer, stack } from '@/content/pages/product-engineering';
import { Deck, Dock, Drawers, Faq, Go, Head, Hero, Paragraph, Rows, Section, Swap, Tick, Why } from '@/components/phone/kit';
import { Cases } from '@/components/phone/more';
import { How, Lanes, Situations, Stack, StartupOffer, Steps } from '@/components/phone/startup';
import LinkedText from '@/components/shared/LinkedText';
import PaperFeature from '@/components/shared/PaperFeature';
import { fold } from '@/content/site/fold';
import { phoneWords as w } from '@/content/site/phone';
import { href } from '@/lib/href';
import { howWeWork } from './howWeWork';

const c = content.sections;

function Problem() {
  return (
    <Situations eyebrow={c.problem.whereStartupsGetStuck} title={c.problem.theRoadmapIsGrowing} lead={c.problem.mostFoundersAndCTOs} start={c.problem.whereWeStart} end={c.problem.speedNowAndCode} items={[
      [c.problem.aProductToLaunch, c.problem.investorsWantADate, c.problem.buildYourProduct, '#offer-1'],
      [c.problem.aRoadmapBiggerThan, c.problem.featuresQueueUpWhile, c.problem.scaleTheProduct, '#offer-2'],
      [c.problem.aCodebaseThatSlows, c.problem.eachChangeBreaksSomething, c.problem.reEngineerIt, '#offer-3'],
      [c.problem.customersNowExpectAI, c.problem.theProductWorksAnd, c.problem.aIEngineering, href('ai-engineering')],
    ]} />
  );
}

type Line = readonly [name: string, note: string, tone?: 'ok' | 'on' | 'y'];
/** A small screen: a bar with its address, one large line, rows, and a line under it. */
function Screen({ bar, live, big, act, rows, foot, phone }: { bar: string; live?: string; big?: string; act?: string; rows: readonly Line[]; foot?: string; phone?: boolean }) {
  return (
    <div className="ps-v ps-sn" aria-hidden="true">
      <div className={phone ? 'ph' : undefined}>
        <p><b>{bar}</b>{live && <span>{live}</span>}</p>
        {big && <p className="big"><b>{big}</b>{act && <span>{act}</span>}</p>}
        <ul>{rows.map(([n, x, tone], i) => <li key={n + x + i} className={tone} style={{ '--i': i }}><b>{n}</b><span>{x}</span></li>)}</ul>
        {foot && <p className="ft">{foot}</p>}
      </div>
    </div>
  );
}

/** Twelve parts of a product, one live screen at a time. */
function Build() {
  const b = c.build;
  const screens = [
    <Screen key="1" bar={b.appYourproductCom} big={b.rentDueIn3} act={b.payRent} rows={[[b.repairs, b.s2Open], [b.lease, b.renewsMar]]} foot={b.installedAsAnApp} />,
    <Screen key="2" phone bar={b.goodMorningAsha} live={b.s941} big={b.s3Of4} act={b.workoutsThisWeek} rows={[[b.morningRun, b.s52Km, 'ok'], [b.strength, b.s40Min, 'ok'], [b.eveningYoga, b.s25Min]]} foot={b.allSynced} />,
    <Screen key="3" bar={b.refundRequests} live={b.pending} rows={[[b.booking4821, `${b.s6400} · ${b.approved}`, 'ok'], [b.booking4817, `${b.s2150} · ${b.approved}`, 'ok'], [b.booking4830, `${b.s9900} · ${b.needsApproval}`, 'y']]} foot={b.approvedByMeeraSupport} />,
    <Screen key="4" bar={b.apiYourproductCom} live={b.live} rows={[[`${b.pOST} ${b.v1Shipments}`, `${b.s201} · ${b.s48Ms}`, 'ok'], [`${b.gET} ${b.v1Tracking8812}`, `${b.s200} · ${b.s9Ms}`, 'ok'], [`${b.gET} ${b.v1DriversNear}`, `${b.s200} · ${b.s15Ms}`, 'ok'], [`${b.pOST} ${b.v1WebhooksPartner}`, `${b.s429} · ${b.retried}`, 'y']]} foot={b.modularMonolithTrackingOwn} />,
    <Screen key="5" bar={b.acmeFinance} live={b.growthPlan} rows={[[b.priya, b.owner, 'on'], [b.james, b.admin], [b.lena, b.viewer]]} foot={`${b.seatsUsed}: ${b.s8Of10}`} />,
    <Screen key="6" bar={b.assistant} rows={[[b.draftAListingFor, '', 'on'], [b.brightTwoBedFlat, '']]} foot={`${b.checkedAgainst}: ${b.propertyData} · ${b.photos} · ${b.yourStyleGuide}`} />,
    <Screen key="7" bar={`${b.sELECT} ${b.sumAmount} ${b.fROM} ${b.ledger}`} rows={[[b.rowsScanned, `${b.s2400000} → ${b.s1204}`, 'ok'], [b.queryTime, `${b.s840Ms} → ${b.s9Ms}`, 'ok']]} foot={b.indexAddedAfterReview} />,
    <Screen key="8" bar={b.webhooks} live={b.last5Minutes} rows={[[b.stripe, `${b.paymentSucceeded} · ${b.delivered}`, 'ok'], [b.whatsApp, `${b.bookingConfirmed} · ${b.delivered}`, 'ok'], [b.channelManager, `${b.ratesUpdated} · ${b.retry2Of5}`, 'y'], [b.maps, `${b.etaRequested} · ${b.delivered}`, 'ok']]} />,
    <Screen key="9" phone bar={b.driverOnRoute} live={b.live} big={b.s12Min} act={b.arrivingIn} rows={[[b.raviKA05MJ, '', 'on']]} foot={b.updatedLive} />,
    <Screen key="10" bar={`${b.pR214} · ${b.addSavedAddresses}`} rows={[[b.build, b.passed, 'ok'], [b.tests, b.passed, 'ok'], [b.securityScan, b.passed, 'ok'], [b.preview, b.previewReady, 'on']]} foot={b.pr214PreviewApp} />,
    <Screen key="11" bar={b.testRunRelease2} live={b.covlantAi} big={b.s1284} act={`${b.passed} ${b.s0Failed}`} rows={[[b.signUpAndVerify, b.passed, 'ok'], [b.startSubscription, b.passed, 'ok'], [b.checkoutOnSlowNetwork, b.passed, 'ok']]} />,
    <Screen key="12" bar={b.security} rows={[[b.secretsInVaultNone, '', 'ok'], [b.dataEncryptedAtRest, '', 'ok'], [b.dependencyScanOnEvery, '', 'ok'], [b.auditTrailForEvery, '', 'ok']]} foot={`${b.sOC2} · ${b.hIPAA} · ${b.pCI}: ${b.groundworkReady}`} />,
  ];
  const ways: Record<string, string> = { '#design': '#design', 'ai-engineering.html': href('ai-engineering'), 'data-engineering.html': href('data-engineering'), 'devops-cloud-engineering.html': href('devops-cloud-engineering'), 'qa-engineering.html': href('qa-engineering') };
  return (
    <Section id="build">
      <Head eyebrow={b.whatWeBuild} title={b.everyLayerOfYour} lead={b.oneFullStackTeam} />
      <Deck look="scroll" className="ps-bd" label={b.whatWeBuild} items={layers.map((x, i) => ({
        name: x.n, tab: x.n,
        body: (
          <>
            {screens[i]}
            <p className="pk-lb in">{x.l}</p>
            <h3 className="in">{x.n}</h3>
            <p className="in">{x.b}</p>
            <div className="ps-wn ps-end in"><p className="pk-lb">{b.whereAIHelps}</p><p>{x.a}</p>{x.h && <Go to={ways[x.h]}>{x.t}</Go>}</div>
          </>
        ),
      }))} />
    </Section>
  );
}

/** The same screen twice, as a wireframe and as shipped. A finger moves the line between them. */
function Design() {
  const d = c.design;
  const screen = (
    <>
      <p className="hd"><b>{d.ledgerly}</b><span>{d.help}</span></p>
      <p className="h"><span>{d.openYourBusinessAccount}</span></p>
      <p><span>{d.takesAboutThreeMinutes}</span></p>
      <p className="lb"><span>{d.businessName}</span></p><p className="f"><span>{d.acmeStudioPvtLtd}</span></p>
      <p className="lb"><span>{d.gSTIN}</span></p><p className="f on"><span>{d.s29ABCDE1234F1Z5}</span></p>
      <p className="bt"><span>{d.continue}</span></p>
      <p className="lb c"><span>{d.bankGradeEncryption}</span></p>
    </>
  );
  return (
    <Section id="design">
      <Head eyebrow={c.offer.designAndUX} title={d.screensYourUsersGet} lead={d.ourDesignersWorkIn} />
      <figure className="pk-card ps-cp" data-compare="">
        <figcaption className="pk-cap"><b>{d.wireframe}</b><b>{d.shipped}</b></figcaption>
        <div>
          <div className="wire" aria-hidden="true">{screen}</div>
          <div className="ship" aria-hidden="true">{screen}</div>
          <i aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M6 4 2 8l4 4M10 4l4 4-4 4" /></svg></i>
          <input type="range" min="0" max="100" defaultValue="42" aria-label={d.dragToCompare} />
        </div>
      </figure>
      <Rows numbers items={[
        [d.discoveryAndUXResearch, d.interviewsAnalyticsAndUsability, d.interviewNotesAndSession], [d.uXAndUIDesign, d.journeysWireframesAndPolished, d.layoutOptionsDraftedIn], [d.designSystems, d.tokensAndComponentsIn, d.flagsWhereFigmaAnd],
        [d.designingAIFeatures, d.copilotsChatAndAgents, d.prototypesRunOnThe], [d.accessibility, d.wCAG22AA, d.automatedChecksOnEvery], [d.uXAuditsAndConversion, d.aReviewOfOnboarding, d.readsAnalyticsAndSession],
      ].map(([q, text, ai]) => ({ q, a: <><p>{text}</p><p className="ps-ai"><b>{d.aI}</b><span>{ai}</span></p></> }))} />
    </Section>
  );
}

/** Four stages on one picture of the codebase: the three slow modules are covered by tests, rebuilt beside the old code, then retired. */
function Reeng() {
  const r = c.reeng;
  const slow = [r.checkout, r.bookings, r.reports];
  const stages = [[r.map, r.weReadTheCode, r.mapsDependenciesAndDead, r.picksWhatToFix], [r.protect, r.beforeAnythingMovesWe, r.writesTestsFromCurrent, r.setsWhatMustNever], [r.replace, r.eachPainfulModuleIs, r.draftsTheNewCode, r.reviewsEveryChangeRuns], [r.retire, r.onceTheNewPart, r.findsCodeNobodyCalls, r.signsOffEachRemoval]];
  return (
    <Section id="reeng">
      <Head eyebrow={r.reEngineering} title={r.rebuildWhatSlowsYou} lead={r.bigBangRewritesStall} />
      <Deck look="names" className="ps-re" label={r.stagesOfReEngineering}
        top={(
          <figure>
            <p className="pk-cap"><b>{r.currentCodebase}</b><span><i className="y" />{r.slowsReleases}</span></p>
            <ul>{[r.signIn, r.checkout, r.search, r.bookings, r.notifications, r.reports, r.profiles, r.messaging].map((x) => <li key={x} className={slow.includes(x as typeof r.checkout) ? 'y' : undefined}>{x}<Tick /></li>)}</ul>
            <p className="pk-cap"><b>{r.newModules}</b><span>{r.trafficOnNewModules}</span></p>
            <ul className="new">{slow.map((x, i) => <li key={x} style={{ '--i': i }}><span>{x}</span></li>)}</ul>
            <i className="tr" aria-hidden="true"><i /></i>
            <figcaption><Swap of={[r.threeModulesCauseMost, r.riskyPartsCoveredBy, r.trafficMovingToThe, r.oldCodeRetiredFeatures]} /></figcaption>
          </figure>
        )}
        items={stages.map(([name, text, ai, engineer], i) => ({ name, tab: name, body: <><h3 className="in">{String(i + 1).padStart(2, '0')} {name}</h3><p className="in">{text}</p><Lanes items={[[r.aISpeedsUp, ai], [r.ourEngineerDecides, engineer]]} /></> }))} />
      <Drawers items={[{ q: fold.modernise, title: r.threeWaysToModernise, a: <><Steps items={[[r.refactorInPlace, r.theDesignHoldsAnd], [r.rePlatform, r.theCodeIsFine], [r.rebuildAModule, r.onePartBlocksEverything]]} /><Go to={href('contact')}>{r.askForACode}</Go></> }]} />
    </Section>
  );
}

function Rokkun() {
  return (
    <Why c={c.rokkun} title={c.rokkun.seniorEngineersWhoShip} end={[c.build.checkedAgainst, c.rokkun.yourRoadmap]}
      reasons={[[c.rokkun.seniorByDefault, c.rokkun.engineersWhoHaveScaled], [c.rokkun.aISpeedsUsUp, c.rokkun.aIDraftsCodeTests], [c.rokkun.builtToLastPast, c.rokkun.testsDocumentationAndAn], [c.rokkun.yoursFromDayOne, c.rokkun.codeDesignsAndInfrastructure]]} />
  );
}

function Questions() {
  return (
    <Faq c={c.faq} title={c.faq.beforeYouBringIn}
      fit={[[c.faq.theRightFitWhen, [c.faq.youHaveAProduct, c.faq.youWantSeniorEngineers, c.faq.someoneOnYourSide]], [c.faq.notTheRightFit, [c.faq.youNeedAQuick, c.faq.youNeedALogo]]]}
      items={([
        [c.faq.whoOwnsTheCode, c.faq.youDoFromThe, c.faq.seeWhatYouGet, '#offer'],
        [c.faq.canYouWorkAlongside, c.faq.yesWeJoinYour, c.faq.seeHowWeWork, '#feature'],
        [c.faq.howFastCanYou, c.faq.signedContractToFirst, c.top.discussYourProject, href('contact')],
        [c.faq.howDoYouKeep, c.faq.everyChangeGetsAutomated, c.faq.seeTestAndRelease, '#feature'],
        [c.faq.doYouUseAI, c.faq.yesForDraftsTests, c.faq.seeWhoDecidesWhat, '#feature'],
        [c.faq.shouldWeRewriteOur, c.faq.rarelyFullRewritesStall, c.faq.seeHowWeRe, '#reeng'],
        [c.faq.willOurUsersNotice, c.faq.theyShouldNoticeFaster, c.faq.seeTheFourStages, '#reeng'],
        [c.faq.doYouBuildFull, c.faq.fullStackOneTeam, c.faq.seeEveryLayerWe, '#build'],
        [c.faq.doYouDesignThe, c.faq.bothOurDesignersRun, c.faq.seeDesignAndUX, '#design'],
        [c.faq.monolithMicroservicesOrServerless, c.faq.forMostStartupsA, c.faq.seeAPIsAndBackend, '#build'],
        [c.faq.doWeNeedA, c.faq.itDependsOnWhat, c.faq.seeWebAndMobile, '#build'],
        [c.faq.canYouAddAI, c.faq.yesWeDesignThe, c.problem.aIEngineering, href('ai-engineering')],
        [c.faq.canYouHelpWhen, c.faq.yesWeBuildWith, c.faq.seeSecurityAndCompliance, '#build'],
      ] as const).map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['problem', c.problem.whereStartupsGetStuck], ['offer', offer.eyebrow], ['build', c.build.whatWeBuild], ['design', c.offer.designAndUX], ['reeng', c.reeng.reEngineering], ['tech', c.tech.technologies], ['feature', c.feature.howWeWork], ['cases', c.cases.caseStudies], ['paper', w.whitePaper], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  return (
    <main className="pk-m" id="m">
      <Hero eyebrow={c.top.productAndSoftwareEngineering} title={`${c.top.buildItFast} ${c.top.withoutTheRewrite}`} lead={c.top.seniorEngineersSpedUp} button={c.top.discussYourProject} />
      <Problem />
      <StartupOffer offer={offer} ask={c.top.discussYourProject} />
      <Build />
      <Design />
      <Reeng />
      <Stack eyebrow={c.tech.technologies} title={c.tech.ourProductEngineeringStack} lead={c.tech.provenOpenSourceAnd} areas={stack} />
      <How of={howWeWork} />
      <Cases page="product-engineering" id="cases" eyebrow={c.cases.caseStudies} title={c.cases.title} lead={<LinkedText text={c.cases.intro} />} />
      <Section id="paper"><PaperFeature page="product-engineering" /></Section>
      <Rokkun />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
