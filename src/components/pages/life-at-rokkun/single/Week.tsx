/* life-at-rokkun · single · section "week". Words live in src/content/pages/life-at-rokkun.ts.
   Five days side by side: the picked day opens wide, the others stay as slim columns (rows on a phone). */
import { content } from '@/content/pages/life-at-rokkun';

const c = content.sections;
const w = c.week;

/** The sample week, used by the desktop and the phone layout. */
export const days = [
  { name: w.monday, theme: w.plan, items: [[w.morning, w.planTheSprintWith], [w.afternoon, w.pairUpOnThe], [w.lateAfternoon, w.standupWithAClient]] },
  { name: w.tuesday, theme: w.build, items: [[w.morning, w.deepWorkCalendarKept], [w.afternoon, w.pullRequestsReviewedThe], [w.evening, w.overlapHourWithA]] },
  { name: w.wednesday, theme: w.learn, items: [[w.morning, w.buildWithAIAgents], [w.afternoon, w.researchShareOutOne], [w.lateAfternoon, w.aILiteracySessionFor]] },
  { name: w.thursday, theme: w.show, items: [[w.morning, w.finishAndTestWhat], [w.afternoon, w.demoToTheClient], [w.lateAfternoon, w.fixWhatTheDemo]] },
  { name: w.friday, theme: w.lookBack, items: [[w.morning, w.retroWhatToKeep], [w.afternoon, w.oneToOneWith], [w.evening, w.badmintonOrCricketWhen]] },
];

export default function Week() {
  return (
    <section className="ab-band" id="week">
      <div className="ab-w">
        <div className="ab-head st-head">
          <div>
            <span className="ab-k eb">{w.aWeekHere}</span>
            <h2 className="ab-h2 h2">{w.whatAWeekOn}</h2>
          </div>
          <p className="ab-intro st-lead">{w.everyTeamSetsIts}</p>
        </div>
        <div className="la-wk" id="laPlan" data-rv="">
          {days.map((d, i) => (
            <div key={d.name} className={i === 0 ? 'la-wd1 on' : 'la-wd1'}>
              <h3>
                <button type="button" aria-expanded={i === 0} aria-controls={`laDay${i}`} id={`laDayB${i}`}>
                  <span className="la-wk-d">{d.name}<em hidden>{w.today}</em></span>
                  <span className="la-wk-t">{d.theme}</span>
                </button>
              </h3>
              <div className="la-wk-p" id={`laDay${i}`} role="region" aria-labelledby={`laDayB${i}`}>
                <dl>
                  {d.items.map(([when, what]) => (
                    <div key={what}><dt>{when}</dt><dd>{what}</dd></div>
                  ))}
                </dl>
              </div>
            </div>
          ))}
        </div>
        <p className="la-small">{w.sampleWeekCallsMove}</p>
      </div>
    </section>
  );
}
