/* modernise-existing-systems · mobile · section "proof". Words live in src/content/pages/modernise-existing-systems.ts. */
import { content } from '@/content/pages/modernise-existing-systems';

const c = content.sections;

export default function Proof() {
  return (
    <section className="s gy" id="proof" data-ch="Case study">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.proof.inPractice}
          </span>
          <h2 className="h2 kt">{c.proof.aFirmsOwnCRM}
          </h2>
          <p className="ld rv">{c.proof.aUKDebtManagement}
          </p>
        </div>{" "}
        <div className="ba8 ba9 rv" id="ba8" data-unique="">{" "}
          <p className="ba8-h">
            <span>{c.proof.debtManagementFirmUK}
            </span>
            <em>{c.ready.replace}
            </em>
          </p>{" "}
          <div className="ba8-cmp" style={{ "--x": "50%" }}>{" "}
            <div className="ba8-sc ba8-new" aria-hidden="true">{" "}
              <p className="ba8-bar">
                <b>{c.proof.firmCRM}
                </b>
                <span>{c.proof.ownedIllustration}
                </span>
              </p>{" "}
              <p className="ba8-tabs">
                <i className="on">{c.proof.clients}
                </i>
                <i>{c.proof.budgets}
                </i>
                <i>{c.proof.plans}
                </i>
                <i>{c.proof.creditors}
                </i>
              </p>{" "}
              <p className="ba8-flow">
                <span className="on">{c.proof.enquiry}
                </span>
                <span className="on">{c.proof.budget}
                </span>
                <span className="on">{c.run.plan}
                </span>
                <span>{c.proof.payments}
                </span>
              </p>{" "}
              <p className="ba8-ln">
                <i style={{ "--w": "72%" }} />
                <i style={{ "--w": "54%" }} />
                <i style={{ "--w": "64%" }} />
              </p>{" "}
              <p className="ba8-tag">{c.proof.ownedByTheFirm}
              </p>{" "}
            </div>{" "}
            <div className="ba8-sc ba8-old" aria-hidden="true">{" "}
              <p className="ba8-bar">
                <b>{c.proof.saaSCRM}
                </b>
                <span>{c.proof.perSeatIllustration}
                </span>
              </p>{" "}
              <p className="ba8-tabs">
                <i className="on">{c.proof.leads}
                </i>
                <i className="un">{c.proof.campaigns}
                </i>
                <i className="un">{c.proof.social}
                </i>
                <i className="un">{c.proof.forecast}
                </i>
              </p>{" "}
              <p className="ba8-flow">
                <span className="on">{c.proof.lead}
                </span>
                <span className="on">{c.proof.deal}
                </span>
                <span>{c.proof.won}
                </span>
                <span>{c.proof.lost}
                </span>
              </p>{" "}
              <p className="ba8-ln">
                <i style={{ "--w": "72%" }} />
                <i style={{ "--w": "54%" }} />
                <i style={{ "--w": "64%" }} />
              </p>{" "}
              <p className="ba8-tag">{c.proof.licenceRenewsYearly}
              </p>{" "}
            </div>{" "}
            <span className="ba8-hd" aria-hidden="true">
              <i />
            </span>{" "}
            <input className="ba8-in" type="range" min="0" max="100" defaultValue="50" aria-label={c.proof.compareTheSaaSCRM} />{" "}
            <span className="ba8-lb ba8-lb-l">{c.top.before}
            </span>
            <span className="ba8-lb ba8-lb-r">{c.top.after}
            </span>{" "}
          </div>{" "}
          <div className="ba8-res">
            <b>
              <span data-od="">{c.proof.s40}
              </span>
              <em>{"%"}
              </em>
            </b>
            <p>{c.proof.lowerCostWithCustom}
            </p>
          </div>{" "}
          <ul className="ba8-l">
            <li className="ba8-r">
              <p className="ba8-b">
                <span className="xk" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </span>{c.proof.perSeatLicenceRising}
              </p>
              <p className="ba8-a">
                <span className="ck" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.proof.codeAndIPOwned}
              </p>
            </li>
            <li className="ba8-r">
              <p className="ba8-b">
                <span className="xk" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </span>{c.proof.workflowsBentToFit}
              </p>
              <p className="ba8-a">
                <span className="ck" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.proof.builtAroundItsOwn}
              </p>
            </li>
            <li className="ba8-r">
              <p className="ba8-b">
                <span className="xk" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </span>{c.proof.payingForFeaturesNobody}
              </p>
              <p className="ba8-a">
                <span className="ck" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.proof.newFeaturesAddedWhen}
              </p>
            </li>
          </ul>{" "}
        </div>{" "}
        <div className="cs6-nx rv">
          <span>{c.proof.nextCaseStudy}
          </span>
          <p>{c.proof.aPHPNETOr}
          </p>
          <em>{c.proof.detailsToFollow}
          </em>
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
