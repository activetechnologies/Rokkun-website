/* how-we-work · mobile · section "move": the screen holds while the word MOVE fills letter by letter; each letter ends at its gate.
   While it holds it is alone on the screen: the intro fades out as it arrives and the text below fades in as it leaves.
   Tapping a letter goes to that step, and the full step opens in a drawer. On short screens the page does not hold: the letters are tabs.
   Words live in src/content/pages/how-we-work.ts. */
import { Drawer } from '@/components/shared/AboutDock';
import { content } from '@/content/pages/how-we-work';
import { aboutPhone as t } from '@/content/site/about-phone';
import { href } from '@/lib/href';
import { Arrow, Head, More, Onward, Tick } from './Kit';

const m = content.sections.move;

const steps = [
  { letter: m.m, stage: m.stage01AIStrategy, name: m.measureTheOutcome, text: m.whereWillAIPay2, gate: m.approved, pass: m.theInvestmentIsApproved,
    get: [m.anOutcomeCardPer, m.aCostedRoadmap, m.aPilotReadyBrief], time: m.typically4To6, lead: m.anAIConsultantWith, page: href('ai-strategy'), link: m.aIStrategy },
  { letter: m.o, stage: m.stage02Readiness, name: m.organiseYourDataAnd, text: m.isOurBusinessReady, gate: m.confirmed, pass: m.fiveReadinessConditionsAre,
    get: [m.runningPipelinesAndAgreed, m.integrationTestsOnLive, m.aBaselineReport], time: m.weeksToAFew, lead: m.aDataEngineeringLead, page: href('data-and-systems'), link: m.readiness },
  { letter: m.v, stage: m.stage03PutAI, name: m.validateOnRealWork, text: m.howDoWeGet, gate: m.rOIProven, pass: m.agreedTargetsAreMet,
    get: [m.workingAIInsideThe, m.aWeeklyReportAgainst, m.controlsReadyForSign], time: m.aFewWeeksTo, lead: m.anAIEngineeringLead, page: href('put-ai-to-work'), link: m.putAIToWork },
  { letter: m.e, stage: m.stage04RunAnd, name: m.evolveAndScale, text: m.howDoWeKeep, gate: m.nextUseCase, pass: m.theReturnKeepsGrowing,
    get: [m.rolloutTrainingAndRunbooks, m.everyAgentOnThe, m.supportAgreedPerSystem], time: m.ongoingWithRegularReviews, lead: m.aDeliveryLeadWith, page: href('run-and-scale'), link: m.runAndScale },
];

export default function Move() {
  return (
    <section className="ab-band ab-paper soft" id="move">
      <div className="ab-w">
        <Head label={m.rokkunMOVE} title={m.oneMethodFromThe} intro={m.ourMethodForEnterprises} />
        <div className="hm-tr" id="hmT">
          <div className="hm-sg">
            <div className="hm-wd" role="tablist" aria-label={m.theFourStepsOf} id="hmW">
              {steps.map((s, i) => (
                <button key={s.name} type="button" role="tab" id={`hmW${i}`} aria-controls={`hmP${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>
                  <b data-l={s.letter} aria-hidden="true">{s.letter}</b>
                  <em className="vh">{s.name}: </em>
                  <span><i aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></i>{s.gate}</span>
                </button>
              ))}
            </div>
            <div className="hm-st">
              {steps.map((s, i) => (
                <article key={s.name} role="tabpanel" id={`hmP${i}`} aria-labelledby={`hmW${i}`} className={i === 0 ? 'on' : undefined}>
                  <p className="s">{s.stage}</p>
                  <h3>{s.name}</h3>
                  <p className="d">{s.text}</p>
                  <button type="button" className="btn" data-k={i} aria-haspopup="dialog"><span className="btn-lb">{t.stepDetails}</span><Arrow /></button>
                </article>
              ))}
            </div>
          </div>
        </div>
        <div id="hmMn">
          <p className="hm-say">{m.mOVEDecidesWhatTo}</p>
          <p className="hm-nt">{m.ifTheMetricIsnt}</p>
          <Onward lead={m.buildingAProductNot2} href="#ways">{m.seeTheWaysTo}</Onward>
        </div>
      </div>
    </section>
  );
}

/** The four steps in full; the script shows the one that was asked for. */
export function StepDrawer() {
  return (
    <Drawer id="hmS" title={m.rokkunMOVE}>
      {steps.map((s, i) => (
        <div key={s.name} className="hm-sd" hidden={i > 0}>
          <p className="s">{s.stage}</p>
          <h3>{s.name}</h3>
          <h4>{m.youGet}</h4>
          <ul>{s.get.map((x) => <li key={x}><Tick />{x}</li>)}</ul>
          <dl>
            <div><dt>{m.howLong}</dt><dd>{s.time}</dd></div>
            <div><dt>{m.whoLeadsIt}</dt><dd>{s.lead}</dd></div>
          </dl>
          <div className="g">
            <p><span>{m.theGate}</span><em>{s.gate}</em></p>
            <p>{s.pass}</p>
          </div>
          <More href={s.page}>{s.link}</More>
        </div>
      ))}
    </Drawer>
  );
}
