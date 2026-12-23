/* life-at-rokkun · mobile · section "habits": a wheel of four habits. The screen holds while scrolling turns it; a tap on a name goes to it.
   On short screens the page does not hold and the wheel turns by tapping. Words live in src/content/pages/life-at-rokkun.ts. */
import type { CSSProperties } from 'react';
import { content } from '@/content/pages/life-at-rokkun';

const h = content.sections.habits;

const habits = [
  { name: h.frameTheProblemFirst, text: h.weAgreeOnThe, see: [h.engineersOnTheFirst, h.aShortProblemNote, h.howWillWeMeasure] },
  { name: h.researchIsPartOf, text: h.timeToTryNew, see: [h.newModelsTestedOn, h.whatWorksBecomesA, h.aResearchBriefingShared] },
  { name: h.codeGetsASecond, text: h.peerReviewSOLIDPrinciples, see: [h.everyPullRequestReviewed, h.testsWrittenWithThe, h.aIDraftsTheCode] },
  { name: h.ownTheOutcome, text: h.weMeasureTheNumber, see: [h.aMetricAndA, h.engineersSeeTheClients, h.problemsRaisedEarlyWith] },
];

export default function Habits() {
  return (
    <section className="ab-band ab-paper soft" id="habits">
      <div className="ab-w">
        <div className="ab-head" data-rv="">
          <div>
            <span className="ab-k">{h.howWeWorkTogether}</span>
            <h2 className="ab-h2">{h.fourHabitsYoullSee}</h2>
          </div>
          <p className="ab-intro">{h.theyShowUpIn}</p>
        </div>
        <div className="lm-hw" id="lmHw">
          <div className="st">
            <div className="wh" role="tablist" aria-label={h.howWeWorkTogether} aria-orientation="vertical" id="lmHt">
              {habits.map((x, i) => (
                <button key={x.name} type="button" role="tab" id={`lmHt${i}`} aria-controls={`lmHp${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} style={{ '--d': i } as CSSProperties}>{x.name}</button>
              ))}
            </div>
            <div className="lm-hp">
              {habits.map((x, i) => (
                <div key={x.name} role="tabpanel" id={`lmHp${i}`} aria-labelledby={`lmHt${i}`} className={i === 0 ? 'on' : undefined}>
                  <p className="d">{x.text}</p>
                  <p className="k">{h.whatYoullSee}</p>
                  <ul>
                    {x.see.map((s) => <li key={s}><i className="abm-tk" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></i>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
