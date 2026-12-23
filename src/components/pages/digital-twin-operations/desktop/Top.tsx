/* digital-twin-operations · desktop · section "top". Words live in src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero hx" id="top">{" "}
      <svg className="glass" id="glass" aria-hidden="true" viewBox="0 0 900 760" preserveAspectRatio="xMaxYMax slice" />{" "}
      <div className="wrap hgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.top.digitalTwinForOperations}
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.seeHowWorkRuns}
            </i>
            <i className="hl">
              <span>{c.top.testAChangeFirst}
              </span>
            </i>
          </h1>{" "}
          <p className="lead" data-rv="">{c.top.aLiveModelOf}
          </p>{" "}
          <div className="hbtns" data-rv="">
            <a href="/contact" className="btn">
              <span className="btn-lb">{c.top.discussYourProject}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
            <a href="#see" className="lk">
              <span>{c.top.seeItWork}
              </span>{" "}
              <b aria-hidden="true">{"↓"}
              </b>
            </a>
          </div>{" "}
        </div>{" "}
        <div className="tw" id="tw" aria-label={c.top.illustrationOperationsLiveTwin}>{" "}
          <div className="tw-h">
            <div>
              <span>{c.top.sample}
              </span>
              <b>{c.top.operationsLiveTwin}
              </b>
            </div>
            <em>
              <i />{c.top.synced2MinAgo}
            </em>
          </div>{" "}
          <ol className="tw-st" aria-hidden="true">
            <li className="" style={{ "--l": "48%" }}>
              <b>{c.top.sales}
              </b>
              <span className="tw-bar">
                <i />
              </span>
              <small>{c.top.s48}
              </small>
            </li>
            <li className="hot" style={{ "--l": "71%" }}>
              <b>{c.top.finance}
              </b>
              <span className="tw-bar">
                <i />
              </span>
              <small>{c.top.s71}
              </small>
            </li>
            <li className="" style={{ "--l": "58%" }}>
              <b>{c.top.stores}
              </b>
              <span className="tw-bar">
                <i />
              </span>
              <small>{c.top.s58}
              </small>
            </li>
            <li className="" style={{ "--l": "40%" }}>
              <b>{c.top.service}
              </b>
              <span className="tw-bar">
                <i />
              </span>
              <small>{c.top.s40}
              </small>
            </li>
            <li className="" style={{ "--l": "35%" }}>
              <b>{c.top.buying}
              </b>
              <span className="tw-bar">
                <i />
              </span>
              <small>{c.top.s35}
              </small>
            </li>
          </ol>{" "}
          <ul className="tw-rs" aria-hidden="true">
            <li className="tw-r" style={{ "--i": "0" }}>
              <span>{c.top.now}
              </span>
              <b>{c.top.serviceTicketsWaiting}
              </b>
              <em className="tw-v">{c.top.s212Tickets}
              </em>
            </li>
            <li className="tw-r hold" style={{ "--i": "1" }}>
              <span>{c.top.forecastFriday}
              </span>
              <b>{c.top.ordersThatWillShip}
              </b>
              <em className="tw-v hold">{c.top.s38Orders}
              </em>
            </li>
            <li className="tw-r ok" style={{ "--i": "2" }}>
              <span>{c.top.whatIf}
              </span>
              <b>{c.top.approvalLimitRaised}
              </b>
              <em className="tw-v ok">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.top.s25Days}
              </em>
            </li>
          </ul>{" "}
        </div>{" "}
      </div>{" "}
      <div className="hband" id="mj" data-stagger="">
        <div className="hband-in">
          <div className="hb-c">
            <span>{c.top.howLong}
            </span>
            <p>
              <b>{c.top.weeksNotMonths}
              </b>{" "}{c.top.forAPilotOn}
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
              <b>{c.top.oneWorkflow}
              </b>{" "}{c.top.andOneDecisionTo}
            </p>
          </div>
          <div className="hb-c">
            <span>{c.top.whatYouOwn}
            </span>
            <p>
              <b>{c.top.yourData}
              </b>{" "}{c.top.alwaysTheTwinIs}
            </p>
          </div>
        </div>
      </div>{" "}
    </section>
  );
}
