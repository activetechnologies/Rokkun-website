/* data-and-systems · desktop · section "ready": the words beside a sign-off sheet that confirms its five conditions one by one.
   Behaviour: assets/js/pages/data-and-systems/09-body-script.js. */
import { content } from '@/content/pages/data-and-systems';
import { href } from '@/lib/href';
import Icon from './icons';

const c = content.sections.ready;
const conditions = [
  [c.dataIsReachable, c.aICanGetThe, c.aSourceMapAnd],
  [c.numbersAreAgreed, c.eachKeyMetricHas, c.aSignedOffMetric],
  [c.dataIsProtected, c.sensitiveFieldsAreMasked, c.anAccessAndData],
  [c.systemsConnect, c.aICanReadFrom, c.integrationTestsOnLive],
  [c.someoneOwnsIt, c.aNamedOwnerFor, c.anOwnershipAndHandover],
];

export default function Ready() {
  return (
    <section className="sec" id="ready">
      <span className="sep" aria-hidden="true" />
      <div className="wrap">
        <div className="ds-g">
          <div className="ds-w">
            <p className="eb" data-rv="">{c.whatReadyMeans}</p>
            <h2 className="h2" data-rv="">{c.readyIsSomethingYou}</h2>
            <p className="rk-lead" data-rv="">{c.readyDoesntMeanPerfect}</p>
            <p className="st-t" data-rv="">{c.beforeAIGoes}</p>
            <ul className="so-pts" data-stagger="">
              <li><b>{c.fiveConditions}</b> {c.eachWithEvidenceYou}</li>
              <li><b>{c.checkedByUs}</b> {c.onYourLiveData}</li>
              <li><b>{c.theGate}</b> {c.toTheNextStage} <a href={href('put-ai-to-work')} className="lk"><span>{c.putAIToWork}</span> <b aria-hidden="true">→</b></a></li>
            </ul>
          </div>
          <div className="ds-stage deep">
            <div className="doc" id="doc" role="group" aria-label={c.readinessSignOffWith}>
              <ol className="doc-l">
                {conditions.map(([name, text, evidence]) => (
                  <li key={name}>
                    <span className="doc-b"><Icon name="tick" /></span>
                    <div>
                      <h3 className="doc-c">{name}</h3>
                      <p className="doc-d">{text}</p>
                    </div>
                    <span className="doc-ev">
                      <span className="doc-p">{c.pending}</span>
                      <span className="doc-e"><Icon name="file" />{evidence}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="doc-st" aria-live="polite">
                <div className="doc-sg" aria-hidden="true">{conditions.map(([name]) => <i key={name} />)}</div>
                <p className="doc-sx" id="docSx"><span>{c.notReadyYet}</span><b>{c.s0Of5Confirmed}</b></p>
                <span className="doc-ok"><Icon name="tick" />{c.readyForLiveWork}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
