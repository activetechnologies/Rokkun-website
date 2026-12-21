/* product-engineering · desktop · section "offer". Words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';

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
          <p data-rv="">{c.offer.launchANewProduct}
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
            <h3>{c.problem.buildYourProduct}
            </h3>
            <p className="q">{c.offer.launchingANewProduct}
            </p>{" "}
            <div className="bt-ui ae1" role="img" aria-label={c.offer.illustrationFeaturesSortedInto}>
              <p className="dv-h">
                <span>{c.offer.mVPScopeSample}
                </span>
                <b data-a="Scoping" data-b="First release set">{c.offer.scoping}
                </b>
              </p>
              <ul className="ae1-l">
                <li>
                  <span>{c.offer.signUpAndOnboarding}
                  </span>
                  <b className="n">{c.offer.launch}
                  </b>
                </li>
                <li>
                  <span>{c.offer.bookingAndPayments}
                  </span>
                  <b className="n">{c.offer.launch}
                  </b>
                </li>
                <li>
                  <span>{c.offer.partnerDashboard}
                  </span>
                  <b className="s">{c.offer.next}
                  </b>
                </li>
                <li>
                  <span>{c.offer.referralProgramme}
                  </span>
                  <b className="l">{c.offer.later}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.reactNextJsReact}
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
                  </span>{c.problem.buildYourProduct}
                </p>
                <ul>
                  <li>{c.offer.aFirstReleaseScoped}
                  </li>
                  <li>{c.offer.fullStackWebAnd}
                  </li>
                  <li>{c.offer.accountsRolesBillingAnd}
                  </li>
                  <li>{c.offer.architectureReadyForAI}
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
            <h3>{c.problem.scaleTheProduct}
            </h3>
            <p className="q">{c.offer.customersLoveItAnd}
            </p>{" "}
            <div className="bt-ui ae2" role="img" aria-label={c.offer.illustrationRoadmapItemsIn}>
              <p className="dv-h">
                <span>{c.offer.thisQuarterSample}
                </span>
                <b data-a="Shipping" data-b="On plan">{c.offer.shipping}
                </b>
              </p>
              <ul className="ae2-l">
                <li>
                  <span>{c.offer.paymentsV2}
                  </span>
                  <i>
                    <em style={{ "--w": "100%" }} />
                  </i>
                  <b>{c.offer.s100}
                  </b>
                </li>
                <li>
                  <span>{c.offer.partnerAPI}
                  </span>
                  <i>
                    <em style={{ "--w": "70%" }} />
                  </i>
                  <b>{c.offer.s70}
                  </b>
                </li>
                <li>
                  <span>{c.offer.androidApp}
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
                </span>{c.offer.yourStackTypeScriptGo}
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
                  </span>{c.problem.scaleTheProduct}
                </p>
                <ul>
                  <li>{c.offer.aDedicatedPodOr}
                  </li>
                  <li>{c.offer.newFeaturesIntegrationsAnd}
                  </li>
                  <li>{c.offer.performanceAndReliabilityWork}
                  </li>
                  <li>{c.offer.yourProcessYourTools}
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
            <h3>{c.problem.reEngineerIt}
            </h3>
            <p className="q">{c.offer.isTheCodebaseSlowing}
            </p>{" "}
            <div className="bt-ui ae3" role="img" aria-label={c.offer.illustrationReleaseMeasuresBefore}>
              <p className="dv-h">
                <span>{c.offer.beforeAndAfterSample}
                </span>
                <b data-a="Before" data-b="After">{c.offer.before}
                </b>
              </p>
              <ul className="ae3-l">
                <li>
                  <span>{c.offer.buildAndDeployMinutes}
                  </span>
                  <b data-a="42" data-b="7">{c.offer.s42}
                  </b>
                </li>
                <li>
                  <span>{c.offer.failedReleasesAMonth}
                  </span>
                  <b data-a="9" data-b="1">{"9"}
                  </b>
                </li>
                <li>
                  <span>{c.offer.slowestPageSeconds}
                  </span>
                  <b data-a="6" data-b="1">{"6"}
                  </b>
                </li>
                <li>
                  <span>{c.offer.codeWithTests}
                  </span>
                  <b data-a="12" data-b="78">{c.offer.s12}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.stranglerPatternFeatureFlags}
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
                  </span>{c.problem.reEngineerIt}
                </p>
                <ul>
                  <li>{c.offer.aCodeAndArchitecture}
                  </li>
                  <li>{c.offer.testsAroundTheRisky}
                  </li>
                  <li>{c.offer.modulesRebuiltOrMoved}
                  </li>
                  <li>{c.offer.fasterBuildsSaferReleases}
                  </li>
                </ul>
              </div>
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">
          <p className="bs-vn">
            <b>{c.offer.aIFirstEngineerLed}
            </b>{" "}{c.offer.aIDraftsCodeTests}
          </p>
          <p className="bs-l">
            <span>{c.offer.addingAIToThe}
            </span>
            <a href="/tech-startups/ai-engineering" className="lk">
              <span>{c.problem.aIEngineering}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
          <p className="bs-l">
            <span>{c.offer.needTheDesignToo}
            </span>
            <a href="#design" className="lk">
              <span>{c.offer.designAndUX}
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
