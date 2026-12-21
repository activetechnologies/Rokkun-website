/* data-engineering · mobile · section "offer". Words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';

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
          <p className="ld rv">{c.offer.buildTheDataLayer}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01BuildThe}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.problem.buildTheFoundation}
            </span>
            <span className="fs">{c.offer.build}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.sourcesSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.appDatabase}
                  </b>
                </div>
                <em className="n">{c.offer.live}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.stripePayments}
                  </b>
                </div>
                <em className="n">{c.offer.live}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.hubSpotCRM}
                  </b>
                </div>
                <em className="s">{c.offer.next}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.productEvents}
                  </b>
                </div>
                <em className="l">{c.offer.later}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.startingFromScatteredData}
            </h3>
            <p>{c.offer.weConnectYourApp}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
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
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.workingWarehouse}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.trustedMetrics}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.yourPipelines}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.tech.segment}
              </i>
              <i>{c.tech.airbyte}
              </i>
              <i>{c.tech.bigQuery}
              </i>
              <i>{c.tech.snowflake}
              </i>
              <i>{c.stage.dbt}
              </i>
              <i>{c.stage.metabase}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutAData}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02MakeData}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.problem.makeDataAIReady}
            </span>
            <span className="fs">{c.offer.aIReady}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.aIReadinessSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.labels}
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
                  <b>{c.offer.embeddings}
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
                  <b>{c.offer.testSet}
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
            <h3>{c.offer.planningAnAIFeature}
            </h3>
            <p>{c.offer.wePrepareTheHistory}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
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
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.aIReadyDatasets}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.featurePipelines}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.evaluationSets}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.tech.pgvector}
              </i>
              <i>{c.tech.pinecone}
              </i>
              <i>{c.tech.feast}
              </i>
              <i>{c.tech.mLflow}
              </i>
              <i>{c.tech.labelStudio}
              </i>
              <i>{c.tech.unstructured}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutAIReady}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03ScaleWhat}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.problem.scaleWhatYouHave}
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
                  <b>{c.offer.failedJobsAMonth}
                  </b>
                </div>
                <em className="w">{c.offer.s14}
                </em>
                <em className="n">{"1"}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.dataFreshnessHours}
                  </b>
                </div>
                <em className="w">{c.offer.s24}
                </em>
                <em className="n">{"1"}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.slowestDashboardSeconds}
                  </b>
                </div>
                <em className="w">{c.offer.s38}
                </em>
                <em className="n">{"3"}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.modelsWithTests}
                  </b>
                </div>
                <em className="w">{"6"}
                </em>
                <em className="n">{c.offer.s92}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.pipelinesBreakingOrThe}
            </h3>
            <p>{c.offer.weFindWhatFails}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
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
              <div className="yg yc4">
                <span>{c.offer.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.reliablePipelines}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.lowerDataBill}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.liveDataWhereNeeded}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.kafka}
              </i>
              <i>{c.offer.flink}
              </i>
              <i>{c.tech.dagster}
              </i>
              <i>{c.tech.clickHouse}
              </i>
              <i>{c.tech.databricks}
              </i>
              <i>{c.tech.monteCarlo}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutAPipeline}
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
          </b>{" "}{c.offer.aIDraftsPipelinesModels}
        </p>{" "}
        <div className="lr6 rv">
          <p className="nx6-k">{c.offer.buildingTheAIFeature}
          </p>
          <a className="tl" href="/tech-startups/ai-engineering">
            <span>{c.offer.aIEngineering}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.offer.needTheProductAround}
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
