/* remote-teams · desktop · section "problem". Words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';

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
            <h2 className="h2" data-rv="">{c.problem.theRoadmapIsReady}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.problem.foundersAndEngineeringLeads}
          </p>
        </div>{" "}
        <div className="mg4 ae-mg" data-stagger="">
          <div className="qc">
            <small>{"01"}
            </small>
            <h3>{c.problem.everySeniorHireTakes}
            </h3>
            <p className="mt">{c.problem.sourcingInterviewsNoticePeriods}
            </p>
            <a className="mfit" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.extendYourTeam}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"02"}
            </small>
            <h3>{c.problem.outsourcingCameBackAs}
            </h3>
            <p className="mt">{c.problem.aSpecGoesOut}
            </p>
            <a className="mfit" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.aDedicatedProductTeam}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"03"}
            </small>
            <h3>{c.problem.aIToolsSameOld}
            </h3>
            <p className="mt">{c.problem.everyoneHasAnAI}
            </p>
            <a className="mfit" href="#feature">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.howWeWork}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"04"}
            </small>
            <h3>{c.problem.headcountFixedBeforeThe}
            </h3>
            <p className="mt">{c.problem.plansChangeAfterA}
            </p>
            <a className="mfit" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.buildOperateTransfer}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
        </div>{" "}
        <p className="rk-call dt-call" data-call="">{c.problem.addSeniorEngineersWho}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
