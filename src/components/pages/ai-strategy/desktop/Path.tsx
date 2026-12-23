/* ai-strategy · desktop · section "path". Words live in src/content/pages/ai-strategy.ts. */
import { content } from '@/content/pages/ai-strategy';

const c = content.sections;

export default function Path() {
  return (
    <section className="sec grey" id="path">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="row" style={{ "gap": "48px", "alignItems": "center" }}>{" "}
          <div style={{ "flex": "1 1 480px" }}>{" "}
            <p className="eb" data-rv="">{c.path.thePathForward}
            </p>{" "}
            <h2 className="h2" data-rv="">{c.path.strategyReadinessPutAI}
            </h2>{" "}
            <p className="rk-lead" data-rv="" style={{ "margin": "22px 0 28px", "lineHeight": "1.65" }}>{c.path.readinessStartsOnceThe}
            </p>{" "}
            <a href="/ai-transformation/prepare-your-data-and-systems" className="lk">
              <span>{c.path.nextPrepareYourData}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>{" "}
          </div>{" "}
          <div className="card" data-rv="" style={{ "flex": "1 1 420px", "padding": "32px 36px" }}>{" "}
            <p className="lb" style={{ "margin": "0 0 6px" }}>{c.path.whatSkippingStrategyUsually}
            </p>{" "}
            <div id="skips" data-stagger="" />{" "}
          </div>{" "}
        </div>{" "}
        <div className="pf" id="steps">{" "}
          <div className="pf-tr" aria-hidden="true">{" "}
            <i className="pf-base" />
            <i className="pf-fill" />
            <i className="pf-tail" />{" "}
            <i className="pf-n" style={{ "--x": "0%" }} />
            <i className="pf-n" style={{ "--x": "25%" }} />
            <i className="pf-n" style={{ "--x": "50%" }} />
            <i className="pf-n" style={{ "--x": "75%" }} />{" "}
            <span className="pf-g" style={{ "--x": "12.5%" }}>
              <b>
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </b>{c.path.approved}
            </span>{" "}
            <span className="pf-g" style={{ "--x": "37.5%" }}>
              <b>
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </b>{c.path.confirmed}
            </span>{" "}
            <span className="pf-g" style={{ "--x": "62.5%" }}>
              <b>
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </b>{c.path.rOIProven}
            </span>{" "}
            <span className="pf-g pf-on" style={{ "--x": "87.5%" }}>{c.path.ongoing}
            </span>{" "}
          </div>{" "}
          <ol className="pf-st">{" "}
            <li>
              <span>{"01"}
              </span>{c.path.strategy}
            </li>{" "}
            <li>
              <span>{"02"}
              </span>{c.path.readiness}
            </li>{" "}
            <li>
              <span>{"03"}
              </span>{c.path.putAIToWork}
            </li>{" "}
            <li>
              <span>{"04"}
              </span>{c.path.runAndScale}
            </li>{" "}
          </ol>{" "}
          <p className="pf-sr">{c.path.strategyThenReadinessOnce}
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
