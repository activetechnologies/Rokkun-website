/* data-and-systems · mobile · section "offer". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threeOfferingsTogetherData}
          </h2>
          <p className="ld rv">{c.offer.weRecommendTheMix2}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show21Data}>
            <b>{c.offer.s21}
            </b>
            <span>{c.offer.data}
            </span>
          </button>
          <div className="viz vz-pipe" aria-hidden="true">
            <span className="vz-t">{c.offer.sampleRunIllustrative}
            </span>
            <div className="pp">
              <div className="pp-s">
                <span>{c.top.cRM}
                </span>
                <span>{c.top.eRP}
                </span>
                <span>{c.offer.files}
                </span>
                <span>{c.offer.docs}
                </span>
              </div>
              <svg className="pp-l" viewBox="0 0 100 120" preserveAspectRatio="none">
                <path d="M0 15 C50 15 50 60 100 60" />
                <path d="M0 45 C50 45 50 60 100 60" />
                <path d="M0 75 C50 75 50 60 100 60" />
                <path d="M0 105 C50 105 50 60 100 60" />
              </svg>
              <div className="pp-p">
                <b>{c.offer.governedPlatform}
                </b>
                <span>
                  <em id="ppn">{"0"}
                  </em>{" "}{c.offer.recordsLoaded}
                </span>
                <span>{c.offer.lineageTraced}
                </span>
              </div>
            </div>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.canAIReachAnd}
            </h3>
            <p>{c.offer.weConnectYourSources}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.batchAndStreamingPipelines2}
                  </li>
                  <li>{c.offer.warehousesAndLakehouses}
                  </li>
                  <li>{c.offer.businessModelsInDbt}
                  </li>
                  <li>{c.offer.qualityLineageAndFreshness}
                  </li>
                  <li>{c.offer.documentsIndexedForAI2}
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
                    </svg>{c.offer.productionPipelines}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.curatedDatasets}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.scope.qualityChecks}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.snowflake}
              </i>
              <i>{c.offer.databricks}
              </i>
              <i>{c.offer.bigQuery}
              </i>
              <i>{c.offer.dbt}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutDataEngineering}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show22BI}>
            <b>{c.offer.s22}
            </b>
            <span>{c.offer.bI}
            </span>
          </button>
          <div className="viz vz-one" aria-hidden="true">
            <span className="vz-t">{c.offer.revenueThisQuarterSample}
            </span>
            <div className="on3">
              <div className="on-r">
                <span>{c.offer.salesReport}
                </span>
                <b>{c.offer.s431M}
                </b>
              </div>
              <div className="on-r">
                <span>{c.offer.financeReport}
                </span>
                <b>{c.offer.s418M}
                </b>
              </div>
              <div className="on-r">
                <span>{c.offer.opsDashboard}
                </span>
                <b>{c.offer.s396M}
                </b>
              </div>
              <div className="on-1">
                <span>{c.offer.oneDefinition}
                  <small>{c.offer.ownerFinance}
                  </small>
                </span>
                <b>{c.offer.s418M}
                </b>
              </div>
            </div>
            <span className="vz-n on-c">
              <b>{"3"}
              </b>{" "}{c.offer.versions}
            </span>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.willEveryoneUseThe}
            </h3>
            <p>{c.offer.weAgreeOneSet}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.kPIDefinitions}
                  </li>
                  <li>{c.offer.governedSemanticLayer}
                  </li>
                  <li>{c.offer.dashboardsAndAlerts}
                  </li>
                  <li>{c.offer.baselineReport}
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
                    </svg>{c.offer.kPIDefinitions}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.dashboards}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.baselineReport}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.tableau}
              </i>
              <i>{c.offer.powerBI}
              </i>
              <i>{c.offer.apacheSuperset}
              </i>
              <i>{c.offer.grafana}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutBIAnd}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show23Systems}>
            <b>{c.offer.s23}
            </b>
            <span>{c.offer.integration}
            </span>
          </button>
          <div className="viz vz-log" aria-hidden="true">
            <span className="vz-t">{c.offer.integrationLogSample}
            </span>
            <ol className="lg" id="lg" />
            <span className="vz-n lg-s">
              <i />{c.offer.listeningForEvents}
            </span>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.canAIWorkInside}
            </h3>
            <p>{c.offer.weConnectAITo}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.aPIIntegration}
                  </li>
                  <li>{c.offer.eventsAndQueues}
                  </li>
                  <li>{c.offer.controlledWriteback}
                  </li>
                  <li>{c.offer.stagedModernisation}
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
                    </svg>{c.offer.readAndWriteIntegrations}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.testedOnLiveData}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.nodeJs}
              </i>
              <i>{c.offer.python}
              </i>
              <i>{c.offer.rESTAPIs}
              </i>
              <i>{c.offer.kafka}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutSystemsIntegration}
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
          <button className="cb" type="button" data-d="-1" aria-label={c.offer.previousOffering}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 8H3M7 4L3 8l4 4" />
            </svg>
          </button>
          <button className="cb" type="button" data-d="1" aria-label={c.offer.nextOffering}>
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
          <b>{c.offer.vendorNeutral}
          </b>{" "}{c.offer.weRecommendThePlatform}
        </p>{" "}
        <p className="wl-n rv">
          <b>{c.offer.newAppsOrReplacing}
          </b>
          <a className="tl" href="/ai-first-software/build">
            <span>{c.offer.buildAIFirstSoftware}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <a className="tl" href="/ai-first-software/modernise">
            <span>{c.offer.moderniseExistingSystems}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
