/* put-ai-to-work: the phone layout (640px and below). Section order is the page order. Words live in src/content/pages/put-ai-to-work.ts. */
import type { ReactNode } from 'react';
import { agentRun, content, goLiveKey, releaseGate, releaseTraffic, workflowNote, workflows } from '@/content/pages/put-ai-to-work';
import { Deck, Dock, Drawers, Faq, Go, Head, Hero, Named, Offer, Onicx, Paragraph, Rows, Section, Sheets, Tick, Ticks, Why } from '@/components/phone/kit';
import Shot from '@/components/pages/case-studies/Shot';
import { pickWords } from '@/content/pages/case-picks';
import { CaseLead } from '@/components/shared/CaseStudies';
import { storiesFor } from '@/components/shared/caseStories';
import LinkedText from '@/components/shared/LinkedText';
import PaperFeature from '@/components/shared/PaperFeature';
import { phoneWords } from '@/content/site/phone';
import { href } from '@/lib/href';

const c = content.sections;

function Gap() {
  const g = c.gap;
  const live = [[g.volume, g.s2000InvoicesNot], [g.messyInputs, g.blurryScansPhotos], [g.exceptions, g.noPOOrA], [g.yourSystems, g.mustPostToYour], [g.yourPeople, g.checkedUntilTrusted]];
  const demo = [g.invoice1001, g.invoice1002, g.invoice1003, g.invoice1004, g.invoice1005];
  return (
    <Section id="gap">
      <Head eyebrow={g.whyPilotsStall} title={g.mostAIThatWorks} lead={g.inDayToDay} />
      <Deck look="seg" className="ph-dl" next={false} label={g.show} items={[
        { name: g.inTheDemo, tab: g.inTheDemo, body: <><p className="pk-lb in">{g.s12SampleInvoices}</p><ul>{demo.map((x) => <li className="in" key={x}><span>{x}</span><b className="ok"><Tick />{g.correct}</b></li>)}</ul><p className="pk-out in"><b>{g.s12Of12}</b> {g.rightNobodyActedOn}</p></> },
        { name: g.firstWeekLive, tab: g.firstWeekLive, body: <><p className="pk-lb in">{g.everyInvoiceEveryDay}</p><ul>{live.map(([k, v]) => <li className="in" key={k}><span>{k}</span><b>{v}</b></li>)}</ul><p className="pk-out in">{g.fiveThingsADemo}</p></> },
      ]} />
      <ul className="pk-fx ph-f2">
        <li><b><span data-n="">{g.s46}</span>%</b><em>{g.ofAIProofsOf2}</em></li>
        <li><b><span data-n="">{g.s40}</span>%+</b><em>{g.ofAgenticAIProjects2}</em></li>
      </ul>
      <p className="pk-src">{g.sources}{' '}
        <a href="https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results">{g.sPGlobal20252}</a>{' · '}
        <a href="https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027">{g.gartner20252}</a>
      </p>
    </Section>
  );
}

