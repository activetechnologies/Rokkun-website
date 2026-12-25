/* build-ai-first-software: the layout for phones and upright tablets (980px and below). Section order is the page order. Words live in src/content/pages/build-ai-first-software.ts. */
import type { CSSProperties, ReactNode } from 'react';
import { content } from '@/content/pages/build-ai-first-software';
import { Deck, Dock, Drawers, Go, Head, Hero, Offer, Paragraph, Section, Sheets, Swap, Tick, Ticks, Why } from '@/components/phone/kit';
import { Cases, Questions, Steps, Versus } from '@/components/phone/more';
import LinkedText from '@/components/shared/LinkedText';
import PaperFeature from '@/components/shared/PaperFeature';
import { phoneWords } from '@/content/site/phone';
import { href } from '@/lib/href';
import { howWeWork } from './howWeWork';

const c = content.sections;
const at = (i: number, more: Record<string, string | number> = {}) => ({ '--i': i, ...more }) as CSSProperties;

/** Then and now: three small graphics that change where they stand. */
function Signs() {
  const s = c.signs;
  const need = [90, 45, 70, 30, 100, 60, 80];
  const rows = [
    { name: s.timeToAWorking, text: s.aFocusedToolUsed, then: s.monthsToBuild, now: s.weeksNotMonths, art: 'time', bars: Array.from({ length: 9 }, () => 100) },
    { name: s.howWellItFits, text: s.aBoughtProductFollows, then: s.theVendorsRoadmap, now: s.builtAroundHowYou, art: 'fits', bars: need },
    { name: s.whatYouPayOver, text: s.aLicenceIsCharged, then: s.perSeatEveryYear, now: s.youOwnTheSoftware, art: 'pays', bars: [22, 35, 48, 61, 74, 87, 100] },
  ];
  return (
    <Section id="signs">
      <Head eyebrow={s.whyCustomSoftwareWhy} title={s.softwareYouCouldntJustify} lead={s.customToolsUsedTo} />
      <Deck look="seg" className="cmp pm-tn" next={false} label={s.whyCustomSoftwareWhy} items={[s.then, s.now].map((name) => ({ name, tab: name, body: null }))}
        top={<div className="pm-tr">{rows.map((r) => (
          <div key={r.name}>
            <h3>{r.name}</h3>
            <div className="pm-tg">
              <p><Swap of={[r.then, r.now]} /></p>
              <div className={r.art} aria-hidden="true">{r.bars.map((h, i) => <i key={i} style={at(i, { '--h': h / 100 })}><i /></i>)}</div>
            </div>
            <p>{r.text}</p>
          </div>
        ))}</div>} />
      <div className="pm-big">
        <b><span data-n="">{s.s91}</span>%</b>
        <p>{s.ofITLeadersExpect} <a href="https://www.gartner.com/en/articles/enterprise-applications-ai">{s.gartner}</a></p>
      </div>
    </Section>
  );
}

