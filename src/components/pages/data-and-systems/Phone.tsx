/* data-and-systems: the phone layout (640px and below). Section order is the page order. Words live in src/content/pages/data-and-systems.ts. */
import { content, logLines, signCounts } from '@/content/pages/data-and-systems';
import { Deck, Dock, Drawers, Faq, Go, Head, Hero, Offer, Onicx, Paragraph, Rows, Section, Sheets, Swap, Tick, Ticks, Why } from '@/components/phone/kit';
import PaperFeature from '@/components/shared/PaperFeature';
import { phoneWords } from '@/content/site/phone';
import { href } from '@/lib/href';

const c = content.sections;

function Signs() {
  const s = c.signs;
  const r = c.ready;
  return (
    <Section id="signs">
      <Head eyebrow={s.theReadinessGap} title={s.aIRarelyFailsBecause} lead={r.itFailsWhenIt} />
      <div className="pk-card ph-sg" data-signs={JSON.stringify(signCounts)}>
        <div className="ph-sgh">
          <p className="pk-lb">{r.soundsFamiliarTickWhats}</p>
          <p className="pk-sgc" aria-live="polite"><b className="pk-sgn">0</b>{r.s5}</p>
          <h3 className="pk-sgt">{r.signsYourDataNeeds}</h3>
          <i aria-hidden="true">{[1, 2, 3, 4, 5].map((k) => <i key={k} style={{ '--i': k }} />)}</i>
        </div>
        {[s.twoReportsGiveDifferent, s.theSameCustomerAppears, r.anAITestWorked, s.teamsExportDataTo, s.nobodyCanSayWho].map((x) => (
          <label key={x}><input type="checkbox" /><Tick /><span>{x}</span></label>
        ))}
      </div>
      <p className="ph-1"><b><span data-n="">{s.s60}</span>%</b><span>{r.ofAIProjectsWithout} <a className="rk-il" href="https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk">{r.gartnerPredicts}</a></span></p>
    </Section>
  );
}

function Ready() {
  const r = c.ready;
  const items = [
    [r.dataIsReachable, r.aICanGetThe, r.aSourceMapAnd], [r.numbersAreAgreed, r.eachKeyMetricHas, r.aSignedOffMetric], [r.dataIsProtected, r.sensitiveFieldsAreMasked, r.anAccessAndData],
    [r.systemsConnect, r.aICanReadFrom, r.integrationTestsOnLive], [r.someoneOwnsIt, r.aNamedOwnerFor, r.anOwnershipAndHandover],
  ];
  return (
    <Section id="ready">
      <Head eyebrow={r.whatReadyMeans} title={r.readyIsCheckedNot} lead={r.notPerfectGoodEnough} />
      <Deck look="nums" className="ph-rd" label={r.theFiveChecks} last={{ label: r.thenPutAITo, href: href('put-ai-to-work') }} items={items.map(([name, text, proof], i) => ({
        name,
        tab: <><span>{`0${i + 1}`}</span><Tick /></>,
        body: (
          <>
            <h3 className="in">{name}</h3>
            <p className="in">{text}</p>
            <div className="pk-out in"><p className="pk-lb">{r.evidenceYouKeep}</p><p>{proof}</p></div>
          </>
        ),
      }))} />
    </Section>
  );
}