function OfferSection() {
  const b = c.build;
  const o = c.offer;
  /** What we build: "What we build · 6 techniques" opens the list. */
  const build = (label: string, list: readonly (readonly [string, string, string])[]): ReactNode => {
    const [q, hint] = label.split(' · ');
    return <Drawers items={[{ q, hint, a: <Named items={list} example={b.forExample} /> }]} />;
  };
  const doc = (
    <figure className="ph-sm flat">
      <ul className="dc">{[[o.supplier, o.northwindLtd, o.s99], [o.invoiceTotal, o.s482000, o.s98], [o.lineItems, o.s6Of6, o.s97]].map(([k, v, p], i) => <li key={k}><span>{k}<b>{v}</b></span><i><i className="pk-gr" style={{ '--i': i, width: p }} /></i><em>{p}</em></li>)}</ul>
      <figcaption>{o.supplierInvoiceSample}</figcaption>
    </figure>
  );
  const run = (
    <figure className="ph-sm flat ph-lg">
      <ol>{agentRun.map(([k, v], i) => <li key={k} className={i === 3 ? 'pick' : 'ok'} style={{ '--i': i }}>{i === 3 ? <i aria-hidden="true">…</i> : <Tick />}<span>{k}</span><em>{v}</em></li>)}</ol>
      <figcaption>{o.agentRunSample} · {o.withinSetLimits}</figcaption>
    </figure>
  );
  const gate = (
    <figure className="ph-sm flat">
      <ul className="gt">{releaseGate.map(([v, n, state], i) => <li key={v} className={i ? 'ok' : 'no'}><b>{v}</b><span>{n}</span><em>{state}</em><i><i className="pk-gr" style={{ '--i': i * 4, width: i ? '100%' : '99.5%' }} /></i></li>)}</ul>
      <p className="tr"><span>{o.liveTraffic}</span><b>{releaseTraffic}</b></p>
      <figcaption>{o.releaseGateSample}</figcaption>
    </figure>
  );
  const items = [
    { name: b.appliedAIAndML, title: b.isItAccurateEnough, text: b.modelsThatReadDocuments, points: [o.modelsTestedOnYour, o.accuracySpeedAndCost], tools: b.pyTorchHuggingFaceOpenAI, link: o.askAboutAppliedAI, picture: doc,
      build: build(b.whatWeBuild6, [[b.documentAIAndOCR, b.readScansPDFsAnd, b.pullTotalsAndLine], [b.computerVision, b.inspectDetectAndClassify, b.spotDefectsOnA], [b.rAGAndEnterpriseSearch, b.answersFromYourApproved, b.aPolicyQuestionAnswered], [b.conversationalAndVoiceAI, b.chatAndVoiceThat, b.supplierQueriesAnsweredBy], [b.predictiveML, b.forecastingScoringAndAnomaly, b.flagTransactionsLikelyTo], [b.reinforcementLearningAndFine, b.modelsThatImproveFrom, b.anAgentLearnsWhich]]) },
    { name: c.flow.agents, title: b.canItActSafely, text: b.agentsThatRunMulti, points: [o.agentsRunningInYour, o.approvalStepsAtYour, o.testsForEveryPath], tools: b.langGraphMCPCrewAIAutoGen, link: o.askAboutAgents, picture: run,
      build: build(b.whatWeBuild5, [[b.multiStepAgents, b.agentsThatCarryA, b.checkAClaimQuery], [b.deepAgents, b.agentsThatPlanInvestigate, b.traceWhyAMachine], [b.multiAgentSystems, b.severalSpecialisedAgentsThat, b.oneAgentReadsContracts], [b.humanInTheLoop, b.approvalsReviewQueuesAnd, b.paymentsAboveALimit], [b.mCPAndToolConnections, b.agentsConnectedToYour, b.anAgentReadsThe]]) },
    { name: b.platformAndDevOps, title: b.willItRunReliably, text: b.whereYourAIRuns, points: [o.productionSetupInYour, o.releasePipelineWithTest, o.rollbackAndRecoveryRunbooks], tools: b.kubernetesTerraformGitHubActions, link: o.askAboutPlatformAnd, picture: gate,
      build: build(b.whatWeBuild5, [[b.evaluationGates, b.aReleaseGoesOut, b.version14BlockedUntil], [b.stagedReleaseAndRollback, b.newVersionsReachA, b.s10OfCasesOn], [b.versionedPromptsAndModels, b.codePromptsModelSettings, b.knowExactlyWhatProduced], [b.tracingAndCostTracking, b.everyCaseTracedAcross, b.costPerCorrectCase], [b.yourCloudOrOn, b.environmentsInYourCloud, b.dataStaysInYour]]) },
  ];
  return (
    <Section id="offer" tone="sky">
      <Head eyebrow={b.whatWeDo} title={b.everyKindOfAI} lead={b.threeOfferingsOneFor} />
      <Sheets items={items.map((x) => ({ name: x.name, picture: x.picture, body: <Offer title={x.title} text={x.text} label={b.youGet} points={x.points} chips={[[b.builtWith, x.tools.split(' · ')]]} link={x.link}>{x.build}</Offer> }))} />
      <div className="pk-tx ph-lk">
        <p><b>{b.modelNeutral}</b> <LinkedText text={b.weWorkWithOpenAI} /></p>
        <p>{b.dataCantLeaveYour}<br /><Go to={href('private-and-sovereign-ai')}>{b.privateAndSovereignAI}</Go></p>
      </div>
    </Section>
  );
}

