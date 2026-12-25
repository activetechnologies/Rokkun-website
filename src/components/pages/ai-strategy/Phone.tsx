/* ai-strategy: the phone layout (640px and below). Section order is the page order. Words live in src/content/pages/ai-strategy.ts. */
import { content, leaders, measurePhases as mp, movePath, offerTabs, startingPoints } from '@/content/pages/ai-strategy';
import { Cross, Deck, Dock, Faq, Go, Head, Hero, Offer, Paragraph, Drawers, Rows, Section, Sheets, Swap, Ticks, Why } from '@/components/phone/kit';
import PaperFeature from '@/components/shared/PaperFeature';
import { phoneWords } from '@/content/site/phone';
import { href } from '@/lib/href';

const c = content.sections;

/** Each figure of the execution gap stands on the problem it measures. */
function Gap() {
  const g = c.gap;
  const items = [
    [g.s562, g.ofCEOsSayAI2, g.pilotsWithNoPath, g.theExperimentProvesThe, g.test, 2],
    [g.s492, g.sayAIIsntAnchored2, g.capitalSpreadTooThin, g.eachFunctionFundsIts, g.find, 1],
    [g.s702, g.ofMidMarketFirms2, g.readinessDiscoveredTooLate, g.dataQualityAccessAnd, g.frame, 0],
  ] as const;
  return (
    <Section id="gap">
      <Head eyebrow={g.theExecutionGap} title={g.aIAdoptionIsUp} lead={g.pilotsAreLiveAnd} />
      <Deck look="figures" tone="tint" label={g.theExecutionGap} items={items.map(([n, of, name, text, phase, k]) => ({
        name,
        tab: <><span data-n="">{n.slice(0, -1)}</span>%</>,
        body: (
          <>
            <p className="ph-of in">{of}</p>
            <h3 className="in">{name}</h3>
            <p className="in">{text}</p>
            <p className="ph-fx in">{g.fixedIn} <Go to="#method" step={k}>{phase}</Go></p>
          </>
        ),
      }))} />
      <p className="pk-src">{g.sources}{' '}
        <a href="https://web-assets.bcg.com/35/b4/84dd34074e659e1fe61484c95238/ceos-are-starting-to-see-value-from-ai-now-comes-execution.pdf">{g.bCG2026}</a>{' · '}
        <a href="https://grantthornton.com/insights/articles/advisory/2026/governance-translates-midmarket-ai-momentum-into-returns">{g.grantThornton2026}</a>
      </p>
      <p className="pk-ink">{g.eachOfTheseIs}</p>
    </Section>
  );
}

function Start() {
  const s = c.start;
  const items = [[s.tooManyUseCases, s.everyFunctionHasIdeas], [s.pilotsRunningReturnsUnproven, s.somethingHasBeenBuilt], [s.ambitionAheadOfReadiness, s.leadershipWantsToMove]];
  return (
    <Section id="start">
      <Head eyebrow={c.situations.whereLeadersStart} title={s.whichSoundsMostLike} lead={s.pickOneYoullSee} />
      <Deck look="rows" className="ph-st" next={false} label={s.yourSituation} items={items.map(([name, text], i) => {
        const a = startingPoints[i];
        return {
          name,
          tab: name,
          body: (
            <>
              <p className="in">{text}</p>
              <div className="pk-out in">
                <p className="pk-lb">{s.yourStartingPoint} · {a.tag}</p>
                <h3>{a.title}</h3>
                <p className="ph-d">{a.text}</p>
                <ul className="ph-4" aria-label={s.phasesIncluded}>{mp.phases.map((p, k) => <li key={p.name} className={a.phases[k] ? 'on' : undefined}><i className="pk-gr" style={{ '--i': k * 1.6 }} />{p.name}</li>)}</ul>
              </div>
            </>
          ),
        };
      })} />
    </Section>
  );
}

/** The homepage's MOVE card, with this page's words. */
function Move() {
  return (
    <Section id="move">
      <Head eyebrow={movePath.eyebrow} title={movePath.title} lead={movePath.lead} />
      <Deck look="letters" tone="tint" label={phoneWords.move} items={movePath.steps.map((s, i) => ({
        name: s.name,
        tab: <><i className="pk-lt" data-l={phoneWords.stages[i].letter} aria-hidden="true">{phoneWords.stages[i].letter}</i>{s.name}</>,
        body: (
          <>
            <p className="pk-lb in">{s.when}</p>
            <h3 className="in ph-h">{s.text}</h3>
            <p className="pk-out in"><Go to={i ? href(phoneWords.stages[i].route) : '#method'}>{s.link}</Go></p>
          </>
        ),
      }))} />
    </Section>
  );
}

