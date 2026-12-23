/* data-and-systems · desktop · section "proof". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Proof() {
  return (
    <section className="sec grey" id="proof">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="csx-head">
          <div>
            <p className="eb" data-rv="">{c.proof.inPractice}
            </p>
            <h2 className="h2" data-rv="">{c.proof.fromScatteredDataTo}
            </h2>
          </div>
          <p className="csx-note" data-rv="">{c.proof.caseStudyLayoutClient}
          </p>
        </div>{" "}
        <article className="card csx" aria-label={c.proof.caseStudy}>{" "}
          <header className="csx-top">{" "}
            <div className="csx-meta">
              <span className="csx-k">{c.proof.client}
              </span>
              <span className="csx-ph">{c.proof.sector}
              </span>
              <span className="csx-dot" aria-hidden="true" />
              <span className="csx-ph">{c.proof.region}
              </span>
              <span className="csx-dot" aria-hidden="true" />
              <span className="csx-ph">{c.proof.companySize}
              </span>
            </div>{" "}
            <div className="csx-tools">
              <span className="csx-k">{c.offer.builtWith}
              </span>
              <span className="chip c-n">{c.proof.platform}
              </span>
              <span className="chip c-n">{c.scope.pipelines}
              </span>
              <span className="chip c-n">{c.proof.bITool}
              </span>
            </div>{" "}
          </header>{" "}
          <div className="csx-body">{" "}
            <div className="csx-story">{" "}
              <h3 className="csx-h">
                <span className="csx-ph">{c.proof.theOutcomeInOne}
                </span>
              </h3>{" "}
              <ol className="csx-rail">{" "}
                <li>
                  <span className="csx-st">{c.proof.theStartingPoint}
                  </span>
                  <p className="csx-ph">{c.proof.whatWasHoldingAI}
                  </p>
                </li>{" "}
                <li>
                  <span className="csx-st">{c.proof.whatWeDid}
                  </span>
                  <p className="csx-ph">{c.proof.whatWeConnectedFixed}
                  </p>
                </li>{" "}
                <li>
                  <span className="csx-st">{c.proof.whatChanged}
                  </span>
                  <p className="csx-ph">{c.proof.whatTheTeamCan}
                  </p>
                </li>{" "}
              </ol>{" "}
              <figure className="csx-q">
                <blockquote className="csx-ph">{c.proof.aShortQuoteFrom}
                </blockquote>
                <figcaption>
                  <span className="csx-ph">{c.proof.name}
                  </span>{","}{" "}
                  <span className="csx-ph">{c.proof.role}
                  </span>
                </figcaption>
              </figure>{" "}
            </div>{" "}
            <aside className="csx-panel" aria-label={c.proof.readinessBeforeAndAfter}>{" "}
              <div className="csx-ph-h">
                <span>{c.proof.readiness}
                </span>
                <span className="csx-tog" role="group" aria-label={c.proof.showReadiness}>
                  <button type="button" className="b" aria-pressed="true">{c.proof.before}
                  </button>
                  <button type="button" className="a" aria-pressed="false">{c.proof.after}
                  </button>
                </span>
              </div>{" "}
              <ul className="csx-rows">{" "}
                <li>
                  <span>{c.ready.dataIsReachable}
                  </span>
                  <b className="chip">
                    <em className="g">{c.proof.gap}
                    </em>
                    <em className="o">{c.proof.confirmed}
                    </em>
                  </b>
                </li>{" "}
                <li>
                  <span>{c.ready.numbersAreAgreed}
                  </span>
                  <b className="chip">
                    <em className="g">{c.proof.gap}
                    </em>
                    <em className="o">{c.proof.confirmed}
                    </em>
                  </b>
                </li>{" "}
                <li>
                  <span>{c.ready.dataIsProtected}
                  </span>
                  <b className="chip">
                    <em className="g">{c.proof.gap}
                    </em>
                    <em className="o">{c.proof.confirmed}
                    </em>
                  </b>
                </li>{" "}
                <li>
                  <span>{c.ready.systemsConnect}
                  </span>
                  <b className="chip">
                    <em className="g">{c.proof.gap}
                    </em>
                    <em className="o">{c.proof.confirmed}
                    </em>
                  </b>
                </li>{" "}
                <li>
                  <span>{c.ready.someoneOwnsIt}
                  </span>
                  <b className="chip">
                    <em className="g">{c.proof.gap}
                    </em>
                    <em className="o">{c.proof.confirmed}
                    </em>
                  </b>
                </li>{" "}
              </ul>{" "}
              <div className="csx-res">
                <span className="csx-k">{c.proof.theResult}
                </span>
                <b className="csx-big">{c.proof.s00}
                </b>
                <span className="csx-ph">{c.proof.oneMeasuredResultAgreed}
                </span>
              </div>{" "}
            </aside>{" "}
          </div>{" "}
          <footer className="csx-foot">
            <a href="/contact" className="lk">
              <span>{c.proof.askAboutAProject}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
            <span className="csx-ill">{c.proof.readinessPanelIsIllustrative}
            </span>
          </footer>{" "}
        </article>{" "}
        <div id="proofStrip" hidden />{" "}
      </div>{" "}
    </section>
  );
}
