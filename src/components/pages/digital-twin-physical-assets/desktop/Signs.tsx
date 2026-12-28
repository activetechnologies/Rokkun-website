/* digital-twin-physical-assets · desktop · section "signs". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import Asks from '../sections/Asks';
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Signs() {
  return (
    <section className="sec" id="signs">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.signs.whyATwin}
            </p>
            <h2 className="h2" data-rv="">{c.signs.yourMachinesHoldAnswers}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.signs.everyPLCMeterAnd}
          </p>
        </div>{" "}
        <Asks v="d" />{" "}
        <div className="rk-stats dts" data-rv="">
          <div className="rk-cell">
            <b>
              <span data-dtc="30">{c.signs.s30}
              </span>{" "}{c.signs.hrs}
            </b>
            <span>{c.signs.ofProductionLostTo}
            </span>
          </div>
          <div className="rk-cell">
            <b>
              <span data-dtc="5–20">{c.signs.s520}
              </span>{"%"}
            </b>
            <span>{c.signs.ofAPlantsCapacity}
            </span>
          </div>
          <div className="rk-cell">
            <b>
              <span data-dtc="70">{c.signs.s70}
              </span>{"%"}
            </b>
            <span>{c.signs.ofCriticalMaintenanceKnow}
            </span>
          </div>
        </div>{" "}
        <p className="dt-src" data-rv="">{c.signs.sources}{" "}
          <a href="https://www.l2l.com/blog/2025-report-manufacturing-downtime">{c.signs.l2L2025}
          </a>{","}{" "}
          <a href="https://www.deloitte.com/us/en/insights/industry/manufacturing-industrial-products/industry-4-0/using-predictive-technologies-for-asset-maintenance.html">{c.signs.deloitteInsights}
          </a>{","}{" "}
          <a href="https://www.bcg.com/publications/2025/the-maintenance-talent-crunch-in-materials-processing">{c.signs.bCG2025}
          </a>
        </p>{" "}
        <p className="rk-call dt-call" data-call="">{c.signs.theDataIsAlready}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
