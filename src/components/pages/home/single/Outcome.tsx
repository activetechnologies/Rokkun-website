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
      <link rel="stylesheet" href={asset("css/pages/home/outcome-text.css")} />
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
                  <SvgGraphicbf097ef2 />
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
                  <SvgGraphic4f7dfbba />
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
                  <SvgGraphic87bcb0d4 />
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
