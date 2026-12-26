/* ai-strategy · desktop · section "gap". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Gap() {
  return (
    <section className="sec grey" id="gap">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head rk-sh1 st-head" data-short="">
          <div>
            <p className="eb" data-rv="">{c.gap.theExecutionGap}
            </p>
            <h2 className="h2" data-rv="">{c.gap.aIAdoptionIsUp}
            </h2>
          </div>
          <p className="st-lead" data-rv="">
            <span className="pb-dr">{c.gap.pilotsAreLiveCopilots}
            </span>
          </p>
        </div>{" "}
        <div className="pb-cards pb-body" style={{ "--n": "3" }} data-stagger="">
          <div className="pb-c">
            <small>{"01"}
            </small>
            <h3>{c.gap.pilotsWithNoPath}
            </h3>
            <p className="mt">{c.gap.theExperimentProvesThe}
            </p>
            <a className="pb-f" href="#method" data-ph="2">
              <span>{c.gap.howWeFixIt}
              </span>
              <b>{c.gap.testPhase}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="pb-c">
            <small>{"02"}
            </small>
            <h3>{c.gap.capitalSpreadTooThin}
            </h3>
            <p className="mt">{c.gap.eachFunctionFundsIts}
            </p>
            <a className="pb-f" href="#method" data-ph="1">
              <span>{c.gap.howWeFixIt}
              </span>
              <b>{c.gap.findPhase}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="pb-c">
            <small>{"03"}
            </small>
            <h3>{c.gap.readinessDiscoveredTooLate}
            </h3>
            <p className="mt">{c.gap.dataQualityAccessAnd}
            </p>
            <a className="pb-f" href="#method" data-ph="0">
              <span>{c.gap.howWeFixIt}
              </span>
              <b>{c.gap.framePhase}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
        </div>{" "}
        <div className="pb-ev n3" style={{ "--n": "3" }} data-rv="">
          <div className="stat" data-in="">
            <b>
              <span data-count="56">{c.gap.s56}
              </span>{"%"}
            </b>
            <p>{c.gap.ofCEOsSayAI}
            </p>
          </div>
          <div className="stat" data-in="">
            <b>
              <span data-count="49">{c.gap.s49}
              </span>{"%"}
            </b>
            <p>{c.gap.sayAIIsntAnchored}
            </p>
          </div>
          <div className="stat" data-in="">
            <b>
              <span data-count="70">{c.gap.s70}
              </span>{"%"}
            </b>
            <p>{c.gap.ofMidMarketFirms}
            </p>
          </div>
        </div>{" "}
        <p className="rk-call" data-call="" style={{ "marginTop": "40px" }}>{c.gap.eachOfTheseIs}
          <small>{c.gap.sources}{" "}
            <a className="ul" href="https://web-assets.bcg.com/35/b4/84dd34074e659e1fe61484c95238/ceos-are-starting-to-see-value-from-ai-now-comes-execution.pdf">{c.gap.bCG2026}
            </a>{" "}{"·"}{" "}
            <a className="ul" href="https://grantthornton.com/insights/articles/advisory/2026/governance-translates-midmarket-ai-momentum-into-returns">{c.gap.grantThornton2026}
            </a>
          </small>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
