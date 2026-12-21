/* qa-engineering · desktop · section "offer". Words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec sky" id="offer">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.offer.whatWeDo}
            </p>
            <h2 className="h2" data-rv="">{c.offer.threeWaysInFrom}
            </h2>
          </div>{" "}
          <p data-rv="">{c.offer.automateTheTestingThat}
          </p>
        </div>{" "}
        <div className="bento" id="bento">{" "}
          <article className="bt" data-k="0" id="offer-1">{" "}
            <div className="bt-top">
              <span className="num">{"01"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.problem.automateYourTesting}
            </h3>
            <p className="q">{c.offer.releasesWaitOnSomeone}
            </p>{" "}
            <div className="bt-ui ae1" role="img" aria-label={c.offer.illustrationFeaturesSortedInto}>
              <p className="dv-h">
                <span>{c.offer.release214Sample}
                </span>
                <b data-a="In progress" data-b="Done">{c.offer.inProgress}
                </b>
              </p>
              <ul className="ae1-l">
                <li>
                  <span>{c.offer.signUpAndLogin}
                  </span>
                  <b className="n">{c.offer.automated}
                  </b>
                </li>
                <li>
                  <span>{c.offer.checkoutAndPayments}
                  </span>
                  <b className="n">{c.offer.automated}
                  </b>
                </li>
                <li>
                  <span>{c.offer.adminReports}
                  </span>
                  <b className="s">{c.offer.next}
                  </b>
                </li>
                <li>
                  <span>{c.offer.rareEdgeCases}
                  </span>
                  <b className="l">{c.offer.byHand}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.playwrightAppiumPactJest}
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"01"}
                  </span>{c.problem.automateYourTesting}
                </p>
                <ul>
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
            </div>{" "}
          </article>
          <article className="bt" data-k="1" id="offer-2">{" "}
            <div className="bt-top">
              <span className="num">{"02"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.problem.ownReleaseQuality}
            </h3>
            <p className="q">{c.offer.noQATeamAnd}
            </p>{" "}
            <div className="bt-ui ae2" role="img" aria-label={c.offer.illustrationRoadmapItemsIn}>
              <p className="dv-h">
                <span>{c.offer.signOffSample}
                </span>
                <b data-a="Testing" data-b="Signed off">{c.offer.testing}
                </b>
              </p>
              <ul className="ae2-l">
                <li>
                  <span>{c.offer.regression}
                  </span>
                  <i>
                    <em style={{ "--w": "100%" }} />
                  </i>
                  <b>{c.offer.s100}
                  </b>
                </li>
                <li>
                  <span>{c.offer.devices}
                  </span>
                  <i>
                    <em style={{ "--w": "70%" }} />
                  </i>
                  <b>{c.offer.s70}
                  </b>
                </li>
                <li>
                  <span>{c.offer.loadTest}
                  </span>
                  <i>
                    <em style={{ "--w": "40%" }} />
                  </i>
                  <b>{c.offer.s40}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.browserStackK6AxeCore}
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"02"}
                  </span>{c.problem.ownReleaseQuality}
                </p>
                <ul>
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
            </div>{" "}
          </article>
          <article className="bt" data-k="2" id="offer-3">{" "}
            <div className="bt-top">
              <span className="num">{"03"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.problem.testYourAIFeatures}
            </h3>
            <p className="q">{c.offer.shippingAnAIFeature}
            </p>{" "}
            <div className="bt-ui ae3" role="img" aria-label={c.offer.illustrationReleaseMeasuresBefore}>
              <p className="dv-h">
                <span>{c.offer.aIEvalsSample}
                </span>
                <b data-a="Prompt v3" data-b="Prompt v4">{c.offer.promptV3}
                </b>
              </p>
              <ul className="ae3-l">
                <li>
                  <span>{c.offer.usesYourDocs}
                  </span>
                  <b data-a="Fail" data-b="Pass">{c.offer.fail}
                  </b>
                </li>
                <li>
                  <span>{c.offer.noMadeUpPrices}
                  </span>
                  <b data-a="Fail" data-b="Pass">{c.offer.fail}
                  </b>
                </li>
                <li>
                  <span>{c.offer.staysOnTopic}
                  </span>
                  <b data-a="Fail" data-b="Pass">{c.offer.fail}
                  </b>
                </li>
                <li>
                  <span>{c.offer.sameAfterUpdate}
                  </span>
                  <b data-a="Fail" data-b="Pass">{c.offer.fail}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.promptfooDeepEvalRagasLangfuse}
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"03"}
                  </span>{c.problem.testYourAIFeatures}
                </p>
                <ul>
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
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">
          <p className="bs-vn">
            <b>{c.offer.aIFirstEngineerLed}
            </b>{" "}{c.offer.aIDraftsTestsPicks}
          </p>
          <p className="bs-l">
            <span>{c.offer.buildingTheProductToo}
            </span>
            <a href="/tech-startups/product-and-software-engineering" className="lk">
              <span>{c.offer.productAndSoftwareEngineering}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
          <p className="bs-l">
            <span>{c.offer.buildingTheAIFeature}
            </span>
            <a href="/tech-startups/ai-engineering" className="lk">
              <span>{c.offer.aIEngineering}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
