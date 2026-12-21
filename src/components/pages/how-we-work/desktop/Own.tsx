/* how-we-work · desktop · section "own". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Own() {
  return (
    <section className="sec grey" id="own">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.own.yourCodeYourIP}
            </p>
            <h2 className="h2" data-rv="">{c.own.handoverStartsInWeek}
            </h2>
          </div>{" "}
          <p data-rv="">{c.own.codeAndIPAre}
          </p>
        </div>{" "}
        <div className="owx" id="owx" data-ow={"[[\"Week 1\", 0.04, \"Repositories in your accounts\", \"Code, prompts and test sets live in your repositories and cloud accounts from the first commit.\"], [\"Every sprint\", 0.3, \"Documents as we go\", \"Architecture notes, a decision log and metric definitions, updated with each release.\"], [\"Every review\", 0.52, \"Your engineers in the loop\", \"Your engineers review our pull requests and pair on the hard parts, so the knowledge moves across.\"], [\"Before go-live\", 0.74, \"Runbooks and monitoring\", \"How to run, watch and fix each system, written and tested before it goes live.\"], [\"At handover\", 0.96, \"Access and training\", \"Admin access moved to your people, credentials rotated, and training for the team that takes over.\"]]"} data-rv="">{" "}
          <div className="owx-chart">{" "}
            <p className="owx-k">{c.own.yourTeamsShareOf}
            </p>{" "}
            <svg className="owx-sv" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="owG" x1="0" x2="1">
                  <stop offset="0" stopColor="#F2C894" />
                  <stop offset=".5" stopColor="#7FD0D8" />
                  <stop offset="1" stopColor="#386AF8" />
                </linearGradient>
                <linearGradient id="owA" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#386AF8" stopOpacity=".10" />
                  <stop offset="1" stopColor="#386AF8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="owx-ar" d="M0 150 C 180 146, 320 128, 480 100 S 800 30, 1000 12 L1000 160 L0 160 Z" fill="url(#owA)" />
              <path className="owx-pt" id="owP" d="M0 150 C 180 146, 320 128, 480 100 S 800 30, 1000 12" fill="none" stroke="url(#owG)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>{" "}
            <ol className="owx-ms">
              <li className="owx-m" style={{ "--x": "0.04", "--i": "0" }}>
                <button type="button" data-k="0" aria-pressed="true">
                  <span className="owx-pin" aria-hidden="true" />
                  <small>{c.rhythm.week1}
                  </small>
                  <b>{c.own.repositoriesInYourAccounts}
                  </b>
                </button>
              </li>
              <li className="owx-m" style={{ "--x": "0.3", "--i": "1" }}>
                <button type="button" data-k="1" aria-pressed="false">
                  <span className="owx-pin" aria-hidden="true" />
                  <small>{c.own.everySprint}
                  </small>
                  <b>{c.own.documentsAsWeGo}
                  </b>
                </button>
              </li>
              <li className="owx-m" style={{ "--x": "0.52", "--i": "2" }}>
                <button type="button" data-k="2" aria-pressed="false">
                  <span className="owx-pin" aria-hidden="true" />
                  <small>{c.own.everyReview}
                  </small>
                  <b>{c.own.yourEngineersInThe}
                  </b>
                </button>
              </li>
              <li className="owx-m" style={{ "--x": "0.74", "--i": "3" }}>
                <button type="button" data-k="3" aria-pressed="false">
                  <span className="owx-pin" aria-hidden="true" />
                  <small>{c.own.beforeGoLive}
                  </small>
                  <b>{c.own.runbooksAndMonitoring}
                  </b>
                </button>
              </li>
              <li className="owx-m" style={{ "--x": "0.96", "--i": "4" }}>
                <button type="button" data-k="4" aria-pressed="false">
                  <span className="owx-pin" aria-hidden="true" />
                  <small>{c.own.atHandover}
                  </small>
                  <b>{c.own.accessAndTraining}
                  </b>
                </button>
              </li>
            </ol>{" "}
            <div className="owx-ax">
              <span>{c.own.start}
              </span>
              <span>{c.own.handover}
              </span>
            </div>{" "}
          </div>{" "}
          <div className="owx-dt" aria-live="polite">
            <small id="owW">{c.rhythm.week1}
            </small>
            <b id="owN">{c.own.repositoriesInYourAccounts}
            </b>
            <p id="owD">{c.own.codePromptsAndTest}
            </p>
          </div>{" "}
        </div>{" "}
        <div className="qfoot" data-rv="">
          <a href="#faq-11" className="lk">
            <span>{c.own.readAboutSupportAfter}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <p>{c.own.supportAfterwardsIsOptional}
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
