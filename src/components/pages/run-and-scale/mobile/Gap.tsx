/* run-and-scale · mobile · section "gap". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Gap() {
  return (
    <section className="s wh" id="gap" data-ch="Why scaling stalls">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.gap.whyScalingStalls}
          </span>
          <h2 className="h2 kt">{c.gap.oneUseCaseIs}
          </h2>
          <p className="ld rv st-lead">{c.gap.mostCompaniesHaveAI}
          </p>
        </div>{" "}
        <div className="sp4 rv" id="sp4" data-unique="">{" "}
          <div className="sp4-c">
            <div className="sp4-sw" role="tablist" aria-label={c.gap.numberOfUseCases}>
              <button type="button" role="tab" aria-selected="true" data-n="1">{c.gap.s1UseCase}
              </button>
              <button type="button" role="tab" aria-selected="false" data-n="20">{c.gap.s20UseCases}
              </button>
              <span className="sp4-kn" aria-hidden="true" />
            </div>
            <em>{c.gap.illustration}
            </em>
          </div>{" "}
          <p className="sp4-nn">
            <b id="sp4n">{"1"}
            </b>
            <span id="sp4u">{c.gap.useCaseLive}
            </span>
          </p>{" "}
          <div className="sp4-tr" aria-hidden="true">
            <i id="sp4b" />
          </div>{" "}
          <div className="sp4-v" aria-hidden="true">
            <svg id="sp4g" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet" />
          </div>{" "}
          <p className="sp4-k">
            <span>
              <b id="sp4l">{"3"}
              </b>{" "}{c.gap.directConnections}
            </span>
            <span>{c.gap.teams}{" "}
              <b id="sp4r">{"1"}
              </b>
            </span>
          </p>{" "}
          <ul className="sp4-r">
            <li data-at="4" data-tag="Owner?">
              <i className="sp4-i" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <circle cx="3.5" cy="8" r="1.8" />
                  <path d="M5.3 8H8l4.5-4.5M8 8l4.5 4.5M8 8h5" />
                </svg>
              </i>
              <span className="k">{c.gap.access}
                <em>{c.gap.from4UseCases}
                </em>
              </span>
              <span className="vv">
                <span className="a">{c.gap.theTeamThatBuilt}
                </span>
                <span className="b">{c.gap.nobodyHasTheFull}
                </span>
              </span>
            </li>
            <li data-at="7" data-tag="Cost?">
              <i className="sp4-i" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M3 13.5v-3M6.5 13.5v-6M10 13.5V5M13.5 13.5V2.5" />
                </svg>
              </i>
              <span className="k">{c.gap.cost}
                <em>{c.gap.from7UseCases}
                </em>
              </span>
              <span className="vv">
                <span className="a">{c.gap.oneBillOneOwner}
                </span>
                <span className="b">{c.gap.costsRiseWithEvery}
                </span>
              </span>
            </li>
            <li data-at="10" data-tag="Why?">
              <i className="sp4-i" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M2 4h5M4 8h7M6 12h8" />
                </svg>
              </i>
              <span className="k">{c.gap.failures}
                <em>{c.gap.from10UseCases}
                </em>
              </span>
              <span className="vv">
                <span className="a">{c.gap.anEngineerReadsThe}
                </span>
                <span className="b">{c.gap.nobodyCanTraceWhy}
                </span>
              </span>
            </li>
            <li data-at="14" data-tag="">
              <i className="sp4-i" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <rect x="2" y="5.5" width="8" height="8" rx="1.5" />
                  <path d="M6 2.5h7.5V10" />
                </svg>
              </i>
              <span className="k">{c.gap.newUseCases}
                <em>{c.gap.from14UseCases}
                </em>
              </span>
              <span className="vv">
                <span className="a">{c.gap.builtCarefullyOnce}
                </span>
                <span className="b">{c.gap.builtFromScratchAgain}
                </span>
              </span>
            </li>
            <li data-at="18" data-tag="">
              <i className="sp4-i" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M13 8a5 5 0 1 1-1.5-3.6" />
                  <path d="M13.2 2.5v2.6h-2.6" />
                </svg>
              </i>
              <span className="k">{c.gap.improvement}
                <em>{c.gap.from18UseCases}
                </em>
              </span>
              <span className="vv">
                <span className="a">{c.gap.tunedByHand}
                </span>
                <span className="b">{c.gap.noRouteFromCorrections}
                </span>
              </span>
            </li>
          </ul>{" "}
        </div>{" "}
        <ul className="st4 rv" id="st4">{" "}
          <li>
            <b data-n="36" data-u="%">{c.gap.s362}
            </b>
            <span>{c.gap.ofMiddleMarketFirms}
            </span>
            <a className="rk-src" href="https://rsmus.com/insights/services/digital-transformation/rsm-middle-market-ai-survey.html">{c.gap.rSM2026}
            </a>
          </li>{" "}
          <li>
            <b data-n="22" data-u="%">{c.gap.s222}
            </b>
            <span>{c.gap.ofOrganisationsUnder1B}
            </span>
            <a className="rk-src" href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai">{c.gap.mcKinsey2026}
            </a>
          </li>{" "}
          <li>
            <b data-n="7" data-u="%">{c.gap.s7}
            </b>
            <span>{c.gap.ofMidMarketFirms}
            </span>
            <a className="rk-src" href="https://www.constructionworld.in/policy-updates-and-economic-news/mid-market-firms-accelerate-agentic-ai-adoption/87808">{c.gap.everestGroup2026}
            </a>
          </li>{" "}
        </ul>{" "}
        <p className="call4" id="call4">{c.gap.rSMsConclusionScalingAI}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
