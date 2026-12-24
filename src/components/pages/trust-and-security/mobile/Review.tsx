/* trust-and-security · mobile · section "review": one checklist, with the request held at the bottom of the screen while you tick.
   03-ts.js counts the ticks (same ids as desktop). Words live in src/content/pages/trust-and-security.ts. */
import { href } from '@/lib/href';
import { content } from '@/content/pages/trust-and-security';

const r = content.sections.review;

const documents: [string, string, boolean?][] = [
  [r.iSOIEC270012022, r.withTheScopeOf, true], [r.iSO90012015Certificate, r.withTheScopeOf, true], [r.informationSecurityPolicy, r.aSummaryOfOur, true],
  [r.dataProcessingAgreement, r.forGDPRAndThe], [r.businessAssociateAgreement, r.forUSHealthData],
  [content.sections.answers.securityQuestionnaire, r.sIGLiteCAIQOr], [r.subprocessorList, r.theServicesThatMay], [r.incidentResponseAndContinuity, r.howWeRespondRecover],
];

export default function Review() {
  return (
    <section className="ab-band ts-grey st-quiet" id="review">
      <div className="ab-w">
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{r.securityPack}</span>
            <h2 className="ab-h2 h2">{r.getTheDocumentsYour}</h2>
          </div>
          <p className="ab-intro st-lead">{r.tickWhatYourTeam}</p>
        </div>
        <div className="tm-pk" id="tmPk" data-nodock="">
          <ul id="tsDocs">
            {documents.map(([name, note, on]) => (
              <li key={name}>
                <label>
                  <input type="checkbox" value={name} defaultChecked={on} />
                  <span className="cb" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2.6 6.2l2.2 2.2 4.6-4.9" /></svg></span>
                  <span className="tx"><b>{name}</b><small>{note}</small></span>
                </label>
              </li>
            ))}
          </ul>
          <ol id="tsDs" hidden />
          <div className="go">
            <p aria-live="polite"><small>{r.yourRequest}</small><b id="tsDn">3</b> <span id="tsDw">{r.documents}</span></p>
            <a className="btn" id="tsDgo" href="/contact">
              <span className="btn-lb">{r.emailTheRequest}</span>
              <i aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg></i>
            </a>
          </div>
        </div>
        <p className="ab-note">{r.sharedUnderNDASome}</p>
        <div className="ts-foot">
          <p>{r.needYourOwnProduct}</p>
          <a className="ab-lk" href={href('cybersecurity-ai-security')}><span>{r.seeCybersecurityAndAI}</span> <b aria-hidden="true">{'→'}</b></a>
        </div>
      </div>
    </section>
  );
}
