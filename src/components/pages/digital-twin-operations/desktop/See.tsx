/* digital-twin-operations · desktop · section "see". Words live in src/content/pages/digital-twin-operations.ts. */
import { content } from '@/content/pages/digital-twin-operations';

const c = content.sections;

export default function See() {
  return (
    <section className="sec" id="see">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.top.seeItWork}
            </p>
            <h2 className="h2" data-rv="">{c.see.pickAWorkflowSee}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.see.watchWorkMoveBetween}
          </p>
        </div>{" "}
        <div className="se" data-rv="">
          <div className="se-tabs se-mt" role="tablist" aria-label={c.see.chooseAWorkflow}>
            <button type="button" role="tab" id="seT0" aria-controls="seP0" aria-selected="true" tabIndex={0} data-se="0">
              <span className="se-mn">{c.see.orderToCash}
              </span>
            </button>
            <button type="button" role="tab" id="seT1" aria-controls="seP1" aria-selected="false" tabIndex={-1} data-se="1">
              <span className="se-mn">{c.see.customerService}
              </span>
            </button>
            <button type="button" role="tab" id="seT2" aria-controls="seP2" aria-selected="false" tabIndex={-1} data-se="2">
              <span className="se-mn">{c.see.fulfilment}
              </span>
            </button>
            <button type="button" role="tab" id="seT3" aria-controls="seP3" aria-selected="false" tabIndex={-1} data-se="3">
              <span className="se-mn">{c.see.procurement}
              </span>
            </button>
            <button type="button" role="tab" id="seT4" aria-controls="seP4" aria-selected="false" tabIndex={-1} data-se="4">
              <span className="se-mn">{c.see.monthEndClose}
              </span>
            </button>
            <button type="button" role="tab" id="seT5" aria-controls="seP5" aria-selected="false" tabIndex={-1} data-se="5">
              <span className="se-mn">{c.see.hiring}
              </span>
            </button>
          </div>
          <div className="se-card" id="seP0" role="tabpanel" aria-labelledby="seT0">
            <div className="xf" data-step="0">{" "}
              <div className="xf-hd">
                <div className="xf-kpi">
                  <b>
                    <span className="xf-kb">{c.see.s7Days}
                    </span>
                    <span className="xf-ka">{c.see.s54Days}
                      <i className="xf-dl">{c.see.s16DaysSooner}
                      </i>
                    </span>
                  </b>
                  <span>{c.see.fromOrderToInvoice}
                  </span>
                </div>{" "}
                <div className="xf-ti">
                  <p className="xf-tag">
                    <span data-i="0">{c.see.liveFromYourRecords}
                    </span>
                    <span data-i="1">{c.see.live}
                    </span>
                    <span data-i="2">{c.see.simulatedOnLastQuarters}
                    </span>
                    <span data-i="3">{c.see.trackedEachWeek}
                    </span>
                  </p>
                  <small>{c.see.readsERPCRMBilling}
                  </small>
                </div>
              </div>{" "}
              <div className="xf-vw">
                <div className="xf-fl">
                  <ol className="xf-cols">
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.order24117}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s1Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s1Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M2.5 8.5l6-6h5v5l-6 6z" />
                            <circle cx="10.5" cy="5.5" r="1" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.top.sales}
                          </small>
                          <b>{c.see.orderEntered}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits05Days}
                        </span>
                        <span className="xf-ta">{c.see.waits05Days}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c xf-bn">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <i className="" style={{ "--j": "1" }} />
                          <i className="xf-x" style={{ "--j": "2" }} />
                          <i className="xf-x" style={{ "--j": "3" }} />
                          <i className="xf-x" style={{ "--j": "4" }} />
                          <span className="xf-cd0">{c.see.order24124}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s9Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s3Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <circle cx="8" cy="8" r="5.5" />
                            <path d="M9.8 6.2c-.4-.7-1.1-1-1.8-1-1 0-1.8.6-1.8 1.4 0 1.9 3.6 1 3.6 2.9 0 .8-.8 1.4-1.8 1.4-.8 0-1.5-.4-1.9-1M8 4v1.2M8 10.8V12" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.top.finance}
                          </small>
                          <b>{c.see.creditCheck}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits35Days}
                        </span>
                        <span className="xf-ta">{c.see.waits22Days}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.order24131}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M2.5 8.5l6-6h5v5l-6 6z" />
                            <circle cx="10.5" cy="5.5" r="1" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.top.sales}
                          </small>
                          <b>{c.see.paymentTerms}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits15Days}
                        </span>
                        <span className="xf-ta">{c.see.waits12Days}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.order24138}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M4 2.5h8v11l-2-1.2-2 1.2-2-1.2-2 1.2z" />
                            <path d="M6 6h4M6 8.5h4" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.billing}
                          </small>
                          <b>{c.see.invoiceRaised}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits15Days}
                        </span>
                        <span className="xf-ta">{c.see.waits15Days}
                        </span>
                      </p>
                    </li>
                  </ol>
                </div>
                <div className="xf-ch" aria-hidden="true">
                  <svg viewBox="0 0 400 150" preserveAspectRatio="none">
                    <line className="bl" x1="0" x2="400" y1="36.6" y2="36.6" />
                    <polyline points="20.0,47.8 71.4,55.6 122.8,72.3 174.2,78.4 225.6,94.0 277.0,91.2 328.4,93.5 379.8,92.4" />
                  </svg>
                  <div className="xf-cd">
                    <i style={{ "left": "5.00%", "top": "31.83%" }} />
                    <i style={{ "left": "17.85%", "top": "37.04%" }} />
                    <i style={{ "left": "30.70%", "top": "48.19%" }} />
                    <i style={{ "left": "43.55%", "top": "52.28%" }} />
                    <i style={{ "left": "56.40%", "top": "62.69%" }} />
                    <i style={{ "left": "69.25%", "top": "60.83%" }} />
                    <i style={{ "left": "82.10%", "top": "62.32%" }} />
                    <i style={{ "left": "94.95%", "top": "61.58%" }} />
                  </div>
                  <span className="xf-blb" style={{ "top": "24.4%" }}>{c.see.baseline7Days}
                  </span>
                  <p className="xf-wk">
                    <span>{c.see.w1}
                    </span>
                    <span>{c.see.w2}
                    </span>
                    <span>{c.see.w3}
                    </span>
                    <span>{c.see.w4}
                    </span>
                    <span>{c.see.w5}
                    </span>
                    <span>{c.see.w6}
                    </span>
                    <span>{c.see.w7}
                    </span>
                    <span>{c.see.w8}
                    </span>
                  </p>
                </div>
              </div>{" "}
              <div className="xf-ctl">
                <ol className="xf-steps" role="group" aria-label={c.see.steps}>
                  <li>
                    <button type="button" className="xf-sb" data-i="0" aria-pressed="true">
                      <small>{"1"}
                      </small>
                      <b>{c.see.see}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="1" aria-pressed="false">
                      <small>{"2"}
                      </small>
                      <b>{c.see.findTheCause}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="2" aria-pressed="false">
                      <small>{"3"}
                      </small>
                      <b>{c.see.testAChange}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="3" aria-pressed="false">
                      <small>{"4"}
                      </small>
                      <b>{c.see.trackIt}
                      </b>
                    </button>
                  </li>
                </ol>
                <div className="xf-cap" aria-live="polite">
                  <p data-i="0">{c.see.ordersTake7Days}
                  </p>
                  <p data-i="1">{c.see.aMissingPaymentTerm}
                  </p>
                  <p data-i="2">{c.see.bothFixesReplayedOn}
                  </p>
                  <p data-i="3">{c.see.daysToInvoiceWeekly}
                  </p>
                </div>
              </div>{" "}
              <div className="se-w">
                <span>{c.see.whatItsWorth}
                </span>
                <p>{c.see.about22Crore}
                </p>
              </div>{" "}
            </div>
          </div>
          <div className="se-card" id="seP1" role="tabpanel" aria-labelledby="seT1" hidden>
            <div className="xf" data-step="0">{" "}
              <div className="xf-hd">
                <div className="xf-kpi">
                  <b>
                    <span className="xf-kb">{c.see.s31Hours}
                    </span>
                    <span className="xf-ka">{c.see.s22Hours}
                      <i className="xf-dl">{c.see.s9HoursSooner}
                      </i>
                    </span>
                  </b>
                  <span>{c.see.toResolveATicket}
                  </span>
                </div>{" "}
                <div className="xf-ti">
                  <p className="xf-tag">
                    <span data-i="0">{c.see.liveFromYourRecords}
                    </span>
                    <span data-i="1">{c.see.live}
                    </span>
                    <span data-i="2">{c.see.simulatedOnLastQuarters}
                    </span>
                    <span data-i="3">{c.see.trackedEachWeek}
                    </span>
                  </p>
                  <small>{c.see.readsHelpdeskCRMIllustrative}
                  </small>
                </div>
              </div>{" "}
              <div className="xf-vw">
                <div className="xf-fl">
                  <ol className="xf-cols">
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.ticket8812}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M3 9V7.5a5 5 0 0 1 10 0V9" />
                            <path d="M3 9h2v3.5H3zM11 9h2v3.5h-2z" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.support}
                          </small>
                          <b>{c.see.ticketLogged}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits1Hour}
                        </span>
                        <span className="xf-ta">{c.see.waits1Hour}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c xf-bn">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <i className="xf-x" style={{ "--j": "1" }} />
                          <i className="xf-x" style={{ "--j": "2" }} />
                          <i className="xf-x" style={{ "--j": "3" }} />
                          <i className="xf-x" style={{ "--j": "4" }} />
                          <span className="xf-cd0">{c.see.ticket8819}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s10Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M3 9V7.5a5 5 0 0 1 10 0V9" />
                            <path d="M3 9h2v3.5H3zM11 9h2v3.5h-2z" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.support}
                          </small>
                          <b>{c.see.triageAndRouting}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits9Hours}
                        </span>
                        <span className="xf-ta">{c.see.waits2Hours}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.ticket8826}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M10.5 2.8a3 3 0 0 0-3.7 3.9L2.8 10.7l2.5 2.5 4-4a3 3 0 0 0 3.9-3.7L11.4 7.3 9.6 6.4 8.7 4.6z" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.productTeam}
                          </small>
                          <b>{c.see.specialistFixesIt}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits15Hours}
                        </span>
                        <span className="xf-ta">{c.see.waits14Hours}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.ticket8833}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M3 9V7.5a5 5 0 0 1 10 0V9" />
                            <path d="M3 9h2v3.5H3zM11 9h2v3.5h-2z" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.support}
                          </small>
                          <b>{c.see.customerConfirms}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits6Hours}
                        </span>
                        <span className="xf-ta">{c.see.waits5Hours}
                        </span>
                      </p>
                    </li>
                  </ol>
                </div>
                <div className="xf-ch" aria-hidden="true">
                  <svg viewBox="0 0 400 150" preserveAspectRatio="none">
                    <line className="bl" x1="0" x2="400" y1="34.1" y2="34.1" />
                    <polyline points="20.0,47.3 71.4,56.6 122.8,76.4 174.2,83.7 225.6,102.2 277.0,98.9 328.4,101.5 379.8,100.2" />
                  </svg>
                  <div className="xf-cd">
                    <i style={{ "left": "5.00%", "top": "31.56%" }} />
                    <i style={{ "left": "17.85%", "top": "37.72%" }} />
                    <i style={{ "left": "30.70%", "top": "50.93%" }} />
                    <i style={{ "left": "43.55%", "top": "55.78%" }} />
                    <i style={{ "left": "56.40%", "top": "68.11%" }} />
                    <i style={{ "left": "69.25%", "top": "65.90%" }} />
                    <i style={{ "left": "82.10%", "top": "67.66%" }} />
                    <i style={{ "left": "94.95%", "top": "66.78%" }} />
                  </div>
                  <span className="xf-blb" style={{ "top": "22.8%" }}>{c.see.baseline31Hours}
                  </span>
                  <p className="xf-wk">
                    <span>{c.see.w1}
                    </span>
                    <span>{c.see.w2}
                    </span>
                    <span>{c.see.w3}
                    </span>
                    <span>{c.see.w4}
                    </span>
                    <span>{c.see.w5}
                    </span>
                    <span>{c.see.w6}
                    </span>
                    <span>{c.see.w7}
                    </span>
                    <span>{c.see.w8}
                    </span>
                  </p>
                </div>
              </div>{" "}
              <div className="xf-ctl">
                <ol className="xf-steps" role="group" aria-label={c.see.steps}>
                  <li>
                    <button type="button" className="xf-sb" data-i="0" aria-pressed="true">
                      <small>{"1"}
                      </small>
                      <b>{c.see.see}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="1" aria-pressed="false">
                      <small>{"2"}
                      </small>
                      <b>{c.see.findTheCause}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="2" aria-pressed="false">
                      <small>{"3"}
                      </small>
                      <b>{c.see.testAChange}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="3" aria-pressed="false">
                      <small>{"4"}
                      </small>
                      <b>{c.see.trackIt}
                      </b>
                    </button>
                  </li>
                </ol>
                <div className="xf-cap" aria-live="polite">
                  <p data-i="0">{c.see.ticketsTake31Hours}
                  </p>
                  <p data-i="1">{c.see.ticketsAreRoutedBy}
                  </p>
                  <p data-i="2">{c.see.routingByProductReplayed}
                  </p>
                  <p data-i="3">{c.see.timeToResolveAnd}
                  </p>
                </div>
              </div>{" "}
              <div className="se-w">
                <span>{c.see.whatItsWorth}
                </span>
                <p>{c.see.theSameTeamHandles}
                </p>
              </div>{" "}
            </div>
          </div>
          <div className="se-card" id="seP2" role="tabpanel" aria-labelledby="seT2" hidden>
            <div className="xf" data-step="0">{" "}
              <div className="xf-hd">
                <div className="xf-kpi">
                  <b>
                    <span className="xf-kb">{c.see.s12}
                    </span>
                    <span className="xf-ka">{c.see.s5}
                      <i className="xf-dl">{c.see.s7PointsLower}
                      </i>
                    </span>
                  </b>
                  <span>{c.see.ofOrdersShipLate}
                  </span>
                </div>{" "}
                <div className="xf-ti">
                  <p className="xf-tag">
                    <span data-i="0">{c.see.liveFromYourRecords}
                    </span>
                    <span data-i="1">{c.see.live}
                    </span>
                    <span data-i="2">{c.see.simulatedOnLastQuarters}
                    </span>
                    <span data-i="3">{c.see.trackedEachWeek}
                    </span>
                  </p>
                  <small>{c.see.readsWarehouseSystemERP}
                  </small>
                </div>
              </div>{" "}
              <div className="xf-vw">
                <div className="xf-fl">
                  <ol className="xf-cols">
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.order51208}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s1Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s1Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M8 2.5l5.5 3v6L8 14.5l-5.5-3v-6z" />
                            <path d="M2.5 5.5L8 8.5l5.5-3M8 8.5v6" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.what.warehouse}
                          </small>
                          <b>{c.see.picking}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits05Days}
                        </span>
                        <span className="xf-ta">{c.see.waits05Days}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c xf-bn">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <i className="" style={{ "--j": "1" }} />
                          <i className="xf-x" style={{ "--j": "2" }} />
                          <i className="xf-x" style={{ "--j": "3" }} />
                          <i className="xf-x" style={{ "--j": "4" }} />
                          <span className="xf-cd0">{c.see.order51215}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s11Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s3Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M8 2.5l5.5 3v6L8 14.5l-5.5-3v-6z" />
                            <path d="M2.5 5.5L8 8.5l5.5-3M8 8.5v6" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.what.warehouse}
                          </small>
                          <b>{c.see.packingLine2}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits2Days}
                        </span>
                        <span className="xf-ta">{c.see.waits08Days}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.order51222}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s1Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s1Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M1.5 4.5h8v6h-8zM9.5 6.5h3l2 2v2h-5z" />
                            <circle cx="4.5" cy="11.5" r="1.3" />
                            <circle cx="12" cy="11.5" r="1.3" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.logistics}
                          </small>
                          <b>{c.see.dispatch}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits05Days}
                        </span>
                        <span className="xf-ta">{c.see.waits05Days}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.order51229}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M1.5 4.5h8v6h-8zM9.5 6.5h3l2 2v2h-5z" />
                            <circle cx="4.5" cy="11.5" r="1.3" />
                            <circle cx="12" cy="11.5" r="1.3" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.courier}
                          </small>
                          <b>{c.see.delivery}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits15Days}
                        </span>
                        <span className="xf-ta">{c.see.waits15Days}
                        </span>
                      </p>
                    </li>
                  </ol>
                </div>
                <div className="xf-ch" aria-hidden="true">
                  <svg viewBox="0 0 400 150" preserveAspectRatio="none">
                    <line className="bl" x1="0" x2="400" y1="25.8" y2="25.8" />
                    <polyline points="20.0,45.9 71.4,60.0 122.8,90.2 174.2,101.2 225.6,129.4 277.0,124.3 328.4,128.4 379.8,126.4" />
                  </svg>
                  <div className="xf-cd">
                    <i style={{ "left": "5.00%", "top": "30.63%" }} />
                    <i style={{ "left": "17.85%", "top": "40.01%" }} />
                    <i style={{ "left": "30.70%", "top": "60.11%" }} />
                    <i style={{ "left": "43.55%", "top": "67.48%" }} />
                    <i style={{ "left": "56.40%", "top": "86.24%" }} />
                    <i style={{ "left": "69.25%", "top": "82.89%" }} />
                    <i style={{ "left": "82.10%", "top": "85.57%" }} />
                    <i style={{ "left": "94.95%", "top": "84.23%" }} />
                  </div>
                  <span className="xf-blb" style={{ "top": "17.2%" }}>{c.see.baseline12}
                  </span>
                  <p className="xf-wk">
                    <span>{c.see.w1}
                    </span>
                    <span>{c.see.w2}
                    </span>
                    <span>{c.see.w3}
                    </span>
                    <span>{c.see.w4}
                    </span>
                    <span>{c.see.w5}
                    </span>
                    <span>{c.see.w6}
                    </span>
                    <span>{c.see.w7}
                    </span>
                    <span>{c.see.w8}
                    </span>
                  </p>
                </div>
              </div>{" "}
              <div className="xf-ctl">
                <ol className="xf-steps" role="group" aria-label={c.see.steps}>
                  <li>
                    <button type="button" className="xf-sb" data-i="0" aria-pressed="true">
                      <small>{"1"}
                      </small>
                      <b>{c.see.see}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="1" aria-pressed="false">
                      <small>{"2"}
                      </small>
                      <b>{c.see.findTheCause}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="2" aria-pressed="false">
                      <small>{"3"}
                      </small>
                      <b>{c.see.testAChange}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="3" aria-pressed="false">
                      <small>{"4"}
                      </small>
                      <b>{c.see.trackIt}
                      </b>
                    </button>
                  </li>
                </ol>
                <div className="xf-cap" aria-live="polite">
                  <p data-i="0">{c.see.s1In8Orders}
                  </p>
                  <p data-i="1">{c.see.onePackingLineRuns}
                  </p>
                  <p data-i="2">{c.see.anExtraMondayShift}
                  </p>
                  <p data-i="3">{c.see.onTimeOrdersWeekly}
                  </p>
                </div>
              </div>{" "}
              <div className="se-w">
                <span>{c.see.whatItsWorth}
                </span>
                <p>{c.see.fewerLateDeliveryPenalties}
                </p>
              </div>{" "}
            </div>
          </div>
          <div className="se-card" id="seP3" role="tabpanel" aria-labelledby="seT3" hidden>
            <div className="xf" data-step="0">{" "}
              <div className="xf-hd">
                <div className="xf-kpi">
                  <b>
                    <span className="xf-kb">{c.see.s6Days}
                    </span>
                    <span className="xf-ka">{c.see.s35Days}
                      <i className="xf-dl">{c.see.s25DaysSooner}
                      </i>
                    </span>
                  </b>
                  <span>{c.see.fromRequestToPurchase}
                  </span>
                </div>{" "}
                <div className="xf-ti">
                  <p className="xf-tag">
                    <span data-i="0">{c.see.liveFromYourRecords}
                    </span>
                    <span data-i="1">{c.see.live}
                    </span>
                    <span data-i="2">{c.see.simulatedOnLastQuarters}
                    </span>
                    <span data-i="3">{c.see.trackedEachWeek}
                    </span>
                  </p>
                  <small>{c.see.readsERPApprovalEmails}
                  </small>
                </div>
              </div>{" "}
              <div className="xf-vw">
                <div className="xf-fl">
                  <ol className="xf-cols">
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.request3307}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s1Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s1Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <circle cx="8" cy="5.5" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.team}
                          </small>
                          <b>{c.see.requestRaised}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits05Days}
                        </span>
                        <span className="xf-ta">{c.see.waits05Days}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.request3314}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <circle cx="8" cy="5.5" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.manager}
                          </small>
                          <b>{c.see.firstSignOff}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits2Days}
                        </span>
                        <span className="xf-ta">{c.see.waits1Day}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c xf-bn">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <i className="xf-x" style={{ "--j": "1" }} />
                          <i className="xf-x" style={{ "--j": "2" }} />
                          <i className="xf-x" style={{ "--j": "3" }} />
                          <span className="xf-cd0">{c.see.request3321}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s8Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <circle cx="8" cy="8" r="5.5" />
                            <path d="M9.8 6.2c-.4-.7-1.1-1-1.8-1-1 0-1.8.6-1.8 1.4 0 1.9 3.6 1 3.6 2.9 0 .8-.8 1.4-1.8 1.4-.8 0-1.5-.4-1.9-1M8 4v1.2M8 10.8V12" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.top.finance}
                          </small>
                          <b>{c.see.secondSignOff}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits25Days}
                        </span>
                        <span className="xf-ta">{c.see.waits1Day}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.request3328}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M2 3h2l1.5 7h7L14 5H5" />
                            <circle cx="6.5" cy="12.5" r="1" />
                            <circle cx="11.5" cy="12.5" r="1" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.procurement}
                          </small>
                          <b>{c.see.orderIssued}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits1Day}
                        </span>
                        <span className="xf-ta">{c.see.waits1Day}
                        </span>
                      </p>
                    </li>
                  </ol>
                </div>
                <div className="xf-ch" aria-hidden="true">
                  <svg viewBox="0 0 400 150" preserveAspectRatio="none">
                    <line className="bl" x1="0" x2="400" y1="30.0" y2="30.0" />
                    <polyline points="20.0,46.6 71.4,58.3 122.8,83.3 174.2,92.4 225.6,115.8 277.0,111.6 328.4,114.9 379.8,113.3" />
                  </svg>
                  <div className="xf-cd">
                    <i style={{ "left": "5.00%", "top": "31.09%" }} />
                    <i style={{ "left": "17.85%", "top": "38.87%" }} />
                    <i style={{ "left": "30.70%", "top": "55.52%" }} />
                    <i style={{ "left": "43.55%", "top": "61.63%" }} />
                    <i style={{ "left": "56.40%", "top": "77.18%" }} />
                    <i style={{ "left": "69.25%", "top": "74.40%" }} />
                    <i style={{ "left": "82.10%", "top": "76.62%" }} />
                    <i style={{ "left": "94.95%", "top": "75.51%" }} />
                  </div>
                  <span className="xf-blb" style={{ "top": "20.0%" }}>{c.see.baseline6Days}
                  </span>
                  <p className="xf-wk">
                    <span>{c.see.w1}
                    </span>
                    <span>{c.see.w2}
                    </span>
                    <span>{c.see.w3}
                    </span>
                    <span>{c.see.w4}
                    </span>
                    <span>{c.see.w5}
                    </span>
                    <span>{c.see.w6}
                    </span>
                    <span>{c.see.w7}
                    </span>
                    <span>{c.see.w8}
                    </span>
                  </p>
                </div>
              </div>{" "}
              <div className="xf-ctl">
                <ol className="xf-steps" role="group" aria-label={c.see.steps}>
                  <li>
                    <button type="button" className="xf-sb" data-i="0" aria-pressed="true">
                      <small>{"1"}
                      </small>
                      <b>{c.see.see}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="1" aria-pressed="false">
                      <small>{"2"}
                      </small>
                      <b>{c.see.findTheCause}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="2" aria-pressed="false">
                      <small>{"3"}
                      </small>
                      <b>{c.see.testAChange}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="3" aria-pressed="false">
                      <small>{"4"}
                      </small>
                      <b>{c.see.trackIt}
                      </b>
                    </button>
                  </li>
                </ol>
                <div className="xf-cap" aria-live="polite">
                  <p data-i="0">{c.see.purchaseRequestsWait6}
                  </p>
                  <p data-i="1">{c.see.everyRequestEven20}
                  </p>
                  <p data-i="2">{c.see.aHigherLimitFor}
                  </p>
                  <p data-i="3">{c.see.daysFromRequestTo}
                  </p>
                </div>
              </div>{" "}
              <div className="se-w">
                <span>{c.see.whatItsWorth}
                </span>
                <p>{c.see.buyersSpendTheirTime}
                </p>
              </div>{" "}
            </div>
          </div>
          <div className="se-card" id="seP4" role="tabpanel" aria-labelledby="seT4" hidden>
            <div className="xf" data-step="0">{" "}
              <div className="xf-hd">
                <div className="xf-kpi">
                  <b>
                    <span className="xf-kb">{c.see.day9}
                    </span>
                    <span className="xf-ka">{c.see.day6}
                      <i className="xf-dl">{c.see.s3DaysEarlier}
                      </i>
                    </span>
                  </b>
                  <span>{c.see.theBooksClose}
                  </span>
                </div>{" "}
                <div className="xf-ti">
                  <p className="xf-tag">
                    <span data-i="0">{c.see.liveFromYourRecords}
                    </span>
                    <span data-i="1">{c.see.live}
                    </span>
                    <span data-i="2">{c.see.simulatedOnLastQuarters}
                    </span>
                    <span data-i="3">{c.see.trackedEachWeek}
                    </span>
                  </p>
                  <small>{c.see.readsERPBankFeeds}
                  </small>
                </div>
              </div>{" "}
              <div className="xf-vw">
                <div className="xf-fl">
                  <ol className="xf-cols">
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.entry1142}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M2.5 8.5l6-6h5v5l-6 6z" />
                            <circle cx="10.5" cy="5.5" r="1" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.top.sales}
                          </small>
                          <b>{c.see.salesLedgerClosed}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits4Days}
                        </span>
                        <span className="xf-ta">{c.see.waits4Days}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl xf-pl0" aria-hidden="true">
                        <small>{c.see.nothingWaiting}
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M2.5 6L8 3l5.5 3M3.5 6.5v5M6.5 6.5v5M9.5 6.5v5M12.5 6.5v5M2.5 13h11" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.treasury}
                          </small>
                          <b>{c.see.bankFeedsIn}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.noWait}
                        </span>
                        <span className="xf-ta">{c.see.noWait}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c xf-bn">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <i className="xf-x" style={{ "--j": "1" }} />
                          <i className="xf-x" style={{ "--j": "2" }} />
                          <i className="xf-x" style={{ "--j": "3" }} />
                          <span className="xf-cd0">{c.see.entry1156}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s7Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s1Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <circle cx="8" cy="8" r="5.5" />
                            <path d="M9.8 6.2c-.4-.7-1.1-1-1.8-1-1 0-1.8.6-1.8 1.4 0 1.9 3.6 1 3.6 2.9 0 .8-.8 1.4-1.8 1.4-.8 0-1.5-.4-1.9-1M8 4v1.2M8 10.8V12" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.top.finance}
                          </small>
                          <b>{c.see.bankReconciliation}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits3Days}
                        </span>
                        <span className="xf-ta">{c.see.noWait}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.entry1163}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s2Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <circle cx="8" cy="8" r="5.5" />
                            <path d="M9.8 6.2c-.4-.7-1.1-1-1.8-1-1 0-1.8.6-1.8 1.4 0 1.9 3.6 1 3.6 2.9 0 .8-.8 1.4-1.8 1.4-.8 0-1.5-.4-1.9-1M8 4v1.2M8 10.8V12" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.top.finance}
                          </small>
                          <b>{c.see.reportsSigned}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits2Days}
                        </span>
                        <span className="xf-ta">{c.see.waits2Days}
                        </span>
                      </p>
                    </li>
                  </ol>
                </div>
                <div className="xf-ch" aria-hidden="true">
                  <svg viewBox="0 0 400 150" preserveAspectRatio="none">
                    <line className="bl" x1="0" x2="400" y1="32.6" y2="32.6" />
                    <polyline points="20.0,47.1 71.4,57.2 122.8,78.9 174.2,86.9 225.6,107.2 277.0,103.6 328.4,106.5 379.8,105.0" />
                  </svg>
                  <div className="xf-cd">
                    <i style={{ "left": "5.00%", "top": "31.39%" }} />
                    <i style={{ "left": "17.85%", "top": "38.15%" }} />
                    <i style={{ "left": "30.70%", "top": "52.63%" }} />
                    <i style={{ "left": "43.55%", "top": "57.94%" }} />
                    <i style={{ "left": "56.40%", "top": "71.46%" }} />
                    <i style={{ "left": "69.25%", "top": "69.05%" }} />
                    <i style={{ "left": "82.10%", "top": "70.98%" }} />
                    <i style={{ "left": "94.95%", "top": "70.01%" }} />
                  </div>
                  <span className="xf-blb" style={{ "top": "21.7%" }}>{c.see.baselineDay9}
                  </span>
                  <p className="xf-wk">
                    <span>{c.see.w1}
                    </span>
                    <span>{c.see.w2}
                    </span>
                    <span>{c.see.w3}
                    </span>
                    <span>{c.see.w4}
                    </span>
                    <span>{c.see.w5}
                    </span>
                    <span>{c.see.w6}
                    </span>
                    <span>{c.see.w7}
                    </span>
                    <span>{c.see.w8}
                    </span>
                  </p>
                </div>
              </div>{" "}
              <div className="xf-ctl">
                <ol className="xf-steps" role="group" aria-label={c.see.steps}>
                  <li>
                    <button type="button" className="xf-sb" data-i="0" aria-pressed="true">
                      <small>{"1"}
                      </small>
                      <b>{c.see.see}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="1" aria-pressed="false">
                      <small>{"2"}
                      </small>
                      <b>{c.see.findTheCause}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="2" aria-pressed="false">
                      <small>{"3"}
                      </small>
                      <b>{c.see.testAChange}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="3" aria-pressed="false">
                      <small>{"4"}
                      </small>
                      <b>{c.see.trackIt}
                      </b>
                    </button>
                  </li>
                </ol>
                <div className="xf-cap" aria-live="polite">
                  <p data-i="0">{c.see.theBooksCloseOn}
                  </p>
                  <p data-i="1">{c.see.theBankReconciliationWaits}
                  </p>
                  <p data-i="2">{c.see.runningTheTwoIn}
                  </p>
                  <p data-i="3">{c.see.daysToCloseEach}
                  </p>
                </div>
              </div>{" "}
              <div className="se-w">
                <span>{c.see.whatItsWorth}
                </span>
                <p>{c.see.leadersSeeTheMonths}
                </p>
              </div>{" "}
            </div>
          </div>
          <div className="se-card" id="seP5" role="tabpanel" aria-labelledby="seT5" hidden>
            <div className="xf" data-step="0">{" "}
              <div className="xf-hd">
                <div className="xf-kpi">
                  <b>
                    <span className="xf-kb">{c.see.s12Days}
                    </span>
                    <span className="xf-ka">{c.see.s1Days}
                      <i className="xf-dl">{c.see.s11DaysSooner}
                      </i>
                    </span>
                  </b>
                  <span>{c.see.aJoinerWaitsFor}
                  </span>
                </div>{" "}
                <div className="xf-ti">
                  <p className="xf-tag">
                    <span data-i="0">{c.see.liveFromYourRecords}
                    </span>
                    <span data-i="1">{c.see.live}
                    </span>
                    <span data-i="2">{c.see.simulatedOnLastQuarters}
                    </span>
                    <span data-i="3">{c.see.trackedEachWeek}
                    </span>
                  </p>
                  <small>{c.see.readsHRSystemIT}
                  </small>
                </div>
              </div>{" "}
              <div className="xf-vw">
                <div className="xf-fl">
                  <ol className="xf-cols">
                    <li className="xf-c">
                      <div className="xf-pl xf-pl0" aria-hidden="true">
                        <small>{c.see.nothingWaiting}
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <circle cx="8" cy="5.5" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.hR}
                          </small>
                          <b>{c.see.offerAccepted}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.noWait}
                        </span>
                        <span className="xf-ta">{c.see.noWait}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="xf-x" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.joiner214}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s0Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <circle cx="8" cy="5.5" r="2.6" />
                            <path d="M3 13.5c.6-2.6 2.6-4 5-4s4.4 1.4 5 4" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.hR}
                          </small>
                          <b>{c.see.joiningDateConfirmed}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits3Days}
                        </span>
                        <span className="xf-ta">{c.see.noWait}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c xf-bn">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <i className="xf-x" style={{ "--j": "1" }} />
                          <i className="xf-x" style={{ "--j": "2" }} />
                          <i className="xf-x" style={{ "--j": "3" }} />
                          <span className="xf-cd0">{c.see.joiner221}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s8Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s1Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M3 4h10v6.5H3zM1.5 12.5h13" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.iT}
                          </small>
                          <b>{c.see.accessRequested}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits7Days}
                        </span>
                        <span className="xf-ta">{c.see.waits05Days}
                        </span>
                      </p>
                    </li>
                    <li className="xf-ln" aria-hidden="true">
                      <i />
                      <i />
                    </li>
                    <li className="xf-c">
                      <div className="xf-pl" aria-hidden="true">
                        <div className="xf-pk">
                          <i className="" style={{ "--j": "0" }} />
                          <span className="xf-cd0">{c.see.joiner228}
                          </span>
                        </div>
                        <small>
                          <span className="xf-tb">{c.see.s2Waiting}
                          </span>
                          <span className="xf-ta">{c.see.s1Waiting}
                          </span>
                        </small>
                      </div>
                      <div className="xf-nd">
                        <span className="xf-ic" aria-hidden="true">
                          <svg viewBox="0 0 16 16">
                            <path d="M3 4h10v6.5H3zM1.5 12.5h13" />
                          </svg>
                        </span>
                        <p>
                          <small>{c.see.iT}
                          </small>
                          <b>{c.see.laptopSetUp}
                          </b>
                        </p>
                      </div>
                      <p className="xf-w">
                        <span className="xf-tb">{c.see.waits2Days}
                        </span>
                        <span className="xf-ta">{c.see.waits05Days}
                        </span>
                      </p>
                    </li>
                  </ol>
                </div>
                <div className="xf-ch" aria-hidden="true">
                  <svg viewBox="0 0 400 150" preserveAspectRatio="none">
                    <line className="bl" x1="0" x2="400" y1="20.3" y2="20.3" />
                    <polyline points="20.0,45.0 71.4,62.3 122.8,99.5 174.2,113.1 225.6,147.7 277.0,141.5 328.4,146.5 379.8,144.0" />
                  </svg>
                  <div className="xf-cd">
                    <i style={{ "left": "5.00%", "top": "30.01%" }} />
                    <i style={{ "left": "17.85%", "top": "41.56%" }} />
                    <i style={{ "left": "30.70%", "top": "66.31%" }} />
                    <i style={{ "left": "43.55%", "top": "75.39%" }} />
                    <i style={{ "left": "56.40%", "top": "98.49%" }} />
                    <i style={{ "left": "69.25%", "top": "94.37%" }} />
                    <i style={{ "left": "82.10%", "top": "97.67%" }} />
                    <i style={{ "left": "94.95%", "top": "96.02%" }} />
                  </div>
                  <span className="xf-blb" style={{ "top": "13.5%" }}>{c.see.baseline12Days}
                  </span>
                  <p className="xf-wk">
                    <span>{c.see.w1}
                    </span>
                    <span>{c.see.w2}
                    </span>
                    <span>{c.see.w3}
                    </span>
                    <span>{c.see.w4}
                    </span>
                    <span>{c.see.w5}
                    </span>
                    <span>{c.see.w6}
                    </span>
                    <span>{c.see.w7}
                    </span>
                    <span>{c.see.w8}
                    </span>
                  </p>
                </div>
              </div>{" "}
              <div className="xf-ctl">
                <ol className="xf-steps" role="group" aria-label={c.see.steps}>
                  <li>
                    <button type="button" className="xf-sb" data-i="0" aria-pressed="true">
                      <small>{"1"}
                      </small>
                      <b>{c.see.see}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="1" aria-pressed="false">
                      <small>{"2"}
                      </small>
                      <b>{c.see.findTheCause}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="2" aria-pressed="false">
                      <small>{"3"}
                      </small>
                      <b>{c.see.testAChange}
                      </b>
                    </button>
                  </li>
                  <li>
                    <button type="button" className="xf-sb" data-i="3" aria-pressed="false">
                      <small>{"4"}
                      </small>
                      <b>{c.see.trackIt}
                      </b>
                    </button>
                  </li>
                </ol>
                <div className="xf-cap" aria-live="polite">
                  <p data-i="0">{c.see.newJoinersWait12}
                  </p>
                  <p data-i="1">{c.see.iTRequestsStartOnly}
                  </p>
                  <p data-i="2">{c.see.startingRequestsWhenThe}
                  </p>
                  <p data-i="3">{c.see.daysToANew}
                  </p>
                </div>
              </div>{" "}
              <div className="se-w">
                <span>{c.see.whatItsWorth}
                </span>
                <p>{c.see.aboutAWeekMore}
                </p>
              </div>{" "}
            </div>
          </div>
        </div>{" "}
        <p className="se-n" data-rv="">{c.see.illustrativeFiguresInA}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
