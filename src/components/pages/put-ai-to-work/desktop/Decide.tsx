/* put-ai-to-work · desktop · section "decide". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Decide() {
  return (
    <section className="sec grey" id="decide">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead dch">
          <div>
            <p className="eb" data-rv="">{c.decide.decide}
            </p>
            <h2 className="h2" data-rv="">{c.decide.atTheEndA}
            </h2>
          </div>
          <p data-rv="">
            <span className="dc-dr">{c.decide.thePilotsResultsAre}
            </span>
          </p>
        </div>{" "}
        <div className="dfork" data-rv="">{" "}
          <div className="df-n">
            <div className="df-card">
              <small>{c.decide.endOfThePilot}
              </small>
              <b>{c.decide.resultsAgainstTheAgreed}
              </b>
              <ul className="df-t" aria-hidden="true">
                <li>
                  <span>{c.decide.handlingTime}
                  </span>
                  <i />
                </li>
                <li>
                  <span>{c.score.correctionRate}
                  </span>
                  <i />
                </li>
                <li>
                  <span>{c.score.costPerCorrectOutcome}
                  </span>
                  <i />
                </li>
                <li>
                  <span>{c.score.useByThePilot}
                  </span>
                  <i />
                </li>
              </ul>
              <p className="df-s" aria-live="off">
                <em>{c.decide.checkingTargets}
                </em>
              </p>
            </div>
          </div>{" "}
          <svg className="df-l" aria-hidden="true">
            <defs>
              <linearGradient id="dfg" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#F2C894" />
                <stop offset=".5" stopColor="#7FD0D8" />
                <stop offset="1" stopColor="#386AF8" />
              </linearGradient>
            </defs>
            <path className="b1" />
            <path className="b2" />
            <path className="p1" />
            <path className="p2" />
            <circle className="pk" r="5" />
          </svg>{" "}
          <ol className="df-o">{" "}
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
        </div>{" "}
        <div className="dc-n" data-rv="">
          <p>{c.decide.onceTargetsAreMet}
          </p>
          <a href="#contact" className="btn">
            <span className="btn-lb">{c.top.discussYourAIInitiative}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
        </div>{" "}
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
            <div>
              <h4>{c.decide.whatComesNext}
              </h4>
              <p>{c.decide.rolloutToMoreTeams}{" "}
                <a className="fq-il" href="/ai-transformation/run-and-scale">{c.decide.runAndScale}
                </a>{"."}
              </p>
            </div>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
