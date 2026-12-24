/* trust-and-security · single · section "review". Words live in src/content/pages/trust-and-security.ts. */
import { content } from '@/content/pages/trust-and-security';

const c = content.sections;

export default function Review() {
  return (
    <section className="ab-band ts-grey st-quiet" id="review">{" "}
      <div className="ab-w">{" "}
        <div className="ab-head st-head" data-rv="">
          <div>
            <span className="ab-k eb">{c.review.securityPack}
            </span>
            <h2 className="ab-h2 h2">{c.review.getTheDocumentsYour}
            </h2>
          </div>{" "}
          <p className="ab-intro st-lead">{c.review.tickWhatYourTeam}
          </p>
        </div>{" "}
        <div className="ts-pk" data-rv="">{" "}
          <ul className="ts-pk-l" id="tsDocs">
            <li>
              <label className="ts-d">
                <input type="checkbox" defaultValue="ISO/IEC 27001:2022 certificate" defaultChecked />
                <span className="ts-cb" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>
                <span className="ts-d-t">
                  <b>{c.review.iSOIEC270012022}
                  </b>
                  <small>{c.review.withTheScopeOf}
                  </small>
                </span>
              </label>
            </li>
            <li>
              <label className="ts-d">
                <input type="checkbox" defaultValue="ISO 9001:2015 certificate" defaultChecked />
                <span className="ts-cb" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>
                <span className="ts-d-t">
                  <b>{c.review.iSO90012015Certificate}
                  </b>
                  <small>{c.review.withTheScopeOf}
                  </small>
                </span>
              </label>
            </li>
            <li>
              <label className="ts-d">
                <input type="checkbox" defaultValue="Information security policy" defaultChecked />
                <span className="ts-cb" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>
                <span className="ts-d-t">
                  <b>{c.review.informationSecurityPolicy}
                  </b>
                  <small>{c.review.aSummaryOfOur}
                  </small>
                </span>
              </label>
            </li>
            <li>
              <label className="ts-d">
                <input type="checkbox" defaultValue="Data processing agreement" />
                <span className="ts-cb" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>
                <span className="ts-d-t">
                  <b>{c.review.dataProcessingAgreement}
                  </b>
                  <small>{c.review.forGDPRAndThe}
                  </small>
                </span>
              </label>
            </li>
            <li>
              <label className="ts-d">
                <input type="checkbox" defaultValue="Business associate agreement" />
                <span className="ts-cb" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>
                <span className="ts-d-t">
                  <b>{c.review.businessAssociateAgreement}
                  </b>
                  <small>{c.review.forUSHealthData}
                  </small>
                </span>
              </label>
            </li>
            <li>
              <label className="ts-d">
                <input type="checkbox" defaultValue="Security questionnaire" />
                <span className="ts-cb" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>
                <span className="ts-d-t">
                  <b>{c.answers.securityQuestionnaire}
                  </b>
                  <small>{c.review.sIGLiteCAIQOr}
                  </small>
                </span>
              </label>
            </li>
            <li>
              <label className="ts-d">
                <input type="checkbox" defaultValue="Subprocessor list" />
                <span className="ts-cb" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>
                <span className="ts-d-t">
                  <b>{c.review.subprocessorList}
                  </b>
                  <small>{c.review.theServicesThatMay}
                  </small>
                </span>
              </label>
            </li>
            <li>
              <label className="ts-d">
                <input type="checkbox" defaultValue="Incident response and continuity summary" />
                <span className="ts-cb" aria-hidden="true">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>
                <span className="ts-d-t">
                  <b>{c.review.incidentResponseAndContinuity}
                  </b>
                  <small>{c.review.howWeRespondRecover}
                  </small>
                </span>
              </label>
            </li>
          </ul>{" "}
          <div className="ts-pk-c">{" "}
            <p className="ts-lbl">{c.review.yourRequest}
            </p>{" "}
            <p className="ts-pk-n">
              <b id="tsDn">{"3"}
              </b>{" "}
              <span id="tsDw">{c.review.documents}
              </span>
            </p>{" "}
            <ol className="ts-pk-s" id="tsDs" />{" "}
            <a className="btn" id="tsDgo" href="/contact">
              <span className="btn-lb">{c.review.emailTheRequest}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>{" "}
            <p className="ab-note">{c.review.sharedUnderNDASome}
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <div className="ts-foot">
          <p>{c.review.needYourOwnProduct}
          </p>
          <a className="ab-lk" href="/tech-startups/cybersecurity-and-ai-security">
            <span>{c.review.seeCybersecurityAndAI}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
