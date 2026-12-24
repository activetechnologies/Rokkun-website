/* modernise-existing-systems · desktop · section "ready": the four options on the left, a sample of the chosen one on the right.
   Behaviour: assets/ds/st-software.js. */
import { content } from '@/content/pages/modernise-existing-systems';

const { ready: r, signs } = content.sections;

const panels = [
  {
    name: signs.keepAndConnect, text: r.leaveTheSystemAs, flow: [r.fitsWhenItsStable, r.everyReadAndWrite, r.youEndUpWithAI],
    sample: (
      <div className="mo">
        <div className="bx old">{r.billingSystem}<small>{r.nETStaysAs}</small></div><span className="ln" /><span className="api">{r.secureAPI}</span><span className="ln" />
        <div className="bx ai">{r.aIAgent}<small>{r.readsAndWritesSafely}</small></div>
      </div>
    ),
  },
  {
    name: signs.moderniseInStages, text: r.rebuildItOnePiece, flow: [r.fitsWhenItsCentral, r.thePartThatHurts, r.youEndUpWithAModern],
    sample: <div className="mo"><div className="mo-grid"><i className="n" /><i className="n" /><i className="c" /><i /><i /><i /></div></div>,
  },
  {
    name: r.replace, text: r.rebuildItAsYour, flow: [r.fitsWhenItNoLonger, r.rebuiltAsYourOwnOr, r.youEndUpOwning],
    sample: (
      <div className="mo">
        <div className="bx old strk">{r.saaSCRM}<small>{r.perSeatRising}</small></div><span className="ln" />
        <div className="bx new">{r.yourOwnCRM}<small>{r.yourCodeAndIP}</small></div>
      </div>
    ),
  },
  {
    name: r.retire, text: r.switchItOffAnd, flow: [r.fitsWhenAnother, r.whatsStillNeeded, r.youEndUpWithOne],
    sample: (
      <div className="mo">
        <div className="bx old strk">{r.duplicateSystem}<small>{r.afterAMerger}</small></div><span className="ln" />
        <div className="bx">{r.mainSystem}<small>{r.keepsTheJob}</small></div><span className="arc">{r.oldDataArchived}</span>
      </div>
    ),
  },
];

export default function Ready() {
  return (
    <section className="sec" id="ready">
      <span className="sep" aria-hidden="true" />
      <div className="wrap">
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{r.fourOptions}</p>
            <h2 className="h2" data-rv="">{r.notEveryOldSystem}</h2>
          </div>
          <p className="st-lead" data-rv="">{r.weLookAtEach}</p>
        </div>
        <div className="ql" data-pick="">
          <div>
            <div className="ql-list rk-pick" role="tablist" aria-orientation="vertical" aria-label={r.fourModernisationOptions}>
              {panels.map((p, i) => (
                <button key={p.name} type="button" role="tab" id={`ql-${i + 1}`} aria-selected={i === 0} aria-controls={`qlp-${i + 1}`} tabIndex={i === 0 ? 0 : -1}>
                  <small>{`0${i + 1}`}</small>
                  <span><b>{p.name}</b><em>{p.text}</em></span>
                </button>
              ))}
            </div>
            <p className="mq-note">{r.youllKnowWhichOption}</p>
          </div>
          <div className="ql-ps">
            {panels.map((p, i) => (
              <div key={p.name} className="ql-card" role="tabpanel" id={`qlp-${i + 1}`} aria-labelledby={`ql-${i + 1}`} hidden={i > 0}>
                <div className="ql-art"><div className="ql-ui" role="img" aria-label={`${r.illustration}: ${p.name}`}>{p.sample}</div></div>
                <ol className="ql-flow">{p.flow.map((t, n) => <li key={t}><b>{`0${n + 1}`}</b>{t}</li>)}</ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
