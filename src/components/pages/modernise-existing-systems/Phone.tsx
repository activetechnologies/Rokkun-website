/* modernise-existing-systems: the layout for phones and upright tablets (980px and below). Section order is the page order. Words live in src/content/pages/modernise-existing-systems.ts. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/modernise-existing-systems';
import { Deck, Dock, Drawers, Faq, Go, Head, Hero, Offer, Paragraph, Section, Sheets, Swap, Tick, Ticks, Why } from '@/components/phone/kit';
import { Cases, Versus } from '@/components/phone/more';
import { How } from '@/components/phone/startup';
import PaperFeature from '@/components/shared/PaperFeature';
import { phoneWords } from '@/content/site/phone';
import { href } from '@/lib/href';
import { howWeWork } from './howWeWork';

const c = content.sections;

/** Four signs: the question people ask, why it happens, a figure, and the option that usually fits. */
function Signs() {
  const s = c.signs;
  const items = [
    { name: s.speedEveryChangeIs, ask: s.whyDoesASmall, why: s.theCodeIsTangled, sign: s.sideSpreadsheetsAndA, n: s.s1020, fact: s.ofTheBudgetFor, source: `${s.mcKinsey2} ${s.s2020}`, fix: s.moderniseInStages, step: 1,
      url: 'https://www.mckinsey.com/capabilities/platforms-and-solutions/our-insights/tech-debt-reclaiming-tech-equity' },
    { name: s.aIAICantConnect, ask: s.whyCantOurAI, why: s.thePilotRanOn, sign: s.demosThatImpressThen, n: s.s78, fact: s.ofEnterprisesStruggleTo, source: `${s.zapier} ${s.s2025}`, fix: s.keepAndConnect, step: 0,
      url: 'https://www.intelligentcio.com/north-america/2025/10/28/zapier-survey-finds-four-in-five-enterprises-struggling-to-integrate-ai-with-legacy-systems/' },
    { name: s.securityOutOfSupport, ask: s.areWeSafeOn, why: s.thePlatformNoLonger, sign: s.theSameAuditFinding, n: s.s47, fact: s.ofITLeadersSay, source: `${s.pegaAndSavanta} ${s.s2025}`, fix: s.moderniseOrReplace, step: 1,
      url: 'https://www.pega.com/about/news/press-releases/technical-debt-stifling-path-ai-adoption-global-enterprises-says-research' },
    { name: s.costPayingForA, ask: s.whyDoesTheBill, why: s.theLicenceRisesAt, sign: s.payingPerSeatFor, n: s.s79, fact: s.ofUSFederalIT, source: `${s.uSGAO} ${s.s2025}`, fix: s.replaceOrRetire, step: 2,
      url: 'https://files.gao.gov/reports/GAO-25-107795/index.html' },
  ];
  return (
    <Section id="signs">
      <Head eyebrow={s.whyModerniseNow} title={s.oldSystemsDontJust} lead={s.mostStillWorkBut} />
      <Deck look="names" className="pm-sg" label={s.itRarelyArrivesAs} items={items.map((x) => {
        const [tab, name] = x.name.split(' · ');
        return {
          name, tab,
          body: (
            <>
              <p className="pk-lb in">{name}</p>
              <h3 className="in">{x.ask}</h3>
              <p className="in">{x.why}</p>
              <p className="in"><b>{s.howItShowsUp}</b> {x.sign}</p>
              <div className="pm-sf in"><b>{x.n}</b><p>{x.fact} <a href={x.url}>{x.source}</a></p></div>
              <div className="pk-out in"><p className="pk-lb">{s.usuallyFits}</p><Go to="#ready" step={x.step}>{x.fix}</Go></div>
            </>
          ),
        };
      })} />
      <p className="pk-src">{s.figuresArePublishedResearch}</p>
      <div className="pm-big two">
        <b>{s.s4050}</b>
        <p>{s.fasterModernisationTimelinesWith} <a href="https://www.mckinsey.com/featured-insights/highlights/ai-for-it-modernization-faster-cheaper-and-better">{s.mcKinsey}</a></p>
      </div>
    </Section>
  );
}

