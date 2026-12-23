/* data-and-systems · mobile · section "proof". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Proof() {
  return (
    <section className="s gy" id="proof" data-ch="Case study">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.proof.inPractice}
          </span>
          <h2 className="h2 kt">{c.proof.fromScatteredDataTo}
          </h2>
          <p className="ld rv">{c.proof.caseStudyLayoutClient}
          </p>
        </div>{" "}
        <article className="cs rv" id="cs" aria-label={c.proof.caseStudy}>{" "}
          <div className="cs-m">
            <b className="ph">{c.proof.client}
            </b>
            <span>
              <i className="ph">{c.proof.sector}
              </i>{" "}{"·"}{" "}
              <i className="ph">{c.proof.region}
              </i>{" "}{"·"}{" "}
              <i className="ph">{c.proof.companySize}
              </i>
            </span>
            <p className="cs-bw">
              <span>{c.offer.builtWith}
              </span>
              <i className="chp">{c.proof.platform}
              </i>
              <i className="chp">{c.scope.pipelines}
              </i>
              <i className="chp">{c.proof.bITool}
              </i>
            </p>
          </div>{" "}
          <h3 className="cs-o">
            <span className="ph">{c.proof.theOutcomeInOne}
            </span>
          </h3>{" "}
          <div className="cs-sy" id="csy">{" "}
            <div className="cs-bars" aria-hidden="true">
              <i>
                <b />
              </i>
              <i>
                <b />
              </i>
              <i>
                <b />
              </i>
            </div>{" "}
            <div className="cs-st">{" "}
              <div className="cs-f on">
                <span className="cs-k">
                  <small className="n">{"01"}
                  </small>{c.proof.theStartingPoint}
                </span>
                <p className="ph">{c.proof.whatWasHoldingAI}
                </p>
              </div>{" "}
              <div className="cs-f">
                <span className="cs-k">
                  <small className="n">{"02"}
                  </small>{c.proof.whatWeDid}
                </span>
                <p className="ph">{c.proof.whatWeConnectedFixed}
                </p>
              </div>{" "}
              <div className="cs-f">
                <span className="cs-k">
                  <small className="n">{"03"}
                  </small>{c.proof.whatChanged}
                </span>
                <p className="ph">{c.proof.whatTheTeamCan}
                </p>
              </div>{" "}
            </div>{" "}
            <div className="cs-tap">
              <button type="button" aria-label={c.proof.previousPartOfThe} />
              <button type="button" aria-label={c.proof.nextPartOfThe} />
            </div>{" "}
          </div>{" "}
          <figure className="cs-q">
            <blockquote className="ph">{c.proof.aShortQuoteFrom}
            </blockquote>
            <figcaption>
              <span className="ph">{c.proof.name}
              </span>{","}{" "}
              <span className="ph">{c.proof.role}
              </span>
            </figcaption>
          </figure>{" "}
          <div className="cs-p" id="csp" data-a="0">{" "}
            <div className="cs-ph">
              <span className="lab">{c.proof.readiness}
              </span>
              <span className="cs-tg" role="group" aria-label={c.proof.showReadiness}>
                <span className="cs-th" aria-hidden="true" />
                <button type="button" aria-pressed="true">{c.proof.before}
                </button>
                <button type="button" aria-pressed="false">{c.proof.after}
                </button>
              </span>
            </div>{" "}
            <ul className="cs-r">
              <li>
                <span>{c.ready.dataIsReachable}
                </span>
                <b>
                  <em>{c.proof.gap}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.proof.confirmed}
                  </em>
                </b>
              </li>
              <li>
                <span>{c.ready.numbersAreAgreed}
                </span>
                <b>
                  <em>{c.proof.gap}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.proof.confirmed}
                  </em>
                </b>
              </li>
              <li>
                <span>{c.ready.dataIsProtected}
                </span>
                <b>
                  <em>{c.proof.gap}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.proof.confirmed}
                  </em>
                </b>
              </li>
              <li>
                <span>{c.ready.systemsConnect}
                </span>
                <b>
                  <em>{c.proof.gap}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.proof.confirmed}
                  </em>
                </b>
              </li>
              <li>
                <span>{c.ready.someoneOwnsIt}
                </span>
                <b>
                  <em>{c.proof.gap}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.proof.confirmed}
                  </em>
                </b>
              </li>
            </ul>{" "}
            <div className="cs-res">
              <span className="lab">{c.proof.theResult}
              </span>
              <b>{c.proof.s00}
              </b>
              <span className="ph">{c.proof.oneMeasuredResultAgreed}
              </span>
            </div>{" "}
          </div>{" "}
          <div className="cs-f2">
            <a className="tl" href="/contact">
              <span>{c.proof.askAboutAProject}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
            <span className="cs-ill">{c.proof.readinessPanelIsIllustrative}
            </span>
          </div>{" "}
        </article>{" "}
      </div>{" "}
    </section>
  );
}
