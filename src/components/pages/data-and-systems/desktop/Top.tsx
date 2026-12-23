/* data-and-systems · desktop · section "top". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero hx" id="top">{" "}
      <div className="wrap hgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.top.prepareYourDataAnd}
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.getYourDataReady}
            </i>
            <i className="hl">
              <span>{c.top.beforeAIGoesLive}
              </span>
            </i>
          </h1>{" "}
          <p className="lead" data-rv="">{c.top.weMakeSureAI}
          </p>{" "}
          <div className="hbtns" data-rv="">
            <a href="/contact" className="btn">
              <span className="btn-lb">{c.top.discussYourAIInitiative}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
          </div>{" "}
        </div>{" "}
        <div className="con" id="con">{" "}
          <div className="con-back" aria-hidden="true" />{" "}
          <div className="con-main">{" "}
            <div className="con-h">
              <div>
                <p className="con-k">{c.top.dataReadiness}
                </p>
                <p className="con-t">{c.top.invoiceProcessing}
                </p>
              </div>
              <span className="con-st" id="conSt">
                <i />
                <span>{c.top.checking}
                </span>
              </span>
            </div>{" "}
            <div className="con-kpi">
              <div>
                <small>{c.top.recordsChecked}
                </small>
                <b data-to="1248300">{"0"}
                </b>
              </div>
              <div>
                <small>{c.top.duplicatesMerged}
                </small>
                <b data-to="2184">{"0"}
                </b>
              </div>
              <div>
                <small>{c.top.dataAge}
                </small>
                <b>{c.top.s2Min}
                </b>
              </div>
            </div>{" "}
            <ul className="con-src">
              <li>
                <span className="ic">{c.top.cRM}
                </span>
                <div className="nm">
                  <b>{c.top.cRM}
                  </b>
                  <small>{c.top.customerRecords}
                  </small>
                </div>
                <span className="bar">
                  <i style={{ "--w": "88%" }} />
                </span>
                <span className="spill gap" data-ok="Reconciled">{c.top.duplicates}
                </span>
              </li>
              <li>
                <span className="ic">{c.top.eRP}
                </span>
                <div className="nm">
                  <b>{c.top.eRP}
                  </b>
                  <small>{c.top.ordersAndInvoices}
                  </small>
                </div>
                <span className="bar">
                  <i style={{ "--w": "100%" }} />
                </span>
                <span className="spill gap" data-ok="Connected">{c.top.noAPIAccess}
                </span>
              </li>
              <li>
                <span className="ic">{c.top.dOC}
                </span>
                <div className="nm">
                  <b>{c.top.documents}
                  </b>
                  <small>{c.top.contractsAndScans}
                  </small>
                </div>
                <span className="bar">
                  <i style={{ "--w": "76%" }} />
                </span>
                <span className="spill gap" data-ok="Indexed">{c.top.notIndexed}
                </span>
              </li>
              <li>
                <span className="ic">{c.top.dW}
                </span>
                <div className="nm">
                  <b>{c.top.warehouse}
                  </b>
                  <small>{c.top.reportingData}
                  </small>
                </div>
                <span className="bar">
                  <i style={{ "--w": "94%" }} />
                </span>
                <span className="spill gap" data-ok="Fresh">{c.top.updatedNightly}
                </span>
              </li>
            </ul>{" "}
          </div>{" "}
          <div className="con-chip c1">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <rect x="3" y="7" width="10" height="7" rx="2" />
              <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
            </svg>
            <span>{c.top.accessCheckedOnEvery}
            </span>
          </div>{" "}
          <div className="con-chip c2">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8h8M8 5l3 3-3 3" />
              <path d="M13 3v10" />
            </svg>
            <span>{c.top.writesValidatedAndLogged}
            </span>
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className="hband" data-stagger="">
        <div className="hband-in">
          <div className="hb-c">
            <span>{c.top.howLong}
            </span>
            <p>
              <b>{c.top.weeksToMonths}
              </b>
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.howItsPriced}
            </span>
            <p>
              <b>{c.top.fixedFee}
              </b>
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whereItStarts}
            </span>
            <p>
              <b>{c.top.aDataAndSystems}
              </b>
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whatYouOwn}
            </span>
            <p>
              <b>{c.top.allPipelinesAndCode}
              </b>
            </p>
          </div>
        </div>
      </div>{" "}
    </section>
  );
}
