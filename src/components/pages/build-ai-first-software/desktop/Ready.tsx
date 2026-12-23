/* build-ai-first-software · desktop · section "ready". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Ready() {
  return (
    <section className="sec" id="ready">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.ready.aIFirstExplained}
            </p>
            <h2 className="h2" data-rv="">{c.ready.aIHelpsBuildYour}
            </h2>
          </div>{" "}
          <p data-rv="">{c.ready.weUseAITo}
          </p>
        </div>{" "}
        <div className="ql">{" "}
          <div className="ql-list rk-pick" role="tablist" aria-label={c.ready.fourLayersOfAI}>{" "}
            <button role="tab" aria-selected="true" aria-controls="qlp" data-i="0">
              <small>{"01"}
              </small>
              <span>
                <b>{c.ready.aISpeedsUpThe}
                </b>
                <em>{c.ready.ourEngineersUseAI}
                </em>
              </span>
            </button>{" "}
            <button role="tab" aria-selected="false" aria-controls="qlp" data-i="1">
              <small>{"02"}
              </small>
              <span>
                <b>{c.ready.aIFeaturesYourPeople}
                </b>
                <em>{c.ready.plainEnglishSearchSummaries}
                </em>
              </span>
            </button>{" "}
            <button role="tab" aria-selected="false" aria-controls="qlp" data-i="2">
              <small>{"03"}
              </small>
              <span>
                <b>{c.ready.aIAgentsDoRoutine}
                </b>
                <em>{c.ready.agentsDraftCheckAnd}
                </em>
              </span>
            </button>{" "}
            <button role="tab" aria-selected="false" aria-controls="qlp" data-i="3">
              <small>{"04"}
              </small>
              <span>
                <b>{c.ready.readyForMoreAI}
                </b>
                <em>{c.ready.secureConnectionsPermissionsAnd}
                </em>
              </span>
            </button>{" "}
          </div>{" "}
          <div className="ql-card" id="qlp" role="tabpanel" aria-live="polite" />{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
