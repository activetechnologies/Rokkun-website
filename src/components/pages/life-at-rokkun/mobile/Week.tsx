/* life-at-rokkun · mobile · section "week": a phone calendar. Five days across the top, the picked day's agenda below. Words live in src/content/pages/life-at-rokkun.ts. */
import { content } from '@/content/pages/life-at-rokkun';
import { days } from '../single/Week';

const w = content.sections.week;

export default function Week() {
  return (
    <section className="ab-band" id="week">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{w.aWeekHere}</span>
            <h2 className="ab-h2 h2">{w.whatAWeekOn}</h2>
          </div>
          <p className="ab-intro st-lead">{w.everyTeamSetsIts}</p>
        </div>
        <div className="lm-wk" data-rv="">
          <div className="lm-dy" role="tablist" aria-label={w.aWeekHere} id="lmDy">
            {days.map((d, i) => (
              <button key={d.name} type="button" role="tab" id={`lmDy${i}`} aria-controls={`lmDp${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>
                {d.name.slice(0, 3)}
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="lm-dp">
            {days.map((d, i) => (
              <div key={d.name} role="tabpanel" id={`lmDp${i}`} aria-labelledby={`lmDy${i}`} className={i === 0 ? 'on' : undefined}>
                <h3>{d.theme}<em hidden>{w.today}</em></h3>
                <dl>{d.items.map(([when, what]) => <div key={what}><dt>{when}</dt><dd>{what}</dd></div>)}</dl>
              </div>
            ))}
          </div>
        </div>
        <p className="lm-n">{w.sampleWeekCallsMove}</p>
      </div>
    </section>
  );
}
