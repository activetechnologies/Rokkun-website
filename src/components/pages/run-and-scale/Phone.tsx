/* run-and-scale: the phone layout (640px and below). Section order is the page order. Words live in src/content/pages/run-and-scale.ts. */
import { connectedSystems, content, reviews, traceSteps, traceWords } from '@/content/pages/run-and-scale';
import { Deck, Dock, Drawers, Faq, Go, Head, Hero, Named, Offer, Onicx, Paragraph, Rows, Section, Sheets, Swap, Ticks, Why } from '@/components/phone/kit';
import PaperFeature from '@/components/shared/PaperFeature';
import { phoneWords } from '@/content/site/phone';
import { href } from '@/lib/href';

const c = content.sections;

/* The network: one use case and its three systems, then twenty with 44 connections. The same drawing at every visit. */
const LINKS = [3, 3, 2, 2, 2, 3, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2];
const systemY = (i: number) => 14 + i * 24.5;
const nodes = (() => {
  let seed = 7;
  const random = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const order = [9, ...LINKS.map((_, i) => i).filter((i) => i !== 9)];
  return order.map((place, k) => {
    const x = 10 + (place % 4) * 28;
    const y = 12 + Math.floor(place / 4) * 31;
    const base = Math.round((Math.floor(place / 4) * 5) / 4);
    const to: number[] = [];
    for (let q = 0; q < LINKS[k]; q++) {
      let j = k === 0 ? [0, 2, 5][q] : Math.max(0, Math.min(5, base + [0, 1, -1, 2, -2][Math.floor(random() * 5)]));
      while (to.includes(j)) j = (j + 1) % 6;
      to.push(j);
    }
    return { x, y, to };
  });
})();

