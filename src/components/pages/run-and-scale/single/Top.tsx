/* run-and-scale · single · section "top". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero hx" id="top">{" "}
      <div className="wrap hgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.top.runAndScale}
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.moreTeamsMoreAI}
            </i>
            <i className="hl">
              <span>{c.top.oneControlLayer}
              </span>
            </i>
          </h1>{" "}
          <p className="lead" data-rv="">{c.top.oneLayerToGovern}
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
        <div className="con cx4" id="con" aria-label={c.top.illustrationAControlLayer}>{" "}
          <div className="con-back" aria-hidden="true" />{" "}
          <div className="con-main">{" "}
            <div className="con-h">
              <div>
                <p className="con-k">{c.top.controlLayerIllustration}
                </p>
                <p className="con-t">{c.top.aISystemsAcross4}
                </p>
              </div>
              <span className="con-st" id="conSt">
                <i />
                <span>{c.top.connecting}
                </span>
              </span>
            </div>{" "}
            <div className="con-kpi">
              <div>
                <small>{c.top.systemsLive}
                </small>
                <b data-to="14">{"0"}
                </b>
              </div>
              <div>
                <small>{c.top.runsTracedToday}
                </small>
                <b data-to="9412">{"0"}
                </b>
              </div>
              <div>
                <small>{c.top.costPerCorrectOutcome}
                </small>
                <b className="kd">{c.top.vsBaseline}{" "}
                  <em>{"↓"}
                  </em>
                </b>
              </div>
            </div>{" "}
            <ul className="sys" id="sys">
              <li style={{ "--i": "0" }}>
                <div className="sy-n">
                  <b>{c.top.customerOnboarding}
                  </b>
                  <small>{c.top.operations}
                  </small>
                </div>
                <span className="sy-t">{c.top.actsWithinLimits}
                </span>
                <span className="sy-q" title={c.top.qualityScore}>
                  <i style={{ "--w": "96%" }} />
                </span>
                <span className="spill ok">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.top.healthy}
                </span>
              </li>
              <li style={{ "--i": "1" }}>
                <div className="sy-n">
                  <b>{c.top.qualityInspection}
                  </b>
                  <small>{c.top.manufacturing}
                  </small>
                </div>
                <span className="sy-t">{c.top.actsWithApproval}
                </span>
                <span className="sy-q" title={c.top.qualityScore}>
                  <i style={{ "--w": "94%" }} />
                </span>
                <span className="spill ok">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.top.healthy}
                </span>
              </li>
              <li style={{ "--i": "2" }}>
                <div className="sy-n">
                  <b>{c.top.referralIntake}
                  </b>
                  <small>{c.top.customerService}
                  </small>
                </div>
                <span className="sy-t">{c.top.suggests}
                </span>
                <span className="sy-q" title={c.top.qualityScore}>
                  <i style={{ "--w": "81%" }} />
                </span>
                <span className="spill hold">{c.top.retesting}
                </span>
              </li>
              <li style={{ "--i": "3" }}>
                <div className="sy-n">
                  <b>{c.top.leaseEnquiries}
                  </b>
                  <small>{c.top.sales}
                  </small>
                </div>
                <span className="sy-t">{c.top.actsWithApproval}
                </span>
                <span className="sy-q" title={c.top.qualityScore}>
                  <i style={{ "--w": "92%" }} />
                </span>
                <span className="spill ok">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.top.healthy}
                </span>
              </li>
              <li style={{ "--i": "4" }}>
                <div className="sy-n">
                  <b>{c.top.vendorAgentHelpdesk}
                  </b>
                  <small>{c.top.otherVendor}
                  </small>
                </div>
                <span className="sy-t">{c.top.governed}
                </span>
                <span className="sy-q" title={c.top.qualityScore}>
                  <i style={{ "--w": "88%" }} />
                </span>
                <span className="spill ok">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.top.healthy}
                </span>
              </li>
            </ul>{" "}
            <div className="tk" id="tk" aria-hidden="true">
              <span className="tk-id">{c.top.rUN30418}
              </span>
              <span className="tk-n">{c.top.referralIntake}
              </span>
              <span className="tk-s">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="tk-r">{c.top.traced}
              </span>
            </div>{" "}
          </div>{" "}
          <div className="con-chip c1">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 4h5M4 8h7M6 12h8" />
              <circle cx="2" cy="4" r=".6" />
            </svg>
            <span>{c.top.everyRunTraced}
            </span>
          </div>{" "}
          <div className="con-chip c2">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 1.8l5 2v4.1c0 3-2.1 5.2-5 6.3-2.9-1.1-5-3.3-5-6.3V3.8z" />
              <path d="M5.8 8.2l1.6 1.6 3-3.2" />
            </svg>
            <span>{c.top.policyEnforcedInCode}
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
              <b>{c.top.ongoing}
              </b>{" "}{c.top.withRegularReviews}
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.howItsPriced}
            </span>
            <p>
              <b>{c.top.fixedFee}
              </b>{" "}{c.top.forAnAgreedScope}
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whereItStarts}
            </span>
            <p>
              <b>{c.top.aPilot}
              </b>{" "}{c.top.thatProvedItsReturn}
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whatYouOwn}
            </span>
            <p>
              <b>{c.top.everything}
              </b>{" "}{c.top.theControlLayerProduces}
            </p>
          </div>
        </div>
      </div>{" "}
    </section>
  );
}
