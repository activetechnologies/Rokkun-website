/* data-and-systems · desktop · section "offer". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec sky" id="offer">{" "}
      <div className="wrap">{" "}
        <div className="head">{" "}
          <div style={{ "maxWidth": "720px" }}>
            <p className="eb" data-rv="">{c.offer.whatWeDo}
            </p>
            <h2 className="h2 xl" data-rv="">{c.offer.threeOfferingsTogetherData}
            </h2>
          </div>{" "}
          <p data-rv="" style={{ "color": "var(--ink)", "maxWidth": "360px" }}>{c.offer.weRecommendTheMix}
          </p>{" "}
        </div>{" "}
        <div className="bento" id="bento">{" "}
          <article className="bt bt-a" data-k="a">{" "}
            <div className="bt-top">
              <span className="num">{c.offer.s21}
              </span>
              <span className="live">
                <i />{c.offer.sampleRun}
              </span>
            </div>{" "}
            <h3>{c.offer.dataEngineeringAndAI}
            </h3>
            <p className="q">{c.offer.canAIReachAnd}
            </p>{" "}
            <div className="bt-ui ui-pipe" aria-hidden="true">{" "}
              <div className="srcs">
                <span>{c.top.cRM}
                </span>
                <span>{c.top.eRP}
                </span>
                <span>{c.offer.files}
                </span>
                <span>{c.top.documents}
                </span>
              </div>{" "}
              <svg className="wires2" viewBox="0 0 120 168" preserveAspectRatio="none">
                <path className="wb" d="M0 21 C 60 21 60 84 120 84" />
                <path className="wf" d="M0 21 C 60 21 60 84 120 84" />
                <path className="wb" d="M0 63 C 60 63 60 84 120 84" />
                <path className="wf" d="M0 63 C 60 63 60 84 120 84" />
                <path className="wb" d="M0 105 C 60 105 60 84 120 84" />
                <path className="wf" d="M0 105 C 60 105 60 84 120 84" />
                <path className="wb" d="M0 147 C 60 147 60 84 120 84" />
                <path className="wf" d="M0 147 C 60 147 60 84 120 84" />
              </svg>{" "}
              <div className="plat">
                <p className="pt">{c.offer.governedPlatform}
                </p>
                <p className="pv">
                  <b data-to="864120">{"0"}
                  </b>
                  <small>{c.offer.recordsLoaded}
                  </small>
                </p>{" "}
                <ul>
                  <li>
                    <span className="okc">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.top.duplicatesMerged}{" "}
                    <b data-to="1406">{"0"}
                    </b>
                  </li>
                  <li>
                    <span className="okc">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.offer.freshness}{" "}
                    <b>{c.top.s2Min}
                    </b>
                  </li>
                  <li>
                    <span className="okc">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </span>{c.offer.lineageTraced}
                  </li>
                </ul>
              </div>{" "}
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.snowflakeDatabricksBigQueryDbt}{" "}
                <span className="more">{c.offer.more}
                </span>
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
                  <span>{c.offer.s21}
                  </span>{c.offer.dataEngineeringAndAI}
                </p>
                <p className="lb">{c.offer.weDeliver}
                </p>
                <ul>
                  <li>{c.offer.batchAndStreamingPipelines}
                  </li>
                  <li>{c.offer.warehousesAndLakehousesWith}
                  </li>
                  <li>{c.offer.qualityChecksLineageAnd}
                  </li>
                  <li>{c.offer.documentsIndexedForAI}
                  </li>
                </ul>
                <p className="lb" style={{ "marginTop": "16px" }}>{c.offer.youGet}
                </p>
                <p className="yg">{c.offer.aGovernedDataPlatform}
                </p>
              </div>
            </div>{" "}
          </article>{" "}
          <article className="bt bt-b" data-k="b">{" "}
            <div className="bt-top">
              <span className="num">{c.offer.s22}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.bIAndAnalytics}
            </h3>
            <p className="q">{c.offer.willEveryoneUseThe}
            </p>{" "}
            <div className="bt-ui ui-kpi" aria-hidden="true">{" "}
              <p className="kq">{c.offer.revenueThisQuarter}
              </p>{" "}
              <div className="kvs">{" "}
                <div className="kv" style={{ "--y": "0" }}>
                  <span>{c.offer.salesReport}
                  </span>
                  <b>{c.offer.s431M}
                  </b>
                </div>{" "}
                <div className="kv" style={{ "--y": "1" }}>
                  <span>{c.offer.financeReport}
                  </span>
                  <b>{c.offer.s418M}
                  </b>
                </div>{" "}
                <div className="kv" style={{ "--y": "2" }}>
                  <span>{c.offer.opsDashboard}
                  </span>
                  <b>{c.offer.s396M}
                  </b>
                </div>{" "}
                <span className="kbad">{c.offer.s3Versions}
                </span>{" "}
                <div className="kone">
                  <b>{c.offer.s418M}
                  </b>
                  <span className="chip c-hi">{c.offer.oneDefinition}
                  </span>
                  <span className="chip c-n">{c.offer.ownerFinance}
                  </span>
                </div>{" "}
              </div>{" "}
              <ul className="kdefs">
                <li>
                  <span className="okc">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </span>{c.offer.revenue}
                  <em>{c.offer.ownerFinance}
                  </em>
                </li>
                <li>
                  <span className="okc">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </span>{c.offer.costPerCompletedCase}
                  <em>{c.offer.ownerOperations}
                  </em>
                </li>
                <li>
                  <span className="okc">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </span>{c.offer.handlingTime}
                  <em>{c.offer.ownerOperations}
                  </em>
                </li>
              </ul>{" "}
              <div className="kbars">
                <i style={{ "--h": "48%", "--d": "0ms" }} />
                <i style={{ "--h": "56%", "--d": "70ms" }} />
                <i style={{ "--h": "52%", "--d": "140ms" }} />
                <i style={{ "--h": "63%", "--d": "210ms" }} />
                <i style={{ "--h": "60%", "--d": "280ms" }} />
                <i style={{ "--h": "71%", "--d": "350ms" }} />
                <i style={{ "--h": "68%", "--d": "420ms" }} />
                <i style={{ "--h": "78%", "--d": "490ms" }} />
                <em>{c.offer.baseline}
                </em>
              </div>{" "}
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.tableauPowerBIApache}{" "}
                <span className="more">{c.offer.more}
                </span>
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
                  <span>{c.offer.s22}
                  </span>{c.offer.bIAndAnalytics}
                </p>
                <p className="lb">{c.offer.weDeliver}
                </p>
                <ul>
                  <li>{c.offer.kPIDefinitionsAgreedWith}
                  </li>
                  <li>{c.offer.dashboardsAndOperationalAlerts}
                  </li>
                  <li>{c.offer.aBaselineReportBefore}
                  </li>
                </ul>
                <p className="lb" style={{ "marginTop": "16px" }}>{c.offer.youGet}
                </p>
                <p className="yg">{c.offer.kPIDefinitionsAGoverned}
                </p>
              </div>
            </div>{" "}
          </article>{" "}
          <article className="bt bt-c" data-k="c">{" "}
            <div className="bt-top">
              <span className="num">{c.offer.s23}
              </span>
              <span className="live">
                <i />{c.offer.sampleLog}
              </span>
            </div>{" "}
            <h3>{c.offer.systemsIntegration}
            </h3>
            <p className="q">{c.offer.canAIWorkInside}
            </p>{" "}
            <div className="bt-ui ui-log" aria-hidden="true">
              <div className="logbar">
                <i />
                <i />
                <i />
                <span>{c.offer.integrationLog}
                </span>
              </div>
              <div className="lines" id="loglines">
                <p className="m cur">{c.offer.listeningForEvents}
                </p>
              </div>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.nodeJsPythonREST}{" "}
                <span className="more">{c.offer.more}
                </span>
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
                  <span>{c.offer.s23}
                  </span>{c.offer.systemsIntegration}
                </p>
                <p className="lb">{c.offer.weDeliver}
                </p>
                <ul>
                  <li>{c.offer.aPIIntegrationWithYour}
                  </li>
                  <li>{c.offer.eventsAndQueuesSo}
                  </li>
                  <li>{c.offer.controlledWritebackEveryWrite}
                  </li>
                  <li>{c.offer.whereAnOlderSystem}
                  </li>
                </ul>
                <p className="lb" style={{ "marginTop": "16px" }}>{c.offer.youGet}
                </p>
                <p className="yg">{c.offer.integrationsAICanRead}
                </p>
              </div>
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">{" "}
          <p className="bs-vn">
            <b>{c.offer.vendorNeutral}
            </b>{" "}{c.offer.weRecommendThePlatform}
          </p>{" "}
          <p className="bs-l">
            <span>{c.offer.newAppsOrPortals}
            </span>
            <a href="/ai-first-software/build" className="lk">
              <span>{c.offer.buildAIFirstSoftware}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>{" "}
          <p className="bs-l">
            <span>{c.offer.replacingASystem}
            </span>
            <a href="/ai-first-software/modernise" className="lk">
              <span>{c.offer.moderniseExistingSystems}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
