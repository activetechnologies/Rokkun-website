/* put-ai-to-work · desktop · section "top". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero hx" id="top">{" "}
      <div className="wrap hgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.top.putAIToWork}
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.proveAIOnReal}
            </i>
            <i className="hl">
              <span>{c.top.beforeYouScaleIt}
              </span>
            </i>
          </h1>{" "}
          <p className="lead" data-rv="">{c.top.weTakeOneUse}
          </p>{" "}
          <div className="hbtns" data-rv="">
            <a href="#contact" className="btn">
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
                <p className="con-k" id="conK">{c.top.livePilotFintech}
                </p>
                <p className="con-t" id="conT">{c.top.customerOnboarding}
                </p>
              </div>
              <span className="con-st" id="conSt">
                <i />
                <span>{c.top.starting}
                </span>
              </span>
            </div>{" "}
            <div className="con-kpi" id="conKpi">
              <div>
                <small>{c.top.applicationsToday}
                </small>
                <b data-to="184">{"0"}
                </b>
              </div>
              <div>
                <small>{c.top.sentToStaff}
                </small>
                <b data-to="22">{"0"}
                </b>
              </div>
              <div>
                <small>{c.top.medianTime}
                </small>
                <b>{c.top.s3m10s}
                </b>
              </div>
            </div>{" "}
            <ul className="con-src" id="conSrc">
              <li>
                <span className="ic">{c.top.s21}
                </span>
                <div className="nm">
                  <b>{c.top.aPP4821}
                  </b>
                  <small>{c.top.iDAndAddressVerified}
                  </small>
                </div>
                <span className="bar">
                  <i style={{ "--w": "94%" }} />
                </span>
                <span className="spill gap" data-ok="Approved" data-k="ok">{c.top.checking}
                </span>
              </li>
              <li>
                <span className="ic">{c.top.s22}
                </span>
                <div className="nm">
                  <b>{c.top.aPP4822}
                  </b>
                  <small>{c.top.nameCloseToA}
                  </small>
                </div>
                <span className="bar">
                  <i style={{ "--w": "58%" }} />
                </span>
                <span className="spill gap" data-ok="Sent to staff" data-k="hold">{c.top.checking}
                </span>
              </li>
              <li>
                <span className="ic">{c.top.s23}
                </span>
                <div className="nm">
                  <b>{c.top.aPP4823}
                  </b>
                  <small>{c.top.proofOfIncomeMissing}
                  </small>
                </div>
                <span className="bar">
                  <i style={{ "--w": "80%" }} />
                </span>
                <span className="spill gap" data-ok="Details requested" data-k="ok">{c.top.checking}
                </span>
              </li>
              <li>
                <span className="ic">{c.top.s24}
                </span>
                <div className="nm">
                  <b>{c.top.aPP4824}
                  </b>
                  <small>{c.top.lowRiskAllChecks}
                  </small>
                </div>
                <span className="bar">
                  <i style={{ "--w": "96%" }} />
                </span>
                <span className="spill gap" data-ok="Approved" data-k="ok">{c.top.checking}
                </span>
              </li>
            </ul>{" "}
            <div className="con-dots" id="conDots" role="tablist" aria-label={c.top.examplePilots}>
              <button role="tab" aria-selected="true" aria-label={c.top.customerOnboardingFintech} />
              <button role="tab" aria-selected="false" aria-label={c.top.qualityInspectionManufacturing} />
              <button role="tab" aria-selected="false" aria-label={c.top.invoiceMatchingFinanceOperations} />
            </div>{" "}
          </div>{" "}
          <div className="con-chip c1">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 1.8l5 2v4.1c0 3-2.1 5.2-5 6.3-2.9-1.1-5-3.3-5-6.3V3.8z" />
              <path d="M5.8 8.2l1.6 1.6 3-3.2" />
            </svg>
            <span>{c.top.approvalAboveYourLimit}
            </span>
          </div>{" "}
          <div className="con-chip c2">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 2.5h10v11H3z" />
              <path d="M5.5 5.5h5M5.5 8h5M5.5 10.5h3" />
            </svg>
            <span>{c.top.everyActionLogged}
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
              <b>{c.top.outcomeDriven}
              </b>
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whereItStarts}
            </span>
            <p>
              <b>{c.top.aPilotPlan}
              </b>
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whatYouOwn}
            </span>
            <p>
              <b>{c.top.allCodeAndPrompts}
              </b>
            </p>
          </div>
        </div>
      </div>{" "}
    </section>
  );
}
