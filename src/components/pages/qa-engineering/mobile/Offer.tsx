/* qa-engineering · mobile · section "offer". Words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threeWaysInFrom}
          </h2>
          <p className="ld rv">{c.offer.automateTheTestingThat}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01AutomateYour}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.problem.automateYourTesting}
            </span>
            <span className="fs">{c.offer.automate}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.release214Sample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.signUpAndLogin}
                  </b>
                </div>
                <em className="n">{c.offer.automated}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.checkoutAndPayments}
                  </b>
                </div>
                <em className="n">{c.offer.automated}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.adminReports}
                  </b>
                </div>
                <em className="s">{c.offer.next}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.rareEdgeCases}
                  </b>
                </div>
                <em className="l">{c.offer.byHand}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.releasesWaitOnSomeone}
            </h3>
            <p>{c.offer.weAutomateTheJourneys}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.aTestStrategyThat}
                  </li>
                  <li>{c.offer.endToEndTests}
                  </li>
                  <li>{c.offer.aPIContractAndUnit}
                  </li>
                  <li>{c.offer.flakyTestsFixedOr}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.fasterReleases}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.testsYouTrust}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.testsInYourRepo}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.playwright}
              </i>
              <i>{c.offer.appium}
              </i>
              <i>{c.offer.pact}
              </i>
              <i>{c.offer.jest}
              </i>
              <i>{c.offer.pytest}
              </i>
              <i>{c.offer.gitHubActions}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutTestAutomation}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02OwnRelease}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.problem.ownReleaseQuality}
            </span>
            <span className="fs">{c.offer.release}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.signOffSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.regression}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "100%" }} />
                </i>
                <em className="s">{c.offer.s100}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.devices}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "70%" }} />
                </i>
                <em className="s">{c.offer.s70}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.loadTest}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "40%" }} />
                </i>
                <em className="s">{c.offer.s40}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.noQATeamAnd}
            </h3>
            <p>{c.offer.seniorQAEngineersJoin}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.testCasesWrittenWith}
                  </li>
                  <li>{c.offer.exploratoryTestingOfNew}
                  </li>
                  <li>{c.offer.realPhonesBrowsersLoad}
                  </li>
                  <li>{c.offer.aReleaseSignOff}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.fewerEscapedBugs}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.calmReleases}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.aClearYesOr}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.browserStack}
              </i>
              <i>{c.offer.k6}
              </i>
              <i>{c.offer.axeCore}
              </i>
              <i>{c.offer.sentry}
              </i>
              <i>{c.offer.testRail}
              </i>
              <i>{c.offer.jira}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutReleaseQuality}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03TestYour}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.problem.testYourAIFeatures}
            </span>
            <span className="fs">{c.offer.aI}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.aIEvalsSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.usesYourDocs}
                  </b>
                </div>
                <em className="w">{c.offer.fail}
                </em>
                <em className="n">{c.offer.pass}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.noMadeUpPrices}
                  </b>
                </div>
                <em className="w">{c.offer.fail}
                </em>
                <em className="n">{c.offer.pass}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.staysOnTopic}
                  </b>
                </div>
                <em className="w">{c.offer.fail}
                </em>
                <em className="n">{c.offer.pass}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.sameAfterUpdate}
                  </b>
                </div>
                <em className="w">{c.offer.fail}
                </em>
                <em className="n">{c.offer.pass}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.shippingAnAIFeature}
            </h3>
            <p>{c.offer.weBuildEvaluationSets}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.evaluationSetsBuiltFrom}
                  </li>
                  <li>{c.offer.automaticScoringInCI}
                  </li>
                  <li>{c.offer.regressionChecksWhenA}
                  </li>
                  <li>{c.offer.monitoringOfLiveAnswers}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.aIYouCanMeasure}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.noSilentRegressions}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.proofForBuyers}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.promptfoo}
              </i>
              <i>{c.offer.deepEval}
              </i>
              <i>{c.offer.ragas}
              </i>
              <i>{c.offer.langfuse}
              </i>
              <i>{c.covlant.covlant}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutTestingAI}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
      </div>{" "}
      <div className="w">{" "}
        <div className="ctl tc" data-t="otr">
          <button className="cb" type="button" data-d="-1" aria-label={c.offer.previousPart}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 8H3M7 4L3 8l4 4" />
            </svg>
          </button>
          <button className="cb" type="button" data-d="1" aria-label={c.offer.nextPart}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </button>
          <span className="of">{c.offer.s1Of3}
          </span>
          <span className="dsh" aria-hidden="true">
            <i className="on" />
            <i />
            <i />
          </span>
        </div>{" "}
        <p className="wl-n rv">
          <b>{c.offer.aIFirstEngineerLed}
          </b>{" "}{c.offer.aIDraftsTestsPicks}
        </p>{" "}
        <div className="lr6 rv">
          <p className="nx6-k">{c.offer.buildingTheProductToo}
          </p>
          <a className="tl" href="/tech-startups/product-and-software-engineering">
            <span>{c.offer.productAndSoftwareEngineering}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.offer.buildingTheAIFeature}
          </p>
          <a className="tl" href="/tech-startups/ai-engineering">
            <span>{c.offer.aIEngineering}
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
