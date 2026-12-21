/* run-and-scale · single · section "run". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Run() {
  return (
    <section className="sec grey" id="run">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div style={{ "maxWidth": "700px" }}>
            <p className="eb" data-rv="">{c.run.runItTogether}
            </p>
            <h2 className="h2" data-rv="">{c.run.youChooseWhoRuns}
            </h2>
          </div>{" "}
          <p data-rv="">{c.run.mostClientsStartWith}
          </p>
        </div>{" "}
        <div className="rm" id="rm" data-modes={"[[\"r\", \"r\", \"r\", \"r\", \"b\"], [\"y\", \"b\", \"r\", \"r\", \"b\"], [\"y\", \"y\", \"y\", \"y\", \"y\"]]"}>{" "}
          <div className="rm-m" role="tablist" aria-label={c.run.whoRunsIt}>
            <button role="tab" aria-selected="true" data-m="0">
              <span className="n">{"01"}
              </span>
              <span>
                <b>{c.run.weRunIt}
                </b>
                <small>{c.run.managedOperationsWithSLAs}
                </small>
              </span>
            </button>
            <button role="tab" aria-selected="false" data-m="1">
              <span className="n">{"02"}
              </span>
              <span>
                <b>{c.run.together}
                </b>
                <small>{c.run.yourTeamOwnsDaily}
                </small>
              </span>
            </button>
            <button role="tab" aria-selected="false" data-m="2">
              <span className="n">{"03"}
              </span>
              <span>
                <b>{c.run.youRunIt}
                </b>
                <small>{c.run.fullHandoverCodeInfrastructure}
                </small>
              </span>
            </button>
          </div>{" "}
          <div className="rm-card">
            <div className="rm-st">
              <div className="rm-g">{" "}
                <div className="rm-hd" aria-hidden="true">
                  <span />
                  <span>{c.run.yourTeam}
                  </span>
                  <span>{c.run.rokkun}
                  </span>
                </div>{" "}
                <div className="rm-r">
                  <span className="rm-l">{c.run.dailyOperationsAndReview}
                  </span>
                  <span className="rm-c" data-s="y">
                    <i />
                  </span>
                  <span className="rm-c" data-s="r">
                    <i />
                  </span>
                </div>
                <div className="rm-r">
                  <span className="rm-l">{c.run.incidentsAndOnCall}
                  </span>
                  <span className="rm-c" data-s="y">
                    <i />
                  </span>
                  <span className="rm-c" data-s="r">
                    <i />
                  </span>
                </div>
                <div className="rm-r">
                  <span className="rm-l">{c.run.releasesAndImprovement}
                  </span>
                  <span className="rm-c" data-s="y">
                    <i />
                  </span>
                  <span className="rm-c" data-s="r">
                    <i />
                  </span>
                </div>
                <div className="rm-r">
                  <span className="rm-l">{c.run.infrastructureAndSecurityPatches}
                  </span>
                  <span className="rm-c" data-s="y">
                    <i />
                  </span>
                  <span className="rm-c" data-s="r">
                    <i />
                  </span>
                </div>
                <div className="rm-r">
                  <span className="rm-l">{c.run.costAndQualityReviews}
                  </span>
                  <span className="rm-c" data-s="y">
                    <i />
                  </span>
                  <span className="rm-c" data-s="r">
                    <i />
                  </span>
                </div>{" "}
              </div>{" "}
            </div>
            <p className="rm-k">
              <span>
                <i className="y" />{c.run.yourTeam}
              </span>
              <span>
                <i />{c.run.rokkun}
              </span>
              <span>{c.gap.illustration}
              </span>
            </p>
          </div>
        </div>{" "}
        <div className="dc-a" data-rv="">
          <p>{c.run.whicheverYouChooseYou}
          </p>
          <a href="#contact" className="btn">
            <span className="btn-lb">{c.top.discussYourAIInitiative}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>
        </div>{" "}
        <div className="notes n3" data-rv="">{" "}
          <div>
            <h4>{c.top.whatYouOwn}
            </h4>
            <ul className="own3">
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.run.theCodeAndInfrastructure}
              </li>
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.run.everyTraceAndLog}
              </li>
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.run.testSetsBuiltFrom}
              </li>
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.run.modelsTrainedOnYour}
              </li>
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.run.runbooksAndDashboards}
              </li>
              <li>
                <span className="okc">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </span>{c.run.theRegistryAndPolicies}
              </li>
            </ul>
          </div>{" "}
          <div>
            <h4>{c.run.whatWeNeedFrom}
            </h4>
            <p>{c.run.anOwnerForEach}
            </p>
          </div>{" "}
          <div>
            <h4>{c.run.whereToStartInstead}
            </h4>
            <p>{c.run.noPilotHasProved}{" "}
              <a className="ul" href="#top" style={{ "color": "var(--acc)" }}>{c.portfolio.putAIToWork}
              </a>{c.run.noUseCaseOr}{" "}
              <a className="ul" href="#top" style={{ "color": "var(--acc)" }}>{c.portfolio.aIStrategy}
              </a>{"."}
            </p>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
