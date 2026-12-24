/* ai-strategy · desktop · section "outcomes". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Outcomes() {
  return (
    <section className="sec" id="outcomes">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="row" style={{ "gap": "48px", "alignItems": "stretch" }}>{" "}
          <div style={{ "flex": "1 1 460px" }}>{" "}
            <p className="eb" data-rv="">{c.outcomes.definedOutcomes}
            </p>{" "}
            <h2 className="h2" data-rv="">{c.outcomes.youLeaveWithA}
            </h2>{" "}
            <div id="leave" data-stagger="" style={{ "marginTop": "28px" }} />{" "}
            <p data-rv="" style={{ "margin": "16px 0 0", "fontSize": "15px", "color": "var(--ink)", "fontWeight": "500" }}>{c.outcomes.everyOutputIsYours}
            </p>{" "}
          </div>{" "}
          <div className="media" data-rv="" aria-label={c.outcomes.sampleBoardInvestmentCase}>{" "}
            <div className="sheet">{" "}
              <div className="vhead" style={{ "fontSize": "20px" }}>
                <span>{c.outcomes.boardInvestmentCase}
                </span>
                <small className="chip c-n">{c.outcomes.sample}
                </small>
              </div>{" "}
              <div style={{ "display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "10px", "marginTop": "6px" }}>
                <div className="kp">
                  <span className="lb" style={{ "fontSize": "13px" }}>{c.outcomes.priorityUseCase}
                  </span>
                  <span className="sk" />
                </div>
                <div className="kp">
                  <span className="lb" style={{ "fontSize": "13px" }}>{c.outcomes.investmentAndReturn}
                  </span>
                  <span className="sk" />
                </div>
                <div className="kp">
                  <span className="lb" style={{ "fontSize": "13px" }}>{c.outcomes.paybackWindow}
                  </span>
                  <span className="sk" />
                </div>
              </div>{" "}
              <p className="lb" style={{ "margin": "18px 0 10px", "fontSize": "13px" }}>{c.outcomes.stagedRoadmap}
              </p>{" "}
              <div className="gwrap" data-in="" />{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className="roles" data-rv="">{" "}
          <div role="tablist" aria-label={c.outcomes.leadershipRole} style={{ "display": "flex", "flexWrap": "wrap", "gap": "8px", "flex": "0 1 auto" }}>
            <span className="lb" style={{ "width": "100%", "marginBottom": "4px" }}>{c.outcomes.whatEachLeaderGets}
            </span>
            <span id="roleBtns" style={{ "display": "contents" }} />
          </div>{" "}
          <p className="rtext" id="rtext" aria-live="polite" />{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
