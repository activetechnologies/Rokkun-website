/* run-and-scale · mobile · section "run". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Run() {
  return (
    <section className="s gy" id="run" data-ch="Run it together">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.run.runItTogether}
          </span>
          <h2 className="h2 kt">{c.run.youChooseWhoRuns}
          </h2>
          <p className="ld rv">{c.run.yourPeopleAlwaysMake}
          </p>
        </div>{" "}
        <div className="sh4 rv" id="sh4" data-unique="" data-d={"[\"We run the AI systems day to day, with SLAs per use case and round-the-clock cover if needed.\", \"Your team monitors the systems and supports their users. We handle incidents, releases and improvement.\", \"Full handover: code, infrastructure as code, runbooks, test sets and training. We stay on call if you want us.\"]"}>{" "}
          <div className="sh4-k" aria-hidden="true">
            <i className="sh4-tr" aria-hidden="true">
              <i />
            </i>
            <i className="sh4-kn" aria-hidden="true" />
            <span className="sh4-st">
              <span>{c.run.weRunIt}
              </span>
            </span>
            <span className="sh4-st">
              <span>{c.run.together}
              </span>
            </span>
            <span className="sh4-st">
              <span>{c.run.youRunIt}
              </span>
            </span>
          </div>{" "}
          <p className="sh4-d" id="sh4d" aria-live="polite" />{" "}
          <div className="sh4-s">{" "}
            <div className="sh4-r" data-s="y">
              <p>
                <b>{c.run.yourTeam}
                </b>
                <span />
              </p>
              <ul />
            </div>{" "}
            <div className="sh4-r" data-s="b">
              <p>
                <b>{c.run.shared}
                </b>
                <span />
              </p>
              <ul />
            </div>{" "}
            <div className="sh4-r" data-s="r">
              <p>
                <b>{c.run.rokkun}
                </b>
                <span />
              </p>
              <ul>
                <li className="sh4-t" data-j="0">{c.run.approvalsAndReviews}
                </li>
                <li className="sh4-t" data-j="1">{c.run.monitoringAndSupport}
                </li>
                <li className="sh4-t" data-j="2">{c.run.incidentsAndFixes}
                </li>
                <li className="sh4-t" data-j="3">{c.run.releasesAndImprovement}
                </li>
                <li className="sh4-t" data-j="4">{c.run.infrastructureAndPatches}
                </li>
                <li className="sh4-t" data-j="5">{c.run.costAndQualityReviews}
                </li>
              </ul>
            </div>{" "}
          </div>{" "}
          <p className="sh4-f">
            <em>{c.gap.illustration}
            </em>
          </p>{" "}
        </div>{" "}
        <div className="yo4 rv">
          <h3>{c.top.whatYouOwn}
          </h3>
          <p>{c.run.whicheverWayYouRun}
          </p>
          <ul>
            <li>
              <small>{"01"}
              </small>
              <span>{c.run.theCodeAndInfrastructure}
              </span>
            </li>
            <li>
              <small>{"02"}
              </small>
              <span>{c.run.everyTraceAndLog}
              </span>
            </li>
            <li>
              <small>{"03"}
              </small>
              <span>{c.run.testSetsBuiltFrom}
              </span>
            </li>
            <li>
              <small>{"04"}
              </small>
              <span>{c.run.modelsTrainedOnYour}
              </span>
            </li>
            <li>
              <small>{"05"}
              </small>
              <span>{c.run.runbooksAndDashboards}
              </span>
            </li>
            <li>
              <small>{"06"}
              </small>
              <span>{c.run.theRegistryAndPolicies}
              </span>
            </li>
          </ul>
        </div>{" "}
        <p className="nt4 rv">
          <b>{c.run.eachNewTeamStarts}
          </b>{" "}{c.run.itJoinsTheRegistry}
        </p>{" "}
        <div className="nd4 rv">{" "}
          <div>
            <h3>{c.run.whatWeNeedFrom}
            </h3>
            <p>{c.run.anOwnerForEach}
            </p>
          </div>{" "}
          <div>
            <h3>{c.run.whereToStartInstead}
            </h3>
            <p>{c.run.noPilotHasProved}{" "}
              <a className="rk-il" href="/ai-transformation/put-ai-to-work">{c.layer.putAIToWork}
              </a>{c.run.noUseCaseOr}{" "}
              <a className="rk-il" href="/ai-transformation/ai-strategy">{c.portfolio.aIStrategy}
              </a>{"."}
            </p>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
