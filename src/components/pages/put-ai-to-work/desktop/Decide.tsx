/* put-ai-to-work · desktop · the two ways a pilot can end, what the client owns and what we need. It closes the section "score". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Decide() {
  return (
    <div id="decide">
      <h3 className="dc-h" data-rv="">{c.prove.atTheEndOf}</h3>
      <ol className="df-o" data-rv="">
          <li className="go">
            <span className="df-ic" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M4 16 16 4M8 4h8v8" />
              </svg>
            </span>
            <span className="oc-k">
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
              </svg>{c.decide.targetsMet}
            </span>
            <div>
              <h3>{c.decide.scaleIt}
              </h3>
              <p>{c.decide.takeTheUseCase}
              </p>
            </div>
            <a href="/ai-transformation/run-and-scale" className="lk">
              <span>{c.decide.runAndScale}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </li>{" "}
          <li className="no">
            <span className="df-ic" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <circle cx="8.5" cy="8.5" r="5" />
                <path d="m12.5 12.5 4 4" />
              </svg>
            </span>
            <span className="oc-k">{c.decide.targetsMissed}
            </span>
            <div>
              <h3>{c.decide.seeExactlyWhy}
              </h3>
              <p>{c.decide.theDataTheModel}
              </p>
            </div>
          </li>{" "}
        </ol>{" "}
      <p className="dc-n" data-rv="">{c.decide.onceTargetsAreMet}</p>
      <div className="dnotes" data-stagger="">{" "}
        <div className="dn-own">
          <h4>{c.top.whatYouOwn}
          </h4>
          <ul>
            <li>
              <span className="dk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.decide.testSetFromYour}
            </li>
            <li>
              <span className="dk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.decide.testResults}
            </li>
            <li>
              <span className="dk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.decide.shadowComparisonAIAnd}
            </li>
            <li>
              <span className="dk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.decide.codeAndVersionedPrompts}
            </li>
            <li>
              <span className="dk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.decide.deploymentPipeline}
            </li>
            <li>
              <span className="dk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.decide.pilotDashboard}
            </li>
            <li>
              <span className="dk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.decide.runbooks}
            </li>
            <li>
              <span className="dk">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
              </span>{c.decide.pilotReport}
            </li>
          </ul>
        </div>{" "}
        <div className="dn-side">
          <div>
            <h4>{c.decide.whatWeNeedFrom}
            </h4>
            <p>{c.decide.aBusinessOwnerA}
            </p>
          </div>
        </div>{" "}
      </div>{" "}
    </div>
  );
}
