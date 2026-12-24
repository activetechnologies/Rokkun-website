/* data-engineering · mobile · section "tech". Words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';

const c = content.sections;

export default function Tech() {
  return (
    <section className="s gy" id="tech" data-ch="Technologies">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.tech.technologies}
          </span>
          <h2 className="h2 kt">{c.tech.ourDataEngineeringStack}
          </h2>
          <p className="ld rv st-lead">{c.tech.openSourceWhereIt}
          </p>
        </div>{" "}
        <ul className="txg rv" id="txg" data-tx={"[{\"n\": \"Collect and ingest\", \"w\": \"Connectors, tracking and change data capture\", \"t\": [[\"Airbyte\", \"os\"], [\"Debezium\", \"os\"], [\"RudderStack\", \"os\"], [\"Singer\", \"os\"], [\"Fivetran\", \"pr\"], [\"Segment\", \"pr\"], [\"AWS DMS\", \"pr\"]]}, {\"n\": \"Streaming\", \"w\": \"Live data, events and real-time processing\", \"t\": [[\"Apache Kafka\", \"os\"], [\"Apache Flink\", \"os\"], [\"Spark Structured Streaming\", \"os\"], [\"Redpanda\", \"pr\"], [\"Confluent Cloud\", \"pr\"], [\"Amazon Kinesis\", \"pr\"], [\"Google Pub/Sub\", \"pr\"]]}, {\"n\": \"Warehouses and lakehouses\", \"w\": \"Where all the data lives\", \"t\": [[\"PostgreSQL\", \"os\"], [\"ClickHouse\", \"os\"], [\"DuckDB\", \"os\"], [\"Apache Iceberg\", \"os\"], [\"Delta Lake\", \"os\"], [\"Snowflake\", \"pr\"], [\"BigQuery\", \"pr\"], [\"Databricks\", \"pr\"], [\"Amazon Redshift\", \"pr\"]]}, {\"n\": \"Transform and orchestrate\", \"w\": \"Models, jobs and schedules\", \"t\": [[\"dbt\", \"os\"], [\"Apache Airflow\", \"os\"], [\"Dagster\", \"os\"], [\"Prefect\", \"os\"], [\"Apache Spark\", \"os\"], [\"SQLMesh\", \"os\"], [\"dbt Cloud\", \"pr\"]]}, {\"n\": \"Quality and governance\", \"w\": \"Tests, lineage, catalogues and access\", \"t\": [[\"Great Expectations\", \"os\"], [\"Soda\", \"os\"], [\"OpenLineage\", \"os\"], [\"DataHub\", \"os\"], [\"Monte Carlo\", \"pr\"], [\"Unity Catalog\", \"pr\"]]}, {\"n\": \"Analytics and BI\", \"w\": \"Dashboards and analytics inside your product\", \"t\": [[\"Metabase\", \"os\"], [\"Apache Superset\", \"os\"], [\"Cube\", \"os\"], [\"PostHog\", \"os\"], [\"Looker\", \"pr\"], [\"Power BI\", \"pr\"], [\"Tableau\", \"pr\"]]}, {\"n\": \"Data for AI and ML\", \"w\": \"Embeddings, features, labels and experiments\", \"t\": [[\"pgvector\", \"os\"], [\"Weaviate\", \"os\"], [\"Feast\", \"os\"], [\"MLflow\", \"os\"], [\"Label Studio\", \"os\"], [\"Unstructured\", \"os\"], [\"Pinecone\", \"pr\"], [\"Weights & Biases\", \"pr\"]]}, {\"n\": \"Cloud and infrastructure\", \"w\": \"Where it runs and how it is deployed\", \"t\": [[\"AWS\", \"pr\"], [\"Google Cloud\", \"pr\"], [\"Azure\", \"pr\"], [\"Terraform\", \"os\"], [\"Docker\", \"os\"], [\"Kubernetes\", \"os\"], [\"GitHub Actions\", \"pr\"]]}]"} data-f={"[[\"all\", \"All\"], [\"os\", \"Open source\"], [\"pr\", \"Commercial\"]]"}>
          <li>
            <button type="button" className="txg-b" data-k="0" aria-haspopup="dialog">
              <small>{"01"}
              </small>
              <b>{c.tech.collectAndIngest}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="1" aria-haspopup="dialog">
              <small>{"02"}
              </small>
              <b>{c.stage.streaming}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="2" aria-haspopup="dialog">
              <small>{"03"}
              </small>
              <b>{c.tech.warehousesAndLakehouses}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="3" aria-haspopup="dialog">
              <small>{"04"}
              </small>
              <b>{c.tech.transformAndOrchestrate}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="4" aria-haspopup="dialog">
              <small>{"05"}
              </small>
              <b>{c.tech.qualityAndGovernance}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="5" aria-haspopup="dialog">
              <small>{"06"}
              </small>
              <b>{c.tech.analyticsAndBI}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="6" aria-haspopup="dialog">
              <small>{"07"}
              </small>
              <b>{c.tech.dataForAIAnd}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
          <li>
            <button type="button" className="txg-b" data-k="7" aria-haspopup="dialog">
              <small>{"08"}
              </small>
              <b>{c.tech.cloudAndInfrastructure}
              </b>
              <i className="txg-i" aria-hidden="true" />
            </button>
          </li>
        </ul>{" "}
      </div>{" "}
    </section>
  );
}
