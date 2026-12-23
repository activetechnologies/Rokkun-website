/* data-engineering · desktop · section "stage". Words live in src/content/pages/data-engineering.ts. */
import { content } from '@/content/pages/data-engineering';

const c = content.sections;

export default function Stage() {
  return (
    <section className="sec" id="stage">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.stage.stageByStage}
            </p>
            <h2 className="h2" data-rv="">{c.stage.theDataStackYour}
            </h2>
          </div>{" "}
          <p data-rv="">{c.stage.mostStartupsEitherBuild}
          </p>
        </div>{" "}
        <div data-rv="">
          <div className="sg" id="sg" data-s="0" data-sg={"{\"s\": [{\"n\": \"First users\", \"w\": \"Pre-seed and seed\", \"d\": \"Product analytics and one source of truth for the few numbers investors ask about.\", \"b\": [\"An event tracking plan, so data is right from day one\", \"A read copy of the app database with a few dbt models\", \"Simple dashboards for usage, revenue and retention\"], \"x\": \"A separate warehouse, streaming and a data team.\", \"nx\": \"You have more than a handful of sources, or reporting queries start slowing the app.\", \"t\": \"PostHog · PostgreSQL · dbt · Metabase\", \"l\": [\"on\", \"lite\", \"off\", \"lite\", \"on\", \"off\", \"off\", \"off\"]}, {\"n\": \"Product-market fit\", \"w\": \"Series A\", \"d\": \"Metrics the whole company trusts, and data ready for the first AI features.\", \"b\": [\"A cloud warehouse with managed connectors\", \"Tested metric definitions and a board pack that builds itself\", \"Clean history and embeddings for the first AI features\"], \"x\": \"Streaming everywhere, a data lake and a home-built platform.\", \"nx\": \"The product needs live data, or the data bill grows faster than usage.\", \"t\": \"Airbyte · BigQuery or Snowflake · dbt · pgvector\", \"l\": [\"on\", \"on\", \"on\", \"on\", \"on\", \"lite\", \"off\", \"lite\"]}, {\"n\": \"Scaling\", \"w\": \"Series B and beyond\", \"d\": \"Live data in the product, AI at scale, and the controls large customers ask about.\", \"b\": [\"Streaming for tracking, fraud checks or recommendations\", \"Feature pipelines and evaluation data for AI in production\", \"Access controls, lineage and audit for SOC 2, HIPAA or PCI DSS\", \"Cost tracking per team and per query\"], \"x\": \"Tools nobody owns. Every part of the platform gets an owner.\", \"nx\": \"You keep growing. We review the stack with you every quarter.\", \"t\": \"Kafka · Databricks or Snowflake · Dagster · DataHub\", \"l\": [\"on\", \"on\", \"on\", \"on\", \"on\", \"on\", \"on\", \"on\"]}], \"L\": {\"now\": \"Build now\", \"skip\": \"Skip for now\", \"next\": \"Time for the next stage when\", \"stack\": \"A typical stack\", \"on\": \"In place\", \"lite\": \"Light version\", \"off\": \"Not yet\", \"diagram\": \"Your data stack\"}}"}>{" "}
            <div className="sg-tr" role="tablist" aria-label={c.stage.startupStages}>
              <i className="sg-rl" aria-hidden="true">
                <i />
              </i>
              <button type="button" className="sg-s on" role="tab" id="sgt0" aria-selected="true" tabIndex={0} aria-controls="sgp" data-k="0">
                <small>{c.stage.preSeedAndSeed}
                </small>
                <b>{c.stage.firstUsers}
                </b>
                <em className="sg-sh">{c.stage.seed}
                </em>
              </button>
              <button type="button" className="sg-s" role="tab" id="sgt1" aria-selected="false" tabIndex={-1} aria-controls="sgp" data-k="1">
                <small>{c.stage.seriesA}
                </small>
                <b>{c.stage.productMarketFit}
                </b>
                <em className="sg-sh">{c.stage.seriesA}
                </em>
              </button>
              <button type="button" className="sg-s" role="tab" id="sgt2" aria-selected="false" tabIndex={-1} aria-controls="sgp" data-k="2">
                <small>{c.stage.seriesBAndBeyond}
                </small>
                <b>{c.stage.scaling}
                </b>
                <em className="sg-sh">{c.stage.seriesB}
                </em>
              </button>
            </div>{" "}
            <div className="sg-p" id="sgp" role="tabpanel" aria-labelledby="sgt0">{" "}
              <div className="sg-dia">
                <p className="sg-dh">
                  <b>{c.stage.yourDataStack}
                  </b>
                  <span className="sg-key">
                    <span>
                      <i className="z-on" />{c.stage.inPlace}
                    </span>
                    <span>
                      <i className="z-lite" />{c.stage.lightVersion}
                    </span>
                    <span>
                      <i className="z-off" />{c.stage.notYet}
                    </span>
                  </span>
                </p>
                <ul className="sg-ls" id="sgL">
                  <li className="sg-ly z-on" style={{ "--i": "0" }}>
                    <span>{c.stage.eventTracking}
                    </span>
                    <em className="sg-st">{c.stage.inPlace}
                    </em>
                    <i className="sg-bar" aria-hidden="true" />
                  </li>
                  <li className="sg-ly z-lite" style={{ "--i": "1" }}>
                    <span>{c.stage.connectorsAndDatabaseCopy}
                    </span>
                    <em className="sg-st">{c.stage.lightVersion}
                    </em>
                    <i className="sg-bar" aria-hidden="true" />
                  </li>
                  <li className="sg-ly z-off" style={{ "--i": "2" }}>
                    <span>{c.stage.warehouse}
                    </span>
                    <em className="sg-st">{c.stage.notYet}
                    </em>
                    <i className="sg-bar" aria-hidden="true" />
                  </li>
                  <li className="sg-ly z-lite" style={{ "--i": "3" }}>
                    <span>{c.stage.testedMetricModels}
                    </span>
                    <em className="sg-st">{c.stage.lightVersion}
                    </em>
                    <i className="sg-bar" aria-hidden="true" />
                  </li>
                  <li className="sg-ly z-on" style={{ "--i": "4" }}>
                    <span>{c.stage.dashboards}
                    </span>
                    <em className="sg-st">{c.stage.inPlace}
                    </em>
                    <i className="sg-bar" aria-hidden="true" />
                  </li>
                  <li className="sg-ly z-off" style={{ "--i": "5" }}>
                    <span>{c.stage.dataForAI}
                    </span>
                    <em className="sg-st">{c.stage.notYet}
                    </em>
                    <i className="sg-bar" aria-hidden="true" />
                  </li>
                  <li className="sg-ly z-off" style={{ "--i": "6" }}>
                    <span>{c.stage.streaming}
                    </span>
                    <em className="sg-st">{c.stage.notYet}
                    </em>
                    <i className="sg-bar" aria-hidden="true" />
                  </li>
                  <li className="sg-ly z-off" style={{ "--i": "7" }}>
                    <span>{c.stage.governanceAndCostControl}
                    </span>
                    <em className="sg-st">{c.stage.notYet}
                    </em>
                    <i className="sg-bar" aria-hidden="true" />
                  </li>
                </ul>
              </div>{" "}
              <div className="sg-info" aria-live="polite">
                <div className="sg-iw">{" "}
                  <p className="sg-nm" id="sgM">
                    <b>{c.stage.firstUsers}
                    </b>
                    <span>{c.stage.preSeedAndSeed}
                    </span>
                  </p>
                  <p className="sg-need" id="sgD">{c.stage.productAnalyticsAndOne}
                  </p>{" "}
                  <p className="sg-k">{c.stage.buildNow}
                  </p>
                  <ul className="sg-now" id="sgB">
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.stage.anEventTrackingPlan}
                      </span>
                    </li>
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.stage.aReadCopyOf}
                      </span>
                    </li>
                    <li>
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.stage.simpleDashboardsForUsage}
                      </span>
                    </li>
                  </ul>{" "}
                  <div className="sg-two">
                    <div>
                      <p className="sg-k">{c.stage.skipForNow}
                      </p>
                      <p className="sg-skip" id="sgX">{c.stage.aSeparateWarehouseStreaming}
                      </p>
                    </div>{" "}
                    <div>
                      <p className="sg-k">{c.stage.timeForTheNext}
                      </p>
                      <p className="sg-nx" id="sgN">{c.stage.youHaveMoreThan}
                      </p>
                    </div>
                  </div>{" "}
                  <p className="sg-k">{c.stage.aTypicalStack}
                  </p>
                  <ul className="sg-tl" id="sgT">
                    <li>{c.stage.postHog}
                    </li>
                    <li>{c.stage.postgreSQL}
                    </li>
                    <li>{c.stage.dbt}
                    </li>
                    <li>{c.stage.metabase}
                    </li>
                  </ul>{" "}
                </div>
              </div>{" "}
            </div>{" "}
          </div>
        </div>{" "}
        <div className="qfoot sg-f" data-rv="">
          <a href="/contact" className="lk">
            <span>{c.stage.askWhichStageYour}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
