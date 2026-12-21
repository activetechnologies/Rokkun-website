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
          <p className="ld rv">{c.problem.mostFoundersAndCTOs}
          </p>
        </div>{" "}
        <div className="stk" id="stk">
          <article className="sc" style={{ "--i": "0" }}>
            <div className="sc-t">
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <path d="M9 8h20l6 6v22H9Z" className="f" />
                  <path d="M29 8v6h6" />
                  <rect x="14" y="21" width="15" height="9" rx="2" className="k" />
                  <path d="M14 16h8" />
                </svg>
              </span>
              <small className="n">{c.problem.s0104}
              </small>
            </div>
            <h3>{c.problem.numbersNobodyAgreesOn}
            </h3>
            <p>{c.problem.productSalesAndFinance}
            </p>
            <a className="sc-f" href="#offer" data-ok="0">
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
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <rect x="7" y="9" width="30" height="26" rx="4" className="f" />
                  <path d="M7 15h30" />
                  <path d="M22 19l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" className="k" />
                </svg>
              </span>
              <small className="n">{c.problem.s0204}
              </small>
            </div>
            <h3>{c.problem.anAIFeatureWaiting}
            </h3>
            <p>{c.problem.theModelIsNot}
            </p>
            <a className="sc-f" href="#offer" data-ok="1">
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
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <rect x="6" y="9" width="32" height="22" rx="4" className="f" />
                  <path d="M23 9l-3 8 5 4-3 10" className="k" />
                  <path d="M14 36h16" />
                </svg>
              </span>
              <small className="n">{c.problem.s0304}
              </small>
            </div>
            <h3>{c.problem.pipelinesThatBreakQuietly}
            </h3>
            <p>{c.problem.aFieldChangesUpstream}
            </p>
            <a className="sc-f" href="#offer" data-ok="2">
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
              <span className="qi" aria-hidden="true">
                <svg viewBox="0 0 44 44">
                  <rect x="8" y="6" width="28" height="32" rx="4" className="f" />
                  <path d="M14 30l6-7 5 4 7-9" className="k" />
                  <path d="M14 13h10" />
                </svg>
              </span>
              <small className="n">{c.problem.s0404}
              </small>
            </div>
            <h3>{c.problem.aDataBillThat}
            </h3>
            <p>{c.problem.warehouseAndToolCosts}
            </p>
            <a className="sc-f" href="#offer" data-ok="2">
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
