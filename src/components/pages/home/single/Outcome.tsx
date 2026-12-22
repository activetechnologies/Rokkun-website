/* home · single · section "outcome". Words live in src/content/pages/home.ts. */
import { content } from '@/content/pages/home';
import { asset } from '@/lib/assets';
import SvgGraphicbf097ef2 from '@/components/graphics/SvgGraphicbf097ef2';
import SvgGraphic4f7dfbba from '@/components/graphics/SvgGraphic4f7dfbba';
import SvgGraphic87bcb0d4 from '@/components/graphics/SvgGraphic87bcb0d4';

const c = content.sections;

export default function Outcome() {
  return (
    <section id="outcome" className="pl">
      <link rel="stylesheet" href={asset("css/pages/home/outcome-samples.css")} />
      <div className="wrap">{" "}
        <div className="pl-head">
          <div>
            <div className="eyebrow">{c.outcome.outcomes}
            </div>
            <h2 className="pl-h1">{c.outcome.resultsThatShowUp}
            </h2>
          </div>{" "}
          <p className="pl-sub">{c.outcome.forAnEnterpriseThats}
          </p>
        </div>{" "}
        <div className="pl-grid">
          <button type="button" className="pl-cell" aria-expanded="false">
            <span className="pl-in">{" "}
              <span className="pl-face pl-front">
                <span className="pl-top">
                  <span className="pl-n">{"01"}
                  </span>
                  <span className="pl-flip" aria-hidden="true">{"↻"}
                  </span>
                </span>
                <span className="pl-art">
                  <span className="ocs" aria-hidden="true">
                    <span className="ocs-h ocs-e">{c.outcome.sampleStandard}</span>
                    <span className="ocs-b on ocs-w"><em>{c.outcome.sampleStartup}</em><i /></span>
                    <span className="ocs-b on ocs-w"><em>{c.outcome.sampleEnterprise}</em><i /></span>
                  </span>
                  <span className="oc-ph"><SvgGraphicbf097ef2 /></span>
                </span>
                <span className="pl-h">{c.outcome.builtToTheHighest}
                </span>
                <span className="pl-s">{c.outcome.trustedByBayArea}
                </span>
              </span>{" "}
              <span className="pl-face pl-back">
                <span className="pl-top">
                  <span className="pl-n">{"01"}
                  </span>
                  <span className="pl-flip" aria-hidden="true">{"↺"}
                  </span>
                </span>
                <span className="pl-k">{c.outcome.whatItMeansFor}
                </span>
                <span className="pl-b">{c.outcome.bayAreaFoundersExpect}
                </span>
                <span className="pl-h pl-h2">{c.outcome.builtToTheHighest}
                </span>
              </span>{" "}
            </span>
          </button>
          <button type="button" className="pl-cell" aria-expanded="false">
            <span className="pl-in">{" "}
              <span className="pl-face pl-front">
                <span className="pl-top">
                  <span className="pl-n">{"02"}
                  </span>
                  <span className="pl-flip" aria-hidden="true">{"↻"}
                  </span>
                </span>
                <span className="pl-art">
                  <span className="ocs" aria-hidden="true">
                    <span className="ocs-h">{c.outcome.sampleMetric}<em>{c.outcome.sampleTag}</em></span>
                    <span className="ocs-b"><em>{c.outcome.sampleBefore}</em><i /></span>
                    <span className="ocs-b on"><em>{c.outcome.sampleAfter}</em><i /></span>
                  </span>
                  <span className="oc-ph"><SvgGraphic4f7dfbba /></span>
                </span>
                <span className="pl-h">{c.outcome.returnYouCanMeasure}
                </span>
                <span className="pl-s">{c.outcome.successMeasuresAgreedUp}
                </span>
              </span>{" "}
              <span className="pl-face pl-back">
                <span className="pl-top">
                  <span className="pl-n">{"02"}
                  </span>
                  <span className="pl-flip" aria-hidden="true">{"↺"}
                  </span>
                </span>
                <span className="pl-k">{c.outcome.whatItMeansFor}
                </span>
                <span className="pl-b">{c.outcome.weAgreeTheNumber}
                </span>
                <span className="pl-h pl-h2">{c.outcome.returnYouCanMeasure}
                </span>
              </span>{" "}
            </span>
          </button>
          <button type="button" className="pl-cell" aria-expanded="false">
            <span className="pl-in">{" "}
              <span className="pl-face pl-front">
                <span className="pl-top">
                  <span className="pl-n">{"03"}
                  </span>
                  <span className="pl-flip" aria-hidden="true">{"↻"}
                  </span>
                </span>
                <span className="pl-art">
                  <span className="ocs" aria-hidden="true">
                    <span className="ocs-h"><em>{c.outcome.sampleEngagement}</em>{c.outcome.sampleMonths}</span>
                    <span className="ocs-m">{Array.from({ length: 37 }, (_, m) => <i key={m} />)}</span>
                    <span className="ocs-h ocs-g"><em>{c.outcome.sampleRating}</em>{c.outcome.sampleScore}</span>
                    <span className="ocs-s"><i /></span>
                  </span>
                  <span className="oc-ph"><SvgGraphic87bcb0d4 /></span>
                </span>
                <span className="pl-h">{c.outcome.partnersForTheLong}
                </span>
                <span className="pl-s">{c.outcome.s37MonthAverageEngagement}
                </span>
              </span>{" "}
              <span className="pl-face pl-back">
                <span className="pl-top">
                  <span className="pl-n">{"03"}
                  </span>
                  <span className="pl-flip" aria-hidden="true">{"↺"}
                  </span>
                </span>
                <span className="pl-k">{c.outcome.whatItMeansFor}
                </span>
                <span className="pl-b">{c.outcome.clientsStayWithUs}
                </span>
                <span className="pl-h pl-h2">{c.outcome.partnersForTheLong}
                </span>
              </span>{" "}
            </span>
          </button>
        </div>{" "}
      </div>
    </section>
  );
}
