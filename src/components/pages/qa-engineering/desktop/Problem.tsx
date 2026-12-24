/* qa-engineering · desktop · section "problem". Words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';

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
            <h2 className="h2" data-rv="">{c.problem.shippingGotFasterTesting}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.problem.mostFoundersAndCTOs}
          </p>
        </div>{" "}
        <div className="mg4 ae-mg" data-stagger="">
          <div className="qc">
            <small>{"01"}
            </small>
            <h3>{c.problem.customersFindTheBugs}
            </h3>
            <p className="mt">{c.problem.everyReleaseIsFollowed}
            </p>
            <a className="mfit" href="#offer-2">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.ownReleaseQuality}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"02"}
            </small>
            <h3>{c.problem.everyReleaseWaitsOn}
            </h3>
            <p className="mt">{c.problem.someoneClicksThroughThe}
            </p>
            <a className="mfit" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.automateYourTesting}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"03"}
            </small>
            <h3>{c.problem.aTestSuiteNobody}
            </h3>
            <p className="mt">{c.problem.testsFailAtRandom}
            </p>
            <a className="mfit" href="#offer-1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.automateYourTesting}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <small>{"04"}
            </small>
            <h3>{c.problem.aIWritesCodeFaster}
            </h3>
            <p className="mt">{c.problem.codingAssistantsMeanMore}
            </p>
            <a className="mfit" href="#offer-3">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.testYourAIFeatures}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
        </div>{" "}
        <p className="rk-call dt-call" data-call="">{c.problem.catchBugsBeforeYour}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
