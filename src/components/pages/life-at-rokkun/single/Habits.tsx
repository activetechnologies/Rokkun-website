/* life-at-rokkun · single · section "habits". Words live in src/content/pages/life-at-rokkun.ts. */
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;

export default function Habits() {
  return (
    <section className="ab-band ab-paper soft st-core" id="habits">{" "}
      <div className="ab-w la-hb">{" "}
        <div className="la-hb-l">
          <span className="ab-k eb">{c.habits.howWeWorkTogether}
          </span>
          <h2 className="ab-h2 h2">{c.habits.fourHabitsYoullSee}
          </h2>
          <p className="ab-intro st-lead">{c.habits.theyShowUpIn}
          </p>{" "}
          <ol className="la-hb-idx" id="laIdx">
            <li>
              <a href="#habit-1" data-i="0">
                <span>{"01"}
                </span>{c.habits.frameTheProblemFirst}
              </a>
            </li>
            <li>
              <a href="#habit-2" data-i="1">
                <span>{"02"}
                </span>{c.habits.researchIsPartOf}
              </a>
            </li>
            <li>
              <a href="#habit-3" data-i="2">
                <span>{"03"}
                </span>{c.habits.codeGetsASecond}
              </a>
            </li>
            <li>
              <a href="#habit-4" data-i="3">
                <span>{"04"}
                </span>{c.habits.ownTheOutcome}
              </a>
            </li>
          </ol>{" "}
        </div>{" "}
        <div className="la-hb-r" id="laHabits">
          <article className="la-hp" id="habit-1" data-i="0">{" "}
            <p className="la-hp-n">{"01"}
            </p>{" "}
            <h3>{c.habits.frameTheProblemFirst}
            </h3>
            <p className="la-hp-l">{c.habits.weAgreeOnThe}
            </p>{" "}
            <p className="la-hp-k">{c.habits.whatYoullSee}
            </p>{" "}
            <ul>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.engineersOnTheFirst}
              </li>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.aShortProblemNote}
              </li>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.howWillWeMeasure}
              </li>
            </ul>{" "}
          </article>
          <article className="la-hp" id="habit-2" data-i="1">{" "}
            <p className="la-hp-n">{"02"}
            </p>{" "}
            <h3>{c.habits.researchIsPartOf}
            </h3>
            <p className="la-hp-l">{c.habits.timeToTryNew}
            </p>{" "}
            <p className="la-hp-k">{c.habits.whatYoullSee}
            </p>{" "}
            <ul>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.newModelsTestedOn}
              </li>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.whatWorksBecomesA}
              </li>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.aResearchBriefingShared}
              </li>
            </ul>{" "}
          </article>
          <article className="la-hp" id="habit-3" data-i="2">{" "}
            <p className="la-hp-n">{"03"}
            </p>{" "}
            <h3>{c.habits.codeGetsASecond}
            </h3>
            <p className="la-hp-l">{c.habits.peerReviewSOLIDPrinciples}
            </p>{" "}
            <p className="la-hp-k">{c.habits.whatYoullSee}
            </p>{" "}
            <ul>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.everyPullRequestReviewed}
              </li>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.testsWrittenWithThe}
              </li>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.aIDraftsTheCode}
              </li>
            </ul>{" "}
          </article>
          <article className="la-hp" id="habit-4" data-i="3">{" "}
            <p className="la-hp-n">{"04"}
            </p>{" "}
            <h3>{c.habits.ownTheOutcome}
            </h3>
            <p className="la-hp-l">{c.habits.weMeasureTheNumber}
            </p>{" "}
            <p className="la-hp-k">{c.habits.whatYoullSee}
            </p>{" "}
            <ul>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.aMetricAndA}
              </li>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.engineersSeeTheClients}
              </li>
              <li>
                <span className="rk-tick">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.habits.problemsRaisedEarlyWith}
              </li>
            </ul>{" "}
          </article>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
