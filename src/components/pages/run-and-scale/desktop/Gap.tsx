/* run-and-scale · desktop · section "gap". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Gap() {
  return (
    <section className="sec grey" id="gap">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div style={{ "maxWidth": "720px" }}>
            <p className="eb" data-rv="">{c.gap.whyScalingStalls}
            </p>
            <h2 className="h2" data-rv="">{c.gap.oneWorkingUseCase}
            </h2>
          </div>{" "}
          <p data-rv="">{c.gap.mostGrowingCompaniesHave}
          </p>
        </div>{" "}
        <div className="mx card pb-body" id="mx">{" "}
          <div className="mx-top">
            <div className="sw" role="tablist" aria-label={c.gap.numberOfUseCases}>
              <button role="tab" aria-selected="true" data-n="1">{c.gap.s1UseCase}
              </button>
              <button role="tab" aria-selected="false" data-n="20">{c.gap.s20UseCases}
              </button>
              <span className="sw-k" aria-hidden="true" />
            </div>
            <em>{c.gap.illustration}
            </em>
          </div>{" "}
          <div className="mx-g">{" "}
            <div className="mx-v">
              <svg id="mxs" viewBox="0 0 520 300" role="img" aria-label="Illustration: one AI system with three clean connections, compared with twenty systems wired to the same tools with no shared control" />
            </div>{" "}
            <ul className="mx-r">
              <li>
                <span className="mx-k">{c.gap.access}
                </span>
                <p data-a="The team that built it knows what it can reach" data-b="Nobody has the full list of what each system can reach">{c.gap.theTeamThatBuilt}
                </p>
              </li>
              <li>
                <span className="mx-k">{c.gap.cost}
                </span>
                <p data-a="One bill, one owner" data-b="Costs rise with every agent, with no owner per team">{c.gap.oneBillOneOwner}
                </p>
              </li>
              <li>
                <span className="mx-k">{c.gap.failures}
                </span>
                <p data-a="An engineer reads the logs" data-b="Nobody can trace why an answer was wrong">{c.gap.anEngineerReadsThe}
                </p>
              </li>
              <li>
                <span className="mx-k">{c.gap.newUseCases}
                </span>
                <p data-a="Built carefully, once" data-b="Built from scratch, again and again">{c.gap.builtCarefullyOnce}
                </p>
              </li>
              <li>
                <span className="mx-k">{c.gap.improvement}
                </span>
                <p data-a="Tuned by hand" data-b="No route from corrections to a better version">{c.gap.tunedByHand}
                </p>
              </li>
            </ul>{" "}
          </div>{" "}
        </div>{" "}
        <div className="gstats g3 pb-ev n3" style={{ "--n": "3" }}>{" "}
          <div className="stat" data-rv="" data-in="">
            <b>
              <span data-count="36">{c.gap.s36}
              </span>{"%"}
            </b>
            <p>{c.gap.ofMiddleMarketFirms}{" "}
              <a className="ul" href="https://rsmus.com/insights/services/digital-transformation/rsm-middle-market-ai-survey.html" style={{ "color": "var(--acc)" }}>{c.gap.rSM2026}
              </a>
            </p>
          </div>{" "}
          <div className="stat" data-rv="" data-in="">
            <b>
              <span data-count="22">{c.gap.s22}
              </span>{"%"}
            </b>
            <p>{c.gap.ofOrganisationsUnder1B}{" "}
              <a className="ul" href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai" style={{ "color": "var(--acc)" }}>{c.gap.mcKinsey2026}
              </a>
            </p>
          </div>{" "}
          <div className="stat" data-rv="" data-in="">
            <b>
              <span data-count="7">{"7"}
              </span>{"%"}
            </b>
            <p>{c.gap.ofMidMarketFirms}{" "}
              <a className="ul" href="https://www.constructionworld.in/policy-updates-and-economic-news/mid-market-firms-accelerate-agentic-ai-adoption/87808" style={{ "color": "var(--acc)" }}>{c.gap.everestGroup2026}
              </a>
            </p>
          </div>{" "}
        </div>{" "}
        <p className="rk-call" data-call="" style={{ "marginTop": "40px" }}>{c.gap.rSMsConclusionScalingAI}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
