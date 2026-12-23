/* digital-twin-physical-assets · mobile · section "offer". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s gy" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.whatWeBuildFor}
          </h2>
          <p className="ld rv">{c.offer.threePiecesSizedTo}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01ConnectYour}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.offer.connectYourMachines}
            </span>
            <span className="fs">{c.offer.data}
            </span>
          </button>
          <div className="viz vz-dt1" aria-hidden="true">
            <span className="vz-t">{c.offer.dataFeedsSample}
            </span>
            <ul className="fd1">
              <li>
                <div>
                  <b>{c.offer.pLCTags}
                  </b>
                  <small>{c.offer.currentPressureRunHours}
                  </small>
                </div>
                <em data-ok="Fresh">{c.offer.checking}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.twin.vibrationSensor}
                  </b>
                  <small>{c.offer.driveEndBearing}
                  </small>
                </div>
                <em data-ok="Fresh">{c.offer.checking}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.energyMeter}
                  </b>
                  <small>{c.offer.kWhPerShift}
                  </small>
                </div>
                <em data-ok="Fresh">{c.offer.checking}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.twin.maintenanceLog}
                  </b>
                  <small>{c.offer.jobsAndParts}
                  </small>
                </div>
                <em data-ok="Fresh">{c.offer.checking}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.eRP}
                  </b>
                  <small>{c.offer.sparesInStock}
                  </small>
                </div>
                <em data-ok="Fresh">{c.offer.checking}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.canWeSeeEvery}
            </h3>
            <p>{c.offer.weBringTheReadings}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.value.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.linksToYourPLCs}
                  </li>
                  <li>{c.offer.energyMaintenanceAndSpares}
                  </li>
                  <li>{c.offer.aMapOfEach}
                  </li>
                  <li>{c.offer.checksThatFlagA}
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
                    </svg>{c.offer.liveMachineFeeds}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.assetModel}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.dataChecks}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.oPCUA}
              </i>
              <i>{c.offer.mQTT}
              </i>
              <i>{c.offer.python}
              </i>
              <i>{c.offer.timescaleDB}
              </i>
              <i>{c.offer.grafana}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutConnectingYour}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02ModelsThat}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.offer.modelsThatUnderstandThem}
            </span>
            <span className="fs">{c.offer.models}
            </span>
          </button>
          <div className="viz vz-dt2" aria-hidden="true">
            <span className="vz-t">{c.offer.bearingVibrationNext14}
            </span>{" "}
            <svg className="fc2" viewBox="0 0 400 150" preserveAspectRatio="none">
              <path className="g" d="M0 35H400M0 75H400M0 115H400" />
              <path className="band" d="M220 62 C260 54 300 44 340 30 L400 20 L400 86 L340 88 C300 94 260 97 220 93Z" />
              <path className="act" d="M0 108 C30 100 60 106 90 90 S150 86 180 79 S210 81 220 78" />
              <path className="fc" d="M220 78 C260 74 300 66 340 57 L400 50" />
              <line className="now" x1="220" y1="8" x2="220" y2="142" />
            </svg>{" "}
            <p className="fc2-k">
              <span>
                <i className="a" />{c.offer.actual}
              </span>
              <span>
                <i className="f" />{c.top.forecast}
              </span>
              <b>{c.twin.alarmInAbout9}
              </b>
            </p>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.howHealthyIsEach}
            </h3>
            <p>{c.offer.weBuildModelsThat}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.value.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.aHealthScoreAnd}
                  </li>
                  <li>{c.offer.processModelsThatLink}
                  </li>
                  <li>{c.offer.simulationsOfNewSettings}
                  </li>
                  <li>{c.offer.accuracyCheckedAgainstYour}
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
                    </svg>{c.offer.healthScores}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.processModels}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.accuracyReport}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.python}
              </i>
              <i>{c.offer.scikitLearn}
              </i>
              <i>{c.offer.pyTorch}
              </i>
              <i>{c.offer.simPy}
              </i>
              <i>{c.offer.mLflow}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutConditionAnd}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03ScreensAlerts}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.offer.screensAlertsAndAgents}
            </span>
            <span className="fs">{c.offer.agents}
            </span>
          </button>
          <div className="viz vz-dt3" aria-hidden="true">
            <span className="vz-t">{c.offer.maintenanceAgentSample}
            </span>
            <div className="ag3">
              <b>{c.offer.changeTheDriveEnd}
              </b>
              <p>{c.offer.vibrationIsRisingAnd}
              </p>{" "}
              <ul>
                <li>
                  <span>{c.offer.riskOfAStop}
                  </span>
                  <b>{c.offer.avoided}
                  </b>
                </li>
                <li>
                  <span>{c.offer.plannedWork}
                  </span>
                  <b>{c.offer.about6Hours}
                  </b>
                </li>
                <li>
                  <span>{c.offer.sparePart}
                  </span>
                  <b>{c.offer.inStock}
                  </b>
                </li>
              </ul>
              <div className="ag3-a">
                <s className="ap">{c.twin.approve}
                </s>
                <s>{c.offer.reject}
                </s>
              </div>
              <em>
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.twin.approvedByMaintenanceLead}
              </em>
            </div>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.whoActsOnIt}
            </h3>
            <p>{c.offer.wePutTheTwin}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.value.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.aClearScreenFor}
                  </li>
                  <li>{c.offer.alertsThatReachThe}
                  </li>
                  <li>{c.offer.agentsThatSuggestThe}
                  </li>
                  <li>{c.offer.oneLiveViewAcross}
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
                    </svg>{c.offer.machineScreens}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.alertsAndAgents}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.multiPlantView}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.langGraph}
              </i>
              <i>{c.offer.react}
              </i>
              <i>{c.offer.nodeJs}
              </i>
              <i>{c.offer.rESTAPIs}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutAgentsAnd}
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
          <b>{c.offer.notSureWhereTo}
          </b>{" "}{c.offer.wellTellYouWhich}
        </p>{" "}
        <div className="lr6 rv">
          <p className="nx6-k">{c.offer.dataNotReadyYet}
          </p>
          <a className="tl" href="/ai-transformation/prepare-your-data-and-systems">
            <span>{c.offer.prepareYourDataAnd}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.offer.readyToTakeAI}
          </p>
          <a className="tl" href="/ai-transformation/put-ai-to-work">
            <span>{c.offer.putAIToWork}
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
