/* data-and-systems · desktop · section "signs": the figure beside five signs to tick. Behaviour: assets/js/pages/data-and-systems/09-body-script.js. */
import { content } from '@/content/pages/data-and-systems';
import Icon from './icons';

const c = content.sections;
const s = c.signs;
const signs = [s.twoReportsGiveDifferent, s.theSameCustomerAppears, s.anAITestWorked, s.teamsExportDataTo, s.nobodyCanSayWho];

export default function Signs() {
  return (
    <section className="sec" id="signs">
      <div className="wrap">
        <div className="ds-g">
          <div className="ds-w">
            <p className="eb" data-rv="">{s.theReadinessGap}</p>
            <h2 className="h2" data-rv="">{s.aIRarelyFailsBecause}</h2>
            <p className="rk-lead" data-rv="">{s.itFailsWhenIt}</p>
            <p className="st-t" data-rv="">{s.theseSignsShow}</p>
            <div className="ds-f" data-rv="" data-in="">
              <b><span data-count="60">{s.s60}</span>%</b>
              <p>{s.ofAIProjectsUnsupported} <a className="st-in" href="https://www.gartner.com/en/newsroom/press-releases/2025-02-26-lack-of-ai-ready-data-puts-ai-projects-at-risk">{s.gartner2025}</a></p>
            </div>
          </div>
          <div className="ds-stage" data-rv="">
            <div className="chk">
              <div role="group" aria-label={s.signsYourDataIsnt}>
                {signs.map((x) => (
                  <button type="button" role="checkbox" aria-checked="false" key={x}>
                    <span className="bx"><Icon name="tick" /></span>
                    <span>{x}</span>
                  </button>
                ))}
              </div>
              <div className="meter">
                <div className="segs" aria-hidden="true">{signs.map((x) => <i key={x} />)}</div>
                <p className="mtext" id="mtext" aria-live="polite">{s.tickTheOnesYou}</p>
                <a href="/contact" className="lk mcta" id="mcta"><span>{c.top.discussYourAIInitiative}</span> <b aria-hidden="true">→</b></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
