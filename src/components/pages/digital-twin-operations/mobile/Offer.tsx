/* digital-twin-operations · mobile · section "offer". Words live in src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threePartsOfEvery}
          </h2>
          <p className="ld rv">{c.offer.weMapTheReal}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01WorkflowMapping}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.offer.workflowMapping}
            </span>
            <span className="fs">{c.run.map}
            </span>
          </button>
          <div className="viz vz-dt1" aria-hidden="true">
            <span className="vz-t">{c.offer.recordsReadIntoThe}
            </span>
            <ul className="fd1">
              <li>
                <div>
                  <b>{c.what.eRP}
                  </b>
                  <small>{c.offer.ordersAndInvoices}
                  </small>
                </div>
                <em data-ok="Read">{c.offer.checking}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.what.helpdesk}
                  </b>
                  <small>{c.offer.ticketsAndHandoffs}
                  </small>
                </div>
                <em data-ok="Read">{c.offer.checking}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.warehouseSystem}
                  </b>
                  <small>{c.offer.picksAndShipments}
                  </small>
                </div>
                <em data-ok="Read">{c.offer.checking}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.what.hRSystem}
                  </b>
                  <small>{c.offer.joinersAndAccessRequests}
                  </small>
                </div>
                <em data-ok="Read">{c.offer.checking}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.whereDoesTheWork}
            </h3>
            <p>{c.offer.weJoinTheTime}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.readOnlyConnectionsTo}
                  </li>
                  <li>{c.offer.oneEventLogCase}
                  </li>
                  <li>{c.offer.theRealRoutesWith}
                  </li>
                  <li>{c.offer.eachRouteCheckedWith}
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
                    </svg>{c.offer.eventLog}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.routeMap}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.ownerChecks}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.python}
              </i>
              <i>{c.offer.sQL}
              </i>
              <i>{c.offer.dbt}
              </i>
              <i>{c.offer.pM4Py}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutMappingA}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02SimulationAnd}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.offer.simulationAndForecasting}
            </span>
            <span className="fs">{c.what.model}
            </span>
          </button>
          <div className="viz vz-dt2" aria-hidden="true">
            <span className="vz-t">{c.offer.ticketsResolvedPerDay}
            </span>{" "}
            <svg className="fc2" viewBox="0 0 400 150" preserveAspectRatio="none">
              <path className="g" d="M0 35H400M0 75H400M0 115H400" />
              <path className="band" d="M0 86 C40 78 70 92 110 74 S170 58 210 66 S290 46 330 54 S380 40 400 42 L400 70 C380 68 360 82 330 80 S250 92 210 92 S150 84 110 100 S40 106 0 112Z" />
              <path className="act" pathLength="400" d="M0 100 C40 92 70 106 110 86 S170 72 210 80 S290 58 330 68 S380 54 400 56" />
              <path className="fc" d="M0 98 C40 90 72 102 110 88 S172 70 210 78 S288 60 330 66 S378 52 400 54" />
            </svg>{" "}
            <p className="fc2-k">
              <span>
                <i className="a" />{c.offer.actual}
              </span>
              <span>
                <i className="f" />{c.offer.replay}
              </span>
              <b className="okb">{c.offer.within3OfLast}
              </b>
            </p>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.canWeTrustWhat}
            </h3>
            <p>{c.offer.weTurnTheMap}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.arrivalRatesRoutingRules}
                  </li>
                  <li>{c.offer.staffApproversAndWorking}
                  </li>
                  <li>{c.offer.aReplayOfLast}
                  </li>
                  <li>{c.offer.forecastsOfQueuesAnd}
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
                    </svg>{c.offer.simulationModel}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.replayCheck}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.forecasts}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.python}
              </i>
              <i>{c.offer.simPy}
              </i>
              <i>{c.offer.apromore}
              </i>
              <i>{c.offer.mLflow}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutBuildingThe}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03DecisionTesting}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.offer.decisionTestingAndTracking}
            </span>
            <span className="fs">{c.offer.decide}
            </span>
          </button>
          <div className="viz vz-dt3" aria-hidden="true">
            <span className="vz-t">{c.offer.decisionNoteSample}
            </span>
            <div className="ag3">
              <b>{c.offer.raiseTheApprovalLimit}
              </b>
              <p>{c.offer.simulatedOnLastQuarter}
              </p>{" "}
              <ul>
                <li>
                  <span>{c.offer.stepItActsOn}
                  </span>
                  <b>{c.offer.approval}
                  </b>
                </li>
                <li>
                  <span>{c.offer.assumption}
                  </span>
                  <b>{c.offer.repeatSuppliersMake60}
                  </b>
                </li>
                <li>
                  <span>{c.offer.tracked}
                  </span>
                  <b>{c.offer.daysToPurchaseOrder}
                  </b>
                </li>
              </ul>
              <div className="ag3-a">
                <s className="ap">{c.offer.signOff}
                </s>
                <s>{c.offer.sendBack}
                </s>
              </div>
              <em>
                <svg viewBox="0 0 12 12">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>{c.offer.signedOffByThe}
              </em>
            </div>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.whichChangeAndDid}
            </h3>
            <p>{c.offer.weTestTheChanges}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.scenariosForEachChange}
                  </li>
                  <li>{c.offer.aDecisionNoteYour}
                  </li>
                  <li>{c.offer.alertsWhenAQueue}
                  </li>
                  <li>{c.offer.weeklyTrackingOfThe}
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
                    </svg>{c.offer.scenarios}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.decisionNotes}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.trackingAgainstToday}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.python}
              </i>
              <i>{c.offer.react}
              </i>
              <i>{c.offer.powerBI}
              </i>
              <i>{c.offer.rESTAPIs}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutTestingA}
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
              <path d="M13 8H3M7 4 3 8l4 4" />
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
