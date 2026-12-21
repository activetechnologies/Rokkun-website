/* put-ai-to-work · desktop · section "flow". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Flow() {
  return (
    <section className="sec" id="flow">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div style={{ "maxWidth": "680px" }}>
            <p className="eb" data-rv="">{c.flow.design}
            </p>
            <h2 className="h2" data-rv="">{c.flow.notEverythingNeedsAn}
            </h2>
          </div>{" "}
          <p data-rv="">{c.flow.weSplitTheWork}
          </p>
        </div>{" "}
        <div className="bmd-w" data-rv="">
          <div className="bmd-tb" role="tablist" aria-label={c.flow.exampleWorkflows}>
            <button type="button" className="bmd-t" role="tab" aria-selected="true">
              <small>{c.flow.fintech}
              </small>
              <span>{c.top.customerOnboarding}
              </span>
              <em className="bmd-mx" aria-hidden="true">
                <i className="t-doc" />
                <i className="t-rules" />
                <i className="t-ml" />
                <i className="t-llm" />
                <i className="t-agent" />
              </em>
            </button>
            <button type="button" className="bmd-t" role="tab" aria-selected="false">
              <small>{c.flow.manufacturing}
              </small>
              <span>{c.flow.qualityInspection}
              </span>
              <em className="bmd-mx" aria-hidden="true">
                <i className="t-doc" />
                <i className="t-rules" />
                <i className="t-ml" />
                <i className="t-llm" />
                <i className="t-agent" />
              </em>
            </button>
            <button type="button" className="bmd-t" role="tab" aria-selected="false">
              <small>{c.flow.healthcare}
              </small>
              <span>{c.flow.referralIntake}
              </span>
              <em className="bmd-mx" aria-hidden="true">
                <i className="t-doc" />
                <i className="t-rules" />
                <i className="t-ml" />
                <i className="t-llm" />
                <i className="t-agent" />
              </em>
            </button>
            <button type="button" className="bmd-t" role="tab" aria-selected="false">
              <small>{c.flow.financeOperations}
              </small>
              <span>{c.flow.invoiceMatching}
              </span>
              <em className="bmd-mx" aria-hidden="true">
                <i className="t-doc" />
                <i className="t-rules" />
                <i className="t-ml" />
                <i className="t-llm" />
                <i className="t-agent" />
              </em>
            </button>
          </div>
          <div className="bmd" id="bmd">{" "}
            <p className="bmd-h">
              <span>
                <b id="bmdid">{c.top.aPP4822}
                </b>
                <span id="bmdt">{c.top.customerOnboarding}
                </span>
              </span>
              <em>{c.flow.illustration}
              </em>
            </p>{" "}
            <div className="bmd-g">
              <div className="bmd-n" id="bmdn" />{" "}
              <div className="bmd-r">
                <div className="bmd-p" id="bmdp" aria-live="polite" />{" "}
                <div className="bmd-c">
                  <button className="bmd-cb" type="button" data-d="-1" aria-label={c.flow.previousStep}>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 8H3M7 4L3 8l4 4" />
                    </svg>
                  </button>
                  <button className="bmd-cb" type="button" id="bmdpz" aria-label={c.flow.pause}>
                    <svg viewBox="0 0 16 16" fill="currentColor">
                      <rect x="4" y="3.5" width="2.6" height="9" rx=".6" />
                      <rect x="9.4" y="3.5" width="2.6" height="9" rx=".6" />
                    </svg>
                  </button>
                  <button className="bmd-cb" type="button" data-d="1" aria-label={c.flow.nextStep}>
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </button>
                  <span id="bmdof">{c.flow.s1Of5}
                  </span>
                </div>
              </div>
            </div>{" "}
          </div>
        </div>{" "}
        <p className="bmd-f" id="bmdf" data-rv="" />{" "}
        <p className="wf-note" data-rv="">{c.flow.everyBuildStartsFrom}
        </p>{" "}
        <div className="p5-l" data-stagger="">
          <p>
            <b>{c.flow.rules}
            </b>{" "}{c.flow.whereTheDecisionIs}
          </p>
          <p>
            <b>{c.flow.models}
            </b>{" "}{c.flow.whereTheInputIs}
          </p>
          <p>
            <b>{c.flow.agents}
            </b>{" "}{c.flow.onlyWhereTheNext}
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
