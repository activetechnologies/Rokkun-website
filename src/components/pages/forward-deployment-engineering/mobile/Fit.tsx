/* forward-deployment-engineering · mobile · section "fit". Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';

const c = content.sections;

export default function Fit() {
  return (
    <section className="s wh" id="fit" data-ch="Every customer is different">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.fit.everyCustomerIsDifferent}
          </span>
          <h2 className="h2 kt">{c.fit.oneProductEveryCustomers}
          </h2>
          <p className="ld rv st-lead">{c.fit.pickACustomerEverything}
          </p>
        </div>{" "}
        <OpenRows>
<OpenRow group="fit-1" n="01" title={c.fit.aHospitalNetwork} tag={c.fit.healthAndFitness} open>
<p className="rk-ct-d">{c.fit.theirOwnAzureSubscription2}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.fit.deploymentMap}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <ul className="fxm">
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirPeople}
                      </span>
                      <span className="fxm-v">{c.fit.staffSignInWith}
                      </span>
                      <em className="fxm-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirRules}
                      </span>
                      <span className="fxm-v">{c.fit.patientDataStaysIn}
                      </span>
                      <em className="fxm-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirWorkflows}
                      </span>
                      <span className="fxm-v">{c.fit.aDischargeChecklistFor}
                      </span>
                      <em className="fxm-tg k-ext">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 2h3.2v1.4a1.2 1.2 0 0 0 2.4 0V2H10v8H2Z" />
                        </svg>
                        <span>{c.fit.extension}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-core">
                      <span className="fxm-ci">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <rect x="2" y="2.5" width="12" height="11" rx="2" />
                          <path d="M2 6h12M5 4.3h.1M7 4.3h.1" />
                        </svg>
                      </span>
                      <span>
                        <b>{c.fit.yourProduct}
                        </b>
                        <small>{c.fit.v42}
                        </small>
                      </span>
                      <em className="fxm-un">
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                        <span>{c.fit.unchanged}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirSystems}
                      </span>
                      <span className="fxm-v">{c.fit.patientRecordsThroughA}
                      </span>
                      <em className="fxm-tg k-con">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M4.5 2v2.5M7.5 2v2.5M3 4.5h6v1.8a3 3 0 0 1-6 0Z" />
                          <path d="M6 9.3V11" />
                        </svg>
                        <span>{c.fit.connector}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirAINeeds}
                      </span>
                      <span className="fxm-v">{c.fit.answersOnlyFromFiles}
                      </span>
                      <em className="fxm-tg k-ai">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                          <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                        </svg>
                        <span>{c.fit.tested}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirCloud}
                      </span>
                      <span className="fxm-v">{c.fit.theirOwnAzureSubscription}
                      </span>
                      <em className="fxm-tg k-kit">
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
              </div></OpenRow>
<OpenRow group="fit-1" n="02" title={c.fit.aRegionalBank} tag={c.fit.fintech}>
<p className="rk-ct-d">{c.fit.theirAWSAccountPrivate}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.fit.deploymentMap}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <ul className="fxm">
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirPeople}
                      </span>
                      <span className="fxm-v">{c.fit.oktaWithASecond}
                      </span>
                      <em className="fxm-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirRules}
                      </span>
                      <span className="fxm-v">{c.fit.noCustomerDataLeaves}
                      </span>
                      <em className="fxm-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirWorkflows}
                      </span>
                      <span className="fxm-v">{c.fit.twoApprovalsOnPayments}
                      </span>
                      <em className="fxm-tg k-ext">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 2h3.2v1.4a1.2 1.2 0 0 0 2.4 0V2H10v8H2Z" />
                        </svg>
                        <span>{c.fit.extension}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-core">
                      <span className="fxm-ci">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <rect x="2" y="2.5" width="12" height="11" rx="2" />
                          <path d="M2 6h12M5 4.3h.1M7 4.3h.1" />
                        </svg>
                      </span>
                      <span>
                        <b>{c.fit.yourProduct}
                        </b>
                        <small>{c.fit.v42}
                        </small>
                      </span>
                      <em className="fxm-un">
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                        <span>{c.fit.unchanged}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirSystems}
                      </span>
                      <span className="fxm-v">{c.fit.paymentEventsFromTheir}
                      </span>
                      <em className="fxm-tg k-con">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M4.5 2v2.5M7.5 2v2.5M3 4.5h6v1.8a3 3 0 0 1-6 0Z" />
                          <path d="M6 9.3V11" />
                        </svg>
                        <span>{c.fit.connector}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirAINeeds}
                      </span>
                      <span className="fxm-v">{c.fit.aPrivateModelInside}
                      </span>
                      <em className="fxm-tg k-ai">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                          <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                        </svg>
                        <span>{c.fit.tested}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirCloud}
                      </span>
                      <span className="fxm-v">{c.fit.theirAWSAccountPrivate2}
                      </span>
                      <em className="fxm-tg k-kit">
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
              </div></OpenRow>
<OpenRow group="fit-1" n="03" title={c.fit.aFreightForwarder} tag={c.fit.logisticsAndSupplyChain}>
<p className="rk-ct-d">{c.fit.aDedicatedInstanceIn}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.fit.deploymentMap}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <ul className="fxm">
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirPeople}
                      </span>
                      <span className="fxm-v">{c.fit.googleSignInFor}
                      </span>
                      <em className="fxm-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirRules}
                      </span>
                      <span className="fxm-v">{c.fit.monthlyUsageReportsFor}
                      </span>
                      <em className="fxm-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirWorkflows}
                      </span>
                      <span className="fxm-v">{c.fit.customsFieldsOnEvery}
                      </span>
                      <em className="fxm-tg k-ext">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 2h3.2v1.4a1.2 1.2 0 0 0 2.4 0V2H10v8H2Z" />
                        </svg>
                        <span>{c.fit.extension}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-core">
                      <span className="fxm-ci">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <rect x="2" y="2.5" width="12" height="11" rx="2" />
                          <path d="M2 6h12M5 4.3h.1M7 4.3h.1" />
                        </svg>
                      </span>
                      <span>
                        <b>{c.fit.yourProduct}
                        </b>
                        <small>{c.fit.v42}
                        </small>
                      </span>
                      <em className="fxm-un">
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                        <span>{c.fit.unchanged}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirSystems}
                      </span>
                      <span className="fxm-v">{c.fit.ordersAndShipmentsFrom}
                      </span>
                      <em className="fxm-tg k-con">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M4.5 2v2.5M7.5 2v2.5M3 4.5h6v1.8a3 3 0 0 1-6 0Z" />
                          <path d="M6 9.3V11" />
                        </svg>
                        <span>{c.fit.connector}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirAINeeds}
                      </span>
                      <span className="fxm-v">{c.fit.shippingDocumentsReadBy}
                      </span>
                      <em className="fxm-tg k-ai">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                          <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                        </svg>
                        <span>{c.fit.tested}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirCloud}
                      </span>
                      <span className="fxm-v">{c.fit.aDedicatedInstanceIn2}
                      </span>
                      <em className="fxm-tg k-kit">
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
              </div></OpenRow>
<OpenRow group="fit-1" n="04" title={c.fit.aHotelGroup} tag={c.fit.hospitality}>
<p className="rk-ct-d">{c.fit.theirGoogleCloudProject}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.fit.deploymentMap}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <ul className="fxm">
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirPeople}
                      </span>
                      <span className="fxm-v">{c.fit.entraIDWithRoles}
                      </span>
                      <em className="fxm-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirRules}
                      </span>
                      <span className="fxm-v">{c.fit.cardDetailsNeverStored}
                      </span>
                      <em className="fxm-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirWorkflows}
                      </span>
                      <span className="fxm-v">{c.fit.loyaltyTiersInThe}
                      </span>
                      <em className="fxm-tg k-ext">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 2h3.2v1.4a1.2 1.2 0 0 0 2.4 0V2H10v8H2Z" />
                        </svg>
                        <span>{c.fit.extension}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-core">
                      <span className="fxm-ci">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <rect x="2" y="2.5" width="12" height="11" rx="2" />
                          <path d="M2 6h12M5 4.3h.1M7 4.3h.1" />
                        </svg>
                      </span>
                      <span>
                        <b>{c.fit.yourProduct}
                        </b>
                        <small>{c.fit.v42}
                        </small>
                      </span>
                      <em className="fxm-un">
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                        <span>{c.fit.unchanged}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirSystems}
                      </span>
                      <span className="fxm-v">{c.fit.bookingsFromTheirProperty}
                      </span>
                      <em className="fxm-tg k-con">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M4.5 2v2.5M7.5 2v2.5M3 4.5h6v1.8a3 3 0 0 1-6 0Z" />
                          <path d="M6 9.3V11" />
                        </svg>
                        <span>{c.fit.connector}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirAINeeds}
                      </span>
                      <span className="fxm-v">{c.fit.guestMessagesAnsweredIn}
                      </span>
                      <em className="fxm-tg k-ai">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                          <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                        </svg>
                        <span>{c.fit.tested}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirCloud}
                      </span>
                      <span className="fxm-v">{c.fit.theirGoogleCloudProject2}
                      </span>
                      <em className="fxm-tg k-kit">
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
              </div></OpenRow>
<OpenRow group="fit-1" n="05" title={c.fit.aPropertyManager} tag={c.fit.realEstate}>
<p className="rk-ct-d">{c.fit.theirOwnServersOn}
                </p>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.fit.deploymentMap}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <ul className="fxm">
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirPeople}
                      </span>
                      <span className="fxm-v">{c.fit.oktaWithLimitedAccess}
                      </span>
                      <em className="fxm-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirRules}
                      </span>
                      <span className="fxm-v">{c.fit.leasesKeptForSeven}
                      </span>
                      <em className="fxm-tg k-set">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 3.5h8M2 8.5h8" />
                          <circle cx="4.5" cy="3.5" r="1.3" />
                          <circle cx="7.5" cy="8.5" r="1.3" />
                        </svg>
                        <span>{c.fit.setting}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirWorkflows}
                      </span>
                      <span className="fxm-v">{c.fit.aRenewalFlowWith}
                      </span>
                      <em className="fxm-tg k-ext">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2 2h3.2v1.4a1.2 1.2 0 0 0 2.4 0V2H10v8H2Z" />
                        </svg>
                        <span>{c.fit.extension}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-core">
                      <span className="fxm-ci">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <rect x="2" y="2.5" width="12" height="11" rx="2" />
                          <path d="M2 6h12M5 4.3h.1M7 4.3h.1" />
                        </svg>
                      </span>
                      <span>
                        <b>{c.fit.yourProduct}
                        </b>
                        <small>{c.fit.v42}
                        </small>
                      </span>
                      <em className="fxm-un">
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                        <span>{c.fit.unchanged}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirSystems}
                      </span>
                      <span className="fxm-v">{c.fit.leasesAndPaymentsFrom}
                      </span>
                      <em className="fxm-tg k-con">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M4.5 2v2.5M7.5 2v2.5M3 4.5h6v1.8a3 3 0 0 1-6 0Z" />
                          <path d="M6 9.3V11" />
                        </svg>
                        <span>{c.fit.connector}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirAINeeds}
                      </span>
                      <span className="fxm-v">{c.fit.leaseQuestionsAnsweredFrom}
                      </span>
                      <em className="fxm-tg k-ai">
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M6 1.5l1 2.5 2.5 1-2.5 1L6 8.5 5 6 2.5 5 5 4Z" />
                          <path d="M9.3 8.3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4Z" />
                        </svg>
                        <span>{c.fit.tested}
                        </span>
                      </em>
                    </li>
                    <li className="fxm-r">
                      <span className="fxm-lb">{c.fit.theirCloud}
                      </span>
                      <span className="fxm-v">{c.fit.theirOwnServersOn2}
                      </span>
                      <em className="fxm-tg k-kit">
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
              </div></OpenRow>
</OpenRows>{" "}
        <p className="fxm-nt rv">{c.fit.connectorsExtensionsAndInstall}
        </p>{" "}
        <div className="lr rv" style={{ "marginTop": "24px" }}>
          <p className="nx6-k">{c.fit.sellingToEnterprisesSee}
          </p>
          <a className="tl" href="/ai-transformation/prepare-your-data-and-systems">
            <span>{c.fit.howEnterprisesPrepareTheir}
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