/** The four layers, one open; its sample shows what the layer does. */
function Ready() {
  const { ready: r, offer: o, top } = c;
  const list = (title: string, rows: readonly (readonly [string, string])[]) => <><p className="pk-cap"><b>{title}</b><span>{o.sample}</span></p><ul>{rows.map(([k, v]) => <li key={k}><Tick /><span>{k}</span><em>{v}</em></li>)}</ul></>;
  const items: { name: string; text: string; sample: ReactNode; flow: string[] }[] = [
    { name: r.aISpeedsUpThe, text: r.ourEngineersUseAI, flow: [r.aIDraftsCodeTests, r.aSeniorEngineerReviews, r.youGetSoftwareSooner],
      sample: list(r.release12, [[r.aIDraftedCodeAnd, r.done], [r.reviewedByASenior, o.approved], [r.automatedTests, r.allPassed], [r.documentationUpdated, r.done]]) },
    { name: r.aIFeaturesYourPeople, text: r.plainEnglishSearchSummaries, flow: [r.peopleAskInPlain, r.documentsAndPhotosAre, r.predictionsAppearWhereDecisions],
      sample: <><p className="pk-cap"><b>{r.searchYourOrders}</b><span>{o.sample}</span></p><p className="pm-q">{r.whichOrdersAreLate}</p><p className="pm-a">{r.threeOrdersAreLate}</p></> },
    { name: r.aIAgentsDoRoutine, text: r.agentsDraftCheckAnd, flow: [r.anAgentDraftsThe, r.aPersonApprovesWhat, r.everyActionIsLogged],
      sample: <><p className="pk-cap"><b>{r.agentDrafted}</b><span>{o.sample}</span></p><p className="pm-a">{r.refund120ToHarbour}</p><p className="pm-bt"><b>{top.approve}</b><span>{r.edit}</span></p></> },
    { name: r.readyForMoreAI, text: r.secureConnectionsPermissionsAnd, flow: [r.secureAPIsFromThe, r.permissionsDefinedForEach, r.aFullRecordOf],
      sample: list(r.readyForWhatsNext, [[r.cRMAndERP, r.connected], [r.permissions, r.setPerRole], [r.activityLog, r.everyAction], [r.aPIsForNewAgents, r.ready]]) },
  ];
  return (
    <Section id="ready">
      <Head eyebrow={r.aIFirstExplained} title={r.aIHelpsBuildYour} lead={r.weUseAITo} />
      <Deck look="rows" className="pm-ly" next={false} label={r.fourLayersOfAI} items={items.map((x, i) => ({
        name: x.name,
        tab: <><small>{`0${i + 1}`}</small><span>{x.name}</span></>,
        body: <><p className="in">{x.text}</p><div className="pm-ui in">{x.sample}</div><Ticks className="in" items={x.flow} /></>,
      }))} />
    </Section>
  );
}

function OfferSection() {
  const { offer: o, top } = c;
  const deliver = (points: readonly string[]) => <Drawers items={[{ q: o.weDeliver, a: <Ticks items={points} /> }]} />;
  const portal = (
    <figure className="pm-ui">
      <p className="pk-cap"><b>{o.order4821}</b><span>{o.customerPortalSample}</span></p>
      <ol className="pm-st">{[o.placed, o.confirmed, o.onItsWay, o.delivered].map((x, i) => <li key={x} className={i < 3 ? 'on' : undefined}>{x}</li>)}</ol>
      <p className="pm-q">{o.canIChangeThe}</p>
      <p className="pm-a">{o.yesAnyDayBefore} <small>{o.fromYourDeliveryPolicy}</small></p>
    </figure>
  );
  const board = (
    <figure className="pm-ui">
      <p className="pk-cap"><b>{o.purchaseApprovals}</b><span>{o.sample}</span></p>
      <ul className="pm-po">{[[o.pO1183, o.officeSupplies860, o.requested], [o.pO1179, o.equipmentLease12500, o.inReview], [o.pO1182, o.packaging4200, o.approved, o.aIRiskLow], [o.pO1175, o.courier1900, o.approved]].map(([id, what, state, ai]) => (
        <li key={id} className={state === o.approved ? 'ok' : undefined}><span><b>{id}</b>{what}</span><em>{state}</em>{ai && <small>{ai}</small>}</li>
      ))}</ul>
      <figcaption>{o.replaces3Spreadsheets}. {o.everyChangeLoggedAnd}.</figcaption>
    </figure>
  );
  const contract = (
    <figure className="pm-ui">
      <p className="pk-cap"><b>{o.supplierContractPdf}</b><span>{o.contractReviewAgentSample}</span></p>
      <ul>{[o.read14Pages, o.flagged3Clauses, o.checkedAgainstYourTerms, o.draftedASummary].map((x) => <li key={x}><Tick /><span>{x}</span></li>)}</ul>
      <p className="pm-bt"><span>{o.waitingForLegal}</span><b>{top.approve}</b></p>
      <figcaption>{o.usageAndCostTracked}</figcaption>
    </figure>
  );
  const items = [
    { name: o.customerApps, title: o.canCustomersPartnersAnd, text: o.weDesignAndBuild, get: o.aLiveWebOr, tools: [o.react, o.nextJs, o.flutter, o.reactNative], link: o.askAboutAWeb, picture: portal,
      points: [o.customerAndPartnerPortals, o.iOSAndAndroidApps, o.connectedToYourCRM, o.aIThatAnswersFrom] },
    { name: o.teamTools, title: o.canYourTeamsStop, text: o.weReplaceSpreadsheetsAnd, get: o.internalToolsAndSystem, tools: [o.nET, o.java, o.nodeJs, o.python], link: o.askAboutAnInternal, picture: board,
      points: [o.operationsPortalsApprovalWorkflows, o.customCRMCaseManagement, o.dashboardsOnOneAgreed, o.aIThatScoresRisk] },
    { name: o.aIProducts, title: o.canAIDoThe, text: o.weBuildProductsWhere, get: o.anAINativeProduct, tools: [o.python, o.langGraph, o.mCP, o.aWS], link: o.askAboutAnAI, picture: contract,
      points: [o.agentWorkspacesAndCopilots, o.agentsThatDraftAnd, o.saaSProductsWithUsage, o.everyAgentActionLogged] },
  ];
  return (
    <Section id="offer" tone="sky">
      <Head eyebrow={o.whatWeBuild} title={o.enterpriseWebAndMobile} lead={o.designedBuiltTestedAnd} />
      <Sheets items={items.map((x) => ({ name: x.name, picture: x.picture, body: (
        <Offer title={x.title} text={x.text} chips={[[o.builtWith, x.tools]]} link={x.link}>
          <p className="pk-lb">{o.youGet}</p><p className="pm-get">{x.get}</p>
          {deliver(x.points)}
        </Offer>
      ) }))} />
      <div className="pk-tx ph-lk">
        <p><b>{o.buildBuyOrConnect}</b> <LinkedText text={o.ifAProductAlready} /></p>
        <p>{o.dataNotReadyYet}<br /><Go to={href('data-and-systems')}>{o.prepareYourDataAnd}</Go></p>
        <p>{o.replacingASystem}<br /><Go to={href('modernise-existing-systems')}>{o.moderniseExistingSystems}</Go></p>
      </div>
    </Section>
  );
}

