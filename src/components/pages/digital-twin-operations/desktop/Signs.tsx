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
            <small>{"01"}
            </small>
            <h3>{c.signs.delaysHideBetweenTeams}
            </h3>
            <p className="mt">{c.signs.eachTeamsReportLooks}
            </p>
          </div>
          <div className="qc">
            <small>{"02"}
            </small>
            <h3>{c.signs.changesAreTriedOn}
            </h3>
            <p className="mt">{c.signs.aNewRuleOr}
            </p>
          </div>
          <div className="qc">
            <small>{"03"}
            </small>
            <h3>{c.signs.problemsAreSeenAfter}
            </h3>
            <p className="mt">{c.signs.plansRunOnLast}
            </p>
          </div>
          <div className="qc">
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
