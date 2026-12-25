/* devops-cloud-engineering · mobile · section "bill". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content, leaks } from '@/content/pages/devops-cloud-engineering';

const c = content.sections;

export default function Bill() {
  return (
    <section className="s wh" id="bill" data-ch="Cloud cost">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.bill.cloudCost}
          </span>
          <h2 className="h2 kt">{c.bill.yourCloudBillIs}
          </h2>
          <p className="ld rv st-lead">{c.bill.companiesEstimate29Of}
          </p>
        </div>{" "}
        <div className="rvm rv" id="rvm" data-q={JSON.stringify(leaks)} data-l={"{\"n\": \"\", \"pi\": \"loop\", \"doc\": \"Monthly cloud bill\", \"sample\": \"Sample\", \"check\": \"What is happening\", \"fact\": \"Why it matters\", \"build\": \"How we fix it\", \"proof\": \"How it stays fixed\", \"tools\": \"Often built with\"}"}>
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
            <ul className="rv-q">
              <li>
                <button type="button" className="rvm-b" data-k="0" aria-haspopup="dialog">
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
              <li>
                <button type="button" className="rvm-b" data-k="1" aria-haspopup="dialog">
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
              <li>
                <button type="button" className="rvm-b" data-k="2" aria-haspopup="dialog">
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
              <li>
                <button type="button" className="rvm-b" data-k="3" aria-haspopup="dialog">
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
              <li>
                <button type="button" className="rvm-b" data-k="4" aria-haspopup="dialog">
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
              <li>
                <button type="button" className="rvm-b" data-k="5" aria-haspopup="dialog">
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
        </div>{" "}
        <p className="rvm-src">{c.bill.sourceForThe29}{" "}
          <a href="https://www.flexera.com/about-us/press-center/flexera-finds-cloud-value-is-rising-while-ai-waste-grows" target="_blank" rel="noopener">{c.bill.flexera2026StateOf}
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