/** Six foundations, laid one by one under the software. */
function Scope() {
  const s = c.scope;
  const items = [[s.architecture, s.structuredSoNewFeatures], [s.theRightDatabase, s.chosenForYourData], [s.speedAsYouGrow, s.staysFastAsUsers], [s.readyForAIAgents, s.secureAPIsAndPermissions], [s.reportingBuiltIn, s.dataOrganisedForReporting], [s.securityAndRecovery, s.accessControlBackupsAnd]];
  return (
    <Section id="scope">
      <Head eyebrow={s.foundations} title={s.builtRightOnceSo} lead={s.earlyChoicesInA} />
      <Deck look="nums" className="pm-fd" label={s.foundations}
        top={(
          <div className="pm-wall" aria-hidden="true">
            <p className="pk-cap"><b>{s.yourFoundations}</b><span><Swap of={items.map((_, i) => `${i + 1} ${s.of6InPlace}`)} /></span></p>
            <div className="app"><i /><i /><i /></div>
            <ul>{items.map(([name], i) => <li key={name} style={at(i)}><span>{name}</span></li>)}</ul>
          </div>
        )}
        items={items.map(([name, text], i) => ({ name, tab: `0${i + 1}`, body: <><h3 className="in">{name}</h3><p className="in">{text}</p></> }))} />
      <Drawers items={[{ q: s.oneTeamMakesThese2, a: <Ticks items={[c.run.discovery, s.uXAndUIDesign, s.webAndMobileEngineering, s.aIAndDataEngineering, s.integration, s.cloudAndDevOps, s.qAAndSecurityTesting, s.launchAndSupport]} /> }]} />
    </Section>
  );
}