function Engagement() {
  const e = c.engagement;
  const h = c.how;
  return (
    <Section id="engagement">
      <Head eyebrow={e.theEngagement} title={e.aFixedScopeEngagement} lead={e.aIStrategyTypicallyRuns} />
      <p className="ph-by">{e.ledBy}</p>
      <div className="pk-qs">
        <p className="pk-lb">{e.togetherWithYourLeadership}</p>
        <ol>{[h.whereWillAICreate, h.areOurDataAnd, h.whatArchitectureLetsUs, h.whatShouldWeFund].map((q, i) => <li key={q}><small>{`0${i + 1}`}</small>{q}</li>)}</ol>
        <p>{e.theOutputIsNot} <b>{e.anInvestmentCaseA}</b></p>
      </div>
      <Rows items={[{ q: e.whatItIsNot, a: (
        <ul className="pk-ul">
          {[[h.aStrategyDeck, h.everyRecommendationIsCosted], [h.vendorLedAdvice, h.weRecommendWhatFits], [h.aBuildInDisguise, h.engineeringStartsOnlyWhen]].map(([t, x]) => <li key={t}><Cross /><span><b>{t}</b><br />{x}</span></li>)}
        </ul>
      ) }]} />
    </Section>
  );
}

function sample(i: number) {
  const s = mp.samples[i];
  return (
    <figure className="ph-sm in">
      <figcaption className="pk-cap"><b>{s.title}</b><span>{mp.tag}</span></figcaption>
      {'rows' in s && <ul>{s.rows.map(([k, v]) => <li key={k}><span>{k}</span><b>{v}</b></li>)}</ul>}
      {'ranking' in s && <ul className="rk">{s.ranking.map(([k, v], n) => <li key={k} className={v < 30 ? 'cut' : undefined}><span>{k}</span><i><i className="pk-gr" style={{ '--i': n, width: `${v}%` }} /></i></li>)}</ul>}
      {'options' in s && (
        <ul className="op">
          <li className="hd"><span /><span>{s.heads[0]}</span><span>{s.heads[1]}</span></li>
          {s.options.map(([k, a, b], n) => <li key={k}><span>{k}</span><i><i className="pk-gr" style={{ '--i': n, width: `${a}%` }} /></i><i><i className="pk-gr y" style={{ '--i': n + 1, width: `${b}%` }} /></i></li>)}
        </ul>
      )}
      <p>{s.note}</p>
    </figure>
  );
}

function Method() {
  return (
    <Section id="method">
      <Head eyebrow={c.method.ourMethod} title={c.method.headline} lead={c.method.mostAIStrategiesStop} />
      <Deck look="names" label={mp.label} last={mp.last} items={mp.phases.map((p, i) => ({
        name: p.name,
        tab: p.name,
        body: (
          <>
            {sample(i)}
            <h3 className="in">{p.title}</h3>
            <p className="in">{p.text}</p>
            <div className="pk-out in"><p className="pk-lb">{mp.outputLabel}</p><p>{p.output}</p></div>
          </>
        ),
      }))} />
    </Section>
  );
}

function OfferSection() {
  const o = c.offer;
  const t = offerTabs;
  const pictures = [
    <figure key="r" className="ph-sm flat">
      <ul className="rk">{t.ranking.map(([k, v], n) => <li key={k}><span>{k}{!n && <em>{o.fundFirst}</em>}</span><i><i className="pk-gr" style={{ '--i': n, width: `${v}%` }} /></i></li>)}</ul>
      <figcaption>{o.whereAIPaysBack}</figcaption>
    </figure>,
    <figure key="s" className="ph-sm flat">
      <ol className="fl">{t.steps.map(([k, v], n) => <li key={k} className={n === 1 ? 'on' : undefined}><b>{k}</b><span>{v}</span></li>)}</ol>
      <figcaption>{o.howTheWorkRuns}</figcaption>
    </figure>,
    <figure key="b" className="ph-sm flat">
      <ul className="bx">{t.agents.map((a) => <li key={a}>{a}</li>)}</ul>
      <div className="bs pk-gr"><b>{o.sharedFoundation}</b><p>{t.foundation.join(' · ')}</p></div>
      <figcaption>{o.oneFoundationManyAgents}</figcaption>
    </figure>,
  ];
  return (
    <Section id="offer" tone="sky">
      <Head eyebrow={o.whatWeDo} title={o.threeOfferingsTogetherA} lead={o.mostClientsTakeAll2} />
      <Sheets items={t.tabs.map((x, i) => ({ name: x.name, body: <Offer title={x.title} text={x.text} points={x.points} picture={pictures[i]} link={x.link} /> }))} />
      <p className="pk-tx"><b>{o.furtherAlong}</b> {o.youMayNeedOne} <Go to="#start">{c.top.findYourStartingPoint}</Go></p>
    </Section>
  );
}

function Outcomes() {
  const o = c.outcomes;
  const rows = [[o.aRankedUseCase, o.withTheValueCost], [o.aClearViewOf, o.andWhy], [o.aDataAndSystems, o.withWhatToFix], [o.baselineMetrics, o.soROICanBe], [o.aValidatedDesignAnd, o.builtToScale], [o.aBoardReadyInvestment, o.withAStagedRoadmap]];
  return (
    <Section id="outcomes">
      <Head eyebrow={o.definedOutcomes} title={o.youLeaveWithA} lead={o.everyOutputIsYours} />
      <Deck look="scroll" tone="bare" className="ph-ld" next={false} label={o.whatEachLeaderGets} items={leaders.map(([who, what]) => ({ name: who, tab: who, body: <><p className="pk-lb in">{o.whatEachLeaderGets}</p><h3 className="in">{what}</h3></> }))} />
      <Drawers items={[{ q: o.everyEngagementDelivers, a: <Ticks items={rows.map(([b, t]) => <><b>{b}</b> {t}</>)} /> }]} />
    </Section>
  );
}

