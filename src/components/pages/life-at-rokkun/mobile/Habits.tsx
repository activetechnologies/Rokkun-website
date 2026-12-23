/* life-at-rokkun · mobile · section "habits": four tiles; the picked one fills the card below. Words live in src/content/pages/life-at-rokkun.ts. */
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
        <div className="lm-ht" role="tablist" aria-label={h.howWeWorkTogether} id="lmHt" data-st="">
          {habits.map((x, i) => (
            <button key={x.name} type="button" role="tab" id={`lmHt${i}`} aria-controls={`lmHp${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>
              <small>{`0${i + 1}`}</small>
              <b>{x.name}</b>
            </button>
          ))}
        </div>
        <div className="lm-hp" data-rv="">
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
    </section>
  );
}
