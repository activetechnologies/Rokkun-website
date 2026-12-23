/* modernise-existing-systems · desktop · section "ready". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Ready() {
  return (
    <section className="sec" id="ready">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.ready.fourOptions}
            </p>
            <h2 className="h2" data-rv="">{c.ready.notEveryOldSystem}
            </h2>
          </div>{" "}
          <p data-rv="">{c.ready.weLookAtEach}
          </p>
        </div>{" "}
        <div className="ql">{" "}
          <div>{" "}
            <div className="ql-list rk-pick" role="tablist" aria-label={c.ready.fourModernisationOptions}>{" "}
              <button role="tab" aria-selected="true" aria-controls="qlp" data-i="0">
                <small>{"01"}
                </small>
                <span>
                  <b>{c.signs.keepAndConnect}
                  </b>
                  <em>{c.ready.leaveTheSystemAs}
                  </em>
                </span>
              </button>{" "}
              <button role="tab" aria-selected="false" aria-controls="qlp" data-i="1">
                <small>{"02"}
                </small>
                <span>
                  <b>{c.signs.moderniseInStages}
                  </b>
                  <em>{c.ready.rebuildItOnePiece}
                  </em>
                </span>
              </button>{" "}
              <button role="tab" aria-selected="false" aria-controls="qlp" data-i="2">
                <small>{"03"}
                </small>
                <span>
                  <b>{c.ready.replace}
                  </b>
                  <em>{c.ready.rebuildItAsYour}
                  </em>
                </span>
              </button>{" "}
              <button role="tab" aria-selected="false" aria-controls="qlp" data-i="3">
                <small>{"04"}
                </small>
                <span>
                  <b>{c.ready.retire}
                  </b>
                  <em>{c.ready.switchItOffAnd}
                  </em>
                </span>
              </button>{" "}
            </div>{" "}
            <p className="mq-note" data-rv="">{c.ready.youllKnowWhichOption}
            </p>{" "}
          </div>{" "}
          <div className="ql-card" id="qlp" role="tabpanel" aria-live="polite" />{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
