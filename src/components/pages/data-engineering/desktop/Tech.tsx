/* data-engineering · desktop · section "tech". Words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';

const c = content.sections;

export default function Tech() {
  return (
    <section className="sec grey" id="tech">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">
        <div className="tch" id="tch" data-f="all">{" "}
          <div className="tch-hd">
            <p className="eb" data-rv="">{c.tech.technologies}
            </p>
            <h2 className="h2" data-rv="">{c.tech.ourDataEngineeringStack}
            </h2>
            <p className="tch-i st-lead" data-rv="">{c.tech.openSourceWhereIt}
            </p>{" "}
            <div className="tch-f" role="radiogroup" aria-label={c.tech.showTools} data-rv="">
              <span className="tch-fi" aria-hidden="true" />
              <button type="button" role="radio" aria-checked="true" tabIndex={0} data-f="all">{c.tech.all}
              </button>
              <button type="button" role="radio" aria-checked="false" tabIndex={-1} data-f="os">{c.tech.openSource}
              </button>
              <button type="button" role="radio" aria-checked="false" tabIndex={-1} data-f="pr">{c.tech.commercial}
              </button>
            </div>{" "}
            <nav className="tch-ix" aria-label={c.tech.jumpToAnArea}>
              <i className="tch-rl" aria-hidden="true" />
              <ol>
                <li>
                  <a href="#tch-1" data-k="0">
                    <small>{"01"}
                    </small>
                    <span>{c.tech.collectAndIngest}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-2" data-k="1">
                    <small>{"02"}
                    </small>
                    <span>{c.stage.streaming}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-3" data-k="2">
                    <small>{"03"}
                    </small>
                    <span>{c.tech.warehousesAndLakehouses}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-4" data-k="3">
                    <small>{"04"}
                    </small>
                    <span>{c.tech.transformAndOrchestrate}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-5" data-k="4">
                    <small>{"05"}
                    </small>
                    <span>{c.tech.qualityAndGovernance}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-6" data-k="5">
                    <small>{"06"}
                    </small>
                    <span>{c.tech.analyticsAndBI}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-7" data-k="6">
                    <small>{"07"}
                    </small>
                    <span>{c.tech.dataForAIAnd}
                    </span>
                  </a>
                </li>
                <li>
                  <a href="#tch-8" data-k="7">
                    <small>{"08"}
                    </small>
                    <span>{c.tech.cloudAndInfrastructure}
                    </span>
                  </a>
                </li>
              </ol>
            </nav>
          </div>{" "}
          <div className="tch-m">
            <ol className="tch-l">
              <li className="tch-r" id="tch-1" data-n="7">
                <div className="tch-a">
                  <small>{"01"}
                  </small>
                  <h3>{c.tech.collectAndIngest}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.connectorsTrackingAndChange}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.airbyte}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.debezium}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.rudderStack}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.singer}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.fivetran}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.segment}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.aWSDMS}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-2" data-n="7">
                <div className="tch-a">
                  <small>{"02"}
                  </small>
                  <h3>{c.stage.streaming}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.liveDataEventsAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.apacheKafka}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.apacheFlink}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.sparkStructuredStreaming}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "3" }}>{c.tech.redpanda}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.confluentCloud}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.amazonKinesis}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.googlePubSub}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-3" data-n="9">
                <div className="tch-a">
                  <small>{"03"}
                  </small>
                  <h3>{c.tech.warehousesAndLakehouses}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.whereAllTheData}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.stage.postgreSQL}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.clickHouse}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.duckDB}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.apacheIceberg}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.deltaLake}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.snowflake}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.bigQuery}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.databricks}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "8" }}>{c.tech.amazonRedshift}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-4" data-n="7">
                <div className="tch-a">
                  <small>{"04"}
                  </small>
                  <h3>{c.tech.transformAndOrchestrate}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.modelsJobsAndSchedules}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.stage.dbt}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.apacheAirflow}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.dagster}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.prefect}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.apacheSpark}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.sQLMesh}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.dbtCloud}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-5" data-n="6">
                <div className="tch-a">
                  <small>{"05"}
                  </small>
                  <h3>{c.tech.qualityAndGovernance}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.testsLineageCataloguesAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.greatExpectations}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.soda}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.openLineage}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.dataHub}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.monteCarlo}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.unityCatalog}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-6" data-n="7">
                <div className="tch-a">
                  <small>{"06"}
                  </small>
                  <h3>{c.tech.analyticsAndBI}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.dashboardsAndAnalyticsInside}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.stage.metabase}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.apacheSuperset}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.cube}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.stage.postHog}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "4" }}>{c.tech.looker}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "5" }}>{c.tech.powerBI}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.tableau}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-7" data-n="8">
                <div className="tch-a">
                  <small>{"07"}
                  </small>
                  <h3>{c.tech.dataForAIAnd}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.embeddingsFeaturesLabelsAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="os" style={{ "--i": "0" }}>{c.tech.pgvector}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "1" }}>{c.tech.weaviate}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "2" }}>{c.tech.feast}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.mLflow}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.labelStudio}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.unstructured}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.pinecone}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "7" }}>{c.tech.weightsBiases}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
              <li className="tch-r" id="tch-8" data-n="7">
                <div className="tch-a">
                  <small>{"08"}
                  </small>
                  <h3>{c.tech.cloudAndInfrastructure}
                  </h3>
                </div>
                <div className="tch-b">
                  <p className="tch-w">{c.tech.whereItRunsAnd}
                  </p>
                  <ul className="tch-t">
                    <li data-t="pr" style={{ "--i": "0" }}>{c.tech.aWS}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "1" }}>{c.tech.googleCloud}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "2" }}>{c.tech.azure}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "3" }}>{c.tech.terraform}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "4" }}>{c.tech.docker}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="os" style={{ "--i": "5" }}>{c.tech.kubernetes}
                      <span className="vh">{" "}{c.tech.openSource2}
                      </span>
                    </li>
                    <li data-t="pr" style={{ "--i": "6" }}>{c.tech.gitHubActions}
                      <span className="vh">{" "}{c.tech.commercial2}
                      </span>
                    </li>
                  </ul>
                </div>
              </li>
            </ol>{" "}
          </div>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
