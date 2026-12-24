/* ai-strategy · mobile · section "gap". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Gap() {
  return (
    <section className="s gy" id="gap" data-ch="Execution gap">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.gap.theExecutionGap}
          </span>
          <h2 className="h2 kt">{c.gap.aIAdoptionIsUp}
          </h2>
          <p className="ld rv st-lead">{c.gap.pilotsAreLiveAnd}
          </p>
        </div>{" "}
        <div className="stk" id="stk">{" "}
          <article className="sc" style={{ "--i": "0" }}>
            <div className="sc-t">
              <small className="n">{c.gap.s0103}
              </small>
            </div>
            <h3>{c.gap.pilotsWithNoPath}
            </h3>
            <p>{c.gap.theExperimentProvesThe}
            </p>
            <a className="sc-f" href="#method" data-ph="2">
              <span>{c.gap.fixedIn}
              </span>
              <b>{c.gap.test}
              </b>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </article>{" "}
          <article className="sc" style={{ "--i": "1" }}>
            <div className="sc-t">
              <small className="n">{c.gap.s0203}
              </small>
            </div>
            <h3>{c.gap.capitalSpreadTooThin}
            </h3>
            <p>{c.gap.eachFunctionFundsIts}
            </p>
            <a className="sc-f" href="#method" data-ph="1">
              <span>{c.gap.fixedIn}
              </span>
              <b>{c.gap.find}
              </b>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </article>{" "}
          <article className="sc" style={{ "--i": "2" }}>
            <div className="sc-t">
              <small className="n">{c.gap.s0303}
              </small>
            </div>
            <h3>{c.gap.readinessDiscoveredTooLate}
            </h3>
            <p>{c.gap.dataQualityAccessAnd}
            </p>
            <a className="sc-f" href="#method" data-ph="0">
              <span>{c.gap.fixedIn}
              </span>
              <b>{c.gap.frame}
              </b>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </article>{" "}
        </div>{" "}
        <div className="st rv">
          <div>
            <b data-od="">{c.gap.s562}
            </b>
            <span>{c.gap.ofCEOsSayAI2}
            </span>
          </div>
          <div>
            <b data-od="">{c.gap.s492}
            </b>
            <span>{c.gap.sayAIIsntAnchored2}
            </span>
          </div>
          <div>
            <b data-od="">{c.gap.s702}
            </b>
            <span>{c.gap.ofMidMarketFirms2}
            </span>
          </div>
        </div>{" "}
        <p className="src">{c.gap.sources}{" "}
          <a href="https://web-assets.bcg.com/35/b4/84dd34074e659e1fe61484c95238/ceos-are-starting-to-see-value-from-ai-now-comes-execution.pdf">{c.gap.bCG2026}
          </a>{" "}{"·"}{" "}
          <a href="https://grantthornton.com/insights/articles/advisory/2026/governance-translates-midmarket-ai-momentum-into-returns">{c.gap.grantThornton2026}
          </a>
        </p>{" "}
        <p className="scrub" id="scrub">{c.gap.eachOfTheseIs}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
