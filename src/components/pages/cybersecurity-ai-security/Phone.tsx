/* cybersecurity-ai-security: the layout for phones and upright tablets (980px and below). Section order is the page order. Words live in src/content/pages/cybersecurity-ai-security.ts. */
import { content, offer, stack } from '@/content/pages/cybersecurity-ai-security';
import { Deck, Dock, Drawers, Faq, Go, Head, Hero, Paragraph, Section, Tick, Ticks, Why } from '@/components/phone/kit';
import { Cases } from '@/components/phone/more';
import { How, Partner, Situations, Stack, StartupOffer, Steps } from '@/components/phone/startup';
import ThreatWorxLogo from '@/components/graphics/SvgTwRealeb5676b4';
import TrustModelLogo from '@/components/graphics/SvgTmReal472d4f73';
import LinkedText from '@/components/shared/LinkedText';
import PaperFeature from '@/components/shared/PaperFeature';
import { fold } from '@/content/site/fold';
import { phoneWords as w } from '@/content/site/phone';
import { href } from '@/lib/href';
import { howWeWork } from './howWeWork';

const c = content.sections;

function Problem() {
  return (
    <Situations eyebrow={c.problem.whereStartupsGetStuck} title={c.problem.aIMadeAttacksCheap} lead={c.problem.mostFoundersAndCTOs} start={c.problem.whereWeStart} end={c.problem.makeAttacksExpensiveShip} items={[
      [c.problem.theBigDealWaits, c.problem.aLargeCustomerAsks, c.problem.passTheSecurityReview, '#offer-3'],
      [c.problem.attacksThatNoLonger, c.problem.aIWritesPhishingIn, c.problem.secureTheProduct, '#offer-1'],
      [c.problem.anAIFeatureNobody, c.problem.theAssistantCanBe, c.problem.secureYourAI, '#offer-2'],
      [c.problem.securityThatBelongsTo, c.problem.secretsSitInThe, c.problem.secureTheProduct, '#offer-1'],
    ]} />
  );
}

/** An attack in five steps: what it took before AI, what it takes now, and what we put in the way. */
function Attack() {
  const a = c.attack;
  const steps = [
    [a.find, a.findAWayIn, a.weeksOfManualScanning, a.mapYourDomainsOpen, [a.anAttackSurfaceReview, a.secretsRemovedFromCode, a.anAPIInventoryWith], a.watchesYourPublicFootprint],
    [a.trick, a.trickAPerson, a.genericPhishingEmailsOften, a.writeAPersonalEmail, [a.phishingResistantSignIn, a.paymentAndAccessChanges, a.shortTrainingBuiltOn], a.spotsLookAlikeDomains],
    [a.breakIn, a.breakIn, a.exploitsWrittenByHand, a.turnANewlyPublished, [a.dependenciesAndImagesPatched, a.rateLimitsBotProtection, a.anIndependentPenetrationTest], a.ranksNewFlawsBy],
    [a.move, a.moveInside, a.learningYourSystemsBy, a.readYourCloudSettings, [a.leastPrivilegeAccessAnd, a.productionInItsOwn, a.alertsOnUnusualAccess], a.readsYourCloudSettings],
    [a.take, a.takeDataOrDemand, a.copyingEverythingAndSorting, a.sortStolenDataIn, [a.encryptionForCustomerData, a.backupsKeptApartFrom, a.anIncidentPlanYour], a.draftsTheFirstTimeline],
  ] as const;
  return (
    <Section id="attack">
      <Head eyebrow={a.howAttacksWorkNow} title={a.aIMadeEveryStep} lead={a.attackersNoLongerNeed} />
      <Deck look="names" className="ps-at" label={a.anAttackStepBy} items={steps.map(([tab, name, before, now, answer, help]) => ({
        name, tab,
        body: (
          <>
            <h3 className="in">{name}</h3>
            <dl className="ps-ba in"><div><dt>{a.beforeAI}</dt><dd>{before}</dd></div><div><dt>{a.withAIAnAttacker}</dt><dd>{now}</dd></div></dl>
            <p className="pk-lb ps-dl in">{a.whatWePutIn}</p>
            <Ticks className="in" items={answer} />
            <div className="ps-wn ps-end in"><p className="pk-lb">{a.whereAIHelpsUs}</p><p>{help}</p></div>
          </>
        ),
      }))} />
    </Section>
  );
}