function OfferSection() {
  const o = c.offer;
  const t = c.top;
  const platform = (
    <figure className="ph-sm flat ph-pf">
      <ul>{[t.cRM, t.eRP, o.files, t.documents].map((x, i) => <li key={x} style={{ '--i': i }}>{x}</li>)}</ul>
      <div><p>{o.governedPlatform}</p><b>864,120</b><p>{o.recordsLoaded}</p><dl><dt>{t.duplicatesMerged}</dt><dd>1,406</dd><dt>{o.freshness}</dt><dd>{t.s2Min}</dd></dl><p><Tick />{o.lineageTraced}</p></div>
      <figcaption>{o.sampleRunIllustrative}</figcaption>
    </figure>
  );
  const one = (
    <figure className="ph-sm flat ph-on">
      <figcaption className="pk-cap"><b>{o.revenueThisQuarter}</b><span>{o.s3Versions}</span></figcaption>
      <ul>{[[o.salesReport, o.s431M], [o.financeReport, o.s418M], [o.opsDashboard, o.s396M]].map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>
      <p className="ph-df"><b>{o.s418M}</b><span>{o.oneDefinition}<br />{o.ownerFinance}</span></p>
      <figcaption>{o.revenueThisQuarterSample}</figcaption>
    </figure>
  );
  const log = (
    <figure className="ph-sm flat ph-lg">
      <ol>{logLines.map(([kind, text], i) => <li key={text} className={kind || undefined} style={{ '--i': i }}>{kind ? <Tick /> : <i aria-hidden="true">→</i>}<span>{text}</span></li>)}</ol>
      <figcaption>{o.integrationLogSample}</figcaption>
    </figure>
  );
  const items = [
    { name: o.dataEngineering, title: o.canAIReachAnd, text: o.weConnectYourSources, points: [o.batchAndStreamingPipelines, o.warehousesAndLakehousesWith, o.qualityChecksLineageAnd, o.documentsIndexedForAI], get: o.aGovernedDataPlatform, tools: [o.snowflake, o.databricks, o.bigQuery, o.dbt], link: o.askAboutDataEngineering, picture: platform },
    { name: o.bIAndAnalytics, title: o.willEveryoneUseThe, text: o.weAgreeOneSet, points: [o.kPIDefinitionsAgreedWith, o.dashboardsAndOperationalAlerts, o.aBaselineReportBefore], get: o.kPIDefinitionsAGoverned, tools: [o.tableau, o.powerBI, o.apacheSuperset, o.grafana], link: o.askAboutBIAnd, picture: one },
    { name: o.systemsIntegration, title: o.canAIWorkInside, text: o.weConnectAITo, points: [o.aPIIntegrationWithYour, o.eventsAndQueuesSo, o.controlledWritebackEveryWrite, o.whereAnOlderSystem], get: o.integrationsAICanRead, tools: [o.nodeJs, o.python, o.rESTAPIs, o.kafka], link: o.askAboutSystemsIntegration, picture: log },
  ];
  return (
    <Section id="offer" tone="sky">
      <Head eyebrow={o.whatWeDo} title={o.threeOfferingsTogether} lead={o.weRecommendTheMix2} />
      <Sheets items={items.map((x) => ({
        name: x.name, picture: x.picture,
        body: <Offer title={x.title} text={x.text} chips={[[o.builtWith, x.tools]]} link={x.link}><p className="pk-lb">{o.youGet}</p><p className="ph-gt">{x.get}</p><Drawers items={[{ q: o.weDeliver, a: <Ticks items={x.points} /> }]} /></Offer>,
      }))} />
      <div className="pk-tx ph-lk">
        <p><b>{o.vendorNeutral}</b> {o.weRecommendThePlatform}</p>
        <p>{o.newAppsOrPortals}<br /><Go to={href('build-ai-first-software')}>{o.buildAIFirstSoftware}</Go></p>
        <p>{o.replacingASystem}<br /><Go to={href('modernise-existing-systems')}>{o.moderniseExistingSystems}</Go></p>
      </div>
    </Section>
  );
}

function BuiltForAI() {
  const a = c.ai;
  const rows = [
    [c.offer.freshness, a.updatedOvernight, a.updatedAsTheWork], [a.access, a.checkedWhenADashboard, a.checkedOnEveryRecord], [c.top.documents, a.leftInSharedDrives, a.indexedWithAccessRules],
    [a.definitions, a.writtenIntoEachReport, a.oneLayerThatAI], [a.direction, a.readOnly, a.aIWritesBackValidated],
  ];
  return (
    <Section id="ai">
      <Head eyebrow={a.builtForAI} title={a.reportsCanWaitFor} lead={a.aIReadsAndActs} />
      <Deck look="seg" className="cmp ph-ai2" next={false} label={a.showAPlatform} items={[a.builtForReports, a.builtForAI].map((name) => ({ name, tab: name, body: null }))}
        top={<dl className="ph-cm">{rows.map(([k, x, y], i) => <div key={k} style={{ '--i': i }}><dt>{k}</dt><dd><Swap of={[x, <><Tick />{y}</>]} /></dd></div>)}</dl>} />
    </Section>
  );
}

function Scope() {
  const s = c.scope;
  const parts = [s.pipelines, s.metricDefinitions, s.accessRules, s.eRPIntegration, s.qualityChecks];
  const cases = [[s.useCase1, c.top.invoiceProcessing], [s.useCase2, s.supplierQueries]];
  return (
    <Section id="scope">
      <Head eyebrow={s.howWeScopeIt} title={s.scopedToOneUse} lead={s.weBuildWhatYour} />
      <Deck look="seg" className="cmp ph-sp" label={s.howWeScopeIt} items={cases.map(([k]) => ({ name: k, tab: k, body: null }))}
        top={(
          <figure>
            <h3><Swap of={cases.map(([, name]) => name)} /></h3>
            <ul>
              {parts.map((p, i) => <li key={p} style={{ '--i': i }}><b>{p}</b><Swap of={[s.builtNew, s.reused]} /></li>)}
              <li className="new" style={{ '--i': 5 }}><b><Swap of={[s.documentIndex, s.cRMIntegration]} /></b><Swap of={[s.builtNew, s.newForUseCase]} /></li>
            </ul>
            <figcaption className="pk-cap">{s.illustration}</figcaption>
          </figure>
        )} />
      <p className="pk-tx">{s.theSecondUseCase}</p>
      <div className="ph-oh" id="onicx"><Head eyebrow={s.rokkunONICX} title={s.theFoundationEveryAgent} lead={s.whatWeBuildHere} /></div>
      <Onicx small key4={[['built', s.builtHere], ['later', s.comesInPutAI], ['later', s.comesInRunAnd]]}
        outcome={[s.outcomeLayer, s.comesInRunAnd, 'later']}
        groups={[
          { name: s.theWork, stage: c.ready.putAIToWork, plates: [[s.decisionLayer, '', 'later'], [s.agentsAndWorkflows, '', 'later'], [s.applications, '', 'later']] },
          { name: s.foundation, stage: s.builtHere, plates: [[s.contextAndKnowledge, s.documentsAndRules, 'built'], [s.dataAndOntology, s.oneGovernedPlatform, 'built'], [s.integrations, s.cRMERPFilesAPIs, 'built']] },
        ]}
        rails={{ name: s.threeRails, plates: [[s.govern, s.comesAtScale, 'later'], [s.assure, s.comesAtScale, 'later'], [s.run, s.comesAtScale, 'later']] }} />
    </Section>
  );
}

function Run() {
  const r = c.run;
  const steps = [[r.map, r.weMapTheData, r.aSourceMapAnd], [r.fix, r.weBuildOrRepair, r.pipelinesAndCodeMetric], [r.connectAndTest, r.weConnectTheSystems, r.integrationTestsAndInterface], [r.confirmAndHandOver, r.weRecordTheBaseline, r.aBaselineReportAnd]];
  return (
    <Section id="run">
      <Head eyebrow={r.howItRuns} title={r.fourStepsFromMap} lead={r.eachStepLeavesYou2} />
      <Deck look="side" className="ph-run" label={r.howItRuns} items={steps.map(([name, text, own], i) => ({
        name,
        tab: name,
        body: (
          <>
            {i === 0 && <p className="ph-tag in">{r.startHereFixedScope}</p>}
            <h3 className="in">{name}</h3>
            <p className="in">{text}</p>
            <div className="pk-out in"><p className="pk-lb">{r.youOwn}</p><p>{own}</p></div>
          </>
        ),
      }))} />
      <p className="pk-tx">{r.supportAfterwardsIsOptional}</p>
      <Rows items={[
        { q: r.whatWeNeedFrom, a: <p>{r.accessToTheSystems2} <a className="rk-il" href={href('ai-strategy')}>{c.faq.aIStrategy}</a>.</p> },
        { q: r.coveredInOtherStages, a: <p>{r.strategyAndGovernancePolicy2} <a className="rk-il" href={href('ai-strategy')}>{c.faq.aIStrategy}</a>{r.peopleTrainingAndAdoption} <a className="rk-il" href={href('run-and-scale')}>{r.runAndScale}</a>.</p> },
      ]} />
    </Section>
  );
}

function Questions() {
  const f = c.faq;
  const rows: readonly (readonly [string, string, string?, string?])[] = [
    [f.canYouConnectAI, f.yesWeIntegrateThrough, f.seeHowItIs, '#ai'], [f.willOurSensitiveData, f.sensitiveFieldsAreMasked, f.seeWhatReadyMeans, '#ready'], [f.doWeNeedPerfect, f.noDataNeedsTo, f.seeTheScope, '#scope'],
    [f.doWeNeedTo, f.notNecessarilyWeWork, f.seeTheOfferings, '#offer'], [f.howLongDoesIt, f.aFocusedScopeTypically, f.seeHowItRuns, '#run'], [f.whoOwnsTheCode, f.youDoEverythingIs], [f.howIsTheWork, f.afterTheMapWith, f.talkToASpecialist, href('contact')],
  ];
  return (
    <Faq c={f} title={f.beforeYouStart} items={rows.map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={label && to ? [label, to] : undefined} /> }))}
      fit={[[f.theRightFitWhen, [f.aFirstAIUse, f.dataOwnersCanGive, f.someoneCanDecideOn]], [f.startWithAIStrategy, [f.theFirstAIUse, f.youWantAData], <Go key="g" to={href('ai-strategy')}>{f.seeAIStrategy}</Go>]]} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['signs', c.signs.theReadinessGap], ['ready', c.ready.whatReadyMeans], ['offer', c.offer.whatWeDo], ['ai', c.ai.builtForAI], ['scope', c.scope.howWeScopeIt], ['run', c.run.howItRuns], ['paper', phoneWords.whitePaper], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  const { top: t, rokkun: r } = c;
  return (
    <main className="pk-m ph-ds" id="m">
      <Hero stage={1} eyebrow={t.prepareYourDataAnd} step={t.stepOfMove} title={`${t.getYourDataReady} ${t.beforeAIGoesLive}`} lead={t.weMakeSureAI} button={t.discussYourAIInitiative} />
      <Signs />
      <Ready />
      <OfferSection />
      <BuiltForAI />
      <Scope />
      <Run />
      <Section id="paper"><PaperFeature page="data-and-systems" /></Section>
      <Why c={r} title={r.wePrepareDataFor} lead={r.dataWorkAndAI} end={[r.shapedFor, r.howAIReadsAnd]}
        reasons={[[r.preparedForLiveAI, r.weBuildTheAgents], [r.governedFromDayOne, r.accessControlsAuditTrails], [r.seniorEngineersLeadIt, r.theWorkIsLed], [r.builtToHandOver, r.documentedPipelinesRunbooksAnd]]} />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