/** Pick a workflow, then a step: what it does and which technique does it. */
function Flow() {
  const f = c.flow;
  return (
    <Section id="flow">
      <Head eyebrow={f.design} title={f.notEverythingNeedsAn} lead={f.weSplitTheWork} />
      <Deck look="scroll" className="ph-wf" next={false} label={f.exampleWorkflows} items={workflows.map((w) => ({
        name: w.name,
        tab: w.tab,
        body: (
          <>
            <p className="pk-cap in"><b>{w.id}</b><span>{w.industry} · {f.illustration}</span></p>
            <Deck look="rows" tone="bare" className="in" next={false} label={w.name} items={w.steps.map(([name, technique, out, who]) => ({
              name,
              tab: <><i className={who ? 'ag' : undefined} aria-hidden="true" /><span>{name}</span><small>{technique}</small></>,
              body: <><p className="in">{out}</p>{who && <p className="ph-ap in"><Tick />{who}</p>}</>,
            }))} />
          </>
        ),
      }))} />
      <p className="pk-tx"><b>{workflowNote[0]}</b> {workflowNote[1]}</p>
      <ul className="pk-ul ph-rm">{[[f.rules, f.whereTheDecisionIs], [f.models, f.whereTheInputIs], [f.agents, f.onlyWhereTheNext]].map(([k, t]) => <li key={k}><span><b>{k}</b> {t}</span></li>)}</ul>
      <p className="pk-tx">{f.everyBuildStartsFrom2}</p>
    </Section>
  );
}

function Stack() {
  const s = c.stack;
  return (
    <Section id="stack">
      <Head eyebrow={s.rokkunONICX} title={s.theWorkBuiltOn} lead={s.theDecisionLayerAgents} />
      <Onicx small key4={[['built', s.builtInThePilot], ['before', s.alreadyInPlace], ['start', s.startedHere], ['later', s.comesInRunAnd]]}
        outcome={[s.outcomeLayer, s.comesInRunAnd, 'later']}
        groups={[
          { name: s.theWork, stage: c.top.putAIToWork, plates: [[s.decisionLayer, s.bestMethodPerStep, 'built'], [s.agentsAndWorkflows, s.whoDoesWhichStep, 'built'], [s.applications, s.wherePeopleUseAI, 'built']] },
          { name: s.foundation, stage: s.getAIReady, plates: [[s.contextAndKnowledge, s.documentsAndRules, 'before'], [s.dataAndOntology, s.oneGovernedPlatform, 'before'], [s.integrations, s.cRMERPFilesAPIs, 'before']] },
        ]}
        rails={{ name: s.threeRails, plates: [[s.govern, s.comesAtScale, 'later'], [s.assure, s.startedInThePilot, 'start'], [s.run, s.startedInThePilot, 'start']] }} />
    </Section>
  );
}

