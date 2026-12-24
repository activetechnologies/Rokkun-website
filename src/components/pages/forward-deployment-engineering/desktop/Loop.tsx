/* forward-deployment-engineering · desktop · section "loop". Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';

const c = content.sections;

export default function Loop() {
  return (
    <section className="sec grey" id="loop">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.loop.fromCustomersToRoadmap}
            </p>
            <h2 className="h2" data-rv="">{c.loop.whatCustomersAskFor}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.loop.customerRequestsAreWhere}
          </p>
        </div>{" "}
        <div className="rq" id="lp" data-lp={"[{\"c\": \"Hospital network\", \"i\": \"Health and fitness\", \"a\": \"Only ward managers should see the export button\", \"k\": \"set\", \"t\": \"Set up as a setting\", \"d\": \"Your role permissions already cover it. Set up in their admin settings the same day.\"}, {\"c\": \"Regional bank\", \"i\": \"Fintech\", \"a\": \"Send every change to our audit system\", \"k\": \"reuse\", \"t\": \"Built as an extension\", \"d\": \"Built as an extension outside your core code. Other customers can switch it on.\"}, {\"c\": \"Hotel group\", \"i\": \"Hospitality\", \"a\": \"Approve refunds above a limit\", \"k\": \"road\", \"t\": \"Sent to your roadmap\", \"d\": \"Other customers asked for approval steps too. Sent to your product lead with their examples.\"}, {\"c\": \"Freight forwarder\", \"i\": \"Logistics and supply chain\", \"a\": \"Show delivery times in our local time zone\", \"k\": \"set\", \"t\": \"Set up as a setting\", \"d\": \"A time zone setting per account, already in your product.\"}, {\"c\": \"Property manager\", \"i\": \"Real estate\", \"a\": \"A custom PDF report for our board\", \"k\": \"nocode\", \"t\": \"Solved without code\", \"d\": \"Their BI tool reads your reporting API. Set up there, so your product stays one version.\"}, {\"c\": \"Regional bank\", \"i\": \"Fintech\", \"a\": \"A version with our own branding\", \"k\": \"road\", \"t\": \"Sent to your roadmap\", \"d\": \"Proposed as a theme setting for every customer, instead of a separate version.\"}]"}>{" "}
          <div data-rv="">
            <div className="rq-board" role="img" aria-label={c.loop.illustrationSixSampleCustomer}>
              <div className="rq-in">
                <p className="rq-ih">
                  <i>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M2 9.5 4 3h8l2 6.5V13H2Z" />
                      <path d="M2 9.5h3.5l1 1.5h3l1-1.5H14" />
                    </svg>
                  </i>
                  <b>{c.loop.thisWeeksRequestsSample}
                  </b>
                </p>
                <div className="rq-drop" id="lpIn">
                  <button type="button" className="rq-c" id="lpc0" data-k="0" data-col="set" aria-pressed="true">
                    <small>{c.loop.hospitalNetwork}
                    </small>
                    <b>{c.loop.onlyWardManagersShould}
                    </b>
                  </button>
                  <button type="button" className="rq-c" id="lpc1" data-k="1" data-col="reuse" aria-pressed="false">
                    <small>{c.loop.regionalBank}
                    </small>
                    <b>{c.loop.sendEveryChangeTo}
                    </b>
                  </button>
                  <button type="button" className="rq-c" id="lpc2" data-k="2" data-col="road" aria-pressed="false">
                    <small>{c.loop.hotelGroup}
                    </small>
                    <b>{c.loop.approveRefundsAboveA}
                    </b>
                  </button>
                  <button type="button" className="rq-c" id="lpc3" data-k="3" data-col="set" aria-pressed="false">
                    <small>{c.loop.freightForwarder}
                    </small>
                    <b>{c.loop.showDeliveryTimesIn}
                    </b>
                  </button>
                  <button type="button" className="rq-c" id="lpc4" data-k="4" data-col="nocode" aria-pressed="false">
                    <small>{c.loop.propertyManager}
                    </small>
                    <b>{c.loop.aCustomPDFReport}
                    </b>
                  </button>
                  <button type="button" className="rq-c" id="lpc5" data-k="5" data-col="road" aria-pressed="false">
                    <small>{c.loop.regionalBank}
                    </small>
                    <b>{c.loop.aVersionWithOur}
                    </b>
                  </button>
                </div>
                <p className="rq-done">
                  <i>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>
                  <span>{c.loop.allSortedAndNone}
                  </span>
                </p>
              </div>
              <div className="rq-bins">
                <div className="rq-bin" data-col="set">
                  <p className="rq-bh">
                    <i className="rq-bi k-set">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2 3.5h8M2 8.5h8" />
                        <circle cx="4.5" cy="3.5" r="1.3" />
                        <circle cx="7.5" cy="8.5" r="1.3" />
                      </svg>
                    </i>
                    <span>
                      <b>{c.loop.setUpAsA}
                      </b>
                      <small>{c.loop.alreadyInYourProduct}
                      </small>
                    </span>
                  </p>
                  <div className="rq-drop" />
                </div>
                <div className="rq-bin" data-col="reuse">
                  <p className="rq-bh">
                    <i className="rq-bi k-reuse">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M4.5 2v2.5M7.5 2v2.5M3 4.5h6v1.8a3 3 0 0 1-6 0Z" />
                        <path d="M6 9.3V11" />
                      </svg>
                    </i>
                    <span>
                      <b>{c.loop.builtAsAnExtension}
                      </b>
                      <small>{c.loop.customisedOutsideYourCore}
                      </small>
                    </span>
                  </p>
                  <div className="rq-drop" />
                </div>
                <div className="rq-bin" data-col="road">
                  <p className="rq-bh">
                    <i className="rq-bi k-road">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2 10V2M2 2.5h7l-1.5 2L9 6.5H2" />
                      </svg>
                    </i>
                    <span>
                      <b>{c.loop.sentToYourRoadmap}
                      </b>
                      <small>{c.loop.withEveryCustomerWho}
                      </small>
                    </span>
                  </p>
                  <div className="rq-drop" />
                </div>
                <div className="rq-bin" data-col="nocode">
                  <p className="rq-bh">
                    <i className="rq-bi k-nocode">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                    </i>
                    <span>
                      <b>{c.loop.solvedWithoutCode}
                      </b>
                      <small>{c.loop.yourProductStaysAs}
                      </small>
                    </span>
                  </p>
                  <div className="rq-drop" />
                </div>
              </div>
            </div>
          </div>{" "}
          <div data-rv="">
            <div className="rq-dt">
              <div className="rq-did" aria-live="polite">
                <p className="rq-dk">
                  <span id="lpCu">{c.loop.hospitalNetworkHealthAnd}
                  </span>
                  <em className="rq-tg" id="lpTg">{c.loop.setUpAsA}
                  </em>
                </p>
                <p className="rq-ask" id="lpAsk">{c.loop.onlyWardManagersShould2}
                </p>
                <p className="rq-dd">
                  <small>{c.loop.whatWeDid}
                  </small>
                  <span id="lpDid">{c.loop.yourRolePermissionsAlready}
                  </span>
                </p>
                <p className="rq-pick">{c.loop.pickAnyRequestTo}
                </p>
              </div>
              <ul className="rq-who">
                <li>
                  <small>{c.loop.aI}
                  </small>
                  <span>{c.loop.groupsTheSameAsk}
                  </span>
                </li>
                <li>
                  <small>{c.loop.ourEngineer}
                  </small>
                  <span>{c.loop.proposesTheAnswer}
                  </span>
                </li>
                <li>
                  <small>{c.loop.yourProductLead}
                  </small>
                  <span>{c.loop.decidesWhatReachesThe}
                  </span>
                </li>
              </ul>
            </div>
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
