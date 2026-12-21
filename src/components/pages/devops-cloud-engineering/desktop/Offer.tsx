/* devops-cloud-engineering · desktop · section "offer". Words live in src/content/pages/devops-cloud-engineering.ts. */
import { content } from '@/content/pages/devops-cloud-engineering';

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
          <p data-rv="">{c.offer.setUpAPlatform}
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
            <h3>{c.problem.buildThePlatform}
            </h3>
            <p className="q">{c.offer.runningOnOneServer}
            </p>{" "}
            <div className="bt-ui ae1" role="img" aria-label={c.offer.illustrationFeaturesSortedInto}>
              <p className="dv-h">
                <span>{c.offer.platformSample}
                </span>
                <b data-a="Setting up" data-b="In place">{c.offer.settingUp}
                </b>
              </p>
              <ul className="ae1-l">
                <li>
                  <span>{c.offer.infrastructureAsCode}
                  </span>
                  <b className="n">{c.offer.live}
                  </b>
                </li>
                <li>
                  <span>{c.offer.cICDPipeline}
                  </span>
                  <b className="n">{c.offer.live}
                  </b>
                </li>
                <li>
                  <span>{c.offer.previewEnvironments}
                  </span>
                  <b className="s">{c.offer.next}
                  </b>
                </li>
                <li>
                  <span>{c.offer.autoscaling}
                  </span>
                  <b className="l">{c.offer.later}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.terraformGitHubActionsAWS}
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
                  </span>{c.problem.buildThePlatform}
                </p>
                <ul>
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
            <h3>{c.offer.runAIInProduction}
            </h3>
            <p className="q">{c.offer.takingAnAIFeature}
            </p>{" "}
            <div className="bt-ui ae2" role="img" aria-label={c.offer.illustrationRoadmapItemsIn}>
              <p className="dv-h">
                <span>{c.offer.aIInProductionSample}
                </span>
                <b data-a="Rolling out" data-b="Live">{c.offer.rollingOut}
                </b>
              </p>
              <ul className="ae2-l">
                <li>
                  <span>{c.offer.modelServing}
                  </span>
                  <i>
                    <em style={{ "--w": "100%" }} />
                  </i>
                  <b>{c.offer.s100}
                  </b>
                </li>
                <li>
                  <span>{c.offer.gPUAutoscaling}
                  </span>
                  <i>
                    <em style={{ "--w": "70%" }} />
                  </i>
                  <b>{c.offer.s70}
                  </b>
                </li>
                <li>
                  <span>{c.offer.lLMCostCaps}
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
                </span>{c.offer.vLLMKubernetesLiteLLMAmazon}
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
                  </span>{c.offer.runAIInProduction}
                </p>
                <ul>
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
            <h3>{c.problem.scaleAndCutCosts}
            </h3>
            <p className="q">{c.offer.outagesGettingMoreFrequent}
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
                  <span>{c.offer.releasesAWeek}
                  </span>
                  <b data-a="2" data-b="25">{"2"}
                  </b>
                </li>
                <li>
                  <span>{c.offer.timeToRecoverMinutes}
                  </span>
                  <b data-a="180" data-b="15">{c.offer.s180}
                  </b>
                </li>
                <li>
                  <span>{c.offer.failedReleases}
                  </span>
                  <b data-a="18" data-b="2">{c.offer.s18}
                  </b>
                </li>
                <li>
                  <span>{c.offer.monthlyCloudBillK}
                  </span>
                  <b data-a="42" data-b="27">{c.offer.s42}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.kubernetesArgoCDOpenTelemetry}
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
                  </span>{c.problem.scaleAndCutCosts}
                </p>
                <ul>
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
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">
          <p className="bs-vn">
            <b>{c.offer.aIFirstEngineerLed}
            </b>{" "}{c.offer.aIDraftsInfrastructureCode}
          </p>
          <p className="bs-l">
            <span>{c.offer.runningAIFeaturesToo}
            </span>
            <a href="/tech-startups/ai-engineering" className="lk">
              <span>{c.offer.aIEngineering}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
          <p className="bs-l">
            <span>{c.offer.needTheProductBuilt}
            </span>
            <a href="/tech-startups/product-and-software-engineering" className="lk">
              <span>{c.offer.productAndSoftwareEngineering}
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
