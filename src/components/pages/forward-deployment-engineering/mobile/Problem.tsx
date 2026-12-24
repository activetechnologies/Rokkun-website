/* forward-deployment-engineering · mobile · section "problem". Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';

const c = content.sections;

export default function Problem() {
  return (
    <section className="s gy" id="problem" data-ch="Where startups get stuck">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.problem.whereStartupsGetStuck}
          </span>
          <h2 className="h2 kt">{c.problem.theDealIsSigned}
          </h2>
          <p className="ld rv st-lead">{c.problem.sellingToLargerCustomers}
          </p>
        </div>{" "}
        <div className="stk" id="stk">
          <article className="sc" style={{ "--i": "0" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0104}
              </small>
            </div>
            <h3>{c.problem.signedButNotLive}
            </h3>
            <p>{c.problem.goLiveWaitsFor}
            </p>
            <a className="sc-f" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.deployAtYourCustomers}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="sc" style={{ "--i": "1" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0204}
              </small>
            </div>
            <h3>{c.problem.yourBestEngineersAre}
            </h3>
            <p>{c.problem.thePeopleWhoShould}
            </p>
            <a className="sc-f" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.runTheRollout}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="sc" style={{ "--i": "2" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0304}
              </small>
            </div>
            <h3>{c.problem.theAIWorkedIn}
            </h3>
            <p>{c.problem.theirDocumentsPermissionsAnd}
            </p>
            <a className="sc-f" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.connectTheirSystemsAnd}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
          <article className="sc" style={{ "--i": "3" }}>
            <div className="sc-t">
              <small className="n">{c.problem.s0404}
              </small>
            </div>
            <h3>{c.problem.customVersionsYouCant}
            </h3>
            <p>{c.problem.eachCustomerWantsIt}
            </p>
            <a className="sc-f" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.customiseAndConnect}
              </b>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </article>
        </div>{" "}
        <p className="dcl rv">
          <span>{c.problem.getEachCustomerLive}
          </span>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
