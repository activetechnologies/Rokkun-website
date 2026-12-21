/* build-ai-first-software · single · section "ready". Words live in src/content/pages/build-ai-first-software.ts. */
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
            <h2 className="h2" data-rv="">{c.ready.aIFirstIsMore}
            </h2>
          </div>{" "}
          <p data-rv="">{c.ready.itShapesHowYour}
          </p>
        </div>{" "}
        <div className="ql">{" "}
          <div className="ql-list" role="tablist" aria-label={c.ready.fourLayersOfAI}>{" "}
            <button role="tab" aria-selected="true" aria-controls="qlp" data-i="0">
              <small>{"01"}
              </small>
              <span>
                <b>{c.ready.builtFasterWithAI}
                </b>
                <em>{c.ready.ourEngineersUseAI}
                </em>
              </span>
            </button>{" "}
            <button role="tab" aria-selected="false" aria-controls="qlp" data-i="1">
              <small>{"02"}
              </small>
              <span>
                <b>{c.ready.aIYourUsersSee}
                </b>
                <em>{c.ready.searchInPlainEnglish}
                </em>
              </span>
            </button>{" "}
            <button role="tab" aria-selected="false" aria-controls="qlp" data-i="2">
              <small>{"03"}
              </small>
              <span>
                <b>{c.ready.aIThatDoesThe}
                </b>
                <em>{c.ready.agentsDraftCheckAnd}
                </em>
              </span>
            </button>{" "}
            <button role="tab" aria-selected="false" aria-controls="qlp" data-i="3">
              <small>{"04"}
              </small>
              <span>
                <b>{c.ready.readyForTheAI}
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
