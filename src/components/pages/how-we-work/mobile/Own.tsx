/* how-we-work · mobile · section "own". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Own() {
  return (
    <section className="s gy" id="own" data-ch="Your code, your IP">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.own.yourCodeYourIP}
          </span>
          <h2 className="h2 kt">{c.own.handoverStartsInWeek}
          </h2>
          <p className="ld rv">{c.own.codeAndIPAre}
          </p>
        </div>{" "}
        <div className="owm rv" id="owm">
          <p className="owm-k">{c.own.yourTeamsShareOf}
            <span className="owm-bar" aria-hidden="true">
              <i id="owmB" />
            </span>
          </p>
          <ol className="owm-l">
            <i className="owm-tr" aria-hidden="true">
              <i id="owmF" />
            </i>
            <li className="owm-i">
              <span className="owm-pin" aria-hidden="true" />
              <small>{c.rhythm.week1}
              </small>
              <b>{c.own.repositoriesInYourAccounts}
              </b>
              <span>{c.own.codePromptsAndTest}
              </span>
            </li>
            <li className="owm-i">
              <span className="owm-pin" aria-hidden="true" />
              <small>{c.own.everySprint}
              </small>
              <b>{c.own.documentsAsWeGo}
              </b>
              <span>{c.own.architectureNotesADecision}
              </span>
            </li>
            <li className="owm-i">
              <span className="owm-pin" aria-hidden="true" />
              <small>{c.own.everyReview}
              </small>
              <b>{c.own.yourEngineersInThe}
              </b>
              <span>{c.own.yourEngineersReviewOur}
              </span>
            </li>
            <li className="owm-i">
              <span className="owm-pin" aria-hidden="true" />
              <small>{c.own.beforeGoLive}
              </small>
              <b>{c.own.runbooksAndMonitoring}
              </b>
              <span>{c.own.howToRunWatch}
              </span>
            </li>
            <li className="owm-i">
              <span className="owm-pin" aria-hidden="true" />
              <small>{c.own.atHandover}
              </small>
              <b>{c.own.accessAndTraining}
              </b>
              <span>{c.own.adminAccessMovedTo}
              </span>
            </li>
          </ol>
        </div>{" "}
        <p className="hwm-n rv">{c.own.supportAfterwardsIsOptional}
        </p>{" "}
        <div className="lr rv hwm-lr">
          <p className="nx6-k">{c.own.whatHappensAfterLaunch}
          </p>
          <a className="tl" href="#faq-11">
            <span>{c.own.readAboutSupportAfter}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
