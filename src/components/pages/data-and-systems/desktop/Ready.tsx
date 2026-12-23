/* data-and-systems · desktop · section "ready". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Ready() {
  return (
    <section className="sec" id="ready">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap sgrid2">{" "}
        <div className="so-l">{" "}
          <p className="eb" data-rv="">{c.ready.whatReadyMeans}
          </p>
          <h2 className="h2" data-rv="">{c.ready.readyIsSomethingYou}
          </h2>{" "}
          <p className="rk-lead so-i" data-rv="">{c.ready.readyDoesntMeanPerfect}
          </p>{" "}
          <ul className="so-pts" data-stagger="">
            <li>
              <b>{c.ready.fiveConditions}
              </b>{" "}{c.ready.eachWithEvidenceYou}
            </li>
            <li>
              <b>{c.ready.checkedByUs}
              </b>{" "}{c.ready.onYourLiveData}
            </li>
            <li>
              <b>{c.ready.theGate}
              </b>{" "}{c.ready.toTheNextStage}{" "}
              <a href="/ai-transformation/put-ai-to-work" className="lk">
                <span>{c.ready.putAIToWork}
                </span>{" "}
                <b aria-hidden="true">{"→"}
                </b>
              </a>
            </li>
          </ul>{" "}
        </div>{" "}
        <div className="doc" id="doc" aria-label={c.ready.readinessSignOffWith}>{" "}
          <ol className="doc-l">
            <li>
              <span className="doc-b">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <div>
                <p className="doc-c">{c.ready.dataIsReachable}
                </p>
                <p className="doc-d">{c.ready.aICanGetThe}
                </p>
              </div>
              <span className="doc-ev">
                <span className="doc-p">{c.ready.pending}
                </span>
                <span className="doc-e">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 1.5h5.5L12.5 4.5v10h-8.5z" />
                    <path d="M6.5 8h4M6.5 10.5h4" />
                  </svg>{c.ready.aSourceMapAnd}
                </span>
              </span>
            </li>
            <li>
              <span className="doc-b">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <div>
                <p className="doc-c">{c.ready.numbersAreAgreed}
                </p>
                <p className="doc-d">{c.ready.eachKeyMetricHas}
                </p>
              </div>
              <span className="doc-ev">
                <span className="doc-p">{c.ready.pending}
                </span>
                <span className="doc-e">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 1.5h5.5L12.5 4.5v10h-8.5z" />
                    <path d="M6.5 8h4M6.5 10.5h4" />
                  </svg>{c.ready.aSignedOffMetric}
                </span>
              </span>
            </li>
            <li>
              <span className="doc-b">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <div>
                <p className="doc-c">{c.ready.dataIsProtected}
                </p>
                <p className="doc-d">{c.ready.sensitiveFieldsAreMasked}
                </p>
              </div>
              <span className="doc-ev">
                <span className="doc-p">{c.ready.pending}
                </span>
                <span className="doc-e">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 1.5h5.5L12.5 4.5v10h-8.5z" />
                    <path d="M6.5 8h4M6.5 10.5h4" />
                  </svg>{c.ready.anAccessAndData}
                </span>
              </span>
            </li>
            <li>
              <span className="doc-b">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <div>
                <p className="doc-c">{c.ready.systemsConnect}
                </p>
                <p className="doc-d">{c.ready.aICanReadFrom}
                </p>
              </div>
              <span className="doc-ev">
                <span className="doc-p">{c.ready.pending}
                </span>
                <span className="doc-e">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 1.5h5.5L12.5 4.5v10h-8.5z" />
                    <path d="M6.5 8h4M6.5 10.5h4" />
                  </svg>{c.ready.integrationTestsOnLive}
                </span>
              </span>
            </li>
            <li>
              <span className="doc-b">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>
              <div>
                <p className="doc-c">{c.ready.someoneOwnsIt}
                </p>
                <p className="doc-d">{c.ready.aNamedOwnerFor}
                </p>
              </div>
              <span className="doc-ev">
                <span className="doc-p">{c.ready.pending}
                </span>
                <span className="doc-e">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 1.5h5.5L12.5 4.5v10h-8.5z" />
                    <path d="M6.5 8h4M6.5 10.5h4" />
                  </svg>{c.ready.anOwnershipAndHandover}
                </span>
              </span>
            </li>
          </ol>{" "}
          <div className="doc-st" aria-live="polite">
            <div className="doc-sg" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <p className="doc-sx" id="docSx">
              <span>{c.ready.notReadyYet}
              </span>
              <b>{c.ready.s0Of5Confirmed}
              </b>
            </p>
            <span className="doc-ok">
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
              </svg>{c.ready.readyForLiveWork}
            </span>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
