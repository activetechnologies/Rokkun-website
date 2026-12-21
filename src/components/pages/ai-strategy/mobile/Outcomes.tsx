/* ai-strategy · mobile · section "outcomes". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Outcomes() {
  return (
    <section className="s gy" id="outcomes" data-ch="Outcomes">{" "}
      <div className="w">{" "}
        <div className="hd rv">
          <span className="eb">{c.outcomes.definedOutcomes}
          </span>
          <h2 className="h2 kt">{c.outcomes.youLeaveWithA}
          </h2>
        </div>{" "}
        <div className="seat rv" id="seat">{" "}
          <div className="seat-w">
            <span className="seat-l" aria-hidden="true" />
            <div className="drum" id="drum" tabIndex={0} role="listbox" aria-label={c.outcomes.yourRole}>
              <ul>{" "}
                <li role="option" aria-selected="true" className="on">{c.outcomes.cEO}
                </li>
                <li role="option" aria-selected="false">{c.outcomes.cFO}
                </li>
                <li role="option" aria-selected="false">{c.outcomes.cMO}
                </li>
                <li role="option" aria-selected="false">{c.outcomes.cTOCIO}
                </li>
                <li role="option" aria-selected="false">{c.outcomes.cOO}
                </li>
              </ul>
            </div>
          </div>{" "}
          <div className="seat-r">
            <span className="lab">{c.outcomes.ifYoureThe}{" "}
              <span id="rln">{c.outcomes.cEO}
              </span>{c.outcomes.youGet}
            </span>
            <p id="rlt" aria-live="polite">{c.outcomes.whereAIMovesThe}
            </p>
            <span className="seat-h">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v12M5 5l3-3 3 3M5 11l3 3 3-3" />
              </svg>{c.outcomes.scrollToChangeRole}
            </span>
          </div>{" "}
        </div>{" "}
        <div className="kit al" id="kit">{" "}
          <div className="kit-h">
            <span className="lab">{c.outcomes.everyEngagementDelivers}
            </span>
            <b id="kitn">{c.outcomes.s0Of6}
            </b>
          </div>{" "}
          <div className="kit-p">
            <i />
          </div>{" "}
          <ul>{" "}
            <li>
              <span className="cbx">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>
                <b>{c.outcomes.aRankedUseCase}
                </b>{" "}{c.outcomes.withTheValueCost}
              </span>
            </li>{" "}
            <li>
              <span className="cbx">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>
                <b>{c.outcomes.aClearViewOf}
                </b>{" "}{c.outcomes.andWhy}
              </span>
            </li>{" "}
            <li>
              <span className="cbx">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>
                <b>{c.outcomes.aDataAndSystems}
                </b>{" "}{c.outcomes.withWhatToFix}
              </span>
            </li>{" "}
            <li>
              <span className="cbx">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>
                <b>{c.outcomes.baselineMetrics}
                </b>{" "}{c.outcomes.soROICanBe}
              </span>
            </li>{" "}
            <li>
              <span className="cbx">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>
                <b>{c.outcomes.aValidatedDesignAnd}
                </b>{" "}{c.outcomes.builtToScale}
              </span>
            </li>{" "}
            <li>
              <span className="cbx">
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <span>
                <b>{c.outcomes.aBoardReadyInvestment}
                </b>{" "}{c.outcomes.withAStagedRoadmap}
              </span>
            </li>{" "}
          </ul>{" "}
          <p className="own">{c.outcomes.everyOutputIsYours}
          </p>{" "}
        </div>{" "}
        <div className="path rv" id="path">{" "}
          <h3>{c.outcomes.thenEachStageIs}
          </h3>
          <p>{c.outcomes.youDecideWhoBuilds}
          </p>{" "}
          <div className="lad" id="lad">
            <span className="lad-f" aria-hidden="true" />{" "}
            <button type="button" className="on" data-g="<b>Strategy.</b> Where you are now. Ends with an approved investment case.">
              <span className="dt" />
              <span>{c.path.strategy}
              </span>
            </button>{" "}
            <button type="button" data-g="<b>Readiness.</b> Starts once the strategy is approved.">
              <span className="dt" />
              <span>{c.path.readiness}
              </span>
            </button>{" "}
            <button type="button" data-g="<b>Put AI to work.</b> Starts once readiness is confirmed.">
              <span className="dt" />
              <span>{c.path.putAIToWork}
              </span>
            </button>{" "}
            <button type="button" data-g="<b>Run and scale.</b> Only once ROI is proven against the baseline.">
              <span className="dt" />
              <span>{c.path.runAndScale}
              </span>
            </button>{" "}
          </div>{" "}
          <p className="lad-g" id="ladg" aria-live="polite">
            <b>{c.outcomes.strategy}
            </b>{" "}{c.outcomes.whereYouAreNow}
          </p>{" "}
          <div className="xp" id="xp">
            <button type="button" aria-expanded="false" aria-controls="skc">{c.path.whatSkippingStrategyUsually}
              <i className="pm" aria-hidden="true" />
            </button>
            <div className="cl" id="skc">
              <div>
                <ul>{" "}
                  <li>
                    <span className="x">
                      <svg viewBox="0 0 12 12">
                        <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                      </svg>
                    </span>{c.outcomes.monthsOfEngineeringOn}
                  </li>{" "}
                  <li>
                    <span className="x">
                      <svg viewBox="0 0 12 12">
                        <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                      </svg>
                    </span>{c.outcomes.aPilotThatWorks}
                  </li>{" "}
                  <li>
                    <span className="x">
                      <svg viewBox="0 0 12 12">
                        <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                      </svg>
                    </span>{c.outcomes.inferenceAndMaintenanceCosts}
                  </li>{" "}
                  <li>
                    <span className="x">
                      <svg viewBox="0 0 12 12">
                        <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                      </svg>
                    </span>{c.outcomes.competingInitiativesEachFunded}
                  </li>{" "}
                </ul>
              </div>
            </div>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
