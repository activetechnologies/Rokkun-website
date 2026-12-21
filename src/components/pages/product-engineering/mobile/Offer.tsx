/* product-engineering · mobile · section "offer". Words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';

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
          <p className="ld rv">{c.offer.launchANewProduct}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01BuildYour}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.problem.buildYourProduct}
            </span>
            <span className="fs">{c.build.build}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.mVPScopeSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.signUpAndOnboarding}
                  </b>
                </div>
                <em className="n">{c.offer.launch}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.bookingAndPayments}
                  </b>
                </div>
                <em className="n">{c.offer.launch}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.partnerDashboard}
                  </b>
                </div>
                <em className="s">{c.offer.next}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.referralProgramme}
                  </b>
                </div>
                <em className="l">{c.offer.later}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.launchingANewProduct}
            </h3>
            <p>{c.offer.weShapeTheSmallest}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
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
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.workingProduct}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.reeng.yourCodebase}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.releasePlan}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.tech.react}
              </i>
              <i>{c.tech.nextJs}
              </i>
              <i>{c.tech.reactNative}
              </i>
              <i>{c.tech.nodeJs}
              </i>
              <i>{c.tech.python}
              </i>
              <i>{c.tech.postgreSQL}
              </i>
              <i>{c.tech.aWS}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutBuildingYour}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02ScaleThe}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.problem.scaleTheProduct}
            </span>
            <span className="fs">{c.offer.scale}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.thisQuarterSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.paymentsV2}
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
                  <b>{c.offer.partnerAPI}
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
                  <b>{c.offer.androidApp}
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
            <h3>{c.offer.customersLoveItAnd}
            </h3>
            <p>{c.offer.aSeniorPodJoins}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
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
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.featuresShipped}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.moreCapacity}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.sharedOwnership}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.yourStack}
              </i>
              <i>{c.tech.typeScript}
              </i>
              <i>{c.tech.go}
              </i>
              <i>{c.tech.kotlin}
              </i>
              <i>{c.tech.swift}
              </i>
              <i>{c.tech.graphQL}
              </i>
              <i>{c.tech.kubernetes}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutAPod}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03ReEngineer}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.problem.reEngineerIt}
            </span>
            <span className="fs">{c.offer.rebuild}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.beforeAndAfterSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.buildAndDeployMinutes}
                  </b>
                </div>
                <em className="w">{c.offer.s42}
                </em>
                <em className="n">{"7"}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.failedReleasesAMonth}
                  </b>
                </div>
                <em className="w">{"9"}
                </em>
                <em className="n">{"1"}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.slowestPageSeconds}
                  </b>
                </div>
                <em className="w">{"6"}
                </em>
                <em className="n">{"1"}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.codeWithTests}
                  </b>
                </div>
                <em className="w">{c.offer.s12}
                </em>
                <em className="n">{c.offer.s78}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.isTheCodebaseSlowing}
            </h3>
            <p>{c.offer.weMapWhereThe}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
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
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.modernisationPlan}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.rebuiltModules}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.fasterReleases}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.stranglerPattern}
              </i>
              <i>{c.offer.featureFlags}
              </i>
              <i>{c.tech.docker}
              </i>
              <i>{c.tech.terraform}
              </i>
              <i>{c.tech.gitHubActions}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutACode}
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
          </b>{" "}{c.offer.aIDraftsCodeTests}
        </p>{" "}
        <div className="lr6 rv">
          <p className="nx6-k">{c.offer.addingAIToThe}
          </p>
          <a className="tl" href="/tech-startups/ai-engineering">
            <span>{c.problem.aIEngineering}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.offer.needTheDesignToo}
          </p>
          <a className="tl" href="#design">
            <span>{c.offer.designAndUX}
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