/** Four options for one system: its six parts change where they stand. */
function Ready() {
  const { ready: r, signs: s, offer: o, top } = c;
  const items = [
    { name: s.keepAndConnect, state: r.wrappedNotChanged, text: r.leaveTheSystemAs, flow: [r.fitsWhenItsStable, r.everyReadAndWrite, r.youEndUpWithAI] },
    { name: s.moderniseInStages, state: r.onePartAtA, text: r.rebuildItOnePiece, flow: [r.fitsWhenItsCentral, r.thePartThatHurts, r.youEndUpWithAModern] },
    { name: r.replace, state: r.allAtOnce, text: r.rebuildItAsYour, flow: [r.fitsWhenItNoLonger, r.rebuiltAsYourOwnOr, r.youEndUpOwning] },
    { name: r.retire, state: r.archivedThenOff, text: r.switchItOffAnd, flow: [r.fitsWhenAnother, r.whatsStillNeeded, r.youEndUpWithOne] },
  ];
  return (
    <Section id="ready">
      <Head eyebrow={r.fourOptions} title={r.notEveryOldSystem} lead={r.weLookAtEach} />
      <Deck look="scroll" className="pm-op" label={r.fourModernisationOptions}
        top={(
          <div className="pm-sys" aria-hidden="true">
            <p className="pk-cap"><b><Swap of={items.map((x) => x.state)} /></b><span>{r.illustration}</span></p>
            <div>
              <ul>{[o.orders, o.billing, r.stock, r.users, top.reports, r.archive].map((x, i) => <li key={x} style={{ '--i': i } as CSSProperties}><span>{x}</span></li>)}</ul>
              <p className="api">{r.aPILayer}</p>
              <p className="ag"><Tick />{r.aIAgentConnected}</p>
            </div>
          </div>
        )}
        items={items.map((x) => ({ name: x.name, tab: x.name, body: <><h3 className="in">{x.name}</h3><p className="in">{x.text}</p><Ticks className="in" items={x.flow} /></> }))} />
      <p className="pk-tx">{r.youllKnowWhichOption}</p>
    </Section>
  );
}

function OfferSection() {
  const { offer: o, top, ready: r } = c;
  const map = (
    <figure className="pm-ui">
      <p className="pk-cap"><b>{o.modernisationMapSample.split(' · ')[0]}</b><span>{o.sample}</span></p>
      <ul className="pm-po">{[[o.orderApp, o.pHP52009, o.modernise], [o.billing, o.nET4, o.connect], [top.reports, o.s38Reports, o.rebuild], [o.warehouseDB, o.s12MRows, o.keep], [o.oldCRM, o.duplicate, r.retire]].map(([name, what, option], i) => (
        <li key={name} className={i < 3 ? 'ok' : undefined}><span><b>{name}</b>{what}</span><em>{option}</em></li>
      ))}</ul>
    </figure>
  );
  const screens = (
    <figure className="pm-ui pm-2s">
      <p className="pk-cap"><b>{o.oldScreen}</b><span>{o.sample}</span></p>
      <table aria-hidden="true"><tbody>
        <tr>{[o.ord, o.cust, o.amt, o.st].map((x) => <th key={x}>{x}</th>)}</tr>
        {[[top.s4821, top.hARBOURFDS, o.s124000, top.h], [top.s4823, top.kESTRELLB, top.s86050, top.p]].map((row) => <tr key={row[0]}>{row.map((x) => <td key={x}>{x}</td>)}</tr>)}
      </tbody></table>
      <p className="pk-cap"><b>{o.newScreen}</b></p>
      <div className="nw"><p><b>{o.order4821}</b><span>{top.harbourFoods}</span></p><p><span>{o.amount}</span><b>{o.s1240002}</b></p><p><span>{o.status}</span><em>{top.delayed}</em></p></div>
      <figcaption><b>{o.s412}</b> {o.testsMatchTheOld}</figcaption>
    </figure>
  );
  const rehearsal = (
    <figure className="pm-ui">
      <p className="pk-cap"><b>{o.migrationRehearsal3}</b><span>{o.sample}</span></p>
      <ul>{[[o.customers, o.s48210], [o.orders, o.s1204882], [o.invoices, o.s382115], [o.revenueTotal, o.s482M]].map(([name, n]) => <li key={name}><Tick /><span>{name}</span><b>{n}</b><em>{o.match}</em></li>)}</ul>
      <figcaption>{o.passThreshold100}. {o.reportsCompared} <b>{o.s38Of38}</b> {o.giveTheSameNumbers}.</figcaption>
    </figure>
  );
  const items = [
    { name: o.assessAndMap, title: o.whatDoWeHave, text: o.weMapTheSystem, get: o.aSystemMapA, tools: [o.aICodeAnalysis, o.architectureReview, o.dataProfiling], link: c.run.askAboutAModernisation, picture: map,
      points: [o.aMapOfThe, o.whatItDoesToday, o.howPeopleUseIt, o.optionsForEachPart] },
    { name: o.reEngineerTab, title: o.howDoWeChange, text: o.weRebuildTheSystem, get: o.modernServicesRedesigned, tools: [o.nET, o.java, o.nodeJs, o.react, o.flutter, o.aWSAzureAndGoogle], link: o.askAboutReEngineering, picture: screens,
      points: [o.backEndsRebuiltAs, o.uXAndUIRedesigned, o.aPIsSoAIAnd, o.aIReadsOldCode] },
    { name: o.dataAndCutover, title: o.willOurDataAnd, text: o.weMoveYourData, get: o.migratedAndReconciledDataMatching, tools: [o.postgreSQL, o.sQLServer, o.snowflake, o.bigQuery, o.dbt], link: o.askAboutDataMigration, picture: rehearsal,
      points: [o.sourceToTargetMapping, o.cleansingAndDeDuplication, o.migrationRehearsedOnReal, o.reconciliationReportParityAnd] },
  ];
  return (
    <Section id="offer" tone="sky">
      <Head eyebrow={o.whatWeDo} title={o.threePartsOfEvery} lead={o.forWebAndMobile} />
      <Sheets items={items.map((x) => ({ name: x.name, picture: x.picture, body: (
        <Offer title={x.title} text={x.text} chips={[[o.builtWith, x.tools]]} link={x.link}>
          <p className="pk-lb">{o.youGet}</p><p className="pm-get">{x.get}</p>
          <Drawers items={[{ q: o.weDeliver, a: <Ticks items={x.points} /> }]} />
        </Offer>
      ) }))} />
      <div className="pk-tx ph-lk">
        <p><b>{o.connectBeforeYouRebuild}</b> {o.wellTellYouIf}</p>
        <p>{o.dataNotReadyYet}<br /><Go to={href('data-and-systems')}>{o.prepareYourDataAnd}</Go></p>
        <p>{o.newAppsOrPortals}<br /><Go to={href('build-ai-first-software')}>{o.buildAIFirstSoftware}</Go></p>
      </div>
    </Section>
  );
}

