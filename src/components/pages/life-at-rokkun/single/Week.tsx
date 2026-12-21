/* life-at-rokkun · single · section "week". Words live in src/content/pages/life-at-rokkun.ts. */
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;

export default function Week() {
  return (
    <section className="ab-band" id="week">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head">
          <div>
            <span className="ab-k">{c.week.aWeekHere}
            </span>
            <h2 className="ab-h2">{c.week.whatAWeekOn}
            </h2>
          </div>
          <p className="ab-intro">{c.week.everyTeamSetsIts}
          </p>
        </div>{" "}
        <div className="la-cal" id="laPlan" data-rv="">{" "}
          <div className="la-cal-bar">
            <p className="la-cal-ttl">
              <b>{c.week.sampleWeek}
              </b>
              <span>{c.week.aIProductTeamBengaluru}
              </span>
            </p>{" "}
            <div className="la-lgs" role="group" aria-label={c.week.highlightAKindOf}>
              <button type="button" className="la-lg t-c" data-t="c" aria-pressed="false">
                <i />{c.week.withTheClient}
              </button>
              <button type="button" className="la-lg t-p" data-t="p" aria-pressed="false">
                <i />{c.week.pairing}
              </button>
              <button type="button" className="la-lg t-f" data-t="f" aria-pressed="false">
                <i />{c.week.focus}
              </button>
              <button type="button" className="la-lg t-r" data-t="r" aria-pressed="false">
                <i />{c.week.review}
              </button>
              <button type="button" className="la-lg t-s" data-t="s" aria-pressed="false">
                <i />{c.week.research}
              </button>
              <button type="button" className="la-lg t-l" data-t="l" aria-pressed="false">
                <i />{c.week.learning}
              </button>
              <button type="button" className="la-lg t-t" data-t="t" aria-pressed="false">
                <i />{c.week.team}
              </button>
            </div>
          </div>{" "}
          <div className="la-cal-g">
            <div className="la-cal-c0" aria-hidden="true" />
            <div className="la-cal-h" data-d="0">
              <b>{c.week.mon}
              </b>
              <span>{c.week.plan}
              </span>
              <em className="la-today" hidden>{c.week.today}
              </em>
            </div>
            <div className="la-cal-h" data-d="1">
              <b>{c.week.tue}
              </b>
              <span>{c.week.build}
              </span>
              <em className="la-today" hidden>{c.week.today}
              </em>
            </div>
            <div className="la-cal-h" data-d="2">
              <b>{c.week.wed}
              </b>
              <span>{c.week.learn}
              </span>
              <em className="la-today" hidden>{c.week.today}
              </em>
            </div>
            <div className="la-cal-h" data-d="3">
              <b>{c.week.thu}
              </b>
              <span>{c.week.show}
              </span>
              <em className="la-today" hidden>{c.week.today}
              </em>
            </div>
            <div className="la-cal-h" data-d="4">
              <b>{c.week.fri}
              </b>
              <span>{c.week.lookBack}
              </span>
              <em className="la-today" hidden>{c.week.today}
              </em>
            </div>
            <div className="la-cal-t">{c.week.morning}
            </div>
            <div className="la-cal-cell" data-d="0">
              <div className="la-ev t-c" data-t="c">
                <p>{c.week.planTheSprintWith}
                </p>
                <span className="la-ev-g">{c.week.withTheClient}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="1">
              <div className="la-ev t-f" data-t="f">
                <p>{c.week.deepWorkCalendarKept}
                </p>
                <span className="la-ev-g">{c.week.focus}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="2">
              <div className="la-ev t-f" data-t="f">
                <p>{c.week.buildWithAIAgents}
                </p>
                <span className="la-ev-g">{c.week.focus}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="3">
              <div className="la-ev t-f" data-t="f">
                <p>{c.week.finishAndTestWhat}
                </p>
                <span className="la-ev-g">{c.week.focus}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="4">
              <div className="la-ev t-t" data-t="t">
                <p>{c.week.retroWhatToKeep}
                </p>
                <span className="la-ev-g">{c.week.team}
                </span>
              </div>
            </div>
            <div className="la-cal-t">{c.week.afternoon}
            </div>
            <div className="la-cal-cell" data-d="0">
              <div className="la-ev t-p" data-t="p">
                <p>{c.week.pairUpOnThe}
                </p>
                <span className="la-ev-g">{c.week.pairing}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="1">
              <div className="la-ev t-r" data-t="r">
                <p>{c.week.pullRequestsReviewedThe}
                </p>
                <span className="la-ev-g">{c.week.review}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="2">
              <div className="la-ev t-s" data-t="s">
                <p>{c.week.researchShareOutOne}
                </p>
                <span className="la-ev-g">{c.week.research}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="3">
              <div className="la-ev t-c" data-t="c">
                <p>{c.week.demoToTheClient}
                </p>
                <span className="la-ev-g">{c.week.withTheClient}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="4">
              <div className="la-ev t-l" data-t="l">
                <p>{c.week.oneToOneWith}
                </p>
                <span className="la-ev-g">{c.week.learning}
                </span>
              </div>
            </div>
            <div className="la-cal-t">{c.week.later}
            </div>
            <div className="la-cal-cell" data-d="0">
              <div className="la-ev t-c" data-t="c">
                <small>{c.week.lateAfternoon}
                </small>
                <p>{c.week.standupWithAClient}
                </p>
                <span className="la-ev-g">{c.week.withTheClient}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="1">
              <div className="la-ev t-c" data-t="c">
                <small>{c.week.evening}
                </small>
                <p>{c.week.overlapHourWithA}
                </p>
                <span className="la-ev-g">{c.week.withTheClient}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="2">
              <div className="la-ev t-l" data-t="l">
                <small>{c.week.lateAfternoon}
                </small>
                <p>{c.week.aILiteracySessionFor}
                </p>
                <span className="la-ev-g">{c.week.learning}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="3">
              <div className="la-ev t-r" data-t="r">
                <small>{c.week.lateAfternoon}
                </small>
                <p>{c.week.fixWhatTheDemo}
                </p>
                <span className="la-ev-g">{c.week.review}
                </span>
              </div>
            </div>
            <div className="la-cal-cell" data-d="4">
              <div className="la-ev t-t" data-t="t">
                <small>{c.week.evening}
                </small>
                <p>{c.week.badmintonOrCricketWhen}
                </p>
                <span className="la-ev-g">{c.week.team}
                </span>
              </div>
            </div>
          </div>{" "}
          <div className="la-cal-m">{" "}
            <div className="la-pick" id="laPick" role="tablist" aria-label={c.week.pickADay}>
              <button type="button" role="tab" data-d="0" aria-selected="false">{c.week.mon}
              </button>
              <button type="button" role="tab" data-d="1" aria-selected="false">{c.week.tue}
              </button>
              <button type="button" role="tab" data-d="2" aria-selected="false">{c.week.wed}
              </button>
              <button type="button" role="tab" data-d="3" aria-selected="false">{c.week.thu}
              </button>
              <button type="button" role="tab" data-d="4" aria-selected="false">{c.week.fri}
              </button>
            </div>{" "}
            <div className="la-day" data-d="0" role="tabpanel" aria-label={c.week.monday}>{" "}
              <p className="la-day-h">
                <b>{c.week.monday}
                </b>
                <span>{c.week.plan}
                </span>
                <em className="la-today" hidden>{c.week.today}
                </em>
              </p>{" "}
              <div className="la-ev t-c" data-t="c">
                <small>{c.week.morning}
                </small>
                <p>{c.week.planTheSprintWith}
                </p>
                <span className="la-ev-g">{c.week.withTheClient}
                </span>
              </div>
              <div className="la-ev t-p" data-t="p">
                <small>{c.week.afternoon}
                </small>
                <p>{c.week.pairUpOnThe}
                </p>
                <span className="la-ev-g">{c.week.pairing}
                </span>
              </div>
              <div className="la-ev t-c" data-t="c">
                <small>{c.week.lateAfternoon}
                </small>
                <p>{c.week.standupWithAClient}
                </p>
                <span className="la-ev-g">{c.week.withTheClient}
                </span>
              </div>{" "}
            </div>
            <div className="la-day" data-d="1" role="tabpanel" aria-label={c.week.tuesday}>{" "}
              <p className="la-day-h">
                <b>{c.week.tuesday}
                </b>
                <span>{c.week.build}
                </span>
                <em className="la-today" hidden>{c.week.today}
                </em>
              </p>{" "}
              <div className="la-ev t-f" data-t="f">
                <small>{c.week.morning}
                </small>
                <p>{c.week.deepWorkCalendarKept}
                </p>
                <span className="la-ev-g">{c.week.focus}
                </span>
              </div>
              <div className="la-ev t-r" data-t="r">
                <small>{c.week.afternoon}
                </small>
                <p>{c.week.pullRequestsReviewedThe}
                </p>
                <span className="la-ev-g">{c.week.review}
                </span>
              </div>
              <div className="la-ev t-c" data-t="c">
                <small>{c.week.evening}
                </small>
                <p>{c.week.overlapHourWithA}
                </p>
                <span className="la-ev-g">{c.week.withTheClient}
                </span>
              </div>{" "}
            </div>
            <div className="la-day" data-d="2" role="tabpanel" aria-label={c.week.wednesday}>{" "}
              <p className="la-day-h">
                <b>{c.week.wednesday}
                </b>
                <span>{c.week.learn}
                </span>
                <em className="la-today" hidden>{c.week.today}
                </em>
              </p>{" "}
              <div className="la-ev t-f" data-t="f">
                <small>{c.week.morning}
                </small>
                <p>{c.week.buildWithAIAgents}
                </p>
                <span className="la-ev-g">{c.week.focus}
                </span>
              </div>
              <div className="la-ev t-s" data-t="s">
                <small>{c.week.afternoon}
                </small>
                <p>{c.week.researchShareOutOne}
                </p>
                <span className="la-ev-g">{c.week.research}
                </span>
              </div>
              <div className="la-ev t-l" data-t="l">
                <small>{c.week.lateAfternoon}
                </small>
                <p>{c.week.aILiteracySessionFor}
                </p>
                <span className="la-ev-g">{c.week.learning}
                </span>
              </div>{" "}
            </div>
            <div className="la-day" data-d="3" role="tabpanel" aria-label={c.week.thursday}>{" "}
              <p className="la-day-h">
                <b>{c.week.thursday}
                </b>
                <span>{c.week.show}
                </span>
                <em className="la-today" hidden>{c.week.today}
                </em>
              </p>{" "}
              <div className="la-ev t-f" data-t="f">
                <small>{c.week.morning}
                </small>
                <p>{c.week.finishAndTestWhat}
                </p>
                <span className="la-ev-g">{c.week.focus}
                </span>
              </div>
              <div className="la-ev t-c" data-t="c">
                <small>{c.week.afternoon}
                </small>
                <p>{c.week.demoToTheClient}
                </p>
                <span className="la-ev-g">{c.week.withTheClient}
                </span>
              </div>
              <div className="la-ev t-r" data-t="r">
                <small>{c.week.lateAfternoon}
                </small>
                <p>{c.week.fixWhatTheDemo}
                </p>
                <span className="la-ev-g">{c.week.review}
                </span>
              </div>{" "}
            </div>
            <div className="la-day" data-d="4" role="tabpanel" aria-label={c.week.friday}>{" "}
              <p className="la-day-h">
                <b>{c.week.friday}
                </b>
                <span>{c.week.lookBack}
                </span>
                <em className="la-today" hidden>{c.week.today}
                </em>
              </p>{" "}
              <div className="la-ev t-t" data-t="t">
                <small>{c.week.morning}
                </small>
                <p>{c.week.retroWhatToKeep}
                </p>
                <span className="la-ev-g">{c.week.team}
                </span>
              </div>
              <div className="la-ev t-l" data-t="l">
                <small>{c.week.afternoon}
                </small>
                <p>{c.week.oneToOneWith}
                </p>
                <span className="la-ev-g">{c.week.learning}
                </span>
              </div>
              <div className="la-ev t-t" data-t="t">
                <small>{c.week.evening}
                </small>
                <p>{c.week.badmintonOrCricketWhen}
                </p>
                <span className="la-ev-g">{c.week.team}
                </span>
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <p className="la-small">{c.week.sampleWeekCallsMove}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
