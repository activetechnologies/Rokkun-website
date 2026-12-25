/* devops-cloud-engineering · desktop · section "bill". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content, leaks } from '@/content/pages/devops-cloud-engineering';

const c = content.sections;

export default function Bill() {
  return (
    <section className="sec" id="bill">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.bill.cloudCost}
            </p>
            <h2 className="h2" data-rv="">{c.bill.yourCloudBillIs}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.bill.companiesEstimate29Of}
          </p>
        </div>{" "}
        <div data-rv="">
          <div className="rvw" id="rv" data-q={JSON.stringify(leaks)}>
            <div className="rv-doc">
              <p className="rv-dh">
                <span className="rv-di" aria-hidden="true">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 1.8h5.5L12.5 5v9.2H4Z" />
                    <path d="M9.5 1.8V5h3M6 8h4.5M6 10.5h4.5" />
                  </svg>
                </span>
                <b>{c.bill.monthlyCloudBill}
                </b>
                <em>{c.offer.sample}
                </em>
              </p>
              <ul className="rv-q rk-pick" role="tablist" aria-orientation="vertical" aria-label={c.bill.securityQuestions}>
                <li role="presentation">
                  <button type="button" className="rv-b on" data-k="0" role="tab" id="rvt0" aria-selected="true" tabIndex={0} aria-controls="rvp">
                    <small>{"01"}
                    </small>
                    <span>{c.bill.testEnvironmentsRunningAll}
                    </span>
                    <i aria-hidden="true">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </i>
                  </button>
                </li>
                <li role="presentation">
                  <button type="button" className="rv-b" data-k="1" role="tab" id="rvt1" aria-selected="false" tabIndex={-1} aria-controls="rvp">
                    <small>{"02"}
                    </small>
                    <span>{c.bill.oversizedServersAndDatabases}
                    </span>
                    <i aria-hidden="true">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </i>
                  </button>
                </li>
                <li role="presentation">
                  <button type="button" className="rv-b" data-k="2" role="tab" id="rvt2" aria-selected="false" tabIndex={-1} aria-controls="rvp">
                    <small>{"03"}
                    </small>
                    <span>{c.bill.gPUsAndLLMCalls}
                    </span>
                    <i aria-hidden="true">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </i>
                  </button>
                </li>
                <li role="presentation">
                  <button type="button" className="rv-b" data-k="3" role="tab" id="rvt3" aria-selected="false" tabIndex={-1} aria-controls="rvp">
                    <small>{"04"}
                    </small>
                    <span>{c.bill.dataTransferNobodyPlanned}
                    </span>
                    <i aria-hidden="true">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </i>
                  </button>
                </li>
                <li role="presentation">
                  <button type="button" className="rv-b" data-k="4" role="tab" id="rvt4" aria-selected="false" tabIndex={-1} aria-controls="rvp">
                    <small>{"05"}
                    </small>
                    <span>{c.bill.logsAndBackupsKept}
                    </span>
                    <i aria-hidden="true">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </i>
                  </button>
                </li>
                <li role="presentation">
                  <button type="button" className="rv-b" data-k="5" role="tab" id="rvt5" aria-selected="false" tabIndex={-1} aria-controls="rvp">
                    <small>{"06"}
                    </small>
                    <span>{c.bill.fullPriceForSteady}
                    </span>
                    <i aria-hidden="true">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </i>
                  </button>
                </li>
              </ul>
              <div className="rv-tot">
                <p className="rv-tk">{c.problem.whereWeStart}
                </p>
                <p className="rv-tt">{c.bill.aCostReviewIn}
                </p>
              </div>
            </div>
            <div className="rv-p" id="rvp" role="tabpanel" aria-labelledby="rvt0">
              <div className="rv-in" aria-live="polite">
                <h3 className="rv-h" id="rvH">{c.bill.testEnvironmentsRunningAll}
                </h3>
                <p className="rv-k">{c.bill.whatIsHappening}
                </p>
                <p className="rv-c" id="rvC">{c.bill.stagingAndPreviewEnvironments}
                </p>
                <p className="rv-fx" id="rvF">
                  <b>{c.bill.whyItMatters}
                  </b>
                  <span id="rvFt">{c.bill.usedOnlyInA}
                  </span>{" "}
                </p>
                <div className="rv-two">
                  <div>
                    <p className="rv-k">{c.bill.howWeFixIt}
                    </p>
                    <ul className="rv-ul" id="rvB">
                      <li>
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                        <span>{c.bill.environmentsThatShutDown}
                        </span>
                      </li>
                      <li>
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                        <span>{c.bill.previewEnvironmentsRemovedWhen}
                        </span>
                      </li>
                      <li>
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                        <span>{c.bill.stagingSizedForTesting}
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <p className="rv-k">{c.bill.howItStaysFixed}
                    </p>
                    <ul className="rv-pf" id="rvP">
                      <li>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M3 6.5A5 5 0 0 1 12.2 4.6L13 5.5" />
                          <path d="M13 2.5v3h-3" />
                          <path d="M13 9.5A5 5 0 0 1 3.8 11.4L3 10.5" />
                          <path d="M3 13.5v-3h3" />
                        </svg>
                        <span>{c.bill.schedulesKeptInCode}
                        </span>
                      </li>
                      <li>
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M3 6.5A5 5 0 0 1 12.2 4.6L13 5.5" />
                          <path d="M13 2.5v3h-3" />
                          <path d="M13 9.5A5 5 0 0 1 3.8 11.4L3 10.5" />
                          <path d="M3 13.5v-3h3" />
                        </svg>
                        <span>{c.bill.anOwnerTagOn}
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
                <p className="rv-k">{c.bill.oftenBuiltWith}
                </p>
                <ul className="rv-tl" id="rvT">
                  <li>{c.bill.terraform}
                  </li>
                  <li>{c.bill.gitHubActions}
                  </li>
                  <li>{c.bill.karpenter}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>{" "}
        <p className="rv-src" data-rv="">{c.bill.sourceForThe29}{" "}
          <a href="https://www.flexera.com/about-us/press-center/flexera-finds-cloud-value-is-rising-while-ai-waste-grows" target="_blank" rel="noopener">{c.bill.flexera2026StateOf}
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
