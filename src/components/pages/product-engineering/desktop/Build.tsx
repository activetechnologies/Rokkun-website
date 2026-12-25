/* product-engineering · desktop · section "build". Words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';

const c = content.sections;

export default function Build() {
  return (
    <section className="sec" id="build">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">
        <div className="pw-hd">
          <p className="eb" data-rv="">{c.build.whatWeBuild}
          </p>
          <h2 className="h2" data-rv="">{c.build.everyLayerOfYour}
          </h2>
          <p className="pm-i st-lead" data-rv="">{c.build.oneFullStackTeam}
          </p>
        </div>{" "}
        <div data-rv="">
          <div className="pwr" id="pwr" data-pm={"[{\"l\": \"What users touch\", \"li\": 0, \"n\": \"Web app\", \"b\": \"Responsive web apps and portals in React and Next.js that work on every screen size, and progressive web apps that install and work offline. Built from a design system, so new screens take days.\", \"a\": \"AI drafts components and tests from the designs; an engineer reviews each one.\", \"h\": \"#design\", \"t\": \"Design and UX\"}, {\"l\": \"What users touch\", \"li\": 0, \"n\": \"Mobile app\", \"b\": \"iOS and Android apps, native or cross-platform with React Native or Flutter, with offline use, push notifications and store releases. If your users don’t need to find you in an app store, a web app they can install on their phone often does the job at lower cost.\", \"a\": \"AI writes device test scripts and release notes, so each release goes out sooner.\", \"h\": \"\", \"t\": \"\"}, {\"l\": \"What users touch\", \"li\": 0, \"n\": \"Back office\", \"b\": \"The tools your own team runs the business on: approvals, support, refunds, content and reporting.\", \"a\": \"Internal screens generated from your data model, then tightened by an engineer.\", \"h\": \"\", \"t\": \"\"}, {\"l\": \"Product logic\", \"li\": 1, \"n\": \"APIs and backend\", \"b\": \"Documented APIs and services in Node.js, Python, Go or Java. Most startups should begin with a modular monolith; we split out microservices or serverless functions only when scale or team size calls for it.\", \"a\": \"AI drafts endpoints, contracts and tests from the spec; an engineer owns the design.\", \"h\": \"\", \"t\": \"\"}, {\"l\": \"Product logic\", \"li\": 1, \"n\": \"SaaS foundations\", \"b\": \"Sign-in, teams, roles, multi-tenancy, subscriptions and usage billing: the parts every product needs and no customer pays extra for.\", \"a\": \"Proven building blocks, adapted by AI to your model and checked by an engineer.\", \"h\": \"\", \"t\": \"\"}, {\"l\": \"Product logic\", \"li\": 1, \"n\": \"AI features\", \"b\": \"Assistants, agents, search and recommendations built into your product, with the permissions and pricing you already have.\", \"a\": \"This is the AI itself, so it is tested on your real data before release.\", \"h\": \"/tech-startups/ai-engineering\", \"t\": \"AI engineering\"}, {\"l\": \"Data and connections\", \"li\": 2, \"n\": \"Data and storage\", \"b\": \"Schemas, databases and caching that stay fast as you grow, plus the events and analytics your team decides on.\", \"a\": \"AI suggests indexes and spots slow queries; an engineer decides what changes.\", \"h\": \"/tech-startups/data-engineering\", \"t\": \"Data engineering\"}, {\"l\": \"Data and connections\", \"li\": 2, \"n\": \"Integrations\", \"b\": \"Stripe and other payment providers, maps, messaging, CRMs and partner APIs, with retries and clear errors when a third party fails.\", \"a\": \"AI reads the partner’s API docs and drafts the client and its tests.\", \"h\": \"\", \"t\": \"\"}, {\"l\": \"Data and connections\", \"li\": 2, \"n\": \"Real-time\", \"b\": \"Live tracking, chat, notifications and sync that keep working on a weak signal.\", \"a\": \"AI generates the edge cases: dropped connections, duplicates and late messages.\", \"h\": \"\", \"t\": \"\"}, {\"l\": \"Ship and run\", \"li\": 3, \"n\": \"Cloud and CI/CD\", \"b\": \"Infrastructure as code, preview environments and one-click releases, so shipping is routine, not an event.\", \"a\": \"AI drafts pipeline and infrastructure changes; an engineer reviews and applies them.\", \"h\": \"/tech-startups/devops-and-cloud-engineering\", \"t\": \"DevOps and cloud engineering\"}, {\"l\": \"Ship and run\", \"li\": 3, \"n\": \"Testing\", \"b\": \"Unit, API and end-to-end tests that run on every change, so speed never costs reliability.\", \"a\": \"AI writes most test cases; engineers decide what must never break.\", \"h\": \"/tech-startups/qa-engineering\", \"t\": \"QA engineering\"}, {\"l\": \"Ship and run\", \"li\": 3, \"n\": \"Security\", \"b\": \"Secure defaults, secrets, encryption and audit trails, with the groundwork for SOC 2, HIPAA or PCI when your buyers ask.\", \"a\": \"AI scans every change for known weaknesses; an engineer clears each finding.\", \"h\": \"\", \"t\": \"\"}]"}>
            <div className="pwm">
              <div className="pwm-w">
                <div className="pw-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span>{c.build.yourProduct}
                  </span>
                </div>{" "}
                <nav className="pwm-tb" aria-label={c.build.layers}>
                  <button type="button" className="pwm-t on" data-l="0" aria-label={c.build.shipAndRun}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <rect x="4.5" y="1.5" width="7" height="13" rx="1.5" />
                      <path d="M7 12.2h2" />
                    </svg>
                    <span>{c.build.screens}
                    </span>
                  </button>
                  <button type="button" className="pwm-t" data-l="1" aria-label={c.build.shipAndRun}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M5 4 2 8l3 4M11 4l3 4-3 4" />
                    </svg>
                    <span>{c.build.logic}
                    </span>
                  </button>
                  <button type="button" className="pwm-t" data-l="2" aria-label={c.build.shipAndRun}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <ellipse cx="8" cy="4" rx="5" ry="2" />
                      <path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4" />
                    </svg>
                    <span>{c.build.data}
                    </span>
                  </button>
                  <button type="button" className="pwm-t" data-l="3" aria-label={c.build.shipAndRun}>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M2.5 13.5h11" />
                    </svg>
                    <span>{c.build.ship}
                    </span>
                  </button>
                </nav>
                <div className="pwm-sgs">
                  <div className="pwm-sg on" data-l="0" role="group" aria-label={c.build.whatUsersTouch}>
                    <button type="button" className="pwm-p on" data-k="0" aria-label={c.build.webApp}>{c.build.webApp}
                    </button>
                    <button type="button" className="pwm-p" data-k="1" aria-label={c.build.mobileApp}>{c.build.mobileApp}
                    </button>
                    <button type="button" className="pwm-p" data-k="2" aria-label={c.build.backOffice}>{c.build.backOffice}
                    </button>
                  </div>
                  <div className="pwm-sg" data-l="1" role="group" aria-label={c.build.productLogic}>
                    <button type="button" className="pwm-p" data-k="3" aria-label={c.build.aPIsAndBackend}>{c.build.aPIs}
                    </button>
                    <button type="button" className="pwm-p" data-k="4" aria-label={c.build.saaSFoundations}>{c.build.saaS}
                    </button>
                    <button type="button" className="pwm-p" data-k="5" aria-label={c.build.aIFeatures}>{c.build.aIFeatures}
                    </button>
                  </div>
                  <div className="pwm-sg" data-l="2" role="group" aria-label={c.build.dataAndConnections}>
                    <button type="button" className="pwm-p" data-k="6" aria-label={c.build.dataAndStorage}>{c.build.data}
                    </button>
                    <button type="button" className="pwm-p" data-k="7" aria-label={c.build.integrations}>{c.build.integrations}
                    </button>
                    <button type="button" className="pwm-p" data-k="8" aria-label={c.build.realTime}>{c.build.realTime}
                    </button>
                  </div>
                  <div className="pwm-sg" data-l="3" role="group" aria-label={c.build.shipAndRun}>
                    <button type="button" className="pwm-p" data-k="9" aria-label={c.build.cloudAndCICD}>{c.build.cICD}
                    </button>
                    <button type="button" className="pwm-p" data-k="10" aria-label={c.build.testing}>{c.build.testing}
                    </button>
                    <button type="button" className="pwm-p" data-k="11" aria-label={c.build.security}>{c.build.security}
                    </button>
                  </div>
                </div>
                <div className="pwm-st">
                  <div className="pwm-sc on" data-k="0">
                    <div className="fx fx-web">
                      <div className="fw-br">
                        <div className="fw-bar">
                          <i />
                          <i />
                          <i />
                          <span>{c.build.appYourproductCom}
                          </span>
                        </div>{" "}
                        <div className="fw-pg">
                          <div className="fw-nav">
                            <b />
                            <b />
                            <b />
                          </div>
                          <div className="fw-hero">
                            <p>{c.build.rentDueIn3}
                            </p>
                            <span className="fw-btn">{c.build.payRent}
                            </span>
                          </div>
                          <div className="fw-cards">
                            <div>
                              <small>{c.build.repairs}
                              </small>
                              <em>{c.build.s2Open}
                              </em>
                            </div>
                            <div>
                              <small>{c.build.lease}
                              </small>
                              <em>{c.build.renewsMar}
                              </em>
                            </div>
                          </div>
                        </div>
                      </div>{" "}
                      <div className="fw-ph st-ph">
                        <div className="fw-pgm">
                          <div className="fw-hero pqs">
                            <p>{c.build.rentDueIn3}
                            </p>
                            <span className="fw-btn">{c.build.payRent}
                            </span>
                          </div>
                          <div className="fw-cards pqs">
                            <div>
                              <small>{c.build.repairs}
                              </small>
                              <em>{c.build.s2Open}
                              </em>
                            </div>
                          </div>
                        </div>
                        <span className="fw-ins">{c.build.installedAsAnApp}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="1">
                    <div className="fx fx-mob">
                      <div className="fm-ph st-ph">
                        <div className="fm-sb">
                          <b>{c.build.s941}
                          </b>
                          <i className="fm-di" />
                          <span className="fm-ic">
                            <u />
                            <u />
                            <u />
                            <em />
                          </span>
                        </div>{" "}
                        <div className="fm-app">
                          <p className="fm-hi">{c.build.goodMorningAsha}
                          </p>
                          <p className="fm-t">{c.build.today}
                          </p>{" "}
                          <div className="fm-ring">
                            <svg viewBox="0 0 64 64" aria-hidden="true">
                              <circle cx="32" cy="32" r="26" className="pqtk" />
                              <circle cx="32" cy="32" r="26" className="pqpr" />
                            </svg>
                            <div>
                              <b>{c.build.s3Of4}
                              </b>
                              <small>{c.build.workoutsThisWeek}
                              </small>
                            </div>
                          </div>{" "}
                          <ul className="fm-l">
                            <li>
                              <i className="pqr" />
                              <span>{c.build.morningRun}
                              </span>
                              <em>{c.build.s52Km}
                              </em>
                            </li>
                            <li>
                              <i className="pqs" />
                              <span>{c.build.strength}
                              </span>
                              <em>{c.build.s40Min}
                              </em>
                            </li>
                            <li className="pqnw">
                              <i className="pqy" />
                              <span>{c.build.eveningYoga}
                              </span>
                              <em>{c.build.s25Min}
                              </em>
                            </li>
                          </ul>{" "}
                          <p className="fm-st">
                            <i />
                            <span className="pqa">{c.build.offline1ToSync}
                            </span>
                            <span className="pqb">{c.build.allSynced}
                            </span>
                          </p>
                        </div>{" "}
                        <div className="fm-tab">
                          <span className="on">
                            <svg viewBox="0 0 16 16">
                              <path d="M2.5 7.5 8 3l5.5 4.5V13h-11z" />
                            </svg>
                          </span>
                          <span>
                            <svg viewBox="0 0 16 16">
                              <path d="M3 13V8M7 13V4M11 13V6" />
                            </svg>
                          </span>
                          <span>
                            <svg viewBox="0 0 16 16">
                              <circle cx="8" cy="6" r="2.5" />
                              <path d="M3.5 13.5c.6-2.4 2.3-3.6 4.5-3.6s3.9 1.2 4.5 3.6" />
                            </svg>
                          </span>
                        </div>
                        <i className="fm-hb" />{" "}
                        <div className="fm-push">
                          <span className="fm-ap" />
                          <div>
                            <b>{c.build.streak12Days}
                            </b>
                            <span>{c.build.keepItGoingWith}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="2">
                    <div className="fx fx-off">
                      <div className="fo-h">
                        <span>{c.build.refundRequests}
                        </span>
                        <em>{c.build.today}
                        </em>
                      </div>
                      <div className="fo-tb">
                        <span className="fo-se">{c.build.searchBookings}
                        </span>
                        <span className="fo-ch on">{c.build.pending}
                        </span>
                        <span className="fo-ch">{c.build.all}
                        </span>
                      </div>{" "}
                      <div className="fo-r">
                        <span>{c.build.booking4821}
                        </span>
                        <span>{c.build.s6400}
                        </span>
                        <b className="pqok">{c.build.approved}
                        </b>
                      </div>{" "}
                      <div className="fo-r">
                        <span>{c.build.booking4817}
                        </span>
                        <span>{c.build.s2150}
                        </span>
                        <b className="pqok">{c.build.approved}
                        </b>
                      </div>{" "}
                      <div className="fo-r pqlive">
                        <span>{c.build.booking4830}
                        </span>
                        <span>{c.build.s9900}
                        </span>
                        <b className="pqpd">
                          <i className="pqa">{c.build.needsApproval}
                          </i>
                          <i className="pqb">{c.build.approved}
                          </i>
                        </b>
                      </div>
                      <p className="fo-ft">
                        <span>{c.build.approvedByMeeraSupport}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="3">
                    <div className="fx fx-api">
                      <div className="fa-h">
                        <span>
                          <i />{c.build.apiYourproductCom}
                        </span>
                        <em>{c.build.live}
                        </em>
                      </div>
                      <div className="fa-l">{" "}
                        <p>
                          <b className="pqm pqp">{c.build.pOST}
                          </b>
                          <span>{c.build.v1Shipments}
                          </span>
                          <em className="pqs2">{c.build.s201}
                          </em>
                          <small>{c.build.s48Ms}
                          </small>
                        </p>{" "}
                        <p>
                          <b className="pqm pqg">{c.build.gET}
                          </b>
                          <span>{c.build.v1Shipments8812}
                          </span>
                          <em className="pqs2">{c.build.s200}
                          </em>
                          <small>{c.build.s12Ms}
                          </small>
                        </p>{" "}
                        <p>
                          <b className="pqm pqg">{c.build.gET}
                          </b>
                          <span>{c.build.v1Tracking8812}
                          </span>
                          <em className="pqs2">{c.build.s200}
                          </em>
                          <small>{c.build.s9Ms}
                          </small>
                        </p>{" "}
                        <p>
                          <b className="pqm pqp">{c.build.pATCH}
                          </b>
                          <span>{c.build.v1Shipments8812}
                          </span>
                          <em className="pqs2">{c.build.s200}
                          </em>
                          <small>{c.build.s31Ms}
                          </small>
                        </p>{" "}
                        <p>
                          <b className="pqm pqg">{c.build.gET}
                          </b>
                          <span>{c.build.v1DriversNear}
                          </span>
                          <em className="pqs2">{c.build.s200}
                          </em>
                          <small>{c.build.s15Ms}
                          </small>
                        </p>{" "}
                        <p>
                          <b className="pqm pqp">{c.build.pOST}
                          </b>
                          <span>{c.build.v1WebhooksPartner}
                          </span>
                          <em className="pqs4">{c.build.s429}
                          </em>
                          <small>{c.build.retried}
                          </small>
                        </p>{" "}
                      </div>
                      <p className="fa-f">{c.build.modularMonolithTrackingOwn}
                      </p>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="4">
                    <div className="fx fx-saas">
                      <div className="fs-h">
                        <span>{c.build.acmeFinance}
                        </span>
                        <em>{c.build.growthPlan}
                        </em>
                      </div>{" "}
                      <div className="fs-m">
                        <span className="pqav">{c.build.pR}
                        </span>
                        <span>{c.build.priya}
                        </span>
                        <b>{c.build.owner}
                        </b>
                      </div>{" "}
                      <div className="fs-m">
                        <span className="pqav pqavb">{c.build.jM}
                        </span>
                        <span>{c.build.james}
                        </span>
                        <b>{c.build.admin}
                        </b>
                      </div>{" "}
                      <div className="fs-m">
                        <span className="pqav pqavc">{c.build.lK}
                        </span>
                        <span>{c.build.lena}
                        </span>
                        <b className="pqv">{c.build.viewer}
                        </b>
                      </div>{" "}
                      <p className="fs-inv">
                        <span>{c.build.inviteTeammate}
                        </span>
                      </p>
                      <div className="fs-u">
                        <span>{c.build.seatsUsed}
                        </span>
                        <em>{c.build.s8Of10}
                        </em>
                        <i>
                          <u />
                        </i>
                      </div>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="5">
                    <div className="fx fx-ai">
                      <p className="fi-q">{c.build.draftAListingFor}
                      </p>{" "}
                      <div className="fi-a">
                        <p className="fi-lb">
                          <i />{c.build.assistant}
                        </p>
                        <p className="fi-tx">
                          <span>{c.build.brightTwoBedFlat}
                          </span>
                        </p>{" "}
                        <p className="fi-src">
                          <b>{c.build.checkedAgainst}
                          </b>
                          <i>{c.build.propertyData}
                          </i>
                          <i>{c.build.photos}
                          </i>
                          <i>{c.build.yourStyleGuide}
                          </i>
                        </p>
                        <p className="fi-act">
                          <span>{c.build.useDraft}
                          </span>
                          <em>{c.build.edit}
                          </em>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="6">
                    <div className="fx fx-data">
                      <p className="fd-q">
                        <b>{c.build.sELECT}
                        </b>{" "}{c.build.sumAmount}{" "}
                        <b>{c.build.fROM}
                        </b>{" "}{c.build.ledger}{" "}
                        <b>{c.build.wHERE}
                        </b>{" "}{c.build.acct1}
                      </p>{" "}
                      <div className="fd-r">
                        <span>{c.build.rowsScanned}
                        </span>
                        <span className="fd-v">
                          <s>{c.build.s2400000}
                          </s>
                          <em>{c.build.s1204}
                          </em>
                        </span>
                      </div>{" "}
                      <div className="fd-r">
                        <span>{c.build.queryTime}
                        </span>
                        <span className="fd-v">
                          <s>{c.build.s840Ms}
                          </s>
                          <em>{c.build.s12Ms}
                          </em>
                        </span>
                      </div>{" "}
                      <p className="fd-n">
                        <i />
                        <span className="pqa">{c.build.suggestedIndexOnLedger}
                        </span>
                        <span className="pqb">{c.build.indexAddedAfterReview}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="7">
                    <div className="fx fx-int">
                      <div className="fn-h">
                        <span>{c.build.webhooks}
                        </span>
                        <em>{c.build.last5Minutes}
                        </em>
                      </div>
                      <div className="fn-r">
                        <span className="pqlg">
                          <i className="pql1" />{c.build.stripe}
                        </span>
                        <span>{c.build.paymentSucceeded}
                        </span>
                        <b className="pqok">{c.build.delivered}
                        </b>
                      </div>{" "}
                      <div className="fn-r">
                        <span className="pqlg">
                          <i className="pql2" />{c.build.whatsApp}
                        </span>
                        <span>{c.build.bookingConfirmed}
                        </span>
                        <b className="pqok">{c.build.delivered}
                        </b>
                      </div>{" "}
                      <div className="fn-r pqlive">
                        <span className="pqlg">
                          <i className="pql3" />{c.build.channelManager}
                        </span>
                        <span>{c.build.ratesUpdated}
                        </span>
                        <b className="pqpd">
                          <i className="pqa">{c.build.retry2Of5}
                          </i>
                          <i className="pqb">{c.build.delivered}
                          </i>
                        </b>
                      </div>{" "}
                      <div className="fn-r">
                        <span className="pqlg">
                          <i className="pql4" />{c.build.maps}
                        </span>
                        <span>{c.build.etaRequested}
                        </span>
                        <b className="pqok">{c.build.delivered}
                        </b>
                      </div>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="8">
                    <div className="fx fx-rt">
                      <svg className="fr-map" viewBox="0 0 300 150" aria-hidden="true">
                        <path className="pqrd" d="M10 120 C60 120 70 60 120 60 S190 100 230 70 S280 30 292 28" />
                        <path className="pqrt" d="M10 120 C60 120 70 60 120 60 S190 100 230 70 S280 30 292 28" />
                        <circle className="pqdst" cx="292" cy="28" r="5" />
                      </svg>{" "}
                      <span className="fr-car" />
                      <span className="fr-pin">
                        <i />{c.build.dropOff}
                      </span>
                      <div className="fr-eta">
                        <small>{c.build.arrivingIn}
                        </small>
                        <b>
                          <span className="pqa">{c.build.s14Min}
                          </span>
                          <span className="pqb">{c.build.s12Min}
                          </span>
                        </b>
                        <em>{c.build.updatedLive}
                        </em>
                      </div>
                      <div className="fr-drv">
                        <span className="pqav">{c.build.rK}
                        </span>
                        <div>
                          <b>{c.build.raviKA05MJ}
                          </b>
                          <small>{c.build.driverOnRoute}
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="9">
                    <div className="fx fx-ci">
                      <p className="fc-pr">
                        <b>{c.build.pR214}
                        </b>{" "}{c.build.addSavedAddresses}
                      </p>
                      <ol className="fc-st">{" "}
                        <li>
                          <i />
                          <span>{c.build.build}
                          </span>
                        </li>
                        <li>
                          <i />
                          <span>{c.build.tests}
                          </span>
                        </li>
                        <li>
                          <i />
                          <span>{c.build.securityScan}
                          </span>
                        </li>
                        <li>
                          <i />
                          <span>{c.build.preview}
                          </span>
                        </li>
                        <li>
                          <i />
                          <span>{c.build.release}
                          </span>
                        </li>
                      </ol>{" "}
                      <p className="fc-pv">
                        <span>{c.build.previewReady}
                        </span>
                        <u>{c.build.pr214PreviewApp}
                        </u>
                      </p>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="10">
                    <div className="fx fx-tst">
                      <div className="ft-h">
                        <span>{c.build.testRunRelease2}
                        </span>
                        <em>{c.build.covlantAi}
                        </em>
                      </div>{" "}
                      <ul>
                        <li>
                          <i>
                            <svg viewBox="0 0 12 12">
                              <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                            </svg>
                          </i>{c.build.signUpAndVerify}
                        </li>
                        <li>
                          <i>
                            <svg viewBox="0 0 12 12">
                              <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                            </svg>
                          </i>{c.build.startSubscription}
                        </li>
                        <li>
                          <i>
                            <svg viewBox="0 0 12 12">
                              <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                            </svg>
                          </i>{c.build.cancelAndRefund}
                        </li>
                        <li>
                          <i>
                            <svg viewBox="0 0 12 12">
                              <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                            </svg>
                          </i>{c.build.checkoutOnSlowNetwork}
                        </li>
                      </ul>{" "}
                      <p className="ft-n">
                        <b>{c.build.s1284}
                        </b>{" "}{c.build.passed}{" "}
                        <span>{c.build.s0Failed}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="pwm-sc" data-k="11">
                    <div className="fx fx-sec">
                      <ul>
                        <li>
                          <i>
                            <svg viewBox="0 0 12 12">
                              <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                            </svg>
                          </i>
                          <span>{c.build.secretsInVaultNone}
                          </span>
                        </li>
                        <li>
                          <i>
                            <svg viewBox="0 0 12 12">
                              <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                            </svg>
                          </i>
                          <span>{c.build.dataEncryptedAtRest}
                          </span>
                        </li>
                        <li>
                          <i>
                            <svg viewBox="0 0 12 12">
                              <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                            </svg>
                          </i>
                          <span>{c.build.dependencyScanOnEvery}
                          </span>
                        </li>
                        <li className="pqlv">
                          <i>
                            <svg viewBox="0 0 12 12">
                              <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                            </svg>
                          </i>
                          <span>{c.build.auditTrailForEvery}
                          </span>
                        </li>
                      </ul>{" "}
                      <p className="fz-t">
                        <span>{c.build.sOC2}
                        </span>
                        <span>{c.build.hIPAA}
                        </span>
                        <span>{c.build.pCI}
                        </span>
                        <em>{c.build.groundworkReady}
                        </em>
                      </p>
                    </div>
                  </div>
                </div>{" "}
                <div className="pwm-tx">
                  <p className="pw-l" id="mL">{c.build.whatUsersTouch}
                  </p>
                  <h3 id="mN">{c.build.webApp}
                  </h3>
                  <p className="pqk">{c.build.whatWeBuild}
                  </p>
                  <p id="mB">{c.build.responsiveWebAppsAnd}
                  </p>
                  <p className="pqk">{c.build.whereAIHelps}
                  </p>
                  <p id="mA">{c.build.aIDraftsComponentsAnd}
                  </p>
                  <p className="pqlk" id="mK">
                    <a href="#design" className="lk">
                      <span>{c.offer.designAndUX}
                      </span>{" "}{"→"}
                    </a>
                  </p>
                </div>{" "}
                <button type="button" className="pwm-nx" id="mX">
                  <span>
                    <small>{c.offer.next}
                    </small>
                    <b id="mXn">{c.build.mobileApp}
                    </b>
                  </span>
                  <i aria-hidden="true">
                    <svg viewBox="0 0 16 16">
                      <path d="M3 8h10M9 4l4 4-4 4" />
                    </svg>
                  </i>
                </button>
              </div>
            </div>
            <div className="pw">
              <div className="pw-bar">
                <i />
                <i />
                <i />
                <span>{c.build.yourProduct}
                </span>
              </div>{" "}
              <div className="pw-b">
                <nav className="pw-s">
                  <div className="pw-gr on" data-l="0">
                    <p className="pw-g">
                      <small>{"01"}
                      </small>{c.build.whatUsersTouch}
                    </p>
                    <button type="button" className="pw-i on" data-k="0" data-l="0">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <rect x="2" y="3" width="12" height="10" rx="1.5" />
                          <path d="M2 6h12" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.webApp}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                    <button type="button" className="pw-i" data-k="1" data-l="0">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <rect x="4.5" y="1.5" width="7" height="13" rx="1.5" />
                          <path d="M7 12.2h2" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.mobileApp}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                    <button type="button" className="pw-i" data-k="2" data-l="0">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="M3 13V8M7 13V4M11 13V6M2 13.5h12" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.backOffice}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                  </div>
                  <div className="pw-gr" data-l="1">
                    <p className="pw-g">
                      <small>{"02"}
                      </small>{c.build.productLogic}
                    </p>
                    <button type="button" className="pw-i" data-k="3" data-l="1">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="M5 4 2 8l3 4M11 4l3 4-3 4M9.2 3.5 6.8 12.5" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.aPIsAndBackend}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                    <button type="button" className="pw-i" data-k="4" data-l="1">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <circle cx="6" cy="5.5" r="2.2" />
                          <path d="M2.5 13c.5-2.3 1.8-3.5 3.5-3.5s3 1.2 3.5 3.5M10.5 4.5h3.5M10.5 7.5h3.5" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.saaSFoundations}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                    <button type="button" className="pw-i" data-k="5" data-l="1">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="M8 2l1.3 3.2L12.5 6.5 9.3 7.8 8 11 6.7 7.8 3.5 6.5l3.2-1.3z" />
                          <path d="M12.5 11l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5z" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.aIFeatures}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                  </div>
                  <div className="pw-gr" data-l="2">
                    <p className="pw-g">
                      <small>{"03"}
                      </small>{c.build.dataAndConnections}
                    </p>
                    <button type="button" className="pw-i" data-k="6" data-l="2">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <ellipse cx="8" cy="4" rx="5" ry="2" />
                          <path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.2 2 5 2s5-.9 5-2" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.dataAndStorage}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                    <button type="button" className="pw-i" data-k="7" data-l="2">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <rect x="1.5" y="4" width="13" height="9" rx="1.5" />
                          <path d="M1.5 7h13M4 10.5h3" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.integrations}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                    <button type="button" className="pw-i" data-k="8" data-l="2">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="M2 8a6 6 0 0 1 12 0M4.5 8a3.5 3.5 0 0 1 7 0" />
                          <circle cx="8" cy="8" r="1" />
                          <path d="M8 9v4.5" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.realTime}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                  </div>
                  <div className="pw-gr" data-l="3">
                    <p className="pw-g">
                      <small>{"04"}
                      </small>{c.build.shipAndRun}
                    </p>
                    <button type="button" className="pw-i" data-k="9" data-l="3">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="M4.5 12.5h7a3 3 0 0 0 .3-6 4 4 0 0 0-7.6-.9A3.5 3.5 0 0 0 4.5 12.5Z" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.cloudAndCICD}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                    <button type="button" className="pw-i" data-k="10" data-l="3">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="M3 8.3l3 3 7-7" />
                          <path d="M2 14h12" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.testing}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                    <button type="button" className="pw-i" data-k="11" data-l="3">
                      <span className="pw-ic" aria-hidden="true">
                        <svg viewBox="0 0 16 16">
                          <path d="M8 1.8 13 3.6v4c0 3.1-2.1 5.3-5 6.6-2.9-1.3-5-3.5-5-6.6v-4Z" />
                          <path d="M5.8 8l1.6 1.6L10.4 6.5" />
                        </svg>
                      </span>
                      <span className="pw-n">{c.build.security}
                      </span>
                      <svg className="pw-cv" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 4l4 4-4 4" />
                      </svg>
                    </button>
                  </div>
                </nav>{" "}
                <div className="pw-m">
                  <div className="pw-st">
                    <div className="pw-sc on" data-k="0">
                      <div className="fx fx-web">
                        <div className="fw-br">
                          <div className="fw-bar">
                            <i />
                            <i />
                            <i />
                            <span>{c.build.appYourproductCom}
                            </span>
                          </div>{" "}
                          <div className="fw-pg">
                            <div className="fw-nav">
                              <b />
                              <b />
                              <b />
                            </div>
                            <div className="fw-hero">
                              <p>{c.build.rentDueIn3}
                              </p>
                              <span className="fw-btn">{c.build.payRent}
                              </span>
                            </div>
                            <div className="fw-cards">
                              <div>
                                <small>{c.build.repairs}
                                </small>
                                <em>{c.build.s2Open}
                                </em>
                              </div>
                              <div>
                                <small>{c.build.lease}
                                </small>
                                <em>{c.build.renewsMar}
                                </em>
                              </div>
                            </div>
                          </div>
                        </div>{" "}
                        <div className="fw-ph st-ph">
                          <div className="fw-pgm">
                            <div className="fw-hero pqs">
                              <p>{c.build.rentDueIn3}
                              </p>
                              <span className="fw-btn">{c.build.payRent}
                              </span>
                            </div>
                            <div className="fw-cards pqs">
                              <div>
                                <small>{c.build.repairs}
                                </small>
                                <em>{c.build.s2Open}
                                </em>
                              </div>
                            </div>
                          </div>
                          <span className="fw-ins">{c.build.installedAsAnApp}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="1">
                      <div className="fx fx-mob">
                        <div className="fm-ph st-ph">
                          <div className="fm-sb">
                            <b>{c.build.s941}
                            </b>
                            <i className="fm-di" />
                            <span className="fm-ic">
                              <u />
                              <u />
                              <u />
                              <em />
                            </span>
                          </div>{" "}
                          <div className="fm-app">
                            <p className="fm-hi">{c.build.goodMorningAsha}
                            </p>
                            <p className="fm-t">{c.build.today}
                            </p>{" "}
                            <div className="fm-ring">
                              <svg viewBox="0 0 64 64" aria-hidden="true">
                                <circle cx="32" cy="32" r="26" className="pqtk" />
                                <circle cx="32" cy="32" r="26" className="pqpr" />
                              </svg>
                              <div>
                                <b>{c.build.s3Of4}
                                </b>
                                <small>{c.build.workoutsThisWeek}
                                </small>
                              </div>
                            </div>{" "}
                            <ul className="fm-l">
                              <li>
                                <i className="pqr" />
                                <span>{c.build.morningRun}
                                </span>
                                <em>{c.build.s52Km}
                                </em>
                              </li>
                              <li>
                                <i className="pqs" />
                                <span>{c.build.strength}
                                </span>
                                <em>{c.build.s40Min}
                                </em>
                              </li>
                              <li className="pqnw">
                                <i className="pqy" />
                                <span>{c.build.eveningYoga}
                                </span>
                                <em>{c.build.s25Min}
                                </em>
                              </li>
                            </ul>{" "}
                            <p className="fm-st">
                              <i />
                              <span className="pqa">{c.build.offline1ToSync}
                              </span>
                              <span className="pqb">{c.build.allSynced}
                              </span>
                            </p>
                          </div>{" "}
                          <div className="fm-tab">
                            <span className="on">
                              <svg viewBox="0 0 16 16">
                                <path d="M2.5 7.5 8 3l5.5 4.5V13h-11z" />
                              </svg>
                            </span>
                            <span>
                              <svg viewBox="0 0 16 16">
                                <path d="M3 13V8M7 13V4M11 13V6" />
                              </svg>
                            </span>
                            <span>
                              <svg viewBox="0 0 16 16">
                                <circle cx="8" cy="6" r="2.5" />
                                <path d="M3.5 13.5c.6-2.4 2.3-3.6 4.5-3.6s3.9 1.2 4.5 3.6" />
                              </svg>
                            </span>
                          </div>
                          <i className="fm-hb" />{" "}
                          <div className="fm-push">
                            <span className="fm-ap" />
                            <div>
                              <b>{c.build.streak12Days}
                              </b>
                              <span>{c.build.keepItGoingWith}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="2">
                      <div className="fx fx-off">
                        <div className="fo-h">
                          <span>{c.build.refundRequests}
                          </span>
                          <em>{c.build.today}
                          </em>
                        </div>
                        <div className="fo-tb">
                          <span className="fo-se">{c.build.searchBookings}
                          </span>
                          <span className="fo-ch on">{c.build.pending}
                          </span>
                          <span className="fo-ch">{c.build.all}
                          </span>
                        </div>{" "}
                        <div className="fo-r">
                          <span>{c.build.booking4821}
                          </span>
                          <span>{c.build.s6400}
                          </span>
                          <b className="pqok">{c.build.approved}
                          </b>
                        </div>{" "}
                        <div className="fo-r">
                          <span>{c.build.booking4817}
                          </span>
                          <span>{c.build.s2150}
                          </span>
                          <b className="pqok">{c.build.approved}
                          </b>
                        </div>{" "}
                        <div className="fo-r pqlive">
                          <span>{c.build.booking4830}
                          </span>
                          <span>{c.build.s9900}
                          </span>
                          <b className="pqpd">
                            <i className="pqa">{c.build.needsApproval}
                            </i>
                            <i className="pqb">{c.build.approved}
                            </i>
                          </b>
                        </div>
                        <p className="fo-ft">
                          <span>{c.build.approvedByMeeraSupport}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="3">
                      <div className="fx fx-api">
                        <div className="fa-h">
                          <span>
                            <i />{c.build.apiYourproductCom}
                          </span>
                          <em>{c.build.live}
                          </em>
                        </div>
                        <div className="fa-l">{" "}
                          <p>
                            <b className="pqm pqp">{c.build.pOST}
                            </b>
                            <span>{c.build.v1Shipments}
                            </span>
                            <em className="pqs2">{c.build.s201}
                            </em>
                            <small>{c.build.s48Ms}
                            </small>
                          </p>{" "}
                          <p>
                            <b className="pqm pqg">{c.build.gET}
                            </b>
                            <span>{c.build.v1Shipments8812}
                            </span>
                            <em className="pqs2">{c.build.s200}
                            </em>
                            <small>{c.build.s12Ms}
                            </small>
                          </p>{" "}
                          <p>
                            <b className="pqm pqg">{c.build.gET}
                            </b>
                            <span>{c.build.v1Tracking8812}
                            </span>
                            <em className="pqs2">{c.build.s200}
                            </em>
                            <small>{c.build.s9Ms}
                            </small>
                          </p>{" "}
                          <p>
                            <b className="pqm pqp">{c.build.pATCH}
                            </b>
                            <span>{c.build.v1Shipments8812}
                            </span>
                            <em className="pqs2">{c.build.s200}
                            </em>
                            <small>{c.build.s31Ms}
                            </small>
                          </p>{" "}
                          <p>
                            <b className="pqm pqg">{c.build.gET}
                            </b>
                            <span>{c.build.v1DriversNear}
                            </span>
                            <em className="pqs2">{c.build.s200}
                            </em>
                            <small>{c.build.s15Ms}
                            </small>
                          </p>{" "}
                          <p>
                            <b className="pqm pqp">{c.build.pOST}
                            </b>
                            <span>{c.build.v1WebhooksPartner}
                            </span>
                            <em className="pqs4">{c.build.s429}
                            </em>
                            <small>{c.build.retried}
                            </small>
                          </p>{" "}
                        </div>
                        <p className="fa-f">{c.build.modularMonolithTrackingOwn}
                        </p>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="4">
                      <div className="fx fx-saas">
                        <div className="fs-h">
                          <span>{c.build.acmeFinance}
                          </span>
                          <em>{c.build.growthPlan}
                          </em>
                        </div>{" "}
                        <div className="fs-m">
                          <span className="pqav">{c.build.pR}
                          </span>
                          <span>{c.build.priya}
                          </span>
                          <b>{c.build.owner}
                          </b>
                        </div>{" "}
                        <div className="fs-m">
                          <span className="pqav pqavb">{c.build.jM}
                          </span>
                          <span>{c.build.james}
                          </span>
                          <b>{c.build.admin}
                          </b>
                        </div>{" "}
                        <div className="fs-m">
                          <span className="pqav pqavc">{c.build.lK}
                          </span>
                          <span>{c.build.lena}
                          </span>
                          <b className="pqv">{c.build.viewer}
                          </b>
                        </div>{" "}
                        <p className="fs-inv">
                          <span>{c.build.inviteTeammate}
                          </span>
                        </p>
                        <div className="fs-u">
                          <span>{c.build.seatsUsed}
                          </span>
                          <em>{c.build.s8Of10}
                          </em>
                          <i>
                            <u />
                          </i>
                        </div>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="5">
                      <div className="fx fx-ai">
                        <p className="fi-q">{c.build.draftAListingFor}
                        </p>{" "}
                        <div className="fi-a">
                          <p className="fi-lb">
                            <i />{c.build.assistant}
                          </p>
                          <p className="fi-tx">
                            <span>{c.build.brightTwoBedFlat}
                            </span>
                          </p>{" "}
                          <p className="fi-src">
                            <b>{c.build.checkedAgainst}
                            </b>
                            <i>{c.build.propertyData}
                            </i>
                            <i>{c.build.photos}
                            </i>
                            <i>{c.build.yourStyleGuide}
                            </i>
                          </p>
                          <p className="fi-act">
                            <span>{c.build.useDraft}
                            </span>
                            <em>{c.build.edit}
                            </em>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="6">
                      <div className="fx fx-data">
                        <p className="fd-q">
                          <b>{c.build.sELECT}
                          </b>{" "}{c.build.sumAmount}{" "}
                          <b>{c.build.fROM}
                          </b>{" "}{c.build.ledger}{" "}
                          <b>{c.build.wHERE}
                          </b>{" "}{c.build.acct1}
                        </p>{" "}
                        <div className="fd-r">
                          <span>{c.build.rowsScanned}
                          </span>
                          <span className="fd-v">
                            <s>{c.build.s2400000}
                            </s>
                            <em>{c.build.s1204}
                            </em>
                          </span>
                        </div>{" "}
                        <div className="fd-r">
                          <span>{c.build.queryTime}
                          </span>
                          <span className="fd-v">
                            <s>{c.build.s840Ms}
                            </s>
                            <em>{c.build.s12Ms}
                            </em>
                          </span>
                        </div>{" "}
                        <p className="fd-n">
                          <i />
                          <span className="pqa">{c.build.suggestedIndexOnLedger}
                          </span>
                          <span className="pqb">{c.build.indexAddedAfterReview}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="7">
                      <div className="fx fx-int">
                        <div className="fn-h">
                          <span>{c.build.webhooks}
                          </span>
                          <em>{c.build.last5Minutes}
                          </em>
                        </div>
                        <div className="fn-r">
                          <span className="pqlg">
                            <i className="pql1" />{c.build.stripe}
                          </span>
                          <span>{c.build.paymentSucceeded}
                          </span>
                          <b className="pqok">{c.build.delivered}
                          </b>
                        </div>{" "}
                        <div className="fn-r">
                          <span className="pqlg">
                            <i className="pql2" />{c.build.whatsApp}
                          </span>
                          <span>{c.build.bookingConfirmed}
                          </span>
                          <b className="pqok">{c.build.delivered}
                          </b>
                        </div>{" "}
                        <div className="fn-r pqlive">
                          <span className="pqlg">
                            <i className="pql3" />{c.build.channelManager}
                          </span>
                          <span>{c.build.ratesUpdated}
                          </span>
                          <b className="pqpd">
                            <i className="pqa">{c.build.retry2Of5}
                            </i>
                            <i className="pqb">{c.build.delivered}
                            </i>
                          </b>
                        </div>{" "}
                        <div className="fn-r">
                          <span className="pqlg">
                            <i className="pql4" />{c.build.maps}
                          </span>
                          <span>{c.build.etaRequested}
                          </span>
                          <b className="pqok">{c.build.delivered}
                          </b>
                        </div>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="8">
                      <div className="fx fx-rt">
                        <svg className="fr-map" viewBox="0 0 300 150" aria-hidden="true">
                          <path className="pqrd" d="M10 120 C60 120 70 60 120 60 S190 100 230 70 S280 30 292 28" />
                          <path className="pqrt" d="M10 120 C60 120 70 60 120 60 S190 100 230 70 S280 30 292 28" />
                          <circle className="pqdst" cx="292" cy="28" r="5" />
                        </svg>{" "}
                        <span className="fr-car" />
                        <span className="fr-pin">
                          <i />{c.build.dropOff}
                        </span>
                        <div className="fr-eta">
                          <small>{c.build.arrivingIn}
                          </small>
                          <b>
                            <span className="pqa">{c.build.s14Min}
                            </span>
                            <span className="pqb">{c.build.s12Min}
                            </span>
                          </b>
                          <em>{c.build.updatedLive}
                          </em>
                        </div>
                        <div className="fr-drv">
                          <span className="pqav">{c.build.rK}
                          </span>
                          <div>
                            <b>{c.build.raviKA05MJ}
                            </b>
                            <small>{c.build.driverOnRoute}
                            </small>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="9">
                      <div className="fx fx-ci">
                        <p className="fc-pr">
                          <b>{c.build.pR214}
                          </b>{" "}{c.build.addSavedAddresses}
                        </p>
                        <ol className="fc-st">{" "}
                          <li>
                            <i />
                            <span>{c.build.build}
                            </span>
                          </li>
                          <li>
                            <i />
                            <span>{c.build.tests}
                            </span>
                          </li>
                          <li>
                            <i />
                            <span>{c.build.securityScan}
                            </span>
                          </li>
                          <li>
                            <i />
                            <span>{c.build.preview}
                            </span>
                          </li>
                          <li>
                            <i />
                            <span>{c.build.release}
                            </span>
                          </li>
                        </ol>{" "}
                        <p className="fc-pv">
                          <span>{c.build.previewReady}
                          </span>
                          <u>{c.build.pr214PreviewApp}
                          </u>
                        </p>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="10">
                      <div className="fx fx-tst">
                        <div className="ft-h">
                          <span>{c.build.testRunRelease2}
                          </span>
                          <em>{c.build.covlantAi}
                          </em>
                        </div>{" "}
                        <ul>
                          <li>
                            <i>
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </i>{c.build.signUpAndVerify}
                          </li>
                          <li>
                            <i>
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </i>{c.build.startSubscription}
                          </li>
                          <li>
                            <i>
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </i>{c.build.cancelAndRefund}
                          </li>
                          <li>
                            <i>
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </i>{c.build.checkoutOnSlowNetwork}
                          </li>
                        </ul>{" "}
                        <p className="ft-n">
                          <b>{c.build.s1284}
                          </b>{" "}{c.build.passed}{" "}
                          <span>{c.build.s0Failed}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="pw-sc" data-k="11">
                      <div className="fx fx-sec">
                        <ul>
                          <li>
                            <i>
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </i>
                            <span>{c.build.secretsInVaultNone}
                            </span>
                          </li>
                          <li>
                            <i>
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </i>
                            <span>{c.build.dataEncryptedAtRest}
                            </span>
                          </li>
                          <li>
                            <i>
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </i>
                            <span>{c.build.dependencyScanOnEvery}
                            </span>
                          </li>
                          <li className="pqlv">
                            <i>
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </i>
                            <span>{c.build.auditTrailForEvery}
                            </span>
                          </li>
                        </ul>{" "}
                        <p className="fz-t">
                          <span>{c.build.sOC2}
                          </span>
                          <span>{c.build.hIPAA}
                          </span>
                          <span>{c.build.pCI}
                          </span>
                          <em>{c.build.groundworkReady}
                          </em>
                        </p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="pw-tx">
                    <div className="pw-tt">
                      <p className="pw-l" id="aL">{c.build.whatUsersTouch}
                      </p>
                      <h3 id="aN">{c.build.webApp}
                      </h3>
                    </div>{" "}
                    <div className="pw-c">
                      <p className="pqk">{c.build.whatWeBuild}
                      </p>
                      <p id="aB">{c.build.responsiveWebAppsAnd}
                      </p>
                    </div>{" "}
                    <div className="pw-ai">
                      <p className="pqk">{c.build.whereAIHelps}
                      </p>
                      <p id="aA">{c.build.aIDraftsComponentsAnd}
                      </p>
                      <p className="pqlk" id="aK">
                        <a href="#design" className="lk">
                          <span>{c.offer.designAndUX}
                          </span>{" "}{"→"}
                        </a>
                      </p>
                    </div>
                  </div>{" "}
                </div>
              </div>
            </div>
          </div>
        </div>{" "}
      </div>
    </section>
  );
}
