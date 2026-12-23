/* how-we-work · mobile · section "move". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';

const c = content.sections;

export default function Move() {
  return (
    <section className="s wh" id="move" data-ch="Rokkun MOVE™">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.move.rokkunMOVE}
          </span>
          <h2 className="h2 kt">{c.move.oneMethodFromThe}
          </h2>
          <p className="ld rv">{c.move.ourMethodForEnterprises}
          </p>
        </div>{" "}
        <OpenRows>
<OpenRow group="move-1" n="01" title={c.move.mMeasureTheOutcome} tag={c.move.stage01AIStrategy} open>
<p className="rk-ct-d">{c.move.whereWillAIPay2}
                </p>
                <p className="rk-ct-ol">{c.move.youGet}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.move.anOutcomeCardPer}
                  </li>
                  <li>{c.move.aCostedRoadmap}
                  </li>
                  <li>{c.move.aPilotReadyBrief}
                  </li>
                </ul>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.move.theGate}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.rhythm.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="mvm-w">
                    <p className="mvm-g">
                      <i>
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                      </i>
                      <b>{c.move.approved}
                      </b>
                    </p>
                    <p className="mvm-gl">{c.move.theInvestmentIsApproved}
                    </p>
                    <dl className="mvm-m">
                      <div>
                        <dt>{c.move.howLong}
                        </dt>
                        <dd>{c.move.typically4To6}
                        </dd>
                      </div>
                      <div>
                        <dt>{c.move.whoLeadsIt}
                        </dt>
                        <dd>{c.move.anAIConsultantWith}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="move-1" n="02" title={c.move.oOrganiseYourData} tag={c.move.stage02Readiness}>
<p className="rk-ct-d">{c.move.isOurBusinessReady}
                </p>
                <p className="rk-ct-ol">{c.move.youGet}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.move.runningPipelinesAndAgreed}
                  </li>
                  <li>{c.move.integrationTestsOnLive}
                  </li>
                  <li>{c.move.aBaselineReport}
                  </li>
                </ul>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.move.theGate}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.rhythm.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="mvm-w">
                    <p className="mvm-g">
                      <i>
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                      </i>
                      <b>{c.move.confirmed}
                      </b>
                    </p>
                    <p className="mvm-gl">{c.move.fiveReadinessConditionsAre}
                    </p>
                    <dl className="mvm-m">
                      <div>
                        <dt>{c.move.howLong}
                        </dt>
                        <dd>{c.move.weeksToAFew}
                        </dd>
                      </div>
                      <div>
                        <dt>{c.move.whoLeadsIt}
                        </dt>
                        <dd>{c.move.aDataEngineeringLead}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="move-1" n="03" title={c.move.vValidateOnReal} tag={c.move.stage03PutAI}>
<p className="rk-ct-d">{c.move.howDoWeGet}
                </p>
                <p className="rk-ct-ol">{c.move.youGet}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.move.workingAIInsideThe}
                  </li>
                  <li>{c.move.aWeeklyReportAgainst}
                  </li>
                  <li>{c.move.controlsReadyForSign}
                  </li>
                </ul>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.move.theGate}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.rhythm.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="mvm-w">
                    <p className="mvm-g">
                      <i>
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                      </i>
                      <b>{c.move.rOIProven}
                      </b>
                    </p>
                    <p className="mvm-gl">{c.move.agreedTargetsAreMet}
                    </p>
                    <dl className="mvm-m">
                      <div>
                        <dt>{c.move.howLong}
                        </dt>
                        <dd>{c.move.aFewWeeksTo}
                        </dd>
                      </div>
                      <div>
                        <dt>{c.move.whoLeadsIt}
                        </dt>
                        <dd>{c.move.anAIEngineeringLead}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="move-1" n="04" title={c.move.eEvolveAndScale} tag={c.move.stage04RunAnd}>
<p className="rk-ct-d">{c.move.howDoWeKeep}
                </p>
                <p className="rk-ct-ol">{c.move.youGet}
                </p>
                <ul className="rk-ct-o">
                  <li>{c.move.rolloutTrainingAndRunbooks}
                  </li>
                  <li>{c.move.everyAgentOnThe}
                  </li>
                  <li>{c.move.supportAgreedPerSystem}
                  </li>
                </ul>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.move.theGate}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.rhythm.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="mvm-w">
                    <p className="mvm-g">
                      <i>
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                      </i>
                      <b>{c.move.nextUseCase}
                      </b>
                    </p>
                    <p className="mvm-gl">{c.move.theReturnKeepsGrowing}
                    </p>
                    <dl className="mvm-m">
                      <div>
                        <dt>{c.move.howLong}
                        </dt>
                        <dd>{c.move.ongoingWithRegularReviews}
                        </dd>
                      </div>
                      <div>
                        <dt>{c.move.whoLeadsIt}
                        </dt>
                        <dd>{c.move.aDeliveryLeadWith}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div></OpenRow>
</OpenRows>{" "}
        <p className="mvm-nt rv">
          <span className="mvm-ni" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9" />
              <path d="M2.5 2.8v2.6h2.6" />
            </svg>
          </span>
          <span>{c.move.ifTheMetricIsnt}
          </span>
        </p>{" "}
        <p className="mvm-fl rv">{c.move.mOVEDecidesWhatTo}
        </p>{" "}
        <div className="lr rv hwm-lr">
          <p className="nx6-k">{c.move.stage01}
          </p>
          <a className="tl" href="/ai-transformation/ai-strategy">
            <span>{c.move.aIStrategy}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.move.stage02}
          </p>
          <a className="tl" href="/ai-transformation/prepare-your-data-and-systems">
            <span>{c.move.readiness}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.move.stage03}
          </p>
          <a className="tl" href="/ai-transformation/put-ai-to-work">
            <span>{c.move.putAIToWork}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.move.stage04}
          </p>
          <a className="tl" href="/ai-transformation/run-and-scale">
            <span>{c.move.runAndScale}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>{" "}
        <div className="lr rv hwm-lr">
          <p className="nx6-k">{c.move.buildingAProductNot2}
          </p>
          <a className="tl" href="#ways">
            <span>{c.move.seeTheWaysTo}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
