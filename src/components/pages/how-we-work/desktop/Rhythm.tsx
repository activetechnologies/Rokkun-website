/* how-we-work · desktop · section "rhythm". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Rhythm() {
  return (
    <section className="sec" id="rhythm">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.rhythm.theRhythm}
            </p>
            <h2 className="h2" data-rv="">{c.rhythm.youSeeWorkingSoftware}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.rhythm.aSteadyRhythmSet}
          </p>
        </div>{" "}
        <div className="rhx" id="rhx" data-rh={"[{\"m\": \"demo\", \"w\": \"Your sponsor or product owner, our tech lead\", \"t\": \"The weekly report\"}, {\"m\": \"stand\", \"w\": \"The team, and your product owner when it helps\", \"t\": \"Blockers raised the same day\"}, {\"m\": \"plan\", \"w\": \"Your product owner, our tech lead and engineers\", \"t\": \"An agreed sprint plan\"}, {\"m\": \"rel\", \"w\": \"Our engineers, with your sign-off\", \"t\": \"Release notes your team can read in minutes\"}, {\"m\": \"steer\", \"w\": \"Your sponsor, our engagement lead\", \"t\": \"Decisions, logged\"}]"}>{" "}
          <div className="rhx-lf" data-rv="">
            <ol className="rhx-l rk-pick" role="tablist" aria-orientation="vertical" aria-label={c.rhythm.meetings}>
              <i className="rhx-rl" aria-hidden="true">
                <i />
              </i>
              <li className="rhx-i on">
                <button type="button" role="tab" id="rht0" aria-selected="true" tabIndex={0} aria-controls="rhp" data-k="0" data-m="demo">
                  <small>{"01"}
                  </small>
                  <span>
                    <b>{c.rhythm.demoAndWeeklyReport}
                    </b>
                    <em>{c.rhythm.everyWeek}
                    </em>
                  </span>
                </button>
                <div className="rhx-dd">
                  <p>{c.rhythm.workingSoftwareOnYour}
                  </p>
                </div>
              </li>
              <li className="rhx-i">
                <button type="button" role="tab" id="rht1" aria-selected="false" tabIndex={-1} aria-controls="rhp" data-k="1" data-m="stand">
                  <small>{"02"}
                  </small>
                  <span>
                    <b>{c.rhythm.standup}
                    </b>
                    <em>{c.rhythm.everyDay}
                    </em>
                  </span>
                </button>
                <div className="rhx-dd">
                  <p>{c.rhythm.fifteenMinutesInYour}
                  </p>
                </div>
              </li>
              <li className="rhx-i">
                <button type="button" role="tab" id="rht2" aria-selected="false" tabIndex={-1} aria-controls="rhp" data-k="2" data-m="plan">
                  <small>{"03"}
                  </small>
                  <span>
                    <b>{c.rhythm.sprintPlanning}
                    </b>
                    <em>{c.rhythm.everyTwoWeeks}
                    </em>
                  </span>
                </button>
                <div className="rhx-dd">
                  <p>{c.rhythm.prioritiesAgreedForThe}
                  </p>
                </div>
              </li>
              <li className="rhx-i">
                <button type="button" role="tab" id="rht3" aria-selected="false" tabIndex={-1} aria-controls="rhp" data-k="3" data-m="rel">
                  <small>{"04"}
                  </small>
                  <span>
                    <b>{c.rhythm.release}
                    </b>
                    <em>{c.rhythm.everyTwoWeeksOr}
                    </em>
                  </span>
                </button>
                <div className="rhx-dd">
                  <p>{c.rhythm.changesThatPassedEvery}
                  </p>
                </div>
              </li>
              <li className="rhx-i">
                <button type="button" role="tab" id="rht4" aria-selected="false" tabIndex={-1} aria-controls="rhp" data-k="4" data-m="steer">
                  <small>{"05"}
                  </small>
                  <span>
                    <b>{c.rhythm.steeringCheckIn}
                    </b>
                    <em>{c.rhythm.everyMonth}
                    </em>
                  </span>
                </button>
                <div className="rhx-dd">
                  <p>{c.rhythm.scopeBudgetRisksAnd}
                  </p>
                </div>
              </li>
            </ol>
          </div>{" "}
          <div className="rhx-st" data-rv="">
            <div className="rhx-card" id="rhp" role="tabpanel" aria-labelledby="rht0" data-on="demo">{" "}
              <div className="rhx-hd">
                <p className="rhx-app">
                  <b>{c.rhythm.fourWorkingWeeks}
                  </b>
                  <span className="rhx-smp">{c.rhythm.sample}
                  </span>
                </p>
              </div>{" "}
              <div className="rhx-cal" role="img" aria-label={c.rhythm.illustrationFourWorkingWeeks}>
                <div className="rhx-row rhx-hr">
                  <span />
                  <span>{c.rhythm.mon}
                  </span>
                  <span>{c.rhythm.tue}
                  </span>
                  <span>{c.rhythm.wed}
                  </span>
                  <span>{c.rhythm.thu}
                  </span>
                  <span>{c.rhythm.fri}
                  </span>
                </div>
                <div className="rhx-row">
                  <span className="rhx-wk">{c.rhythm.week1}
                  </span>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                    <span className="rhx-pl" data-m="plan">{c.rhythm.planning}
                    </span>
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                    <span className="rhx-pl" data-m="demo">{c.rhythm.demo}
                    </span>
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                </div>
                <div className="rhx-row">
                  <span className="rhx-wk">{c.rhythm.week2}
                  </span>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                    <span className="rhx-pl" data-m="demo">{c.rhythm.demo}
                    </span>
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                    <span className="rhx-pl" data-m="rel">{c.rhythm.release}
                    </span>
                  </div>
                </div>
                <div className="rhx-row">
                  <span className="rhx-wk">{c.rhythm.week3}
                  </span>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                    <span className="rhx-pl" data-m="plan">{c.rhythm.planning}
                    </span>
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                    <span className="rhx-pl" data-m="demo">{c.rhythm.demo}
                    </span>
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                </div>
                <div className="rhx-row">
                  <span className="rhx-wk">{c.rhythm.week4}
                  </span>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                    <span className="rhx-pl" data-m="steer">{c.rhythm.steering}
                    </span>
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                    <span className="rhx-pl" data-m="demo">{c.rhythm.demo}
                    </span>
                  </div>
                  <div className="rhx-cell">
                    <i className="rhx-sb" data-m="stand" aria-hidden="true" />
                    <span className="rhx-pl" data-m="rel">{c.rhythm.release}
                    </span>
                  </div>
                </div>
              </div>{" "}
              <p className="rhx-q">
                <small>{c.rhythm.everyQuarter}
                </small>
                <b>{c.rhythm.outcomeReview}
                </b>
                <span>{c.rhythm.theOutcomeCardReviewed}
                </span>
              </p>{" "}
              <dl className="rhx-wt" aria-live="polite">
                <div>
                  <dt>{c.rhythm.whosInIt}
                  </dt>
                  <dd id="rhW">{c.rhythm.yourSponsorOrProduct}
                  </dd>
                </div>
                <div>
                  <dt>{c.rhythm.youTakeAway}
                  </dt>
                  <dd id="rhT">{c.rhythm.theWeeklyReport}
                  </dd>
                </div>
              </dl>{" "}
            </div>
          </div>{" "}
        </div>{" "}
        <div className="qfoot" data-rv="">
          <a href="#people" className="lk">
            <span>{c.rhythm.seeWhoIsIn}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
          <p>{c.rhythm.cantMakeAMeeting}
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
