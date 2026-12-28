/* digital-twin-physical-assets · mobile · section "signs". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import Asks from '../sections/Asks';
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
        <Asks v="m" />{" "}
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
