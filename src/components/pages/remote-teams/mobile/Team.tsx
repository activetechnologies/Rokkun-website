/* remote-teams · mobile · section "team". Words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';

const c = content.sections;

export default function Team() {
  return (
    <section className="s wh" id="team" data-ch="Shape your team">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.team.shapeYourTeam}
          </span>
          <h2 className="h2 kt">{c.team.aTeamShapedAround}
          </h2>
          <p className="ld rv">{c.team.pickWhatIsOn}
          </p>
        </div>{" "}
        <div className="rk-ct rv">
          <div className="rk-ct-tr" tabIndex={-1} aria-label={c.team.sampleTeams}>
            <article className="rk-ct-c" data-k="0">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"01"}
                  </b>{" "}{c.team.s04}
                </p>
                <h3>{c.team.addAIToYour}
                </h3>
                <p className="rk-ct-d">{c.team.anAIFeatureCustomers}
                </p>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.team.teamPlan}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <ul className="tmm">
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.offer.aIEngineer}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.agentsAndSearchInside}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithAnswer}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.fullStackEngineer}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.theScreensAndAPIs}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithCode}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.dataEngineer}
                        </b>
                        <em>{c.team.midToSenior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.yourDataReadyFor}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithChecks}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.qAEngineer}
                        </b>
                        <em>{c.team.midToSenior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.releaseChecksForAI}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithTest}
                      </span>
                    </li>
                  </ul>
                  <p className="tmm-k">{c.team.theFirstWeeks}
                  </p>
                  <ol className="tmm-ms">
                    <li>
                      <small>{c.team.day5}
                      </small>
                      <span>{c.team.firstStandupWithYour}
                      </span>
                    </li>
                    <li>
                      <small>{c.team.week2}
                      </small>
                      <span>{c.team.firstPullRequestMerged}
                      </span>
                    </li>
                    <li>
                      <small>{c.team.week6}
                      </small>
                      <span>{c.team.theAIFeatureWith}
                      </span>
                    </li>
                  </ol>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="1">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"02"}
                  </b>{" "}{c.team.s04}
                </p>
                <h3>{c.team.shipTheMVP}
                </h3>
                <p className="rk-ct-d">{c.team.aNewProductTo}
                </p>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.team.teamPlan}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <ul className="tmm">
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.techLead}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.architectureAndTheFirst}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithScaffolding}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.fullStackEngineer}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.webAppAndAPIs}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithCode}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.mobileEngineer}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.iOSAndAndroidIn}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithUI}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.productDesigner}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.flowsUsersGetWithout}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithScreen}
                      </span>
                    </li>
                  </ul>
                  <p className="tmm-k">{c.team.theFirstWeeks}
                  </p>
                  <ol className="tmm-ms">
                    <li>
                      <small>{c.team.day5}
                      </small>
                      <span>{c.team.firstStandupWithYour}
                      </span>
                    </li>
                    <li>
                      <small>{c.team.week3}
                      </small>
                      <span>{c.team.aClickableBuildTo}
                      </span>
                    </li>
                    <li>
                      <small>{c.team.week10}
                      </small>
                      <span>{c.team.theMVPWithIts}
                      </span>
                    </li>
                  </ol>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="2">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"03"}
                  </b>{" "}{c.team.s04}
                </p>
                <h3>{c.team.scaleAfterTheRound}
                </h3>
                <p className="rk-ct-d">{c.team.aBiggerRoadmapThan}
                </p>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.team.teamPlan}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <ul className="tmm">
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.engineeringLead}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.runsTheNewSquads}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithDelivery}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.backEndEngineers}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.platformAPIsAndIntegrations}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithCode2}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.frontEndEngineers}
                        </b>
                        <em>{c.team.midToSenior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.featuresOnYourRoadmap}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithComponents}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.devOpsEngineer}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.releasesAndCloudCost}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithInfrastructure}
                      </span>
                    </li>
                  </ul>
                  <p className="tmm-k">{c.team.theFirstWeeks}
                  </p>
                  <ol className="tmm-ms">
                    <li>
                      <small>{c.team.day5}
                      </small>
                      <span>{c.team.firstSquadInYour}
                      </span>
                    </li>
                    <li>
                      <small>{c.team.week4}
                      </small>
                      <span>{c.team.secondSquadJoins}
                      </span>
                    </li>
                    <li>
                      <small>{c.team.month3}
                      </small>
                      <span>{c.team.bothSquadsShippingEvery}
                      </span>
                    </li>
                  </ol>
                </div>
              </div>
            </article>
            <article className="rk-ct-c" data-k="3">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"04"}
                  </b>{" "}{c.team.s04}
                </p>
                <h3>{c.team.rebuildTheOldPlatform}
                </h3>
                <p className="rk-ct-d">{c.team.anOldPlatformSlowing}
                </p>
              </div>
              <div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.team.teamPlan}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <ul className="tmm">
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.architect}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.theTargetDesignAnd}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithA}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.backEndEngineers}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.modulesMovedPieceBy}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithMigration}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.qAEngineer}
                        </b>
                        <em>{c.team.senior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.oldAndNewBehave}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithComparison}
                      </span>
                    </li>
                    <li className="tmm-r">
                      <p className="tmm-h">
                        <span className="tmm-ic">
                          <svg viewBox="0 0 16 16" aria-hidden="true">
                            <circle cx="8" cy="5.6" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <b>{c.team.devOpsEngineer}
                        </b>
                        <em>{c.team.midToSenior}
                        </em>
                      </p>
                      <span className="tmm-f">{c.team.oldAndNewRunning}
                      </span>
                      <span className="tmm-ai">
                        <i>
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                            <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                          </svg>
                        </i>{c.team.aIHelpsWithInfrastructure}
                      </span>
                    </li>
                  </ul>
                  <p className="tmm-k">{c.team.theFirstWeeks}
                  </p>
                  <ol className="tmm-ms">
                    <li>
                      <small>{c.team.day5}
                      </small>
                      <span>{c.team.firstStandupWithYour}
                      </span>
                    </li>
                    <li>
                      <small>{c.team.week3}
                      </small>
                      <span>{c.team.theOldCodeMapped}
                      </span>
                    </li>
                    <li>
                      <small>{c.team.week8}
                      </small>
                      <span>{c.team.firstModuleLiveOn}
                      </span>
                    </li>
                  </ol>
                </div>
              </div>
            </article>
          </div>
          <div className="rk-ct-ctl">
            <button type="button" className="rk-ct-pv" aria-label={c.team.previous}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 8H3M7 4L3 8l4 4" />
              </svg>
            </button>
            <button type="button" className="rk-ct-nx" aria-label={c.offer.next}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
            <span className="rk-ct-cn">{c.team.s1Of4}
            </span>
          </div>
        </div>{" "}
        <ul className="tmm-who rv">
          <li>
            <small>{c.team.youLead}
            </small>
            <span>{c.team.prioritiesSprintsCodeReviews}
            </span>
          </li>
          <li>
            <small>{c.team.weHandle}
            </small>
            <span>{c.team.hiringPayrollLaptopsSecurity}
            </span>
          </li>
        </ul>{" "}
        <div className="lr rv" style={{ "marginTop": "24px" }}>
          <p className="nx6-k">{c.team.rebuildingAWholePlatform}
          </p>
          <a className="tl" href="/tech-startups/product-and-software-engineering">
            <span>{c.offer.productAndSoftwareEngineering}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
