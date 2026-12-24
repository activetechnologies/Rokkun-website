/* forward-deployment-engineering · desktop · section "fit". Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';

const c = content.sections;

export default function Fit() {
  return (
    <section className="sec" id="fit">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="fx" id="fx" data-fx={"[{\"n\": \"A hospital network\", \"i\": \"Health and fitness\", \"r\": [[\"Staff sign in with Entra ID\", \"set\"], [\"Patient data stays in their region\", \"set\"], [\"A discharge checklist for each ward\", \"ext\"], [\"Patient records through a FHIR API\", \"con\"], [\"Answers only from files each user may open\", \"ai\"], [\"Their own Azure subscription\", \"kit\"]], \"d\": [\"Security questionnaire answered\", \"Sign-in tested with their IT team\", \"Record sync checked on their test system\", \"Ward managers trained\"]}, {\"n\": \"A regional bank\", \"i\": \"Fintech\", \"r\": [[\"Okta, with a second step for admins\", \"set\"], [\"No customer data leaves their network\", \"set\"], [\"Two approvals on payments over a limit\", \"ext\"], [\"Payment events from their core system\", \"con\"], [\"A private model inside their network\", \"ai\"], [\"Their AWS account, private network only\", \"kit\"]], \"d\": [\"Architecture review passed\", \"Penetration test findings fixed\", \"Audit trail sent to their monitoring\", \"Pilot team signed off\"]}, {\"n\": \"A freight forwarder\", \"i\": \"Logistics and supply chain\", \"r\": [[\"Google sign-in for office and depots\", \"set\"], [\"Monthly usage reports for finance\", \"set\"], [\"Customs fields on every shipment\", \"ext\"], [\"Orders and shipments from SAP\", \"con\"], [\"Shipping documents read by your AI\", \"ai\"], [\"A dedicated instance in your cloud\", \"kit\"]], \"d\": [\"Two years of shipments imported\", \"SAP sync checked against their reports\", \"Document AI tested on their paperwork\", \"Depot leads trained\"]}, {\"n\": \"A hotel group\", \"i\": \"Hospitality\", \"r\": [[\"Entra ID, with roles for each property\", \"set\"], [\"Card details never stored\", \"set\"], [\"Loyalty tiers in the guest profile\", \"ext\"], [\"Bookings from their property system\", \"con\"], [\"Guest messages answered in their languages\", \"ai\"], [\"Their Google Cloud project\", \"kit\"]], \"d\": [\"Payment security questions answered\", \"Property system sync tested\", \"Answers checked in each language\", \"General managers trained\"]}, {\"n\": \"A property manager\", \"i\": \"Real estate\", \"r\": [[\"Okta, with limited access for contractors\", \"set\"], [\"Leases kept for seven years\", \"set\"], [\"A renewal flow with their own steps\", \"ext\"], [\"Leases and payments from Yardi\", \"con\"], [\"Lease questions answered from their files\", \"ai\"], [\"Their own servers, on premises\", \"kit\"]], \"d\": [\"Lease history imported and signed off\", \"On-premises install tested with their IT\", \"Answers checked against their leases\", \"Property managers trained\"]}]"} data-kinds={"{\"set\": \"Setting\", \"ext\": \"Extension\", \"con\": \"Connector\", \"kit\": \"Install kit\", \"ai\": \"Tested\"}"}>{" "}
          <div className="fx-lf">{" "}
            <p className="eb" data-rv="">{c.fit.everyCustomerIsDifferent}
            </p>
            <h2 className="h2" data-rv="">{c.fit.oneProductEveryCustomers}
            </h2>
            <p className="rk-lead fx-in st-lead" data-rv="">{c.fit.pickACustomerEverything}
            </p>{" "}
            <div data-rv="">
              <ol className="fx-l rk-pick" role="tablist" aria-orientation="vertical" aria-label={c.fit.sampleCustomers}>
                <i className="fx-rl" aria-hidden="true">
                  <i />
                </i>
                <li className="fx-i on">
                  <button type="button" role="tab" id="fxt0" aria-selected="true" tabIndex={0} aria-controls="fxp" data-k="0">
                    <small>{"01"}
                    </small>
                    <span>
                      <b>{c.fit.aHospitalNetwork}
                      </b>
                      <em>{c.fit.healthAndFitness}
                      </em>
                    </span>
                    <i className="fx-pg" aria-hidden="true" />
                  </button>
                </li>
                <li className="fx-i">
                  <button type="button" role="tab" id="fxt1" aria-selected="false" tabIndex={-1} aria-controls="fxp" data-k="1">
                    <small>{"02"}
                    </small>
                    <span>
                      <b>{c.fit.aRegionalBank}
                      </b>
                      <em>{c.fit.fintech}
                      </em>
                    </span>
                    <i className="fx-pg" aria-hidden="true" />
                  </button>
                </li>
                <li className="fx-i">
                  <button type="button" role="tab" id="fxt2" aria-selected="false" tabIndex={-1} aria-controls="fxp" data-k="2">
                    <small>{"03"}
                    </small>
                    <span>
                      <b>{c.fit.aFreightForwarder}
                      </b>
                      <em>{c.fit.logisticsAndSupplyChain}
                      </em>
                    </span>
                    <i className="fx-pg" aria-hidden="true" />
                  </button>
                </li>
                <li className="fx-i">
                  <button type="button" role="tab" id="fxt3" aria-selected="false" tabIndex={-1} aria-controls="fxp" data-k="3">
                    <small>{"04"}
                    </small>
                    <span>
                      <b>{c.fit.aHotelGroup}
                      </b>
                      <em>{c.fit.hospitality}
                      </em>
                    </span>
                    <i className="fx-pg" aria-hidden="true" />
                  </button>
                </li>
                <li className="fx-i">
                  <button type="button" role="tab" id="fxt4" aria-selected="false" tabIndex={-1} aria-controls="fxp" data-k="4">
                    <small>{"05"}
                    </small>
                    <span>
                      <b>{c.fit.aPropertyManager}
                      </b>
                      <em>{c.fit.realEstate}
                      </em>
                    </span>
                    <i className="fx-pg" aria-hidden="true" />
                  </button>
                </li>
              </ol>
            </div>{" "}
          </div>{" "}
          <div className="fx-rt" data-rv="">
            <div className="fx-card" id="fxp" role="tabpanel" aria-labelledby="fxt0" aria-live="polite">
              <div className="fx-hd">
                <p className="fx-app">
                  <span className="fx-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <b>{c.fit.deploymentMap}
                  </b>
                  <span className="fx-smp">{c.offer.sample}
                  </span>
                </p>
                <p className="fx-who">
                  <b id="fxN">{c.fit.aHospitalNetwork}
                  </b>
                  <span id="fxI">{c.fit.healthAndFitness}
                  </span>
                </p>
              </div>
              <div className="fx-bd">
                <div className="fx-map">
                  <ul className="fx-ls">
                    <li className="fx-r" style={{ "--j": "0" }} data-j="0">
                      <span className="fx-lb">{c.fit.theirPeople}
                      </span>
                      <span className="fx-v">{c.fit.staffSignInWith}
                      </span>
                      <em className="fx-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fx-r" style={{ "--j": "1" }} data-j="1">
                      <span className="fx-lb">{c.fit.theirRules}
                      </span>
                      <span className="fx-v">{c.fit.patientDataStaysIn}
                      </span>
                      <em className="fx-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fx-r" style={{ "--j": "2" }} data-j="2">
                      <span className="fx-lb">{c.fit.theirWorkflows}
                      </span>
                      <span className="fx-v">{c.fit.aDischargeChecklistFor}
                      </span>
                      <em className="fx-tg k-ext">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 2h3.2v1.4a1.2 1.2 0 0 0 2.4 0V2H10v8H2Z" />
                        </svg>
                        <span>{c.fit.extension}
                        </span>
                      </em>
                    </li>
                  </ul>
                  <div className="fx-core">
                    <span className="fx-ci">
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <rect x="2" y="2.5" width="12" height="11" rx="2" />
                        <path d="M2 6h12M5 4.3h.1M7 4.3h.1" />
                      </svg>
                    </span>
                    <p>
                      <b>{c.fit.yourProduct}
                      </b>
                      <small>{c.fit.v42}
                      </small>
                    </p>
                    <em className="fx-un">
                      <svg viewBox="0 0 12 12" aria-hidden="true">
                        <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                      </svg>
                      <span>{c.fit.unchanged}
                      </span>
                    </em>
                  </div>
                  <ul className="fx-ls">
                    <li className="fx-r" style={{ "--j": "3" }} data-j="3">
                      <span className="fx-lb">{c.fit.theirSystems}
                      </span>
                      <span className="fx-v">{c.fit.patientRecordsThroughA}
                      </span>
                      <em className="fx-tg k-con">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M4.5 2v2.5M7.5 2v2.5M3 4.5h6v1.8a3 3 0 0 1-6 0Z" />
                          <path d="M6 9.3V11" />
                        </svg>
                        <span>{c.fit.connector}
                        </span>
                      </em>
                    </li>
                    <li className="fx-r" style={{ "--j": "4" }} data-j="4">
                      <span className="fx-lb">{c.fit.theirAINeeds}
                      </span>
                      <span className="fx-v">{c.fit.answersOnlyFromFiles}
                      </span>
                      <em className="fx-tg k-ai">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                          <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                        </svg>
                        <span>{c.fit.tested}
                        </span>
                      </em>
                    </li>
                    <li className="fx-r" style={{ "--j": "5" }} data-j="5">
                      <span className="fx-lb">{c.fit.theirCloud}
                      </span>
                      <span className="fx-v">{c.fit.theirOwnAzureSubscription}
                      </span>
                      <em className="fx-tg k-kit">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5 10.5 4v4L6 10.5 1.5 8V4Z" />
                          <path d="M1.5 4 6 6.5 10.5 4M6 6.5v4" />
                        </svg>
                        <span>{c.fit.installKit}
                        </span>
                      </em>
                    </li>
                  </ul>
                </div>
                <p className="fx-nt">{c.fit.connectorsExtensionsAndInstall}
                </p>
              </div>
            </div>
          </div>{" "}
        </div>{" "}
        <div className="qfoot fx-f" data-rv="">
          <p>{c.fit.sellingToEnterprisesSee}
          </p>
          <a href="/ai-transformation/prepare-your-data-and-systems" className="lk">
            <span>{c.fit.howEnterprisesPrepareTheir}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
