/* qa-engineering · desktop · section "problem". Words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';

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
            <h2 className="h2" data-rv="">{c.problem.shippingGotFasterTesting}
            </h2>
          </div>{" "}
          <p data-rv="">{c.problem.mostFoundersAndCTOs}
          </p>
        </div>{" "}
        <div className="mg4 ae-mg" data-stagger="">
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="6" y="9" width="32" height="22" rx="4" className="f" />
                <path d="M23 9l-3 8 5 4-3 10" className="k" />
                <path d="M14 36h16" />
              </svg>
            </span>
            <small>{"01"}
            </small>
            <h3>{c.problem.customersFindTheBugs}
            </h3>
            <p className="mt">{c.problem.everyReleaseIsFollowed}
            </p>
            <a className="mfit" href="#offer" data-ok="1">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.ownReleaseQuality}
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
            <h3>{c.problem.everyReleaseWaitsOn}
            </h3>
            <p className="mt">{c.problem.someoneClicksThroughThe}
            </p>
            <a className="mfit" href="#offer" data-ok="0">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.automateYourTesting}
              </b>
              <i aria-hidden="true">{"→"}
              </i>
            </a>
          </div>
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="6" y="8" width="32" height="28" rx="4" className="f" />
                <path d="M6 14h32" />
                <path d="M24 17l-6 9h6l-3 7 8-10h-6l3-6Z" className="k" />
              </svg>
            </span>
            <small>{"03"}
            </small>
            <h3>{c.problem.aTestSuiteNobody}
            </h3>
            <p className="mt">{c.problem.testsFailAtRandom}
            </p>
            <a className="mfit" href="#offer" data-ok="0">
              <span>{c.problem.whereWeStart}
              </span>
              <b>{c.problem.automateYourTesting}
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
            <small>{"04"}
            </small>
            <h3>{c.problem.aIWritesCodeFaster}
            </h3>
            <p className="mt">{c.problem.codingAssistantsMeanMore}
            </p>
            <a className="mfit" href="#offer" data-ok="2">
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
