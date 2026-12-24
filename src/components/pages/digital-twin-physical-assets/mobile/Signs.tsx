/* digital-twin-physical-assets · mobile · section "signs". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Signs() {
  return (
    <section className="s wh" id="signs" data-ch="Why a twin">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.signs.whyATwin}
          </span>
          <h2 className="h2 kt">{c.signs.yourMachinesHoldAnswers}
          </h2>
          <p className="ld rv st-lead">{c.signs.everyPLCMeterAnd}
          </p>
        </div>{" "}
        <div className="wg-stk" id="wgStk">
          <article className="wg-c" style={{ "--i": "0" }}>
            <div className="wg-t">
              <small className="wg-n">{c.signs.s0104}
              </small>
            </div>
            <p className="wg-l">{c.signs.breakdowns}
            </p>
            <h3>{c.signs.willAnyMachineStop}
            </h3>
            <p className="wg-a">
              <span>{c.signs.theTwinsAnswer}
              </span>{c.signs.machine3sBearingIs}
            </p>
            <p className="wg-r">{c.signs.readsVibrationSensorRun}
            </p>
            <a className="wg-f" href="#twin">
              <span>{c.signs.answeredBy}
              </span>
              <b>{c.signs.predict}
              </b>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </article>
          <article className="wg-c" style={{ "--i": "1" }}>
            <div className="wg-t">
              <small className="wg-n">{c.signs.s0204}
              </small>
            </div>
            <p className="wg-l">{c.signs.risingCosts}
            </p>
            <h3>{c.signs.whyIsOurCost}
            </h3>
            <p className="wg-a">
              <span>{c.signs.theTwinsAnswer}
              </span>{c.signs.machine3HasUsed}
            </p>
            <p className="wg-r">{c.signs.readsEnergyMeterProduction}
            </p>
            <a className="wg-f" href="#twin">
              <span>{c.signs.answeredBy}
              </span>
              <b>{c.signs.mirror}
              </b>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </article>
          <article className="wg-c" style={{ "--i": "2" }}>
            <div className="wg-t">
              <small className="wg-n">{c.signs.s0304}
              </small>
            </div>
            <p className="wg-l">{c.signs.newOrders}
            </p>
            <h3>{c.signs.canThisLineTake}
            </h3>
            <p className="wg-a">
              <span>{c.signs.theTwinsAnswer}
              </span>{c.signs.yesAtSettingB}
            </p>
            <p className="wg-r">{c.signs.readsHowPastRuns}
            </p>
            <a className="wg-f" href="#twin">
              <span>{c.signs.answeredBy}
              </span>
              <b>{c.signs.test}
              </b>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </article>
          <article className="wg-c" style={{ "--i": "3" }}>
            <div className="wg-t">
              <small className="wg-n">{c.signs.s0404}
              </small>
            </div>
            <p className="wg-l">{c.signs.knowHow}
            </p>
            <h3>{c.signs.whatHappensWhenOur}
            </h3>
            <p className="wg-a">
              <span>{c.signs.theTwinsAnswer}
              </span>{c.signs.theirChecksLiveOn}
            </p>
            <p className="wg-r">{c.signs.readsChecksWrittenDown}
            </p>
            <a className="wg-f" href="#twin">
              <span>{c.signs.answeredBy}
              </span>
              <b>{c.signs.suggest}
              </b>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </article>
        </div>{" "}
        <div className="dst rv">
          <div>
            <b>
              <span data-od="">{c.signs.s30}
              </span>
              <em>{" "}{c.signs.hrs}
              </em>
            </b>
            <span>{c.signs.ofProductionLostTo}
            </span>
          </div>
          <div>
            <b>
              <span data-od="">{c.signs.s520}
              </span>
              <em>{"%"}
              </em>
            </b>
            <span>{c.signs.ofAPlantsCapacity}
            </span>
          </div>
          <div>
            <b>
              <span data-od="">{c.signs.s70}
              </span>
              <em>{"%"}
              </em>
            </b>
            <span>{c.signs.ofCriticalMaintenanceKnow}
            </span>
          </div>
        </div>{" "}
        <p className="src rv">
          <a className="rk-src" href="https://www.l2l.com/blog/2025-report-manufacturing-downtime">{c.signs.sourceL2L2025}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 2.5h5.5V8M9.5 2.5 3 9" />
            </svg>
          </a>{" "}
          <a className="rk-src" href="https://www.deloitte.com/us/en/insights/industry/manufacturing-industrial-products/industry-4-0/using-predictive-technologies-for-asset-maintenance.html">{c.signs.sourceDeloitteInsights}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 2.5h5.5V8M9.5 2.5 3 9" />
            </svg>
          </a>{" "}
          <a className="rk-src" href="https://www.bcg.com/publications/2025/the-maintenance-talent-crunch-in-materials-processing">{c.signs.sourceBCG2025}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 2.5h5.5V8M9.5 2.5 3 9" />
            </svg>
          </a>{" "}
        </p>{" "}
        <p className="dcl rv">
          <span>{c.signs.theDataIsAlready}
          </span>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
