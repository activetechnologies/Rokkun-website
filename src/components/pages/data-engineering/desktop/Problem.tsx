/* data-engineering · desktop · section "problem". Words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';

const c = content.sections;

export default function Problem() {
  return (
    <section className="sec grey" id="problem">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.problem.whereStartupsGetStuck}
            </p>
            <h2 className="h2" data-rv="">{c.problem.theProductCreatesMore}
            </h2>
          </div>{" "}
          <p data-rv="">{c.problem.mostFoundersAndCTOs}
          </p>
        </div>{" "}
        <div className="mg4 ae-mg" data-stagger="">
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <path d="M9 8h20l6 6v22H9Z" className="f" />
                <path d="M29 8v6h6" />
                <rect x="14" y="21" width="15" height="9" rx="2" className="k" />
                <path d="M14 16h8" />
              </svg>
            </span>
            <small>{"01"}
            </small>
            <h3>{c.problem.numbersNobodyAgreesOn}
            </h3>
            <p className="mt">{c.problem.productSalesAndFinance}
            </p>
            <a className="mfit" href="#offer" data-ok="0">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.buildTheFoundation}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="7" y="9" width="30" height="26" rx="4" className="f" />
                <path d="M7 15h30" />
                <path d="M22 19l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" className="k" />
              </svg>
            </span>
            <small>{"02"}
            </small>
            <h3>{c.problem.anAIFeatureWaiting}
            </h3>
            <p className="mt">{c.problem.theModelIsNot}
            </p>
            <a className="mfit" href="#offer" data-ok="1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.makeDataAIReady}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="6" y="9" width="32" height="22" rx="4" className="f" />
                <path d="M23 9l-3 8 5 4-3 10" className="k" />
                <path d="M14 36h16" />
              </svg>
            </span>
            <small>{"03"}
            </small>
            <h3>{c.problem.pipelinesThatBreakQuietly}
            </h3>
            <p className="mt">{c.problem.aFieldChangesUpstream}
            </p>
            <a className="mfit" href="#offer" data-ok="2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.scaleWhatYouHave}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="8" y="6" width="28" height="32" rx="4" className="f" />
                <path d="M14 30l6-7 5 4 7-9" className="k" />
                <path d="M14 13h10" />
              </svg>
            </span>
            <small>{"04"}
            </small>
            <h3>{c.problem.aDataBillThat}
            </h3>
            <p className="mt">{c.problem.warehouseAndToolCosts}
            </p>
            <a className="mfit" href="#offer" data-ok="2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.scaleWhatYouHave}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
        </div>{" "}
        <p className="rk-call dt-call" data-call="">{c.problem.oneSetOfNumbers}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
