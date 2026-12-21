/* ai-strategy · desktop · section "gap". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Gap() {
  return (
    <section className="sec grey" id="gap">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head rk-sh1">
          <div>
            <p className="eb" data-rv="">{c.gap.theExecutionGap}
            </p>
            <h2 className="h2" data-rv="">{c.gap.aIAdoptionIsUp}
            </h2>
          </div>
          <p data-rv="">
            <span className="pb-dr">{c.gap.pilotsAreLiveCopilots}
            </span>
          </p>
        </div>{" "}
        <div className="pb-cards pb-body" style={{ "--n": "3" }} data-stagger="">
          <div className="pb-c">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <path d="M18 6h8M19.5 6v11L10 34.5A2.5 2.5 0 0 0 12.2 38h19.6a2.5 2.5 0 0 0 2.2-3.5L24.5 17V6" className="f" />
                <path d="M14.5 28h15l3.4 6.4a1 1 0 0 1-.9 1.6H12a1 1 0 0 1-.9-1.6Z" className="k" />
                <path d="M30 14l4-4M34 10v3.5M34 10h-3.5" className="kk" />
              </svg>
            </span>
            <small>{"01"}
            </small>
            <h3>{c.gap.pilotsWithNoPath}
            </h3>
            <p className="mt">{c.gap.theExperimentProvesThe}
            </p>
            <a className="pb-f" href="#method">
              <span>{c.gap.howWeFixIt}
              </span>
              <b>{c.gap.testPhase}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="pb-c">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <ellipse cx="11" cy="30" rx="6" ry="2.5" className="f" />
                <path d="M5 30v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4" />
                <ellipse cx="22" cy="26" rx="6" ry="2.5" className="k" />
                <path d="M16 26v8c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-8" />
                <ellipse cx="33" cy="32" rx="6" ry="2.5" className="f" />
                <path d="M27 32v2c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-2" />
                <path d="M22 8v10M17 13l5 5 5-5" className="kk" />
              </svg>
            </span>
            <small>{"02"}
            </small>
            <h3>{c.gap.capitalSpreadTooThin}
            </h3>
            <p className="mt">{c.gap.eachFunctionFundsIts}
            </p>
            <a className="pb-f" href="#method">
              <span>{c.gap.howWeFixIt}
              </span>
              <b>{c.gap.findPhase}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="pb-c">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <ellipse cx="18" cy="11" rx="11" ry="4" className="f" />
                <path d="M7 11v20c0 2.2 4.9 4 11 4M29 11v9" />
                <path d="M7 21c0 2.2 4.9 4 11 4" />
                <path d="M32 22l8 14H24Z" className="k" />
                <path d="M32 27.5v3.5M32 33.5v.3" className="kk" />
              </svg>
            </span>
            <small>{"03"}
            </small>
            <h3>{c.gap.readinessDiscoveredTooLate}
            </h3>
            <p className="mt">{c.gap.dataQualityAccessAnd}
            </p>
            <a className="pb-f" href="#method">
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