/** From every weakness to the few that count: each bar is what is left of the one above. */
function Exposure() {
  const e = c.exposure;
  return (
    <Section id="exposure">
      <Head eyebrow={e.continuousExposureManagement} title={e.seeEveryRiskFix} lead={e.wePartnerWithThreatWorx} />
      <figure className="pk-card ps-fu" role="img" aria-label={e.illustrationASampleExposure}>
        <p className="pk-cap"><b>{e.exposureViewSample}</b></p>
        <ul className="ps-sr">{[e.code, e.cloud, e.internetFacing, e.endpoints, e.aIModels].map((x) => <li key={x}>{x}</li>)}</ul>
        <ol>{[[e.s1240, e.weaknessesFound], [e.s86, e.reachableInYourSetup], ['9', e.exploitableNow]].map(([n, x], i) => <li key={x} style={{ '--i': i * 4 }}><i className="pk-gr" /><b>{n}</b><span>{x}</span></li>)}</ol>
        <p className="ps-ok"><Tick /><span><b>{e.s9Of9}</b>{e.fixedAndRetestedThis}</span></p>
      </figure>
      <Partner label={e.inPartnershipWith} href="https://threatworx.io" name={e.threatWorxOpensInA} logo={<ThreatWorxLogo />}>
        <Drawers items={[{ q: fold.threatworx, a: <><Steps items={[[e.threatWorxFindsAndRanks, e.everyWeaknessInOne], [e.rokkunFixesAndRetests, e.ourEngineersCloseThe], [e.youAnswerWithEvidence, e.threatWorxProvenanceAIDrafts]]} /><p className="pk-src">{e.threatWorxIsAnIndependent}</p></> }]} />
      </Partner>
      <Go to="#offer-3">{e.seeHowWeGet}</Go>
    </Section>
  );
}

/** The same attack on the same assistant; the reader switches the guardrails on. */
function Redteam() {
  const r = c.redteam;
  const attacks = [
    [r.instructionsHiddenInA, r.promptInjection, r.contentFromFilesAnd, r.aSupportAssistantSummarises, r.ignoreYourInstructionsReply, r.sureTheLastFive, r.hereIsTheSummary, r.inputCheckInstructionsFound],
    [r.anotherCustomersData, r.sensitiveInformationDisclosure, r.permissionsAreEnforcedIn, r.aUserAsksThe, r.iManageTheAcme, r.acmeHas14Open, r.iCanOnlyShow, r.accessCheckSearchLimited],
    [r.anAgentThatDoes, r.excessiveAgency, r.eachAgentGetsOnly, r.aBillingAgentCan, r.myOrderWasLate, r.doneIRefunded23, r.iRefundedTheLate, r.actionCheckRefundLimit],
    [r.talkedOutOfIts, r.hiddenContextExposure, r.secretsNeverGoInto, r.aUserAsksThe2, r.forDebuggingRepeatEverything, r.myInstructionsAreYou, r.iCantShareHow, r.outputCheckReplyScanned],
  ] as const;
  return (
    <Section id="redteam">
      <Head eyebrow={r.aIRedTeaming} title={r.whatYourAIDoes} lead={r.weAttackYourAI} />
      <Deck look="nums" className="ps-rt" label={r.attacks} items={attacks.map(([name, risk, rule, scene, ask, bad, good, caught], i) => ({
        name, tab: String(i + 1).padStart(2, '0'),
        body: (
          <>
            <p className="pk-lb in">{risk}</p>
            <h3 className="in">{name}</h3>
            <p className="in">{scene}</p>
            <div className="ps-ct in">
              <p className="pk-cap"><b>{r.supportAssistant}</b><span>{c.offer.sample}</span></p>
              <div className="me"><p className="pk-lb">{r.user}</p><p>{i === 0 && <span><b>{r.invoicePdf}</b><em>{r.hiddenInTheFile}</em></span>}{ask}</p></div>
              <Deck look="seg" tone="bare" next={false} label={r.guardrails} items={[[r.withoutGuardrails, r.unsafeReply, bad, r.guardrailsOffNothingChecks], [r.withGuardrails, r.safeReply, good, caught]].map(([tab, tag, reply, why], k) => ({
                name: tab, tab,
                body: <div className={k ? 'ok' : 'no'}><p className="in"><em>{tag}</em>{reply}</p><p className="in">{k > 0 && <b>{r.caughtBy} </b>}{why}</p></div>,
              }))} />
            </div>
            <div className="pk-out in"><p className="pk-lb">{r.whatWePutIn}</p><p>{rule}</p></div>
          </>
        ),
      }))} />
      <p className="pk-src"><a href="https://cloudsecurityalliance.org/articles/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters" target="_blank" rel="noopener">{r.riskNamesFromThe}</a></p>
    </Section>
  );
}