/** 40 cases; what happens to them follows the chosen step. */
function Loop() {
  const l = c.loop;
  const ask = [7, 13, 24, 32, 38];
  const steps = [
    [l.test, l.testOnPastCases, l.noneOfTheReal, l.scoredAgainstHundredsOf, l.yourExpertsReviewThe], [l.shadow, l.shadow, l.noneItRunsIn, l.runsAlongsideYourTeam, l.yourTeamDoesAll],
    [l.assist, l.assist, l.draftsForEveryCase, l.aSmallPilotGroup, l.staffCheckAndApprove], [l.act, l.actWithinLimits, l.routineCasesEndTo, l.routineCasesWithinYour, l.staffApproveExceptionsAnd],
  ];
  return (
    <Section id="loop">
      <Head eyebrow={l.goLive} title={l.aIEarnsMoreOf} lead={l.eachStepMovesForward} />
      <Deck look="names" className="ph-go" label={l.goLiveSteps}
        top={<div className="ph-40" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <i key={i} className={ask.includes(i) ? 'ask' : undefined} style={{ '--i': (i % 10) + Math.floor(i / 10) }}><b /></i>)}</div>}
        items={steps.map(([tab, name, handles, ai, people], i) => ({
          name,
          tab,
          body: (
            <>
              <ul className="ph-ky in">{goLiveKey[i].map(([k, t]) => <li key={k}><i className={k} aria-hidden="true" />{t}</li>)}</ul>
              <h3 className="in">{name}</h3>
              <p className="in">{l.aIHandles2} <b>{handles}</b></p>
              <div className="ph-2 in"><p className="pk-lb">{l.aIDoes}</p><p>{ai}</p></div>
              <div className="ph-2 in"><p className="pk-lb">{l.peopleDo}</p><p>{people}</p></div>
            </>
          ),
        }))} />
      <p className="pk-tx">{l.aPilotRunsFrom}</p>
      <Drawers items={[{ q: l.atEveryStep, a: <Ticks items={[l.aISeesOnlyWhat, l.sensitiveFieldsMasked, l.approvalAboveASet, c.top.everyActionLogged, l.manualFallbackAtAny]} /> }]} />
    </Section>
  );
}

function Prove() {
  const { score: s, prove: p, decide: d } = c;
  const rows = [[s.handlingTimePerCase, s.lowerIsBetter, 46, 60], [s.correctionRate, s.lowerIsBetter, 52, 70], [s.casesThatNeedStaff, s.lowerIsBetter, 34, 45], [s.costPerCorrectOutcome, s.lowerIsBetter, 58, 70], [s.useByThePilot, s.higherIsBetter, 86, 75]] as const;
  return (
    <Section id="prove">
      <Head eyebrow={p.proveAndDecide} title={s.judgedOnCostPer} lead={p.targetsAreSetBefore} />
      <figure className="pk-card ph-sc">
        <figcaption>
          <p className="pk-cap"><span><b>{s.pilotScorecard}</b> {p.example}</span><span>{c.flow.illustration}</span></p>
          <ul><li><i />{s.baseline}</li><li><i className="p" />{s.pilot}</li><li><i className="t" />{s.target}</li></ul>
        </figcaption>
        <ol>{rows.map(([name, better, pilot, target], i) => (
          <li key={name}>
            <p><b>{name}</b><small>{better}</small></p><em><Tick />{s.met}</em>
            <div aria-hidden="true"><i style={{ width: i === 4 ? '8%' : '100%' }} /><i className="p pk-gr" style={{ '--i': i * 2, width: `${pilot}%` }} /><i className="t" style={{ left: `${target}%` }} /></div>
          </li>
        ))}</ol>
        <div className="ph-ok">
          <p><b>{s.beforeItScalesFour}</b></p>
          <Ticks items={[s.agreedTargetsMet, s.controlsSignedOff, s.costPerCorrectOutcome2]} />
          <p className="ph-ro"><Tick />{s.rOIProven}</p>
        </div>
      </figure>
      <p className="pk-lb ph-ev">{p.atTheEndOf}</p>
      <Deck look="seg" tone="white" className="ph-dc" next={false} label={p.atTheEndOf} items={[
        { name: d.targetsMet, tab: d.targetsMet, body: <><h3 className="in">{d.scaleIt}</h3><p className="in">{d.takeTheUseCase}</p><p className="pk-out in"><Go to={href('run-and-scale')}>{d.runAndScale}</Go></p></> },
        { name: d.targetsMissed, tab: d.targetsMissed, body: <><h3 className="in">{d.seeExactlyWhy}</h3><p className="in">{d.theDataTheModel}</p></> },
      ]} />
      <p className="pk-tx">{d.onceTargetsAreMet}</p>
      <Drawers items={[
        { q: c.top.whatYouOwn, a: <Ticks items={[d.testSetFromYour, d.testResults, d.shadowComparisonAIAnd, d.codeAndVersionedPrompts, d.deploymentPipeline, d.pilotDashboard, d.runbooks, d.pilotReport]} /> },
      ]} />
      <Rows items={[
        { q: d.whatWeNeedFrom, a: <p>{d.aBusinessOwnerA}</p> },
        { q: d.whatComesNext, a: <Paragraph text={p.rolloutToMoreTeams} link={[p.seeRunAndScale, href('run-and-scale')]} /> },
      ]} />
    </Section>
  );
}

