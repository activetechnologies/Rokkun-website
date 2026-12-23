/* home · single · section "outcome". Words live in src/content/pages/home.ts. */
import { content } from '@/content/pages/home';
import { asset } from '@/lib/assets';
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';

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
          <p className="rk-lead pl-sub">{c.outcome.forAnEnterpriseThats}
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
        </div>
<OpenRows className="pl-rows">
<OpenRow group="outcome" n="01" title={c.outcome.builtToTheHighest} open>
<p>{c.outcome.trustedByBayArea}</p>
<p className="pl-rk">{c.outcome.whatItMeansFor}</p>
<p>{c.outcome.bayAreaFoundersExpect}</p>
</OpenRow>
<OpenRow group="outcome" n="02" title={c.outcome.returnYouCanMeasure}>
<p>{c.outcome.successMeasuresAgreedUp}</p>
<p className="pl-rk">{c.outcome.whatItMeansFor}</p>
<p>{c.outcome.weAgreeTheNumber}</p>
</OpenRow>
<OpenRow group="outcome" n="03" title={c.outcome.partnersForTheLong}>
<p>{c.outcome.s37MonthAverageEngagement}</p>
<p className="pl-rk">{c.outcome.whatItMeansFor}</p>
<p>{c.outcome.clientsStayWithUs}</p>
</OpenRow>
</OpenRows>{" "}
      </div>
    </section>
  );
}
