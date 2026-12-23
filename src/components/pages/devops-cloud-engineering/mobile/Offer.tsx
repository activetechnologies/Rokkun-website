/* devops-cloud-engineering · mobile · section "offer". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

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
          <p className="ld rv">{c.offer.setUpAPlatform}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01BuildThe}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.problem.buildThePlatform}
            </span>
            <span className="fs">{c.offer.platform}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.platformSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.infrastructureAsCode}
                  </b>
                </div>
                <em className="n">{c.offer.live}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.cICDPipeline}
                  </b>
                </div>
                <em className="n">{c.offer.live}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.previewEnvironments}
                  </b>
                </div>
                <em className="s">{c.offer.next}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.autoscaling}
                  </b>
                </div>
                <em className="l">{c.offer.later}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.runningOnOneServer}
            </h3>
            <p>{c.offer.wePutYourCloud}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.cloudAccountsNetworksAnd}
                  </li>
                  <li>{c.offer.cICDThatTests}
                  </li>
                  <li>{c.offer.previewEnvironmentsForEvery}
                  </li>
                  <li>{c.offer.monitoringAlertsAndRunbooks}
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
                    </svg>{c.offer.platformInCode}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.dailyReleases}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.yourAccounts}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.bill.terraform}
              </i>
              <i>{c.bill.gitHubActions}
              </i>
              <i>{c.tech.aWS}
              </i>
              <i>{c.tech.googleCloud}
              </i>
              <i>{c.tech.docker}
              </i>
              <i>{c.tech.grafana}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutAPlatform}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02RunAI}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.offer.runAIInProduction}
            </span>
            <span className="fs">{c.offer.aI}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.aIInProductionSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.modelServing}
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
                  <b>{c.offer.gPUAutoscaling}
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
                  <b>{c.offer.lLMCostCaps}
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
            <h3>{c.offer.takingAnAIFeature}
            </h3>
            <p>{c.offer.weServeModelsAnd}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.modelServingThatScales}
                  </li>
                  <li>{c.offer.anLLMGatewayWith}
                  </li>
                  <li>{c.offer.evaluationRunsInThe}
                  </li>
                  <li>{c.offer.tracingForEveryModel}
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
                    </svg>{c.offer.aIInProduction}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.costPerRequest}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.safeRollouts}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.tech.vLLM}
              </i>
              <i>{c.tech.kubernetes}
              </i>
              <i>{c.tech.liteLLM}
              </i>
              <i>{c.tech.amazonBedrock}
              </i>
              <i>{c.tech.langfuse}
              </i>
              <i>{c.tech.kEDA}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutAIIn}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03ScaleAnd}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.problem.scaleAndCutCosts}
            </span>
            <span className="fs">{c.offer.scale}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.beforeAndAfterSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.releasesAWeek}
                  </b>
                </div>
                <em className="w">{"2"}
                </em>
                <em className="n">{c.offer.s25}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.timeToRecoverMinutes}
                  </b>
                </div>
                <em className="w">{c.offer.s180}
                </em>
                <em className="n">{c.offer.s15}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.failedReleases}
                  </b>
                </div>
                <em className="w">{c.offer.s18}
                </em>
                <em className="n">{"2"}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.monthlyCloudBillK}
                  </b>
                </div>
                <em className="w">{c.offer.s42}
                </em>
                <em className="n">{c.offer.s27}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.outagesGettingMoreFrequent}
            </h3>
            <p>{c.offer.weFindWhatFails}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.aReviewOfInfrastructure}
                  </li>
                  <li>{c.offer.uptimeTargetsAlertsAnd}
                  </li>
                  <li>{c.offer.autoscalingAndRightsizingFor}
                  </li>
                  <li>{c.offer.migrationsBetweenCloudsOr}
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
                    </svg>{c.offer.fewerIncidents}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.lowerCloudBill}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.fasterRecovery}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.tech.kubernetes}
              </i>
              <i>{c.tech.argoCD}
              </i>
              <i>{c.tech.openTelemetry}
              </i>
              <i>{c.tech.datadog}
              </i>
              <i>{c.tech.kubecost}
              </i>
              <i>{c.bill.karpenter}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.feature.askAboutAnInfrastructure}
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
          </b>{" "}{c.offer.aIDraftsInfrastructureCode}
        </p>{" "}
        <div className="lr6 rv">
          <p className="nx6-k">{c.offer.runningAIFeaturesToo}
          </p>
          <a className="tl" href="/tech-startups/ai-engineering">
            <span>{c.offer.aIEngineering}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.offer.needTheProductBuilt}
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
