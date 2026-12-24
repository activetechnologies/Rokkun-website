/* how-we-work · desktop · section "checks". Words live in src/content/pages/how-we-work.ts. */
import { content } from '@/content/pages/how-we-work';

const c = content.sections;

export default function Checks() {
  return (
    <section className="sec" id="checks">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.checks.qualityAndSecurity}
            </p>
            <h2 className="h2" data-rv="">{c.checks.everyChangePassesThe}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.checks.aIWritesFasterThan}
          </p>
        </div>{" "}
        <div className="ckx" id="ckx" data-ck={"[[\"Ticket\", \"Written with the acceptance criteria you agreed.\", \"Your product owner\"], [\"AI draft\", \"AI drafts the code, tests and notes inside your security rules. Your code is never used to train outside models.\", \"AI, set up by our engineers\"], [\"Engineer review\", \"A senior engineer reads every line, and a second engineer reviews the pull request.\", \"Our engineers\"], [\"Automated tests\", \"Unit, integration and regression tests run on every pull request. AI features are scored on the test set.\", \"The pipeline\"], [\"Security checks\", \"Dependencies, secrets and code are scanned, and access is checked against least privilege.\", \"The pipeline\"], [\"Demo and sign-off\", \"You see it working at the weekly demo and accept it.\", \"You\"], [\"Release\", \"Shipped with monitoring and a way to roll back.\", \"Our engineers\"]]"} data-rv="">{" "}
          <div className="ckx-card">{" "}
            <div className="ckx-hd">
              <p className="ckx-app">
                <b>{c.checks.oneChangeChecked}
                </b>
                <span className="ckx-smp">{c.rhythm.sample}
                </span>
              </p>
              <p className="ckx-ch">
                <span className="ckx-pr" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <circle cx="4.5" cy="3.5" r="1.6" />
                    <circle cx="4.5" cy="12.5" r="1.6" />
                    <circle cx="11.5" cy="12.5" r="1.6" />
                    <path d="M4.5 5.1v5.8M11.5 10.9V7.5a2 2 0 0 0-2-2H7.5" />
                    <path d="M8.8 4 7.3 5.5 8.8 7" />
                  </svg>
                </span>
                <b>{c.checks.addInvoiceMatchingTo}
                </b>
                <em className="ckx-stt" id="ckS">{c.checks.passed}
                </em>
              </p>
            </div>{" "}
            <div className="ckx-bd">{" "}
              <div className="ckx-line">
                <i className="ckx-tr" aria-hidden="true">
                  <i id="ckF" />
                </i>
                <ol className="ckx-ss">
                  <li className="ckx-s" style={{ "--i": "0" }}>
                    <button type="button" data-k="0" aria-pressed="true">
                      <span className="ckx-nd">
                        <i className="ckx-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                        <i className="ckx-no">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                          </svg>
                        </i>
                        <small>{"01"}
                        </small>
                      </span>
                      <b>{c.checks.ticket}
                      </b>
                    </button>
                  </li>
                  <li className="ckx-s" style={{ "--i": "1" }}>
                    <button type="button" data-k="1" aria-pressed="false">
                      <span className="ckx-nd">
                        <i className="ckx-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                        <i className="ckx-no">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                          </svg>
                        </i>
                        <small>{"02"}
                        </small>
                      </span>
                      <b>{c.checks.aIDraft}
                      </b>
                    </button>
                  </li>
                  <li className="ckx-s" style={{ "--i": "2" }}>
                    <button type="button" data-k="2" aria-pressed="false">
                      <span className="ckx-nd">
                        <i className="ckx-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                        <i className="ckx-no">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                          </svg>
                        </i>
                        <small>{"03"}
                        </small>
                      </span>
                      <b>{c.checks.engineerReview}
                      </b>
                    </button>
                  </li>
                  <li className="ckx-s" style={{ "--i": "3" }}>
                    <button type="button" data-k="3" aria-pressed="false">
                      <span className="ckx-nd">
                        <i className="ckx-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                        <i className="ckx-no">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                          </svg>
                        </i>
                        <small>{"04"}
                        </small>
                      </span>
                      <b>{c.checks.automatedTests}
                      </b>
                    </button>
                  </li>
                  <li className="ckx-s" style={{ "--i": "4" }}>
                    <button type="button" data-k="4" aria-pressed="false">
                      <span className="ckx-nd">
                        <i className="ckx-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                        <i className="ckx-no">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                          </svg>
                        </i>
                        <small>{"05"}
                        </small>
                      </span>
                      <b>{c.checks.securityChecks}
                      </b>
                    </button>
                  </li>
                  <li className="ckx-s" style={{ "--i": "5" }}>
                    <button type="button" data-k="5" aria-pressed="false">
                      <span className="ckx-nd">
                        <i className="ckx-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                        <i className="ckx-no">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                          </svg>
                        </i>
                        <small>{"06"}
                        </small>
                      </span>
                      <b>{c.checks.demoAndSignOff}
                      </b>
                    </button>
                  </li>
                  <li className="ckx-s" style={{ "--i": "6" }}>
                    <button type="button" data-k="6" aria-pressed="false">
                      <span className="ckx-nd">
                        <i className="ckx-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                        <i className="ckx-no">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M3.5 3.5l5 5M8.5 3.5l-5 5" />
                          </svg>
                        </i>
                        <small>{"07"}
                        </small>
                      </span>
                      <b>{c.rhythm.release}
                      </b>
                    </button>
                  </li>
                </ol>
              </div>{" "}
              <div className="ckx-dt" aria-live="polite">
                <p className="ckx-dn">
                  <small id="ckN">{"01"}
                  </small>
                  <b id="ckT">{c.checks.ticket}
                  </b>
                </p>
                <p className="ckx-dl" id="ckD">{c.checks.writtenWithTheAcceptance}
                </p>
                <p className="ckx-dw">
                  <span>{c.checks.who}
                  </span>
                  <b id="ckW">{c.checks.yourProductOwner}
                  </b>
                </p>
              </div>{" "}
            </div>{" "}
            <p className="ckx-fl" id="ckX" hidden>{c.checks.aTestFailedSo}
            </p>{" "}
          </div>{" "}
        </div>{" "}
        <div className="ckx-iso" data-rv="">
          <div className="rk-cell">
            <b>{c.checks.iSO90012015}
            </b>
            <span>{c.checks.qualityManagementIndependentlyAudited}
            </span>
          </div>
          <div className="rk-cell">
            <b>{c.checks.iSO270012022}
            </b>
            <span>{c.checks.informationSecurityIndependentlyAudited}
            </span>
          </div>
        </div>{" "}
        <div className="qfoot" data-rv="">
          <p>{c.checks.howWeProtectYour}
          </p>
          <a href="/about/trust-and-security" className="lk">
            <span>{c.checks.trustAndSecurity}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