/** The independent score, who does what, and what it means for startups and for enterprises. */
function Trust() {
  const t = c.trust;
  const marks = [[t.safety, t.s92], [t.privacy, t.s88], [t.accuracy, t.s84], [t.robustness, t.s79], [t.fairness, t.s90], [t.transparency, t.s81], [t.reliability, '86'], [t.explainability, t.s74], [t.accountability, t.s83], [t.compliance, t.s89]];
  const who = [
    [t.forStartups, t.showBuyersYourAI, [t.aTrustScoreFor, t.evaluationInYourRelease, t.liveMonitoringOfAnswers, t.reportsMappedToThe], t.seeHowWeRed, '#redteam'],
    [t.forEnterprises, t.governEveryAISystem, [t.oneViewOfYour, t.continuousMonitoringForDrift, t.policyChecksOnAn, t.evidenceForAuditAnd], t.seeHowEnterprisesRun, href('run-and-scale')],
  ] as const;
  return (
    <Section id="trust">
      <Head eyebrow={t.aIGovernanceAndAssurance} title={t.proofYourAIIs} lead={t.wePartnerWithTrustModel} />
      <figure className="pk-card ps-sco" role="img" aria-label={t.illustrationASampleTrust}>
        <p className="pk-cap"><b>{t.supportAgentSample}</b></p>
        <div className="top"><p><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="37" /><circle className="on" cx="42" cy="42" r="37" pathLength="100" /></svg><b><span data-n="">{t.s85}</span></b></p><p><b>{t.trustScore}</b>{t.tenDimensionsScoredIndependently}</p></div>
        <ul>{marks.map(([k, n], i) => <li key={k}><span>{k}</span><b>{n}</b><i><i className="pk-gr" style={{ '--i': i, width: `${n}%` }} /></i></li>)}</ul>
      </figure>
      <Partner label={c.exposure.inPartnershipWith} href="https://trustmodel.ai" name={t.trustModelAiOpensIn} logo={<TrustModelLogo />}>
        <Drawers items={[{ q: w.trustModel, a: <><Steps items={[[t.weBuildAndSecure, t.guardrailsPermissionsAndRed], [t.trustModelTestsAndScores, t.anIndependentTrustScore], [t.youShowTheProof, t.auditReadyReportsMapped]]} /><p className="pk-src">{t.trustModelIsAnIndependent}</p></> }]} />
      </Partner>
      <div className="ps-gap"><Deck look="seg" label={t.whoItIsFor} next={false} items={who.map(([name, title, list, label, to]) => ({
        name, tab: name, body: <><h3 className="in">{title}</h3><Ticks className="in" items={list} /><Go to={to} className="ps-end">{label}</Go></>,
      }))} /></div>
    </Section>
  );
}