function Gap() {
  const g = c.gap;
  const rows = [
    [g.access, g.theTeamThatBuilt, g.nobodyHasTheFull, g.from4UseCases], [g.cost, g.oneBillOneOwner, g.costsRiseWithEvery, g.from7UseCases], [g.failures, g.anEngineerReadsThe, g.nobodyCanTraceWhy, g.from10UseCases],
    [g.newUseCases, g.builtCarefullyOnce, g.builtFromScratchAgain, g.from14UseCases], [g.improvement, g.tunedByHand, g.noRouteFromCorrections, g.from18UseCases],
  ];
  const facts = [[g.s362, g.ofMiddleMarketFirms, g.rSM2026, 'https://rsmus.com/insights/services/digital-transformation/rsm-middle-market-ai-survey.html'],
    [g.s222, g.ofOrganisationsUnder1B, g.mcKinsey2026, 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai'],
    [g.s7, g.ofMidMarketFirms, g.everestGroup2026, 'https://www.constructionworld.in/policy-updates-and-economic-news/mid-market-firms-accelerate-agentic-ai-adoption/87808']];
  return (
    <Section id="gap">
      <Head eyebrow={g.whyScalingStalls} title={g.oneUseCaseIs} lead={g.mostCompaniesHaveAI} />
      <Deck look="seg" className="cmp ph-nw" next={false} label={g.numberOfUseCases} items={[g.s1UseCase, g.s20UseCases].map((name) => ({ name, tab: name, body: null }))}
        top={(
          <>
            <figure>
              <svg viewBox="0 0 300 150" aria-hidden="true">
                {nodes.map((n, k) => <g key={k} className={k ? 'n' : 'n first'} style={{ '--i': k }}>
                  {n.to.map((j) => <path key={j} d={`M${n.x} ${n.y}C${n.x + 60} ${n.y} 166 ${systemY(j)} 216 ${systemY(j)}`} />)}
                  <circle cx={n.x} cy={n.y} r={k ? 5 : 7} />
                </g>)}
                {connectedSystems.map((s, i) => <g key={s} className="s"><rect x="216" y={systemY(i) - 10.5} width="82" height="21" /><text x="257" y={systemY(i)} textAnchor="middle" dominantBaseline="central">{s}</text></g>)}
              </svg>
              <figcaption><p><b><Swap of={['3', '44']} /></b>{g.directConnections}</p><p>{g.teams} <b><Swap of={['1', '4']} /></b></p></figcaption>
            </figure>
            <dl className="ph-cm">{rows.map(([k, one, many, from], i) => <div key={k} style={{ '--i': i }}><dt>{k}<em>{from}</em></dt><dd><Swap of={[one, many]} /></dd></div>)}</dl>
          </>
        )} />
      <Deck look="figures" tone="tint" className="ph-fg" next={false} label={g.whyScalingStalls} items={facts.map(([n, text, source, url]) => ({
        name: n, tab: n, body: <><p className="in">{text}</p><p className="pk-src in"><a href={url}>{source}</a></p></>,
      }))} />
      <p className="pk-tx">{g.rSMsConclusionScalingAI}</p>
    </Section>
  );
}

function Layer() {
  const l = c.layer;
  return (
    <Section id="layer" tone="pale">
      <Head eyebrow={l.theApproach} title={l.everyAgentWeBuild} lead={l.theSixLayersYou} />
      <Onicx key4={[['built', l.addedHere], ['before', l.builtEarlier]]}
        outcome={[l.outcomeLayer, l.everyAgentAgainstIts, 'built']}
        groups={[
          { name: l.theWork, stage: l.putAIToWork, plates: [[l.decisionLayer, l.bestMethodPerStep, 'before'], [l.agentsAndWorkflows, l.whoDoesWhichStep, 'before'], [l.applications, l.wherePeopleUseAI, 'before']] },
          { name: l.foundation, stage: l.getAIReady, plates: [[l.contextAndKnowledge, l.documentsAndRules, 'before'], [l.dataAndOntology, l.oneGovernedPlatform, 'before'], [l.integrations, l.cRMERPFilesAPIs, 'before']] },
        ]}
        rails={{ name: l.threeRails, plates: [[l.govern, l.whatAIMayDo, 'built'], [l.assure, l.proofItWorks, 'built'], [l.run, l.liveAndAffordable, 'built']] }} />
      <ul className="pk-ul ph-41">{[[l.s41, l.governAndAssureSecurity], [l.s43, l.runAndAssureObservability]].map(([n, t]) => <li key={n}><b>{n}</b><span>{t}</span></li>)}</ul>
      <p className="pk-tx">{l.theGovernRailCovers}</p>
    </Section>
  );
}

function OfferSection() {
  const { offer: o, build: b } = c;
  const items = [
    { name: b.governance, title: b.canWeTrustIt, text: o.everyAISystemGets, get: [o.riskRegister, o.assuranceReports, o.releaseCriteria], tools: b.trustModelOWASPTop10, link: o.askAboutGovernance,
      build: [[b.agentRegistry, b.oneListOfEvery], [b.identityAndLeastPrivilege, b.eachAgentHasIts], [b.policyEnforcementAndAutonomy, b.approvalGatesAndLimits], [b.releaseTesting, b.promptInjectionDataLeakage], [b.auditTrail, b.everyActionRecordedWith]] },
    { name: b.rollout, title: b.howDoesTheNext, text: o.aIRolledOutTeam, get: [o.rolloutPlan, o.trainingMaterials, o.handoverDocuments], tools: b.terraformKubernetesGitHubActions, link: o.askAboutRollout,
      build: [[b.sharedPlatform, b.connectorsMCPServersRetrieval], [b.stagedRollout, b.shadowThenAssistThen], [b.adoptionAndTraining, b.roleBasedTrainingOn], [b.operatingModelAndOwnership, b.whoOwnsEachSystem], [b.handover, b.codeInfrastructureAsCode]] },
    { name: c.top.operations, title: b.howDoWeSee, text: o.everyStepOfEvery, get: [o.liveDashboardsPerUse, o.aIGatewayInYour, o.improvementBacklog], tools: b.openTelemetryLangSmithArizeGrafana, link: o.askAboutOperations,
      build: [[b.tracingAndObservability, b.everyRunRecordedStep], [b.monitoringAndAlerts, b.qualityDriftLatencyAnd], [b.orchestrationAndAIGateway, b.routesWorkBetweenAgents], [b.continuousImprovement, b.correctionsBecomeTestsThe], [b.managedOperations, b.onCallIncidentResponse]] },
  ];
  return (
    <Section id="offer" tone="sky">
      <Head eyebrow={b.whatWeDo} title={o.takeAIFromOne} lead={o.scalingAIBreaksIn} />
      <Sheets items={items.map((x) => ({ name: x.name, body: (
        <Offer title={x.title} text={x.text} label={o.youGet} points={x.get} chips={[[b.builtWith, x.tools.split(' · ')]]} link={x.link}>
          <Drawers items={[{ q: b.whatWeBuild, hint: x.build.map(([name]) => name).join(' · '), a: <Named items={x.build as [string, string][]} /> }]} />
        </Offer>
      ) }))} />
      <div className="pk-tx ph-lk">
        <p><b>{b.sizedToWhereYou}</b> {b.mostClientsStartWith}</p>
        <p><b>{b.modelNeutral}</b> {b.weWorkWithOpenAI}</p>
        <p>{b.dataCantLeaveYour}<br /><Go to={href('private-and-sovereign-ai')}>{b.privateAndSovereignAI}</Go></p>
        <p>{b.runningPhysicalAssets}<br /><Go to={href('digital-twin-physical-assets')}>{b.digitalTwins}</Go></p>
      </div>
    </Section>
  );
}

/** Four systems on a map, cheaper to the right and more trusted towards the top; every review moves them. */
function Portfolio() {
  const p = c.portfolio;
  const tiers = [c.top.suggests, c.top.actsWithApproval, c.top.actsWithinLimits];
  const place = [13.5, 18.7, 23.9, 29.1];
  return (
    <Section id="portfolio">
      <Head eyebrow={p.prove} title={p.isTheReturnGrowing} lead={p.eachReviewShowsEvery} />
      <Deck look="nums" className="cmp ph-rm6" label={p.illustrationAPortfolioOf} items={reviews.notes.map((_, i) => ({ name: `${p.review} ${i + 1}`, tab: i + 1, body: null }))}
        top={(
          <figure>
            <p className="pk-cap"><b><Swap of={reviews.notes.map((_, i) => `${p.review} ${i + 1}`)} /></b><span>{c.gap.illustration}</span></p>
            <div className="mp" aria-hidden="true">
              {[...tiers].reverse().map((t) => <p key={t}>{t}</p>)}
              {reviews.cases.map((u, k) => <i key={u.name} className={`u${k}`} style={Object.fromEntries(u.cost.flatMap((v, r) => [[`--x${r}`, `${(6 + ((100 - v) / 30) * 88).toFixed(1)}%`], [`--y${r}`, `${((2 - u.tier[r]) * 33.333 + place[k]).toFixed(1)}%`]]))}><i /></i>)}
            </div>
            <p className="pk-cap ax"><span>{p.baseline}</span><span>{p.s30Lower}</span></p>
            <p className="nt"><Swap of={reviews.notes} /></p>
            <ul>{reviews.cases.map((u, k) => (
              <li key={u.name}><i className={`u${k}`} aria-hidden="true" /><b>{u.name}</b>
                <Swap className="r" of={u.cost.map((v, r) => (r ? <><Down />{100 - v}%<small> {reviews.lower}</small></> : p.baseline))} />
                <Swap of={u.tier.map((t) => tiers[t])} /></li>
            ))}</ul>
          </figure>
        )} />
      <Rows items={[
        { q: p.howAutonomyIsEarned, a: <><dl className="ph-cm">{[[tiers[0], p.aIDraftsAPerson], [tiers[1], p.aIActsOnceA], [tiers[2], p.routineCasesGoThrough]].map(([k, t]) => <div key={k}><dt>{k}</dt><dd>{t}</dd></div>)}</dl><p>{p.aSystemMovesUp}</p></> },
        { q: p.whatWeReviewWith, a: <Ticks items={[c.top.costPerCorrectOutcome, p.accuracyAndCorrections, p.adoptionByEachTeam, p.incidentsAndSLAPerformance, p.nextCandidateUseCases]} /> },
      ]} />
    </Section>
  );
}
const Down = () => <i className="dn" aria-hidden="true">↓</i>;

function Trace() {
  const t = c.trace;
  const rows = [[t.invoiceReceived, t.input, t.s02s], [t.invoiceRead, t.documentAI, t.s26s], [t.matchedToThePO, t.rules, t.s01s], [t.accountCoded, t.model, t.s13s], [t.accountsPayableReview, t.person, ''], [t.postedToTheERP, t.toolERP, t.s06s]];
  const loop = [[t.s01TraceTheRun, t.rUN30418IsFlagged], [t.s02FindTheCause, t.theModelCodedLaptop], [t.s03TurnItInto, t.theInvoiceJoinsThe], [t.s04PickTheFix, t.aPromptChangeIt], [t.s05Release, t.aFinanceLeadSigns2]];
  return (
    <Section id="trace">
      <Head eyebrow={c.build.continuousImprovement} title={t.everyRunRecordedEvery} lead={t.tracingStartsInThe2} />
      <Deck look="seg" className="ph-tr" next={false} label={t.everyRunRecordedEvery} items={[
        { name: t.exampleTrace, tab: t.exampleTrace, body: (
          <>
            <p className="pk-cap in"><b>{c.top.rUN30418}</b><span>{t.invoiceProcessingFinance}</span></p>
            <Deck look="rows" tone="bare" className="in ph-wt" next={false} label={t.exampleTrace} items={rows.map(([name, kind, time], i) => ({
              name,
              tab: <><span>{name}{i === 4 && <em>{t.s1Correction}</em>}</span><small>{time || kind}</small><i aria-hidden="true"><i className={i === 4 ? 'pk-gr y' : 'pk-gr'} style={{ '--i': i * 2, left: `${traceSteps[i].start}%`, width: `${traceSteps[i].end - traceSteps[i].start}%` }} /></i></>,
              body: <><dl className="ph-cm in"><div><dt>{traceWords.in}</dt><dd>{traceSteps[i].came}</dd></div><div><dt>{traceWords.out}</dt><dd>{traceSteps[i].left}</dd></div></dl><p className="in">{traceSteps[i].why}</p></>,
            }))} />
            <p className="pk-cap ph-tot in">{t.s6Steps48s}</p>
          </>
        ) },
        { name: t.theImprovementLoop, tab: t.theImprovementLoop, body: (
          <>
            <p className="pk-cap in"><b>{t.howThatCorrectionShips}</b><span>{t.v13} → {t.v14}</span></p>
            <ol className="ph-lp">{loop.map(([k, text]) => <li className="in" key={k}><h3>{k.split(' · ')[1]}</h3><p>{text}</p></li>)}</ol>
            <p className="pk-out in">{t.runsForEverySystem}</p>
          </>
        ) },
      ]} />
    </Section>
  );
}

/** Who does what: the marker of each job slides between Rokkun, both and your team. */
function Run() {
  const r = c.run;
  const jobs = [r.approvalsAndReviews, r.monitoringAndSupport, r.incidentsAndFixes, r.releasesAndImprovement, r.infrastructureAndPatches, r.costAndQualityReviews];
  const who = ['200001', '220021', '222222'];
  const names = [r.rokkun, r.shared, r.yourTeam];
  return (
    <Section id="run">
      <Head eyebrow={r.runItTogether} title={r.youChooseWhoRuns} lead={r.yourPeopleAlwaysMake} />
      <Deck look="seg" className="ph-who" next={false} label={r.whoRunsIt}
        items={[[r.weRunIt, r.weRunTheAI], [r.together, r.yourTeamMonitorsThe], [r.youRunIt, r.fullHandoverCodeInfrastructure]].map(([name, text]) => ({ name, tab: name, body: <p className="in">{text}</p> }))}
        top={(
          <div className="jb">
            <p aria-hidden="true">{names.map((n) => <span key={n}>{n}</span>)}</p>
            <ul>{jobs.map((j, i) => (
              <li key={j} style={{ '--i': i, '--p0': who[0][i], '--p1': who[1][i], '--p2': who[2][i] }}>
                <b>{j}</b><Swap of={who.map((w) => names[+w[i]])} /><i aria-hidden="true"><i /></i>
              </li>
            ))}</ul>
          </div>
        )} />
      <p className="pk-tx">{r.whicheverWayYouRun}</p>
      <Drawers items={[
        { q: c.top.whatYouOwn, a: <Ticks items={[r.theCodeAndInfrastructure, r.everyTraceAndLog, r.testSetsBuiltFrom, r.modelsTrainedOnYour, r.runbooksAndDashboards, r.theRegistryAndPolicies]} /> },
      ]} />
      <Rows items={[
        { q: r.eachNewTeamStarts, a: <p>{r.itJoinsTheRegistry}</p> },
        { q: r.whatWeNeedFrom, a: <p>{r.anOwnerForEach}</p> },
        { q: r.whereToStartInstead, a: <p>{r.noPilotHasProved} <a className="rk-il" href={href('put-ai-to-work')}>{c.layer.putAIToWork}</a>{r.noUseCaseOr} <a className="rk-il" href={href('ai-strategy')}>{c.portfolio.aIStrategy}</a>.</p> },
      ]} />
    </Section>
  );
}

function Questions() {
  const f = c.faq;
  const rows: readonly (readonly [string, string, string, string])[] = [
    [f.howDoWeKnow, f.atEveryReviewYou, f.seeHowWeProve, '#portfolio'], [f.howIsItPriced, f.outcomeDrivenWeAgree, f.talkToASpecialist, href('contact')], [f.isSupportRoundThe, f.ifYouNeedIt, f.seeHowWeRun, '#run'], [f.doWeNeedA, f.noWeBuildIn, f.seeTheApproach, '#layer'],
    [f.canWeTakeIt, f.yesHandoverIncludesThe, f.seeHowWeRun, '#run'], [f.doYouOnlyRun, f.noAgentsWeBuild, f.seeTheApproach, '#layer'], [f.whenDoesAnAgent, f.whenItsTracesShow, f.seeHowWeImprove, '#trace'], [f.willTracesStoreSensitive, f.sensitiveFieldsAreMasked, f.seeHowWeImprove, '#trace'],
    [f.whatDoesReinforcementLearning, f.correctionsAndOutcomesBecome, f.seeHowWeImprove, '#trace'], [f.howManyUseCases, f.itIsBuiltTo, f.seeTheApproach, '#layer'], [f.whatHappensWhenA, f.wePinModelVersions, f.seeTheApproach, '#layer'],
  ];
  return (
    <Faq c={f} title={f.beforeYouScale} items={rows.map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))}
      fit={[[f.theRightFitWhen, [f.atLeastOneUse, f.moreTeamsWantAI, f.severalAISystemsOr]],
        [f.notTheRightFit, [<>{f.noPilotHasProved} <a className="rk-il" href={href('put-ai-to-work')}>{c.layer.putAIToWork}</a>)</>, f.youWantAPlatform]]]} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['gap', c.gap.whyScalingStalls], ['layer', c.layer.theApproach], ['offer', c.build.whatWeDo], ['portfolio', c.portfolio.prove], ['trace', c.build.continuousImprovement], ['run', c.run.runItTogether], ['paper', phoneWords.whitePaper], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  const { top: t, rokkun: r } = c;
  return (
    <main className="pk-m ph-rs" id="m">
      <Hero stage={3} eyebrow={t.runAndScale} step={t.stepOfMove} title={`${t.moreTeamsMoreAI} ${t.rOIThatKeepsRising}`} lead={t.weRollAIOut} button={t.discussYourAIInitiative} />
      <Gap />
      <Layer />
      <OfferSection />
      <Portfolio />
      <Trace />
      <Run />
      <Section id="paper"><PaperFeature page="run-and-scale" /></Section>
      <Why c={r} title={r.weStayAccountableAfter} lead={r.runningAIIsWhere} end={[r.judgedOn, t.costPerCorrectOutcome]}
        reasons={[[r.onePartnerTracedTo, r.whenSomethingBreaksWe], [r.engineeringUnderTheHood, r.fineTuningDistillationAnd], [r.secureByDefault, r.iSO27001CertifiedWith], [r.inItForThe, r.a37MonthAverage]]} />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
