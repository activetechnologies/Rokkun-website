/* build-ai-first-software · mobile · section "proof". Words live in src/content/pages/build-ai-first-software.ts. */
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Proof() {
  return (
    <section className="s wh" id="proof" data-ch="In practice">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.proof.inPractice}
          </span>
          <h2 className="h2 kt">{c.proof.aDebtManagementFirm}
          </h2>
          <p className="ld rv">{c.proof.aUKDebtManagement}
          </p>
        </div>{" "}
        <div className="cs5 rv" id="cs5">{" "}
          <p className="cs5-h">
            <span>{c.proof.debtManagementFirmUK}
            </span>
            <em>{c.proof.theResult}
            </em>
          </p>{" "}
          <div className="cs5-r">
            <b>
              <span data-od="">{c.proof.s40}
              </span>
              <em>{"%"}
              </em>
            </b>
            <p>{c.proof.lowerRunningCostWith}
            </p>
          </div>{" "}
          <div className="cs5-ch" aria-hidden="true">{" "}
            <p className="cs5-k">
              <span>{c.proof.costOverTimeIllustration}
              </span>
            </p>{" "}
            <svg viewBox="0 0 300 110" preserveAspectRatio="none">
              <path className="g" d="M0 100H300M0 66H300M0 33H300" />
              <path className="sa" d="M0 70 L60 62 L120 52 L180 40 L240 27 L300 12" pathLength="100" />
              <path className="ow" d="M0 70 L60 74 L120 80 L180 80 L240 80 L300 80" pathLength="100" />
            </svg>{" "}
            <p className="cs5-lg">
              <span>
                <i className="sa" />{c.proof.saaSLicence}
              </span>
              <span>
                <i className="ow" />{c.proof.theirOwnSoftware}
              </span>
            </p>{" "}
          </div>{" "}
          <div className="cs5-ba">
            <div className="cs5-c before">
              <span>{c.proof.before}
              </span>
              <ul>
                <li>
                  <span className="xk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                    </svg>
                  </span>{c.proof.perSeatLicenceRising}
                </li>
                <li>
                  <span className="xk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                    </svg>
                  </span>{c.proof.workflowsBentToFit}
                </li>
                <li>
                  <span className="xk" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                    </svg>
                  </span>{c.proof.payingForFeaturesNobody}
                </li>
              </ul>
            </div>
            <div className="cs5-c after">
              <span>{c.proof.after}
              </span>
              <ul>
                <li>
                  <span className="ck" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </span>{c.proof.codeAndIPOwned}
                </li>
                <li>
                  <span className="ck" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </span>{c.proof.builtAroundItsOwn}
                </li>
                <li>
                  <span className="ck" aria-hidden="true">
                    <svg viewBox="0 0 12 12">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </span>{c.proof.newFeaturesAddedWhen}
                </li>
              </ul>
            </div>
          </div>{" "}
        </div>{" "}
        <div className="cs5-al rv">
          <div>
            <span>{c.proof.alsoBuilt}
            </span>
            <p>{c.proof.aIPoweredJobPortal}
            </p>
            <em>{c.proof.detailsToFollow}
            </em>
          </div>
          <div>
            <span>{c.proof.alsoBuilt}
            </span>
            <p>{c.proof.backgroundVerificationPlatformDubai}
            </p>
            <em>{c.proof.detailsToFollow}
            </em>
          </div>
        </div>{" "}
        <a className="tl" href="#contact">
          <span>{c.proof.askAboutAProject}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
      </div>{" "}
    </section>
  );
}