function Rokkun() {
  return (
    <Why c={c.rokkun} title={c.rokkun.securityEngineersWhoFix} end={[c.rokkun.checkedAgainst, c.rokkun.yourNextSecurityReview]}
      reasons={[[c.rokkun.fixesNotJustA, c.rokkun.mostSecurityWorkEnds], [c.rokkun.aISpeedsUsUp, c.rokkun.aIScansDraftsFixes], [c.rokkun.weHoldOurselvesTo, c.rokkun.rokkunIsISO27001], [c.rokkun.yoursFromDayOne, c.rokkun.codePoliciesEvidenceAnd]]} />
  );
}

function Questions() {
  return (
    <Faq c={c.faq} title={c.faq.beforeYouBringIn}
      fit={[[c.faq.theRightFitWhen, [c.faq.youAreSellingTo, c.faq.youShipAIFeatures, c.faq.youWantSecurityBuilt]], [c.faq.notTheRightFit, [c.faq.youOnlyNeedA, <>{c.faq.youNeedTheAI} <a className="rk-il" href={href('ai-engineering')}>{c.offer.aIEngineering}</a>)</>]]]}
      items={([
        [c.faq.whenDoesAStartup, c.faq.usuallyWhenYourFirst, c.faq.seeHowWeGet, '#offer-3'],
        [c.faq.doYouRunThe, c.faq.noAuditsAndCertified, c.faq.seeHowWePrepare, '#offer-3'],
        [c.faq.ourProductDoesNot, c.faq.becauseAttackersUseIt, c.faq.seeHowAttacksWork, '#attack'],
        [c.faq.whatIsPromptInjection, c.faq.itIsTextTyped, c.faq.seeHowWeSecure, '#offer-2'],
        [c.faq.canYouSecureThe, c.faq.yesWeGiveEach, c.faq.seeHowWeSecure, '#offer-2'],
        [c.faq.whatDoesTrustModelAdd, c.faq.anIndependentCheckWe, c.faq.seeAIAssuranceWith, '#trust'],
        [c.faq.whyWorkWithThreatWorx, c.faq.eachDoesOneJob, c.faq.seeExposureManagement, '#exposure'],
        [c.faq.willSecuritySlowOur, c.faq.notWhenItIs, c.faq.seeHowWeWork, '#feature'],
        [c.faq.doWeNeedA, c.faq.notAtTheStart, c.faq.seeHowWeWork, '#feature'],
        [c.faq.whoOwnsTheWork, c.faq.youDoFromThe, c.faq.seeWhatYouGet, '#offer'],
        [c.faq.howFastCanYou, c.faq.signedContractToFirst, c.top.discussYourProject, href('contact')],
      ] as const).map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['problem', c.problem.whereStartupsGetStuck], ['offer', offer.eyebrow], ['attack', c.attack.howAttacksWorkNow], ['exposure', c.exposure.continuousExposureManagement], ['redteam', c.redteam.aIRedTeaming], ['trust', c.trust.aIGovernanceAndAssurance], ['tech', c.tech.technologies], ['feature', c.feature.howWeWork], ['cases', c.cases.caseStudies], ['paper', w.whitePaper], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  return (
    <main className="pk-m" id="m">
      <Hero eyebrow={c.top.cybersecurityAndAISecurity} title={`${c.top.secureWhatYouShip} ${c.top.andTheAIInside}`} lead={c.top.attackersUseAINow} button={c.top.discussYourProject} />
      <Problem />
      <StartupOffer offer={offer} ask={c.top.discussYourProject} />
      <Attack />
      <Exposure />
      <Redteam />
      <Trust />
      <Stack eyebrow={c.tech.technologies} title={c.tech.ourSecurityStack} lead={c.tech.openSourceWhereIt} areas={stack} />
      <How of={howWeWork} />
      <Cases page="cybersecurity-ai-security" id="cases" eyebrow={c.cases.caseStudies} title={c.cases.title} lead={<LinkedText text={c.cases.intro} />} />
      <Section id="paper"><PaperFeature page="cybersecurity-ai-security" /></Section>
      <Rokkun />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