/** Records on the old side: found, measured, mapped, cleaned, then copied and checked. */
function Scope() {
  const s = c.scope, o = c.offer;
  const items = [[s.inventory, s.everyTableFileIntegration], [s.profile, s.dataQualityMeasuredBefore], [s.map, s.sourceToTargetRules], [s.clean, s.duplicatesRemovedGapsFixed], [s.rehearse, s.theMigrationRunOn], [s.reconcile, s.countsTotalsAndFields]];
  const flaws = [6, 13, 21];
  const side = (kind: string) => <div className={kind}>{Array.from({ length: 24 }, (_, i) => <i key={i} className={flaws.includes(i) ? 'bad' : undefined} style={{ '--i': (i % 4) + Math.floor(i / 4) } as CSSProperties} />)}</div>;
  return (
    <Section id="scope">
      <Head eyebrow={s.yourData} title={s.yourDataComesWith} lead={s.dataIsUsuallyThe} />
      <Deck look="nums" className="pm-dt" label={s.sixStepsEveryMigration}
        top={(
          <div className="pm-mv" aria-hidden="true">
            <p className="pk-cap"><b>{s.oldSystemAgainstNew}</b><span>{c.ready.illustration}</span></p>
            <div className="pm-mg">{side('old')}<svg viewBox="0 0 60 116" preserveAspectRatio="none">{[12, 35, 58, 81, 104].map((y) => <path key={y} d={`M0 ${y}H60`} pathLength="1" />)}</svg>{side('new')}</div>
            <p className="pk-cap"><span>{o.old}</span><span className="ok"><Tick />{s.s100Match}</span><span>{c.top.new}</span></p>
          </div>
        )}
        items={items.map(([name, text], i) => ({ name, tab: `0${i + 1}`, body: <><h3 className="in">{name}</h3><p className="in">{text}</p></> }))} />
      <p className="pk-tx"><b>{s.afterCutover}</b> {s.everyReportAndDashboard}</p>
      <p className="pk-tx">{s.only} <b>{s.s36}</b> {s.ofDataMigrationProjects} <b>{s.s54}</b> {s.ranLate} <a className="rk-il" href="https://www.experian.co.uk/blogs/latest-thinking/data-and-innovation/data-migration-pro-research-study/">{s.experian} {s.s2018}</a></p>
      <Go to={href('data-and-systems')}>{o.prepareYourDataAnd}</Go>
    </Section>
  );
}

