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
      </div>{" "}
    </section>
  );
}
