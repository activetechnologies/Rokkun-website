/* digital-twin-physical-assets · desktop · section "offer". Words live in src/content/pages/digital-twin-physical-assets.ts. */
import LinkedText from '@/components/shared/LinkedText';
import { content } from '@/content/pages/digital-twin-physical-assets';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec sky" id="offer">{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.offer.whatWeDo}
            </p>
            <h2 className="h2" data-rv="">{c.offer.whatWeBuildFor}
            </h2>
          </div>{" "}
          <p data-rv="">{c.offer.threePiecesSizedTo}
          </p>
        </div>{" "}
        <div className="bento" id="bento">{" "}
          <article className="bt" data-k="0">{" "}
            <div className="bt-top">
              <span className="num">{"01"}
              </span>
              <span className="live">
                <i />{c.top.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.connectYourMachines}
            </h3>
            <p className="q">{c.offer.canWeSeeEvery}
            </p>{" "}
            <div className="bt-ui dv1" role="img" aria-label={c.offer.illustrationDataFeedsInto}>
              <p className="dv-h">
                <span>{c.offer.dataFeedsSample}
                </span>
                <b id="dv1n">{c.offer.s0Of5Fresh}
                </b>
              </p>
              <ul className="dv1-l">
                <li>
                  <span>{c.offer.pLCTags}
                  </span>
                  <small>{c.offer.currentPressureRunHours}
                  </small>
                  <em className="fz" data-ok="Fresh">{c.offer.checking}
                  </em>
                </li>
                <li>
                  <span>{c.twin.vibrationSensor}
                  </span>
                  <small>{c.offer.driveEndBearing}
                  </small>
                  <em className="fz" data-ok="Fresh">{c.offer.checking}
                  </em>
                </li>
                <li>
                  <span>{c.offer.energyMeter}
                  </span>
                  <small>{c.offer.kWhPerShift}
                  </small>
                  <em className="fz" data-ok="Fresh">{c.offer.checking}
                  </em>
                </li>
                <li>
                  <span>{c.twin.maintenanceLog}
                  </span>
                  <small>{c.offer.jobsAndParts}
                  </small>
                  <em className="fz" data-ok="Fresh">{c.offer.checking}
                  </em>
                </li>
                <li>
                  <span>{c.offer.eRP}
                  </span>
                  <small>{c.offer.sparesInStock}
                  </small>
                  <em className="fz" data-ok="Fresh">{c.offer.checking}
                  </em>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.oPCUAMQTTPython}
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
                  </span>{c.offer.connectYourMachines}
                </p>
                <ul>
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
            </div>{" "}
          </article>
          <article className="bt" data-k="1">{" "}
            <div className="bt-top">
              <span className="num">{"02"}
              </span>
              <span className="live">
                <i />{c.top.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.modelsThatUnderstandThem}
            </h3>
            <p className="q">{c.offer.howHealthyIsEach}
            </p>{" "}
            <div className="bt-ui dv2" role="img" aria-label={c.offer.illustrationAForecastLine}>
              <p className="dv-h">
                <span>{c.offer.bearingVibrationNext14}
                </span>
                <b>{c.top.forecast}
                </b>
              </p>{" "}
              <svg className="dv2-c" viewBox="0 0 400 170" preserveAspectRatio="none" aria-hidden="true">
                <path className="g" d="M0 40H400M0 85H400M0 130H400" />
                <path className="band" d="M220 70 C260 60 300 50 340 34 L400 22 L400 96 L340 98 C300 104 260 108 220 104Z" />
                <path className="act" d="M0 120 C30 112 60 118 90 100 S150 96 180 88 S210 90 220 87" />
                <path className="fc" d="M220 87 C260 82 300 74 340 64 L400 56" />
                <line className="now" x1="220" y1="10" x2="220" y2="160" />
              </svg>{" "}
              <p className="dv2-k">
                <span>
                  <i className="a" />{c.offer.actual}
                </span>
                <span>
                  <i className="f" />{c.top.forecast}
                </span>
                <span>
                  <i className="b" />{c.offer.likelyRange}
                </span>
                <b>{c.twin.alarmInAbout9}
                </b>
              </p>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.pythonScikitLearnPyTorch}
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
                  </span>{c.offer.modelsThatUnderstandThem}
                </p>
                <ul>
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
            </div>{" "}
          </article>
          <article className="bt" data-k="2">{" "}
            <div className="bt-top">
              <span className="num">{"03"}
              </span>
              <span className="live">
                <i />{c.top.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.screensAlertsAndAgents}
            </h3>
            <p className="q">{c.offer.whoActsOnIt}
            </p>{" "}
            <div className="bt-ui dv3" role="img" aria-label={c.offer.illustrationAnAgentSuggests}>
              <p className="dv-h">
                <span>{c.offer.maintenanceAgentSample}
                </span>
                <b>{c.offer.needsApproval}
                </b>
              </p>{" "}
              <div className="dv3-c">
                <p className="dv3-t">{c.offer.changeTheDriveEnd}
                </p>
                <p className="dv3-w">{c.offer.vibrationIsRisingAnd}
                </p>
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
                <div className="dv3-a">
                  <s className="ap" id="dv3a">{c.twin.approve}
                  </s>
                  <s>{c.offer.reject}
                  </s>
                </div>
              </div>{" "}
              <p className="dv3-f" id="dv3f">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
                <span>{c.twin.approvedByMaintenanceLead}
                </span>
              </p>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.langGraphReactNodeJs}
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
                  </span>{c.offer.screensAlertsAndAgents}
                </p>
                <ul>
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
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">
          <p className="bs-vn">
            <b>{c.offer.notSureWhereTo}
            </b>{" "}<LinkedText text={c.offer.wellTellYouWhich} />
          </p>
          <p className="bs-l">
            <span>{c.offer.dataNotReadyYet}
            </span>
            <a href="/ai-transformation/prepare-your-data-and-systems" className="lk">
              <span>{c.offer.prepareYourDataAnd}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
          <p className="bs-l">
            <span>{c.offer.readyToTakeAI}
            </span>
            <a href="/ai-transformation/put-ai-to-work" className="lk">
              <span>{c.offer.putAIToWork}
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
