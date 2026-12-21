/* forward-deployment-engineering · desktop · section "problem". Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';

const c = content.sections;

export default function Problem() {
  return (
    <section className="sec grey" id="problem">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.problem.whereStartupsGetStuck}
            </p>
            <h2 className="h2" data-rv="">{c.problem.theDealIsSigned}
            </h2>
          </div>{" "}
          <p data-rv="">{c.problem.sellingToLargerCustomers}
          </p>
        </div>{" "}
        <div className="mg4 ae-mg" data-stagger="">
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <path d="M9 8h20l6 6v22H9Z" className="f" />
                <path d="M29 8v6h6" />
                <rect x="14" y="21" width="15" height="9" rx="2" className="k" />
                <path d="M14 16h8" />
              </svg>
            </span>
            <small>{"01"}
            </small>
            <h3>{c.problem.signedButNotLive}
            </h3>
            <p className="mt">{c.problem.goLiveWaitsFor}
            </p>
            <a className="mfit" href="#offer" data-ok="0">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.deployAtYourCustomers}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <circle cx="15" cy="15" r="5" className="f" />
                <circle cx="29" cy="15" r="5" className="k" />
                <path d="M5 34c1.2-5.4 5-8 10-8s8.8 2.6 10 8Z" className="f" />
                <path d="M19 34c1.2-5.4 5-8 10-8s8.8 2.6 10 8Z" className="k" />
              </svg>
            </span>
            <small>{"02"}
            </small>
            <h3>{c.problem.yourBestEngineersAre}
            </h3>
            <p className="mt">{c.problem.thePeopleWhoShould}
            </p>
            <a className="mfit" href="#offer" data-ok="2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.runTheRollout}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="7" y="9" width="30" height="26" rx="4" className="f" />
                <path d="M7 15h30" />
                <path d="M22 19l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" className="k" />
              </svg>
            </span>
            <small>{"03"}
            </small>
            <h3>{c.problem.theAIWorkedIn}
            </h3>
            <p className="mt">{c.problem.theirDocumentsPermissionsAnd}
            </p>
            <a className="mfit" href="#offer" data-ok="1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.connectTheirSystemsAnd}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="6" y="9" width="32" height="22" rx="4" className="f" />
                <path d="M23 9l-3 8 5 4-3 10" className="k" />
                <path d="M14 36h16" />
              </svg>
            </span>
            <small>{"04"}
            </small>
            <h3>{c.problem.customVersionsYouCant}
            </h3>
            <p className="mt">{c.problem.eachCustomerWantsIt}
            </p>
            <a className="mfit" href="#offer" data-ok="1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.customiseAndConnect}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
        </div>{" "}
        <p className="rk-call dt-call" data-call="">{c.problem.getEachCustomerLive}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
