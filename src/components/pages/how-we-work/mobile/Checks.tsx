/* how-we-work · mobile · section "checks". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Checks() {
  return (
    <section className="s wh" id="checks" data-ch="Quality and security">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.checks.qualityAndSecurity}
          </span>
          <h2 className="h2 kt">{c.checks.everyChangePassesThe}
          </h2>
          <p className="ld rv">{c.checks.aIWritesFasterThan}
          </p>
        </div>{" "}
        <div className="ckm rv" id="ckm">{" "}
          <div className="ckm-hd">
            <p className="ckm-app">
              <b>{c.checks.oneChangeChecked}
              </b>
              <span className="ckm-smp">{c.rhythm.sample}
              </span>
            </p>
            <p className="ckm-ch">
              <b>{c.checks.addInvoiceMatchingTo}
              </b>
              <em className="ckm-stt" id="ckmS">{c.checks.passed}
              </em>
            </p>
          </div>{" "}
          <ol className="ckm-ss">
            <i className="ckm-tr" aria-hidden="true">
              <i id="ckmF" />
            </i>
            <li className="ckm-s">
              <span className="ckm-nd" aria-hidden="true">
                <i className="ckm-ok">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <i className="ckm-no">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </i>
                <small>{"01"}
                </small>
              </span>
              <div>
                <b>{c.checks.ticket}
                </b>
                <span>{c.checks.writtenWithTheAcceptance}
                </span>
                <em>{c.checks.yourProductOwner}
                </em>
              </div>
            </li>
            <li className="ckm-s">
              <span className="ckm-nd" aria-hidden="true">
                <i className="ckm-ok">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <i className="ckm-no">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </i>
                <small>{"02"}
                </small>
              </span>
              <div>
                <b>{c.checks.aIDraft}
                </b>
                <span>{c.checks.aIDraftsTheCode}
                </span>
                <em>{c.checks.aISetUpBy}
                </em>
              </div>
            </li>
            <li className="ckm-s">
              <span className="ckm-nd" aria-hidden="true">
                <i className="ckm-ok">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <i className="ckm-no">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </i>
                <small>{"03"}
                </small>
              </span>
              <div>
                <b>{c.checks.engineerReview}
                </b>
                <span>{c.checks.aSeniorEngineerReads}
                </span>
                <em>{c.checks.ourEngineers}
                </em>
              </div>
            </li>
            <li className="ckm-s">
              <span className="ckm-nd" aria-hidden="true">
                <i className="ckm-ok">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <i className="ckm-no">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </i>
                <small>{"04"}
                </small>
              </span>
              <div>
                <b>{c.checks.automatedTests}
                </b>
                <span>{c.checks.unitIntegrationAndRegression}
                </span>
                <em>{c.checks.thePipeline}
                </em>
              </div>
            </li>
            <li className="ckm-s">
              <span className="ckm-nd" aria-hidden="true">
                <i className="ckm-ok">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <i className="ckm-no">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </i>
                <small>{"05"}
                </small>
              </span>
              <div>
                <b>{c.checks.securityChecks}
                </b>
                <span>{c.checks.dependenciesSecretsAndCode}
                </span>
                <em>{c.checks.thePipeline}
                </em>
              </div>
            </li>
            <li className="ckm-s">
              <span className="ckm-nd" aria-hidden="true">
                <i className="ckm-ok">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <i className="ckm-no">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </i>
                <small>{"06"}
                </small>
              </span>
              <div>
                <b>{c.checks.demoAndSignOff2}
                </b>
                <span>{c.checks.youSeeItWorking}
                </span>
                <em>{c.checks.you}
                </em>
              </div>
            </li>
            <li className="ckm-s">
              <span className="ckm-nd" aria-hidden="true">
                <i className="ckm-ok">
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <i className="ckm-no">
                  <svg viewBox="0 0 12 12">
                    <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                  </svg>
                </i>
                <small>{"07"}
                </small>
              </span>
              <div>
                <b>{c.rhythm.release}
                </b>
                <span>{c.checks.shippedWithMonitoringAnd}
                </span>
                <em>{c.checks.ourEngineers}
                </em>
              </div>
            </li>
          </ol>{" "}
          <p className="ckm-fl" id="ckmX" hidden>{c.checks.aTestFailedSo}
          </p>{" "}
        </div>{" "}
        <div className="ckm-iso rv">
          <div>
            <b>{c.checks.iSO90012015}
            </b>
            <span>{c.checks.qualityManagementIndependentlyAudited}
            </span>
          </div>
          <div>
            <b>{c.checks.iSO270012022}
            </b>
            <span>{c.checks.informationSecurityIndependentlyAudited}
            </span>
          </div>
        </div>{" "}
        <div className="lr rv hwm-lr">
          <p className="nx6-k">{c.checks.howWeProtectYour}
          </p>
          <a className="tl" href="/about/trust-and-security">
            <span>{c.checks.trustAndSecurity}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
