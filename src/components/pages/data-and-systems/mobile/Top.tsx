/* data-and-systems · mobile · section "top". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Top() {
  return (
    <section className="hx" id="top" data-ch="Start">{" "}
      <div className="w hx-in">{" "}
        <span className="eb">{c.top.prepareYourDataAnd}
        </span>{" "}
        <h1>
          <i>{c.top.getYourDataReady}
          </i>
          <i>{c.top.beforeAIGoesLive}
          </i>
        </h1>{" "}
        <p className="ld">{c.top.weMakeSureAI}
        </p>{" "}
        <div className="cta">
          <a className="btn" href="/contact">
            <span className="btn-lb">{c.top.discussYourAIInitiative}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
          <a className="tl" href="#ready">
            <span>{c.top.checkYourDataReadiness}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>{" "}
        <div className="rdy" id="rdy" aria-label={c.top.dataReadinessForInvoice}>{" "}
          <div className="rdy-h">
            <div>
              <b>{c.top.invoiceProcessing}
              </b>
              <span>{c.top.dataReadinessIllustrative}
              </span>
            </div>
            <em id="rdyn">
              <i />
              <span>{c.top.checking}
              </span>
            </em>
          </div>{" "}
          <ul className="rdy-l">{" "}
            <li data-ok="Reconciled">
              <span className="ic">{c.top.cRM}
              </span>
              <span className="nm">
                <b>{c.top.cRM}
                </b>
                <small>{c.top.customerRecords}
                </small>
              </span>
              <span className="pl">{c.top.duplicates}
              </span>
            </li>{" "}
            <li data-ok="Connected">
              <span className="ic">{c.top.eRP}
              </span>
              <span className="nm">
                <b>{c.top.eRP}
                </b>
                <small>{c.top.ordersAndInvoices}
                </small>
              </span>
              <span className="pl">{c.top.noAPIAccess}
              </span>
            </li>{" "}
            <li data-ok="Indexed">
              <span className="ic">{c.top.dOC}
              </span>
              <span className="nm">
                <b>{c.top.documents}
                </b>
                <small>{c.top.contractsAndScans}
                </small>
              </span>
              <span className="pl">{c.top.notIndexed}
              </span>
            </li>{" "}
            <li data-ok="Fresh">
              <span className="ic">{c.top.dW}
              </span>
              <span className="nm">
                <b>{c.top.warehouse}
                </b>
                <small>{c.top.reportingData}
                </small>
              </span>
              <span className="pl">{c.top.updatedNightly}
              </span>
            </li>{" "}
          </ul>{" "}
        </div>{" "}
      </div>{" "}
      <div className="fb">{" "}
        <div className="rv" style={{ "--i": "0" }}>
          <span>{c.top.howLong}
          </span>
          <b>{c.top.weeksToMonths}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "1" }}>
          <span>{c.top.howItsPriced}
          </span>
          <b>{c.top.fixedFee}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "2" }}>
          <span>{c.top.whereItStarts}
          </span>
          <b>{c.top.aDataAndSystems}
          </b>
        </div>{" "}
        <div className="rv" style={{ "--i": "3" }}>
          <span>{c.top.whatYouOwn}
          </span>
          <b>{c.top.allPipelinesAndCode}
          </b>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
