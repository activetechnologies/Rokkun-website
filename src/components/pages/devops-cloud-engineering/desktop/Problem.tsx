/* devops-cloud-engineering · desktop · section "problem". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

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
            <h2 className="h2" data-rv="">{c.problem.theProductGrewThe}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.problem.mostFoundersAndCTOs}
          </p>
        </div>{" "}
        <div className="mg4 ae-mg" data-stagger="">
          <div className="qc">
            <small>{"01"}
            </small>
            <h3>{c.problem.releasesOnlyOnePerson}
            </h3>
            <p className="mt">{c.problem.deploysAreManualAnd}
            </p>
            <a className="mfit" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.buildThePlatform}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"02"}
            </small>
            <h3>{c.problem.outagesCustomersFindFirst}
            </h3>
            <p className="mt">{c.problem.thereAreNoUseful}
            </p>
            <a className="mfit" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.scaleAndCutCosts}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"03"}
            </small>
            <h3>{c.problem.aCloudBillThat}
            </h3>
            <p className="mt">{c.problem.idleServersOversizedDatabases}
            </p>
            <a className="mfit" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.scaleAndCutCosts}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"04"}
            </small>
            <h3>{c.problem.aSecurityReviewThat}
            </h3>
            <p className="mt">{c.problem.aLargeCustomerSends}
            </p>
            <a className="mfit" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.buildThePlatform}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
        </div>{" "}
        <p className="rk-call dt-call" data-call="">{c.problem.releasesAnyEngineerCan}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