function Proof() {
  const p = c.proof;
  return (
    <Section id="proof">
      <i className="st-arr" aria-hidden="true" />
      <Head eyebrow={p.caseStudies} title={p.title} lead={<CaseLead text={p.intro} short={pickWords.short['put-ai-to-work']} />} />
      <Deck look="names" className="ph-cd" label={p.caseStudies} items={storiesFor('put-ai-to-work').map((x) => ({
        name: x.name, tab: x.name,
        body: (
          <article className="ph-cs">
            <div className="ph-top in">
              <div className="ph-shot" aria-hidden="true"><Shot id={x.shot!} /></div>
              <p className="ph-csr"><b>{x.result!.value}</b><span>{x.result!.label}</span></p>
            </div>
            <h3 className="in">{x.title}</h3>
            <p className="in">{x.text}</p>
            {x.did!.rows.map((r) => <div className="ph-did in" key={r.name}><p className="pk-lb">{x.did!.label}</p><p><b>{r.name}.</b> {r.how}</p></div>)}
            <Go to={x.more!.href}>{x.more!.label}</Go>
          </article>
        ),
      }))} />
    </Section>
  );
}

function Questions() {
  const f = c.faq;
  const rows: readonly (readonly [string, string, string?, string?])[] = [
    [f.howLongDoesA, f.fromAFewWeeks, f.seeHowWeDesign, '#flow'], [f.howIsAPilot, f.eitherAFixedFee, f.talkToASpecialist, href('contact')], [f.whatIfThePilot, f.youSeeWhyThe, f.seeHowWeDecide, '#prove'],
    [f.whichModelDoYou, f.theOneThatDoes, f.seeTheOfferings, '#offer'], [f.howDoYouStop, f.answersComeFromYour, f.seeHowWeProve, '#prove'], [f.isOurDataUsed, f.noWeUseProvider], [f.canWeRollBack, f.yesEveryReleaseIs],
  ];
  return (
    <Faq c={f} title={f.beforeYouStart} items={rows.map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={label && to ? [label, to] : undefined} /> }))}
      fit={[[f.theRightFitWhen, [f.theDataAndSystems, f.aBusinessOwnerAnd, f.someoneCanSetApproval]],
        [f.notTheRightFit, [f.youWantADemo, <>{f.theDataIsntReady} <a className="rk-il" href={href('data-and-systems')}>{f.prepareYourDataAnd}</a>)</>, <>{f.theresNoUseCase} <a className="rk-il" href={href('ai-strategy')}>{f.aIStrategy}</a>)</>]]]} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['gap', c.gap.whyPilotsStall], ['offer', c.build.whatWeDo], ['flow', c.flow.design], ['stack', c.stack.rokkunONICX], ['loop', c.loop.goLive], ['prove', c.prove.proveAndDecide], ['proof', c.proof.caseStudies], ['paper', phoneWords.whitePaper], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  const { top: t, rokkun: r } = c;
  return (
    <main className="pk-m ph-pw" id="m">
      <Hero eyebrow={t.putAIToWork} title={`${t.proveAIOnReal} ${t.beforeYouScaleIt}`} lead={t.weTakeOneUse} button={t.discussYourAIInitiative} />
      <Gap />
      <OfferSection />
      <Flow />
      <Stack />
      <Loop />
      <Prove />
      <Proof />
      <Section id="paper"><PaperFeature page="put-ai-to-work" /></Section>
      <Why c={r} title={r.weEngineerWhatSits} lead={r.mostAIWorkStops} end={[r.judgedOn, c.score.costPerCorrectOutcome]}
        reasons={[[r.theRightTechniqueFor, r.rulesMachineLearningLanguage], [r.testedOnYourReal, r.everyReleaseIsScored], [r.judgedOnCostPer, r.weReportCostSpeed], [r.onePartnerFromData, r.theDataTheAI]]} />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
