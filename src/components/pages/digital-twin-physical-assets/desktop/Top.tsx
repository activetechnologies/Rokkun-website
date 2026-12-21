/* digital-twin-physical-assets · desktop · section "top". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Top() {
  return (
    <section className="hero hx" id="top">{" "}
      <svg className="glass" id="glass" aria-hidden="true" viewBox="0 0 900 760" preserveAspectRatio="xMaxYMax slice" />{" "}
      <div className="wrap hgrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.top.digitalTwinForPhysical}
          </p>{" "}
          <h1 className="rk-hl">
            <i className="hl">{c.top.yourPlantOnScreen}
            </i>
            <i className="hl">
              <span>{c.top.everyChangeTested}
              </span>
            </i>
          </h1>{" "}
          <p className="lead" data-rv="">{c.top.aDigitalTwinIs}
          </p>{" "}
          <div className="hbtns" data-rv="">
            <a href="#contact" className="btn">
              <span className="btn-lb">{c.top.discussYourProject}
              </span>
              <i aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </i>
            </a>
            <a href="#value" className="lk">
              <span>{c.top.runGrowTransform}
              </span>{" "}
              <b aria-hidden="true">{"↓"}
              </b>
            </a>
          </div>{" "}
        </div>{" "}
        <div className="tw" id="tw" aria-label={c.top.illustrationAirCompressor3}>{" "}
          <div className="tw-h">
            <div>
              <span>{c.top.sample}
              </span>
              <b>{c.top.airCompressor3Live}
              </b>
            </div>
            <em>
              <i />{c.top.synced2sAgo}
            </em>
          </div>{" "}
          <ol className="tw-st" aria-hidden="true">
            <li className="" style={{ "--l": "54%" }}>
              <b>{c.top.motor}
              </b>
              <span className="tw-bar">
                <i />
              </span>
              <small>{c.top.s54}
              </small>
            </li>
            <li className="hot" style={{ "--l": "68%" }}>
              <b>{c.top.bearing}
              </b>
              <span className="tw-bar">
                <i />
              </span>
              <small>{c.top.s68}
              </small>
            </li>
            <li className="" style={{ "--l": "61%" }}>
              <b>{c.top.airEnd}
              </b>
              <span className="tw-bar">
                <i />
              </span>
              <small>{c.top.s61}
              </small>
            </li>
            <li className="" style={{ "--l": "47%" }}>
              <b>{c.top.cooler}
              </b>
              <span className="tw-bar">
                <i />
              </span>
              <small>{c.top.s47}
              </small>
            </li>
            <li className="" style={{ "--l": "38%" }}>
              <b>{c.top.valve}
              </b>
              <span className="tw-bar">
                <i />
              </span>
              <small>{c.top.s38}
              </small>
            </li>
          </ol>{" "}
          <ul className="tw-rs" aria-hidden="true">
            <li className="tw-r" style={{ "--i": "0" }}>
              <span>{c.top.now}
              </span>
              <b>{c.top.powerPerUnit}
              </b>
              <em className="tw-v">{c.top.s042KWh}
              </em>
            </li>
            <li className="tw-r hold" style={{ "--i": "1" }}>
              <span>{c.top.forecast}
              </span>
              <b>{c.top.bearingAlarmExpected}
              </b>
              <em className="tw-v hold">{c.top.in9Days}
              </em>
            </li>
            <li className="tw-r ok" style={{ "--i": "2" }}>
              <span>{c.top.whatIf}
              </span>
              <b>{c.top.run8FasterOn}
              </b>
              <em className="tw-v ok">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.top.s6Output}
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
              <b>{c.top.weeksToMonths}
              </b>{" "}{c.top.forAFirstTwin}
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
              <b>{c.top.oneMachine}
              </b>{" "}{c.top.orLineWhereThe}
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
