/* put-ai-to-work · mobile · section "flow". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Flow() {
  return (
    <section className="s wh" id="flow" data-ch="Design">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.flow.design}
          </span>
          <h2 className="h2 kt">{c.flow.notEverythingNeedsAn}
          </h2>
          <p className="ld rv st-lead">{c.flow.weSplitTheWork}
          </p>
        </div>{" "}
        <div className="wf rv" id="wf">{" "}
          <div className="wf-tb" role="tablist" aria-label={c.flow.exampleWorkflows}>
            <button type="button" role="tab" aria-selected="true" data-k="0">
              <small>{c.flow.fintech}
              </small>
              <span>{c.flow.onboarding}
              </span>
              <em className="wf-mx" aria-hidden="true">
                <i className="t-doc" />
                <i className="t-rules" />
                <i className="t-ml" />
                <i className="t-llm" />
                <i className="t-agent" />
              </em>
            </button>
            <button type="button" role="tab" aria-selected="false" data-k="1">
              <small>{c.flow.manufacturing}
              </small>
              <span>{c.flow.inspection}
              </span>
              <em className="wf-mx" aria-hidden="true">
                <i className="t-doc" />
                <i className="t-rules" />
                <i className="t-ml" />
                <i className="t-llm" />
                <i className="t-agent" />
              </em>
            </button>
            <button type="button" role="tab" aria-selected="false" data-k="2">
              <small>{c.flow.healthcare}
              </small>
              <span>{c.flow.referrals}
              </span>
              <em className="wf-mx" aria-hidden="true">
                <i className="t-doc" />
                <i className="t-rules" />
                <i className="t-ml" />
                <i className="t-llm" />
                <i className="t-agent" />
              </em>
            </button>
            <button type="button" role="tab" aria-selected="false" data-k="3">
              <small>{c.flow.financeOperations}
              </small>
              <span>{c.flow.invoices}
              </span>
              <em className="wf-mx" aria-hidden="true">
                <i className="t-doc" />
                <i className="t-rules" />
                <i className="t-ml" />
                <i className="t-llm" />
                <i className="t-agent" />
              </em>
            </button>
          </div>{" "}
          <div className="bm-s">{" "}
            <p className="bm-h">
              <span>
                <b id="bmid">{c.top.aPP4822}
                </b>
                <span id="bmt">{c.top.customerOnboarding}
                </span>
              </span>
              <em>{c.flow.illustration}
              </em>
            </p>{" "}
            <div className="bm-n" id="bmn" />{" "}
            <div className="bm-p" id="bmp" aria-live="polite" />{" "}
            <div className="ctl">
              <button className="cb" type="button" data-d="-1" aria-label={c.flow.previousStep}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 8H3M7 4L3 8l4 4" />
                </svg>
              </button>
              <button className="cb" type="button" id="bmpz" aria-label={c.flow.pause}>
                <svg viewBox="0 0 16 16" fill="currentColor">
                  <rect x="4" y="3.5" width="2.6" height="9" rx=".6" />
                  <rect x="9.4" y="3.5" width="2.6" height="9" rx=".6" />
                </svg>
              </button>
              <button className="cb" type="button" data-d="1" aria-label={c.flow.nextStep}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </button>
              <span className="of" id="bmof">{c.flow.s1Of5}
              </span>
            </div>{" "}
          </div>{" "}
          <p className="bm-f" id="bmf" />{" "}
        </div>{" "}
        <ul className="wf-k rv">{" "}
          <li>
            <i className="t-rules" />
            <p>
              <b>{c.flow.rules}
              </b>{" "}{c.flow.whereTheDecisionIs}
            </p>
          </li>{" "}
          <li>
            <i className="t-ml" />
            <p>
              <b>{c.flow.models}
              </b>{" "}{c.flow.whereTheInputIs}
            </p>
          </li>{" "}
          <li>
            <i className="t-agent" />
            <p>
              <b>{c.flow.agents}
              </b>{" "}{c.flow.onlyWhereTheNext}
            </p>
          </li>{" "}
        </ul>{" "}
        <p className="wf-n rv">{c.flow.everyBuildStartsFrom2}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
