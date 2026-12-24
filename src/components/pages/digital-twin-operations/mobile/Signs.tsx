/* digital-twin-operations · mobile · section "signs". Words live in src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';

const c = content.sections;

export default function Signs() {
  return (
    <section className="s wh" id="signs" data-ch="Why you need one">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.signs.whyYouNeedOne}
          </span>
          <h2 className="h2 kt">{c.signs.decisionsGetMadeWithout}
          </h2>
          <p className="ld rv st-lead">{c.signs.eachTeamSeesIts}
          </p>
        </div>{" "}
        <ol className="msg rv">
          <li>
            <small>{"01"}
            </small>
            <b>{c.signs.delaysHideBetweenTeams}
            </b>
            <p>{c.signs.eachTeamsReportLooks}
            </p>
          </li>
          <li>
            <small>{"02"}
            </small>
            <b>{c.signs.changesAreTriedOn}
            </b>
            <p>{c.signs.aNewRuleOr}
            </p>
          </li>
          <li>
            <small>{"03"}
            </small>
            <b>{c.signs.problemsAreSeenAfter}
            </b>
            <p>{c.signs.plansRunOnLast}
            </p>
          </li>
          <li>
            <small>{"04"}
            </small>
            <b>{c.signs.nobodyAgreesOnThe}
            </b>
            <p>{c.signs.eachTeamHasIts}
            </p>
          </li>
        </ol>{" "}
        <div className="dst rv">
          <div>
            <b>
              <span data-od="">{c.signs.s38}
              </span>
              <em>{" "}{c.signs.days}
              </em>
            </b>
            <span>{c.signs.medianTimeToComplete}
            </span>
          </div>
          <div>
            <b>
              <span data-od="">{c.signs.s37}
              </span>
              <em>{"%"}
              </em>
            </b>
            <span>{c.signs.ofManagersSayTheir}
            </span>
          </div>
          <div>
            <b>
              <span data-od="">{c.signs.s90}
              </span>
              <em>{"%"}
              </em>
            </b>
            <span>{c.signs.fasterDecisionsAtBest}
            </span>
          </div>
        </div>{" "}
        <p className="src rv">
          <a className="rk-src" href="https://www.apqc.org/what-we-do/benchmarking/open-standards-benchmarking/measures/cycle-time-days-perform-order-cash-o2c">{c.signs.sourceAPQC}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4.5 3H9v4.5M9 3 3.5 8.5" />
            </svg>
          </a>{" "}
          <a className="rk-src" href="https://www.mckinsey.com/capabilities/people-and-organizational-performance/our-insights/decision-making-in-the-age-of-urgency">{c.signs.sourceMcKinsey2019}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4.5 3H9v4.5M9 3 3.5 8.5" />
            </svg>
          </a>{" "}
          <a className="rk-src" href="https://www.mckinsey.com/featured-insights/mckinsey-explainers/what-is-digital-twin-technology">{c.signs.sourceMcKinsey}
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4.5 3H9v4.5M9 3 3.5 8.5" />
            </svg>
          </a>{" "}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
