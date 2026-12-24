/* digital-twin-operations · desktop · section "signs". Words live in src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';

const c = content.sections;

export default function Signs() {
  return (
    <section className="sec" id="signs">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.signs.whyYouNeedOne}
            </p>
            <h2 className="h2" data-rv="">{c.signs.decisionsGetMadeWithout}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.signs.eachTeamSeesIts}
          </p>
        </div>{" "}
        <div className="mg4" data-stagger="">
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <circle cx="22" cy="23" r="14" className="f" />
                <circle cx="22" cy="23" r="10" className="k" />
                <path d="M22 16v7l5 3M19 6h6M22 6v3" />
              </svg>
            </span>
            <small>{"01"}
            </small>
            <h3>{c.signs.delaysHideBetweenTeams}
            </h3>
            <p className="mt">{c.signs.eachTeamsReportLooks}
            </p>
          </div>
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <rect x="8" y="7" width="28" height="30" rx="3" className="f" />
                <path d="M8 15h28M8 23h28M8 31h28M18 7v30" />
                <rect x="18" y="15" width="18" height="8" className="k" />
              </svg>
            </span>
            <small>{"02"}
            </small>
            <h3>{c.signs.changesAreTriedOn}
            </h3>
            <p className="mt">{c.signs.aNewRuleOr}
            </p>
          </div>
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <path d="M22 7 38 35H6Z" className="k" />
                <path d="M22 17v9M22 30v.5" />
              </svg>
            </span>
            <small>{"03"}
            </small>
            <h3>{c.signs.problemsAreSeenAfter}
            </h3>
            <p className="mt">{c.signs.plansRunOnLast}
            </p>
          </div>
          <div className="qc">
            <span className="qi" aria-hidden="true">
              <svg viewBox="0 0 44 44">
                <path d="M22 6 36 14v16L22 38 8 30V14Z" className="f" />
                <path d="M8 14l14 8 14-8M22 22v16" />
                <path d="M22 6 36 14 22 22 8 14Z" className="k" />
              </svg>
            </span>
            <small>{"04"}
            </small>
            <h3>{c.signs.nobodyAgreesOnThe}
            </h3>
            <p className="mt">{c.signs.eachTeamHasIts}
            </p>
          </div>
        </div>{" "}
        <div className="rk-stats dts" data-rv="">
          <div className="rk-cell">
            <b>
              <span data-dtc="38">{c.signs.s38}
              </span>{" "}{c.signs.days}
            </b>
            <span>{c.signs.medianTimeToComplete}
            </span>
          </div>
          <div className="rk-cell">
            <b>
              <span data-dtc="37">{c.signs.s37}
              </span>{"%"}
            </b>
            <span>{c.signs.ofManagersSayTheir}
            </span>
          </div>
          <div className="rk-cell">
            <b>
              <span data-dtc="90">{c.signs.s90}
              </span>{"%"}
            </b>
            <span>{c.signs.fasterDecisionsAtBest}
            </span>
          </div>
        </div>{" "}
        <p className="dt-src" data-rv="">{c.signs.sources}{" "}
          <a href="https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/cycle-time-days-perform-order-cash-o2c">{c.signs.aPQC}
          </a>{","}{" "}
          <a href="https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/decision-making-in-the-age-of-urgency">{c.signs.mcKinsey2019}
          </a>{","}{" "}
          <a href="https://www.mckinsey.com/featured-insights/mckinsey-explainers/what-is-digital-twin-technology">{c.signs.mcKinsey}
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
