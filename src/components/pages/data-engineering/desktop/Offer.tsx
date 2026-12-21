/* data-engineering · desktop · section "offer". Words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';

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
          <p data-rv="">{c.offer.buildTheDataLayer}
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
            <h3>{c.problem.buildTheFoundation}
            </h3>
            <p className="q">{c.offer.startingFromScatteredData}
            </p>{" "}
            <div className="bt-ui ae1" role="img" aria-label={c.offer.illustrationFeaturesSortedInto}>
              <p className="dv-h">
                <span>{c.offer.sourcesSample}
                </span>
                <b data-a="Connecting" data-b="Metrics agreed">{c.offer.connecting}
                </b>
              </p>
              <ul className="ae1-l">
                <li>
                  <span>{c.offer.appDatabase}
                  </span>
                  <b className="n">{c.offer.live}
                  </b>
                </li>
                <li>
                  <span>{c.offer.stripePayments}
                  </span>
                  <b className="n">{c.offer.live}
                  </b>
                </li>
                <li>
                  <span>{c.offer.hubSpotCRM}
                  </span>
                  <b className="s">{c.offer.next}
                  </b>
                </li>
                <li>
                  <span>{c.offer.productEvents}
                  </span>
                  <b className="l">{c.offer.later}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.segmentAirbyteBigQuerySnowflake}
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
                  </span>{c.problem.buildTheFoundation}
                </p>
                <ul>
                  <li>{c.offer.anEventTrackingPlan}
                  </li>
                  <li>{c.offer.aWarehouseSizedFor}
                  </li>
                  <li>{c.offer.oneDefinitionPerMetric}
                  </li>
                  <li>{c.offer.dashboardsForTheTeam}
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
            <h3>{c.problem.makeDataAIReady}
            </h3>
            <p className="q">{c.offer.planningAnAIFeature}
            </p>{" "}
            <div className="bt-ui ae2" role="img" aria-label={c.offer.illustrationRoadmapItemsIn}>
              <p className="dv-h">
                <span>{c.offer.aIReadinessSample}
                </span>
                <b data-a="Preparing" data-b="Ready to test">{c.offer.preparing}
                </b>
              </p>
              <ul className="ae2-l">
                <li>
                  <span>{c.offer.labels}
                  </span>
                  <i>
                    <em style={{ "--w": "100%" }} />
                  </i>
                  <b>{c.offer.s100}
                  </b>
                </li>
                <li>
                  <span>{c.offer.embeddings}
                  </span>
                  <i>
                    <em style={{ "--w": "70%" }} />
                  </i>
                  <b>{c.offer.s70}
                  </b>
                </li>
                <li>
                  <span>{c.offer.testSet}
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
                </span>{c.offer.pgvectorPineconeFeastMLflow}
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
                  </span>{c.problem.makeDataAIReady}
                </p>
                <ul>
                  <li>{c.offer.cleanLabelledHistoryFor}
                  </li>
                  <li>{c.offer.documentsSplitAndEmbedded}
                  </li>
                  <li>{c.offer.featurePipelinesThatServe}
                  </li>
                  <li>{c.offer.evaluationSetsBuiltFrom}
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
            <h3>{c.problem.scaleWhatYouHave}
            </h3>
            <p className="q">{c.offer.pipelinesBreakingOrThe}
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
                  <span>{c.offer.failedJobsAMonth}
                  </span>
                  <b data-a="14" data-b="1">{c.offer.s14}
                  </b>
                </li>
                <li>
                  <span>{c.offer.dataFreshnessHours}
                  </span>
                  <b data-a="24" data-b="1">{c.offer.s24}
                  </b>
                </li>
                <li>
                  <span>{c.offer.slowestDashboardSeconds}
                  </span>
                  <b data-a="38" data-b="3">{c.offer.s38}
                  </b>
                </li>
                <li>
                  <span>{c.offer.modelsWithTests}
                  </span>
                  <b data-a="6" data-b="92">{"6"}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.kafkaFlinkDagsterClickHouse}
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
                  </span>{c.problem.scaleWhatYouHave}
                </p>
                <ul>
                  <li>{c.offer.aReviewOfPipelines}
                  </li>
                  <li>{c.offer.dataTestsAndAlerts}
                  </li>
                  <li>{c.offer.streamingForTheParts}
                  </li>
                  <li>{c.offer.warehouseMigrationsWithNo}
                  </li>
                </ul>
              </div>
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">
          <p className="bs-vn">
            <b>{c.offer.aIFirstEngineerLed}
            </b>{" "}{c.offer.aIDraftsPipelinesModels}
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
          <p className="bs-l">
            <span>{c.offer.needTheProductAround}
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