function Risk() {
  const a = c.ai;
  return (
    <Section id="ai">
      <Head eyebrow={a.lowerRisk} title={a.writingCodeIsEasy} lead={a.theRiskIsWhat} />
      <p className="pk-lb pm-cl">{a.compareRokkunWith}</p>
      <Versus label={a.compareRokkunWith} us={a.rokkun} others={[{ tab: a.freelancer, name: a.aFreelancer }, { tab: a.ownTeam, name: a.yourOwnSmallTeam }, { tab: a.consultancy, name: a.aGlobalConsultancy }]} rows={[
        { name: a.whoResponds, them: [a.onlyThemWhenTheyre, a.theOnePersonWho, a.aSupportDeskThen], us: a.seniorEngineersWhoKnow },
        { name: a.ifAKeyPerson, them: [a.theKnowledgeLeavesWith, a.workStopsUntilYou, a.replacedAtEnterpriseRates], us: a.aTeamOf100 },
        { name: a.recoveryPlan, them: [a.rarelyWritten, a.writtenAfterTheFirst, a.formalSizedForLarge], us: a.backupsAndRollbackTested },
        { name: a.support, them: [a.bestEffort, a.officeHours, a.contractedPricedForThe], us: a.sLAsAgreedPerSystem },
      ]} />
      <p className="pk-ink">{a.yourBusinessIsntBuilding} {a.oursIs}</p>
    </Section>
  );
}

function Asked() {
  const f = c.faq;
  const rows: readonly (readonly [string, string, string, string])[] = [
    [f.whatIsAIFirst, f.softwareBuiltWithAI, f.seeAIFirstExplained, '#ready'], [f.isntCustomSoftwareToo, f.lessThanItUsed, f.seeWhyNow, '#signs'], [f.howQuicklyCanYou, f.within2WeeksOf, f.seeHowWeWork, '#run'],
    [f.howMuchDoesIt, f.aFixedFeeFor, f.talkToASpecialist, href('contact')], [f.whyNotHireOur, f.youCanASmall, f.seeWhosThereWhen, '#ai'], [f.whereIsTheTeam, f.ourEngineersAreIn, f.seeWhyRokkun, '#rokkun'],
    [f.isAIWrittenCode, f.aSeniorEngineerReviews, f.seeTheFoundations, '#scope'], [f.canYouMoveOur, f.yesWeMapIt, f.seeHowWeWork, '#run'], [f.whoOwnsTheCode, f.youOwnAllThe, f.talkToASpecialist, href('contact')],
  ];
  return (
    <Questions eyebrow={f.questionsLeadersAsk} title={f.beforeYouBuild} lead={f.straightAnswersToWhat} ask={f.stillHaveAQuestion}
      items={rows.map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))}
      fit={[[f.theRightFitWhen, [f.aTeamWorksAround, f.youPayForSaaS, f.youWantAIInside]],
        [f.notTheRightFit, [f.aProductOnThe, <>{f.youNeedAnOlder} <a className="rk-il" href={href('modernise-existing-systems')}>{c.offer.moderniseExistingSystems}</a>)</>]]]} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['signs', c.dk.whyNow], ['ready', c.ready.aIFirstExplained], ['offer', c.offer.whatWeBuild], ['scope', c.scope.foundations], ['ai', c.ai.lowerRisk], ['run', c.run.howWeWork], ['proof', c.proof.caseStudies], ['paper', phoneWords.whitePaper], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  const { top: t, rokkun: r } = c;
  return (
    <main className="pk-m pm" id="m">
      <Hero eyebrow={t.buildAIFirstSoftware} title={`${t.softwareThatFits} ${t.howYouWork}`} lead={t.webMobileAndEnterprise} button={t.discussYourAIInitiative} />
      <Signs />
      <Ready />
      <OfferSection />
      <Scope />
      <Risk />
      <Steps {...howWeWork} />
      <Cases page="build-ai-first-software" eyebrow={c.proof.caseStudies} title={c.proof.title} lead={c.proof.intro} />
      <Section id="paper"><PaperFeature page="build-ai-first-software" /></Section>
      <Why c={r} title={r.aPartnerYouCan} lead={r.complexSystemsBuiltAnd} end={[r.yoursToKeep, r.allCodeIPAnd2]}
        reasons={[[r.s19YearsOfBusiness, r.complexSystemsBuiltAnd], [r.builtToTheBay, r.theSameSpeedAnd], [r.aIEngineersOnThe, r.s40AIAndML], [r.yoursToKeep, r.allCodeIPAnd]]} />
      <Asked />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
