/* digital-twin-operations · desktop · section "offer". Words live in src/content/pages/digital-twin-operations.ts. */
import LinkedText from '@/components/shared/LinkedText';
import { content } from '@/content/pages/digital-twin-operations';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec sky" id="offer">{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.offer.whatWeDo}
            </p>
            <h2 className="h2" data-rv="">{c.offer.threePartsOfEvery}
            </h2>
          </div>{" "}
          <p data-rv="">{c.offer.weMapTheReal}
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
            <h3>{c.offer.workflowMapping}
            </h3>
            <p className="q">{c.offer.whereDoesTheWork}
            </p>{" "}
            <div className="bt-ui dv1" role="img" aria-label={c.offer.illustrationFourSystemsRead}>
              <p className="dv-h">
                <span>{c.offer.recordsReadIntoThe}
                </span>
                <b id="dv1n">{c.offer.s0Of4Read}
                </b>
              </p>
              <ul className="dv1-l">
                <li>
                  <span>{c.what.eRP}
                  </span>
                  <small>{c.offer.ordersAndInvoices}
                  </small>
                  <em className="fz" data-ok="Read">{c.offer.checking}
                  </em>
                </li>
                <li>
                  <span>{c.what.helpdesk}
                  </span>
                  <small>{c.offer.ticketsAndHandoffs}
                  </small>
                  <em className="fz" data-ok="Read">{c.offer.checking}
                  </em>
                </li>
                <li>
                  <span>{c.offer.warehouseSystem}
                  </span>
                  <small>{c.offer.picksAndShipments}
                  </small>
                  <em className="fz" data-ok="Read">{c.offer.checking}
                  </em>
                </li>
                <li>
                  <span>{c.what.hRSystem}
                  </span>
                  <small>{c.offer.joinersAndAccessRequests}
                  </small>
                  <em className="fz" data-ok="Read">{c.offer.checking}
                  </em>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.pythonSQLDbtPM4Py}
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
                  </span>{c.offer.workflowMapping}
                </p>
                <ul>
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
            <h3>{c.offer.simulationAndForecasting}
            </h3>
            <p className="q">{c.offer.canWeTrustWhat}
            </p>{" "}
            <div className="bt-ui dv2" role="img" aria-label={c.offer.illustrationTheModelsReplay}>
              <p className="dv-h">
                <span>{c.offer.ticketsResolvedPerDay}
                </span>
                <b>{c.offer.lastQuarter}
                </b>
              </p>{" "}
              <svg className="dv2-c" viewBox="0 0 400 170" preserveAspectRatio="none" aria-hidden="true">
                <path className="g" d="M0 40H400M0 85H400M0 130H400" />
                <path className="band" d="M0 98 C40 90 70 104 110 86 S170 70 210 78 S290 58 330 66 S380 52 400 54 L400 82 C380 80 360 94 330 92 S250 104 210 104 S150 96 110 112 S40 118 0 124Z" />
                <path className="act" pathLength="400" d="M0 112 C40 104 70 118 110 98 S170 84 210 92 S290 70 330 80 S380 66 400 68" />
                <path className="fc" d="M0 110 C40 102 72 114 110 100 S172 82 210 90 S288 72 330 78 S378 64 400 66" />
              </svg>{" "}
              <p className="dv2-k">
                <span>
                  <i className="a" />{c.offer.actual}
                </span>
                <span>
                  <i className="f" />{c.offer.replay}
                </span>
                <span>
                  <i className="b" />{c.offer.likelyRange}
                </span>
                <b>{c.offer.within3OfLast}
                </b>
              </p>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.pythonSimPyApromoreMLflow}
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
                  </span>{c.offer.simulationAndForecasting}
                </p>
                <ul>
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
            <h3>{c.offer.decisionTestingAndTracking}
            </h3>
            <p className="q">{c.offer.whichChangeAndDid}
            </p>{" "}
            <div className="bt-ui dv3" role="img" aria-label={c.offer.illustrationATestedChange}>
              <p className="dv-h">
                <span>{c.offer.decisionNoteSample}
                </span>
                <b>{c.offer.needsSignOff}
                </b>
              </p>{" "}
              <div className="dv3-c">
                <p className="dv3-t">{c.offer.raiseTheApprovalLimit}
                </p>
                <p className="dv3-w">{c.offer.simulatedOnLastQuarter}
                </p>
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
                <div className="dv3-a">
                  <s className="ap" id="dv3a">{c.offer.signOff}
                  </s>
                  <s>{c.offer.sendBack}
                  </s>
                </div>
              </div>{" "}
              <p className="dv3-f" id="dv3f">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
                <span>{c.offer.signedOffByThe}
                </span>
              </p>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.pythonReactPowerBI}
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
                  </span>{c.offer.decisionTestingAndTracking}
                </p>
                <ul>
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
