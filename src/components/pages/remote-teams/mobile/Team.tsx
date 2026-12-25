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
          <p className="ld rv st-lead">{c.team.pickWhatIsOn}
          </p>
        </div>{" "}
        <div className="tmx rv" id="tmx" data-tm={"[{\"n\": \"Add AI to your product\", \"q\": \"An AI feature customers are asking for?\", \"r\": [[\"AI engineer\", \"Senior\", \"Agents and search inside your product\", \"Answer scoring on real questions\"], [\"Full-stack engineer\", \"Senior\", \"The screens and APIs around the AI\", \"Code and tests from the ticket\"], [\"Data engineer\", \"Mid to senior\", \"Your data, ready for the model\", \"Checks that flag broken records\"], [\"QA engineer\", \"Mid to senior\", \"Release checks for AI answers\", \"Test cases from each change\"]], \"m\": [[\"Day 5\", \"First standup with your team\"], [\"Week 2\", \"First pull request merged\"], [\"Week 6\", \"The AI feature with your first users\"]]}, {\"n\": \"Ship the MVP\", \"q\": \"A new product to put in front of users?\", \"r\": [[\"Tech lead\", \"Senior\", \"Architecture and the first release\", \"Scaffolding and docs\"], [\"Full-stack engineer\", \"Senior\", \"Web app and APIs\", \"Code and tests from the ticket\"], [\"Mobile engineer\", \"Senior\", \"iOS and Android in one codebase\", \"UI tests across devices\"], [\"Product designer\", \"Senior\", \"Flows users get without help\", \"Screen drafts and variants\"]], \"m\": [[\"Day 5\", \"First standup with your team\"], [\"Week 3\", \"A clickable build to test with users\"], [\"Week 10\", \"The MVP with its first users\"]]}, {\"n\": \"Scale after the round\", \"q\": \"A bigger roadmap than your team can carry?\", \"r\": [[\"Engineering lead\", \"Senior\", \"Runs the new squads with your CTO\", \"Delivery signals across teams\"], [\"Back-end engineers\", \"Senior\", \"Platform, APIs and integrations\", \"Code and reviews\"], [\"Front-end engineers\", \"Mid to senior\", \"Features on your roadmap\", \"Components and tests\"], [\"DevOps engineer\", \"Senior\", \"Releases and cloud cost\", \"Infrastructure code\"]], \"m\": [[\"Day 5\", \"First squad in your standup\"], [\"Week 4\", \"Second squad joins\"], [\"Month 3\", \"Both squads shipping every sprint\"]]}, {\"n\": \"Rebuild the old platform\", \"q\": \"An old platform slowing every release?\", \"r\": [[\"Architect\", \"Senior\", \"The target design and the migration plan\", \"A map of the old code\"], [\"Back-end engineers\", \"Senior\", \"Modules moved piece by piece\", \"Migration drafts\"], [\"QA engineer\", \"Senior\", \"Old and new behave the same\", \"Comparison tests\"], [\"DevOps engineer\", \"Mid to senior\", \"Old and new running side by side\", \"Infrastructure code\"]], \"m\": [[\"Day 5\", \"First standup with your team\"], [\"Week 3\", \"The old code mapped\"], [\"Week 8\", \"First module live on the new stack\"]]}]"}>
          <div className="tmx-seg st-sw" role="tablist" aria-label={c.team.whatIsOnYour}>
            <button type="button" role="tab" className="tmx-t on" id="tmt0" aria-selected="true" tabIndex={0} aria-controls="tmp" data-k="0">{c.team.addAIToYour}
            </button>
            <button type="button" role="tab" className="tmx-t" id="tmt1" aria-selected="false" tabIndex={-1} aria-controls="tmp" data-k="1">{c.team.shipTheMVP}
            </button>
            <button type="button" role="tab" className="tmx-t" id="tmt2" aria-selected="false" tabIndex={-1} aria-controls="tmp" data-k="2">{c.team.scaleAfterTheRound}
            </button>
            <button type="button" role="tab" className="tmx-t" id="tmt3" aria-selected="false" tabIndex={-1} aria-controls="tmp" data-k="3">{c.team.rebuildTheOldPlatform}
            </button>
          </div>
          <div className="tmx-map" id="tmp" role="tabpanel" aria-labelledby="tmt0" aria-live="polite">
            <div className="tmx-goal">
              <p className="tmx-gk">{c.team.roadmapGoal}
                <span className="tmx-smp">{c.offer.sample}
                </span>
              </p>
              <h3 className="tmx-q" id="tmQ">{c.team.anAIFeatureCustomers}
              </h3>
              <p className="tmx-k2">{c.team.theFirstWeeks}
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
              <p className="tmx-ai">
                <i>
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                    <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                  </svg>
                </i>
                <span>{c.team.everyEngineerWorksWith}
                </span>
              </p>
            </div>
            <div className="tmx-col tmx-cp">
              <p className="tmx-k">{c.team.whoJoinsYourTeam}
              </p>
              <ul className="tmx-ul" id="tmPod">
                <li className="tmx-n pod" style={{ "--j": "0" }}>
                  <span className="tmx-av">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="5.6" r="2.6" />
                      <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                    </svg>
                  </span>
                  <p>
                    <span className="tmx-nh">
                      <b className="tmx-rn">{c.offer.aIEngineer}
                      </b>
                      <em className="tmx-sn">{c.team.senior}
                      </em>
                    </span>
                    <span className="tmx-fc">{c.team.agentsAndSearchInside}
                    </span>
                  </p>
                </li>
                <li className="tmx-n pod" style={{ "--j": "1" }}>
                  <span className="tmx-av">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="5.6" r="2.6" />
                      <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                    </svg>
                  </span>
                  <p>
                    <span className="tmx-nh">
                      <b className="tmx-rn">{c.team.fullStackEngineer}
                      </b>
                      <em className="tmx-sn">{c.team.senior}
                      </em>
                    </span>
                    <span className="tmx-fc">{c.team.theScreensAndAPIs}
                    </span>
                  </p>
                </li>
                <li className="tmx-n pod" style={{ "--j": "2" }}>
                  <span className="tmx-av">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="5.6" r="2.6" />
                      <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                    </svg>
                  </span>
                  <p>
                    <span className="tmx-nh">
                      <b className="tmx-rn">{c.team.dataEngineer}
                      </b>
                      <em className="tmx-sn">{c.team.midToSenior}
                      </em>
                    </span>
                    <span className="tmx-fc">{c.team.yourDataReadyFor}
                    </span>
                  </p>
                </li>
                <li className="tmx-n pod" style={{ "--j": "3" }}>
                  <span className="tmx-av">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="5.6" r="2.6" />
                      <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                    </svg>
                  </span>
                  <p>
                    <span className="tmx-nh">
                      <b className="tmx-rn">{c.team.qAEngineer}
                      </b>
                      <em className="tmx-sn">{c.team.midToSenior}
                      </em>
                    </span>
                    <span className="tmx-fc">{c.team.releaseChecksForAI}
                    </span>
                  </p>
                </li>
              </ul>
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
