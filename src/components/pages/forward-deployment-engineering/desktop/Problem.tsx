/* forward-deployment-engineering · desktop · section "problem". Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';

const c = content.sections;

export default function Problem() {
  return (
    <section className="sec grey" id="problem">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.problem.whereStartupsGetStuck}
            </p>
            <h2 className="h2" data-rv="">{c.problem.theDealIsSigned}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.problem.sellingToLargerCustomers}
          </p>
        </div>{" "}
        <div className="mg4 ae-mg" data-stagger="">
          <div className="qc">
            <small>{"01"}
            </small>
            <h3>{c.problem.signedButNotLive}
            </h3>
            <p className="mt">{c.problem.goLiveWaitsFor}
            </p>
            <a className="mfit" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.deployAtYourCustomers}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"02"}
            </small>
            <h3>{c.problem.yourBestEngineersAre}
            </h3>
            <p className="mt">{c.problem.thePeopleWhoShould}
            </p>
            <a className="mfit" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.runTheRollout}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"03"}
            </small>
            <h3>{c.problem.theAIWorkedIn}
            </h3>
            <p className="mt">{c.problem.theirDocumentsPermissionsAnd}
            </p>
            <a className="mfit" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.connectTheirSystemsAnd}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"04"}
            </small>
            <h3>{c.problem.customVersionsYouCant}
            </h3>
            <p className="mt">{c.problem.eachCustomerWantsIt}
            </p>
            <a className="mfit" href="#offer-2">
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
