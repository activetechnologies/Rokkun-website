/* data-engineering · mobile · section "problem". Words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';

const c = content.sections;

export default function Problem() {
  return (
    <section className="s gy" id="problem" data-ch="Where startups get stuck">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.problem.whereStartupsGetStuck}
          </span>
          <h2 className="h2 kt">{c.problem.theProductCreatesMore}
          </h2>
          <p className="ld rv st-lead">{c.problem.mostFoundersAndCTOs}
          </p>
        </div>{" "}
        <div className="stk" id="stk">
          <article className="sc" style={{ "--i": "0" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0104}
              </small>
            </div>
            <h3>{c.problem.numbersNobodyAgreesOn}
            </h3>
            <p>{c.problem.productSalesAndFinance}
            </p>
            <a className="sc-f" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.buildTheFoundation}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="sc" style={{ "--i": "1" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0204}
              </small>
            </div>
            <h3>{c.problem.anAIFeatureWaiting}
            </h3>
            <p>{c.problem.theModelIsNot}
            </p>
            <a className="sc-f" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.makeDataAIReady}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="sc" style={{ "--i": "2" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0304}
              </small>
            </div>
            <h3>{c.problem.pipelinesThatBreakQuietly}
            </h3>
            <p>{c.problem.aFieldChangesUpstream}
            </p>
            <a className="sc-f" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.scaleWhatYouHave}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="sc" style={{ "--i": "3" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0404}
              </small>
            </div>
            <h3>{c.problem.aDataBillThat}
            </h3>
            <p>{c.problem.warehouseAndToolCosts}
            </p>
            <a className="sc-f" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.scaleWhatYouHave}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
        </div>{" "}
        <p className="dcl rv">
          <span>{c.problem.oneSetOfNumbers}
          </span>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
