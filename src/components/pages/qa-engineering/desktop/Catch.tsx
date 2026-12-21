/* qa-engineering · desktop · section "catch". Words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';

const c = content.sections;

export default function Catch() {
  return (
    <section className="sec" id="catch">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.catch.whereBugsGetCaught}
            </p>
            <h2 className="h2" data-rv="">{c.catch.everyBugGetsCaught}
            </h2>
          </div>{" "}
          <p data-rv="">{c.catch.pickABugSee}
          </p>
        </div>{" "}
        <div className="ct" id="ct" data-ct={"[{\"n\": \"A discount code is ignored at checkout\", \"i\": \"Hospitality\", \"c\": 0, \"f\": \"A guest who was charged full price\", \"t\": \"A pricing API test with every discount rule, run on each pull request that touches pricing.\", \"a\": \"Writes the cases from your pricing rules\", \"e\": \"Adds the rules that cost money if wrong\"}, {\"n\": \"Login fails after an iOS update\", \"i\": \"Health and fitness\", \"c\": 1, \"f\": \"One-star reviews in the app store\", \"t\": \"The login journey, run every night on real devices with the newest iOS and Android versions.\", \"a\": \"Runs the journey across devices\", \"e\": \"Picks the devices your users have\"}, {\"n\": \"The dashboard times out on a large import\", \"i\": \"Logistics and supply chain\", \"c\": 2, \"f\": \"Your biggest customer, during onboarding\", \"t\": \"A load test that imports 50,000 rows before every release, with a time limit the build must meet.\", \"a\": \"Builds realistic test data\", \"e\": \"Sets the limit the release must meet\"}, {\"n\": \"A screen reader can’t reach the Pay button\", \"i\": \"Fintech\", \"c\": 1, \"f\": \"A user complaint, or a buyer’s accessibility review\", \"t\": \"Automated accessibility checks on every journey, and a keyboard and screen reader pass before release.\", \"a\": \"Flags issues on every screen\", \"e\": \"Tests by hand what tools miss\"}, {\"n\": \"The AI assistant quotes an old policy\", \"i\": \"Real estate\", \"c\": 2, \"f\": \"A screenshot a customer shares\", \"t\": \"An evaluation set of real questions with the right answers, scored whenever a prompt, model or document changes.\", \"a\": \"Scores every answer\", \"e\": \"Decides what counts as right\"}]"} data-st={"[\"Pull request\", \"End-to-end\", \"Release check\", \"Production\", \"Customer\"]"}>{" "}
          <div className="ct-lf">{" "}
            <div data-rv="">
              <ol className="ct-l" role="tablist" aria-orientation="vertical" aria-label={c.catch.bugs}>
                <i className="ct-rl" aria-hidden="true">
                  <i />
                </i>
                <li className="ct-i on">
                  <button type="button" role="tab" id="ctt0" aria-selected="true" tabIndex={0} aria-controls="ctp" data-k="0">
                    <small>{"01"}
                    </small>
                    <b>{c.catch.aDiscountCodeIs}
                    </b>
                  </button>
                  <div className="ct-ib">
                    <div>
                      <p className="ct-r">{c.catch.hospitality}
                      </p>
                      <dl className="ct-who">
                        <div>
                          <dt>{c.catch.aIDrafts}
                          </dt>
                          <dd>{c.catch.writesTheCasesFrom}
                          </dd>
                        </div>
                        <div>
                          <dt>{c.catch.engineerDecides}
                          </dt>
                          <dd>{c.catch.addsTheRulesThat}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </li>
                <li className="ct-i">
                  <button type="button" role="tab" id="ctt1" aria-selected="false" tabIndex={-1} aria-controls="ctp" data-k="1">
                    <small>{"02"}
                    </small>
                    <b>{c.catch.loginFailsAfterAn}
                    </b>
                  </button>
                  <div className="ct-ib">
                    <div>
                      <p className="ct-r">{c.catch.healthAndFitness}
                      </p>
                      <dl className="ct-who">
                        <div>
                          <dt>{c.catch.aIDrafts}
                          </dt>
                          <dd>{c.catch.runsTheJourneyAcross}
                          </dd>
                        </div>
                        <div>
                          <dt>{c.catch.engineerDecides}
                          </dt>
                          <dd>{c.catch.picksTheDevicesYour}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </li>
                <li className="ct-i">
                  <button type="button" role="tab" id="ctt2" aria-selected="false" tabIndex={-1} aria-controls="ctp" data-k="2">
                    <small>{"03"}
                    </small>
                    <b>{c.catch.theDashboardTimesOut}
                    </b>
                  </button>
                  <div className="ct-ib">
                    <div>
                      <p className="ct-r">{c.catch.logisticsAndSupplyChain}
                      </p>
                      <dl className="ct-who">
                        <div>
                          <dt>{c.catch.aIDrafts}
                          </dt>
                          <dd>{c.catch.buildsRealisticTestData}
                          </dd>
                        </div>
                        <div>
                          <dt>{c.catch.engineerDecides}
                          </dt>
                          <dd>{c.catch.setsTheLimitThe}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </li>
                <li className="ct-i">
                  <button type="button" role="tab" id="ctt3" aria-selected="false" tabIndex={-1} aria-controls="ctp" data-k="3">
                    <small>{"04"}
                    </small>
                    <b>{c.catch.aScreenReaderCant}
                    </b>
                  </button>
                  <div className="ct-ib">
                    <div>
                      <p className="ct-r">{c.catch.fintech}
                      </p>
                      <dl className="ct-who">
                        <div>
                          <dt>{c.catch.aIDrafts}
                          </dt>
                          <dd>{c.catch.flagsIssuesOnEvery}
                          </dd>
                        </div>
                        <div>
                          <dt>{c.catch.engineerDecides}
                          </dt>
                          <dd>{c.catch.testsByHandWhat}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </li>
                <li className="ct-i">
                  <button type="button" role="tab" id="ctt4" aria-selected="false" tabIndex={-1} aria-controls="ctp" data-k="4">
                    <small>{"05"}
                    </small>
                    <b>{c.catch.theAIAssistantQuotes}
                    </b>
                  </button>
                  <div className="ct-ib">
                    <div>
                      <p className="ct-r">{c.catch.realEstate}
                      </p>
                      <dl className="ct-who">
                        <div>
                          <dt>{c.catch.aIDrafts}
                          </dt>
                          <dd>{c.catch.scoresEveryAnswer}
                          </dd>
                        </div>
                        <div>
                          <dt>{c.catch.engineerDecides}
                          </dt>
                          <dd>{c.catch.decidesWhatCountsAs}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </li>
              </ol>
            </div>{" "}
          </div>{" "}
          <div className="ct-rt" id="ctp" role="tabpanel" aria-labelledby="ctt0" aria-live="polite" data-rv="">
            <div className="ct-card">
              <div className="ct-hd">
                <p className="ct-app">
                  <span className="ct-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <b>{c.catch.bugReport}
                  </b>
                  <span className="ct-smp">{c.offer.sample}
                  </span>
                </p>
                <span className="ct-ind" id="ctI">{c.catch.hospitality}
                </span>
              </div>
              <div className="ct-iw">
                <h3 className="ct-t" id="ctT">{c.catch.aDiscountCodeIs}
                </h3>
                <div className="ct-map" role="img" aria-label={c.catch.whereTheBugSurfaces}>
                  <div className="ct-stg">
                    <span />
                    <div className="ct-sl">
                      <span style={{ "--x": "0%" }}>{c.catch.pullRequest}
                      </span>
                      <span style={{ "--x": "25%" }}>{c.catch.endToEnd}
                      </span>
                      <span style={{ "--x": "50%" }}>{c.catch.releaseCheck}
                      </span>
                      <span style={{ "--x": "75%" }}>{c.catch.production}
                      </span>
                      <span style={{ "--x": "100%" }}>{c.catch.customer}
                      </span>
                    </div>
                  </div>
                  <div className="ct-ln ct-today">
                    <div className="ct-lh">
                      <span className="ct-li">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <circle cx="8" cy="5.6" r="2.6" />
                          <path d="M3 13.6c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                        </svg>
                      </span>
                      <p>
                        <b>{c.catch.today}
                        </b>
                        <small>{c.catch.foundBy}
                        </small>
                        <span id="ctF">{c.catch.aGuestWhoWas}
                        </span>
                      </p>
                    </div>
                    <div className="ct-tr">
                      <i className="ct-bar">
                        <i className="ct-fl" />
                      </i>
                      <i className="ct-n" style={{ "--x": "0%" }} data-k="0" />
                      <i className="ct-n" style={{ "--x": "25%" }} data-k="1" />
                      <i className="ct-n" style={{ "--x": "50%" }} data-k="2" />
                      <i className="ct-n" style={{ "--x": "75%" }} data-k="3" />
                      <i className="ct-n" style={{ "--x": "100%" }} data-k="4" />
                      <i className="ct-bug" aria-hidden="true">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                          <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                        </svg>
                      </i>
                    </div>
                  </div>
                  <div className="ct-ln ct-us">
                    <div className="ct-lh">
                      <span className="ct-li">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M8 1.6 13 3.4v4c0 3.1-2.1 5.3-5 6.6-2.9-1.3-5-3.5-5-6.6v-4Z" />
                          <path d="M5.8 8l1.6 1.6 3-3.2" />
                        </svg>
                      </span>
                      <p>
                        <b>{c.catch.withUs}
                        </b>
                        <small>{c.catch.caughtAt}
                        </small>
                        <span id="ctC">{c.catch.pullRequest}
                        </span>
                      </p>
                    </div>
                    <div className="ct-tr">
                      <i className="ct-bar">
                        <i className="ct-fl" />
                      </i>
                      <i className="ct-n" style={{ "--x": "0%" }} data-k="0" />
                      <i className="ct-n" style={{ "--x": "25%" }} data-k="1" />
                      <i className="ct-n" style={{ "--x": "50%" }} data-k="2" />
                      <i className="ct-n" style={{ "--x": "75%" }} data-k="3" />
                      <i className="ct-n" style={{ "--x": "100%" }} data-k="4" />
                      <i className="ct-bug" aria-hidden="true">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <rect x="4.5" y="4.5" width="7" height="9" rx="3.5" />
                          <path d="M6 4.6a2 2 0 0 1 4 0M8 7.5v6M4.5 8.5H2M14 8.5h-2.5M4.8 11.5 2.8 13M11.2 11.5l2 1.5M4.8 6 3 4.5M11.2 6 13 4.5" />
                        </svg>
                      </i>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ct-cg">
                <span className="ct-ci">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 1.6 13 3.4v4c0 3.1-2.1 5.3-5 6.6-2.9-1.3-5-3.5-5-6.6v-4Z" />
                    <path d="M5.8 8l1.6 1.6 3-3.2" />
                  </svg>
                </span>
                <p>
                  <b>{c.catch.theTestThatCatches}
                  </b>
                  <span id="ctX">{c.catch.aPricingAPITest}
                  </span>
                </p>
              </div>
            </div>
          </div>{" "}
        </div>{" "}
        <div className="qfoot ct-f" data-rv="">
          <a href="#contact" className="lk">
            <span>{c.catch.askForAReview}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