function Rokkun() {
  const r = c.rokkun;
  const who = [r.rokkun, r.strategyFirm, r.buildVendor];
  const rows = [
    [r.whoDoesTheWork, r.consultantsWhoHandOver, r.engineersWhoStartFrom, r.aSeniorAIEngineer],
    [r.aIExperience, r.advisoryOftenOutsideThe, r.variesByProject, r.buildingAIForBay],
    [r.whatYouReceive, r.aStrategyDeck, r.aQuoteToBuild, r.anInvestmentCaseA],
    [r.modelsTestedOnYour, r.rarely, r.afterTheContractIs, r.yesDuringTheStrategy],
    [r.vendorLed, r.oftenTiedToAlliance, r.oftenTiedToTheir, r.noPartneredWithTrustModel],
    [r.sizedFor, r.multiYearProgrammes, r.oneProjectAtA, r.growingEnterprisesStepBy],
    [r.whoOwnsTheResult, r.oftenTiedToTheir2, r.oftenALicenceYou, r.youEveryOutputAnd],
  ];
  return (
    <Why c={r} title={r.strategyFromThePeople} lead={r.strategyFirmsAdviseAnd2} end={[r.accountableFor, r.whetherItWorks]}
      reasons={[[r.seniorEngineersFromDay, r.ledByASenior2], [r.provenWhereTheBar, r.bayAreaStartupsWhose2], [r.evidenceBeforeCommitment, r.aIOptionsAreTested2], [r.independentAndYours, r.everyOutputAndThe]]}>
      <Drawers items={[{ q: r.eightQuestionsToAsk, hint: who.join(' · '), a: <Deck look="seg" className="cmp" next={false} label={r.howWeCompare} items={who.map((name) => ({ name, tab: name, body: null }))}
        top={<dl className="ph-cm">{rows.map(([q, firm, vendor, us]) => <div key={q}><dt>{q}</dt><dd><Swap of={[us, firm, vendor]} /></dd></div>)}</dl>} /> }]} />
    </Why>
  );
}

function Questions() {
  const f = c.faq;
  return (
    <Faq c={f} title={f.beforeYouStart}
      fit={[[f.theRightFitWhen, [f.aSeniorSponsorOwns, f.thereIsABusiness, f.theTeamsWhoRun]], [f.notTheRightFit, [f.youWantASpecific, f.aIIsTheGoal, f.leadershipCantTakePart]]]}
      items={([
        [f.whatDoServices, f.threePartsA, f.seeTheThreeParts, '#offer'],
        [f.howLongDoesIt, f.typically46Weeks, f.seeHowItWorks, '#method'],
        [f.howIsItPriced, f.aFixedFeeAgreed, f.seeHowItWorks, '#method'],
        [f.howIsThisDifferent, f.aWorkshopProducesIdeas, f.seeOurMethod, '#method'],
        [f.whatDoYouNeed, f.anExecutiveSponsorAccess, f.seeWhatYouLeave, '#outcomes'],
        [f.weAlreadyHavePilots, f.yesWeAssessWhether, c.top.findYourStartingPoint, '#start'],
        [f.whatHappensAfter, f.youReceiveAPilot, f.seeThePathForward, '#move'],
      ] as const).map(([q, a, label, to]) => ({ q, a: <Paragraph text={a} link={[label, to]} /> }))} />
  );
}

/** The page's sections for the chapter bar, named by their small titles. */
const chapters = [
  ['gap', c.gap.theExecutionGap], ['start', c.situations.whereLeadersStart], ['move', movePath.eyebrow], ['engagement', c.engagement.theEngagement], ['method', c.method.ourMethod], ['offer', c.offer.whatWeDo], ['outcomes', c.outcomes.definedOutcomes], ['paper', phoneWords.whitePaper], ['rokkun', c.rokkun.whyRokkun], ['faq', c.faq.questionsLeadersAsk],
] as const;

export function PhonePage() {
  return (
    <main className="pk-m ph-ai" id="m">
      <Hero eyebrow={c.top.aIStrategy} title={`${c.top.knowWhereAI} ${c.top.movesYourPL}`} lead={c.top.findWhereAIPays} button={c.top.discussYourAIInitiative} />
      <Gap />
      <Start />
      <Move />
      <Engagement />
      <Method />
      <OfferSection />
      <Outcomes />
      <Section id="paper"><PaperFeature page="ai-strategy" /></Section>
      <Rokkun />
      <Questions />
      <Dock chapters={chapters} />
    </main>
  );
}

export const parts = [PhonePage];
