/* data-engineering · desktop · section "stage". Words live in src/content/pages/data-engineering.ts. */
import { content, stages, stageWords } from '@/content/pages/data-engineering';

const c = content.sections;

export default function Stage() {
  return (
    <section className="sec" id="stage">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.stage.stageByStage}
            </p>
            <h2 className="h2" data-rv="">{c.stage.theDataStackYour}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.stage.mostStartupsEitherBuild}
          </p>
        </div>{" "}
        <div data-rv="">
          <div className="sg" id="sg" data-s="0" data-sg={JSON.stringify({ s: stages, L: stageWords })}>{" "}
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
      </div>{" "}
    </section>
  );
}
