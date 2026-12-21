/* remote-teams · desktop · section "team". Words live in src/content/pages/remote-teams.ts. */
import { content } from '@/content/pages/remote-teams';

const c = content.sections;

export default function Team() {
  return (
    <section className="sec" id="team">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.team.shapeYourTeam}
            </p>
            <h2 className="h2" data-rv="">{c.team.aTeamShapedAround}
            </h2>
          </div>{" "}
          <p data-rv="">{c.team.pickWhatIsOn}
          </p>
        </div>{" "}
        <div className="tmx" id="tmx" data-tm={"[{\"n\": \"Add AI to your product\", \"q\": \"An AI feature customers are asking for?\", \"r\": [[\"AI engineer\", \"Senior\", \"Agents and search inside your product\", \"Answer scoring on real questions\"], [\"Full-stack engineer\", \"Senior\", \"The screens and APIs around the AI\", \"Code and tests from the ticket\"], [\"Data engineer\", \"Mid to senior\", \"Your data, ready for the model\", \"Checks that flag broken records\"], [\"QA engineer\", \"Mid to senior\", \"Release checks for AI answers\", \"Test cases from each change\"]], \"m\": [[\"Day 5\", \"First standup with your team\"], [\"Week 2\", \"First pull request merged\"], [\"Week 6\", \"The AI feature with your first users\"]]}, {\"n\": \"Ship the MVP\", \"q\": \"A new product to put in front of users?\", \"r\": [[\"Tech lead\", \"Senior\", \"Architecture and the first release\", \"Scaffolding and docs\"], [\"Full-stack engineer\", \"Senior\", \"Web app and APIs\", \"Code and tests from the ticket\"], [\"Mobile engineer\", \"Senior\", \"iOS and Android in one codebase\", \"UI tests across devices\"], [\"Product designer\", \"Senior\", \"Flows users get without help\", \"Screen drafts and variants\"]], \"m\": [[\"Day 5\", \"First standup with your team\"], [\"Week 3\", \"A clickable build to test with users\"], [\"Week 10\", \"The MVP with its first users\"]]}, {\"n\": \"Scale after the round\", \"q\": \"A bigger roadmap than your team can carry?\", \"r\": [[\"Engineering lead\", \"Senior\", \"Runs the new squads with your CTO\", \"Delivery signals across teams\"], [\"Back-end engineers\", \"Senior\", \"Platform, APIs and integrations\", \"Code and reviews\"], [\"Front-end engineers\", \"Mid to senior\", \"Features on your roadmap\", \"Components and tests\"], [\"DevOps engineer\", \"Senior\", \"Releases and cloud cost\", \"Infrastructure code\"]], \"m\": [[\"Day 5\", \"First squad in your standup\"], [\"Week 4\", \"Second squad joins\"], [\"Month 3\", \"Both squads shipping every sprint\"]]}, {\"n\": \"Rebuild the old platform\", \"q\": \"An old platform slowing every release?\", \"r\": [[\"Architect\", \"Senior\", \"The target design and the migration plan\", \"A map of the old code\"], [\"Back-end engineers\", \"Senior\", \"Modules moved piece by piece\", \"Migration drafts\"], [\"QA engineer\", \"Senior\", \"Old and new behave the same\", \"Comparison tests\"], [\"DevOps engineer\", \"Mid to senior\", \"Old and new running side by side\", \"Infrastructure code\"]], \"m\": [[\"Day 5\", \"First standup with your team\"], [\"Week 3\", \"The old code mapped\"], [\"Week 8\", \"First module live on the new stack\"]]}]"} data-rv="">
          <div className="tmx-cd">{" "}
            <div className="tmx-tabs" role="tablist" aria-label={c.team.whatIsOnYour}>
              <button type="button" role="tab" className="tmx-t on" id="tmt0" aria-selected="true" tabIndex={0} aria-controls="tmp" data-k="0">
                <small>{"01"}
                </small>
                <b>{c.team.addAIToYour}
                </b>
              </button>
              <button type="button" role="tab" className="tmx-t" id="tmt1" aria-selected="false" tabIndex={-1} aria-controls="tmp" data-k="1">
                <small>{"02"}
                </small>
                <b>{c.team.shipTheMVP}
                </b>
              </button>
              <button type="button" role="tab" className="tmx-t" id="tmt2" aria-selected="false" tabIndex={-1} aria-controls="tmp" data-k="2">
                <small>{"03"}
                </small>
                <b>{c.team.scaleAfterTheRound}
                </b>
              </button>
              <button type="button" role="tab" className="tmx-t" id="tmt3" aria-selected="false" tabIndex={-1} aria-controls="tmp" data-k="3">
                <small>{"04"}
                </small>
                <b>{c.team.rebuildTheOldPlatform}
                </b>
              </button>
            </div>{" "}
            <div className="tmx-p" id="tmp" role="tabpanel" aria-labelledby="tmt0" aria-live="polite">
              <div className="tmx-hd">
                <p className="tmx-q" id="tmQ">{c.team.anAIFeatureCustomers}
                </p>
                <span className="tmx-smp">{c.team.sampleTeam}
                </span>
              </div>
              <div className="tmx-bd">
                <ul className="tmx-ro">
                  <li className="tmx-th" aria-hidden="true">
                    <span>{c.team.role}
                    </span>
                    <span>{c.team.focus}
                    </span>
                    <span>{c.team.aIHelpsWith}
                    </span>
                  </li>
                  <li className="tmx-r" style={{ "--j": "0" }}>
                    <div className="tmx-c1">
                      <span className="tmx-ic">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <circle cx="8" cy="5.6" r="2.6" />
                          <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                        </svg>
                      </span>
                      <p>
                        <b className="tmx-rn">{c.offer.aIEngineer}
                        </b>
                        <small className="tmx-sn">{c.team.senior}
                        </small>
                      </p>
                    </div>
                    <p className="tmx-fc">{c.team.agentsAndSearchInside}
                    </p>
                    <p className="tmx-ai">
                      <i>
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                          <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                        </svg>
                      </i>
                      <span>{c.team.answerScoringOnReal}
                      </span>
                    </p>
                  </li>
                  <li className="tmx-r" style={{ "--j": "1" }}>
                    <div className="tmx-c1">
                      <span className="tmx-ic">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <circle cx="8" cy="5.6" r="2.6" />
                          <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                        </svg>
                      </span>
                      <p>
                        <b className="tmx-rn">{c.team.fullStackEngineer}
                        </b>
                        <small className="tmx-sn">{c.team.senior}
                        </small>
                      </p>
                    </div>
                    <p className="tmx-fc">{c.team.theScreensAndAPIs}
                    </p>
                    <p className="tmx-ai">
                      <i>
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                          <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                        </svg>
                      </i>
                      <span>{c.team.codeAndTestsFrom}
                      </span>
                    </p>
                  </li>
                  <li className="tmx-r" style={{ "--j": "2" }}>
                    <div className="tmx-c1">
                      <span className="tmx-ic">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <circle cx="8" cy="5.6" r="2.6" />
                          <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                        </svg>
                      </span>
                      <p>
                        <b className="tmx-rn">{c.team.dataEngineer}
                        </b>
                        <small className="tmx-sn">{c.team.midToSenior}
                        </small>
                      </p>
                    </div>
                    <p className="tmx-fc">{c.team.yourDataReadyFor}
                    </p>
                    <p className="tmx-ai">
                      <i>
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                          <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                        </svg>
                      </i>
                      <span>{c.team.checksThatFlagBroken}
                      </span>
                    </p>
                  </li>
                  <li className="tmx-r" style={{ "--j": "3" }}>
                    <div className="tmx-c1">
                      <span className="tmx-ic">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <circle cx="8" cy="5.6" r="2.6" />
                          <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                        </svg>
                      </span>
                      <p>
                        <b className="tmx-rn">{c.team.qAEngineer}
                        </b>
                        <small className="tmx-sn">{c.team.midToSenior}
                        </small>
                      </p>
                    </div>
                    <p className="tmx-fc">{c.team.releaseChecksForAI}
                    </p>
                    <p className="tmx-ai">
                      <i>
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                          <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                        </svg>
                      </i>
                      <span>{c.team.testCasesFromEach}
                      </span>
                    </p>
                  </li>
                </ul>
                <div className="tmx-sd">
                  <p className="tmx-k">{c.team.theFirstWeeks}
                  </p>
                  <ol className="tmx-ms">
                    <li style={{ "--j": "0" }}>
                      <small className="tmx-w">{c.team.day5}
                      </small>
                      <span className="tmx-m">{c.team.firstStandupWithYour}
                      </span>
                    </li>
                    <li style={{ "--j": "1" }}>
                      <small className="tmx-w">{c.team.week2}
                      </small>
                      <span className="tmx-m">{c.team.firstPullRequestMerged}
                      </span>
                    </li>
                    <li style={{ "--j": "2" }}>
                      <small className="tmx-w">{c.team.week6}
                      </small>
                      <span className="tmx-m">{c.team.theAIFeatureWith}
                      </span>
                    </li>
                  </ol>
                </div>
              </div>
              <div className="tmx-wh">
                <p>
                  <small>{c.team.youLead}
                  </small>
                  <span>{c.team.prioritiesSprintsCodeReviews}
                  </span>
                </p>
                <p>
                  <small>{c.team.weHandle}
                  </small>
                  <span>{c.team.hiringPayrollLaptopsSecurity}
                  </span>
                </p>
              </div>
            </div>{" "}
          </div>
        </div>{" "}
        <div className="qfoot tmx-f" data-rv="">
          <p>{c.team.rebuildingAWholePlatform}
          </p>
          <a href="/tech-startups/product-and-software-engineering" className="lk">
            <span>{c.offer.productAndSoftwareEngineering}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