function Risk() {
  const a = c.ai;
  return (
    <Section id="ai">
      <Head eyebrow={a.lowerRisk} title={a.bigEnoughToCarry} lead={a.aFailedCutoverOn} />
      <p className="pk-lb pm-cl">{a.whosThereWhenIt2}</p>
      <Versus label={a.whosThereWhenIt} us={a.rokkun} others={[{ tab: a.freelancer, name: a.aFreelancer }, { tab: a.ownTeam, name: a.yourOwnSmallTeam }, { tab: a.consultancy, name: a.aGlobalConsultancy }]} rows={[
        { name: a.reEngineeringExperience, them: [a.oftenTheirFirstSystem, a.builtTheSystemRarely, a.deepPricedForThe], us: a.manyComplexSystemsRe },
        { name: a.knowingTheOldSystem, them: [a.learnedAsTheyGo, a.heldByOneOr, a.aLargeTeamAt], us: a.capturedInTestsAnd },
        { name: a.ifCutoverGoesWrong, them: [a.noTestedPlanOne, a.fixedUnderPressure, a.aFormalPlanSized], us: a.aRollbackRehearsedBefore },
        { name: a.backupsAndRecovery, them: [a.rarelyPlanned, a.testedAfterTheFirst, a.formalAndCostly], us: a.testedBeforeGoLive },
        { name: a.supportAfterGoLive, them: [a.bestEffortIfTheyre, a.officeHours, a.contractedPricedForThe], us: a.sLAsAgreedPerSystem },
      ]} />
      <p className="pk-ink">{a.weStayToSupport} {a.whatWeChange}</p>
    </Section>
  );
}

function Asked() {
  const f = c.faq;
  const rows: readonly (readonly [string, string, string?, string?])[] = [
    [f.shouldWeRewriteFrom, f.usuallyInStagesA, f.seeTheFourOptions, '#ready'], [f.howDoYouAvoid, f.oldAndNewRun, f.seeHowWeWork, '#run'], [f.howLongDoesIt, f.theModernisationMapTakes, f.seeHowWeWork, '#run'],
    [f.whichTechnologiesDoYou, f.pHPNETAndJava, f.seeWhatWeDo, '#offer'], [f.willWeLoseData, f.noRecordMovesWithout, f.seeHowYourData, '#scope'], [f.doesAIDoThe, f.aIHelpsUsRead],
    [f.canWeKeepChanging, f.yesBecauseWeWork], [f.willOurTeamsHave, f.noWeRedesignThe], [f.whatDoesItCost, f.theMapIsA, f.talkToASpecialist, href('contact')], [f.whoOwnsTheResult, f.youOwnAllThe],
  ];
  return (
    <Faq c={f} title={f.beforeYouModernise}
      items={rows.map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={label && to ? [label, to] : undefined} /> }))}
      fit={[[f.theRightFitWhen, [f.aSystemTheBusiness, f.aIOrNewIntegrations, f.youNeedItTo]],
        [f.notTheRightFit, [f.theSystemRunsOn, <>{f.youNeedABrand} <a className="rk-il" href={href('build-ai-first-software')}>{c.offer.buildAIFirstSoftware}</a>)</>]]]} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['signs', c.signs.whyModerniseNow], ['ready', c.ready.fourOptions], ['offer', c.offer.whatWeDo], ['scope', c.scope.yourData], ['ai', c.ai.lowerRisk], ['run', c.run.howWeWork], ['proof', c.proof.caseStudies], ['paper', phoneWords.whitePaper], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  const { top: t, rokkun: r } = c;
  return (
    <main className="pk-m pm" id="m">
      <Hero eyebrow={t.moderniseExistingSystems} title={`${t.moderniseYourCore} ${t.withoutStoppingIt}`} lead={t.weReEngineerOlder} button={t.discussYourSystem} />
      <Signs />
      <Ready />
      <OfferSection />
      <Scope />
      <Risk />
      <How of={howWeWork} />
      <Cases page="modernise-existing-systems" eyebrow={c.proof.caseStudies} title={c.proof.title} lead={c.proof.intro} />
      <Section id="paper"><PaperFeature page="modernise-existing-systems" /></Section>
      <Why c={r} title={r.aPartnerYouCan} end={[r.yoursToKeep, r.allCodeIPAnd2]}
        reasons={[[r.s19YearsOfBusiness, r.complexSystemsBuiltAnd], [r.builtToTheBay, r.theSameSpeedAnd], [r.weBuildTheAI, r.s40AIAndML], [r.yoursToKeep, r.allCodeIPAnd]]} />
      <Asked />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
