/* forward-deployment-engineering · mobile · section "offer". Words live in src/content/pages/forward-deployment-engineering.ts. */
import { content } from '@/content/pages/forward-deployment-engineering';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threeWaysInFrom}
          </h2>
          <p className="ld rv">{c.offer.getASignedCustomer}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01DeployAt}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.problem.deployAtYourCustomers}
            </span>
            <span className="fs">{c.offer.deploy}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.goLiveSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.securityReview}
                  </b>
                </div>
                <em className="n">{c.offer.approved}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.signInWithTheir}
                  </b>
                </div>
                <em className="n">{c.offer.done}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.theirPrivateCloud}
                  </b>
                </div>
                <em className="s">{c.offer.inProgress}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.adminTraining}
                  </b>
                </div>
                <em className="l">{c.offer.next}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.aSignedDealStuck}
            </h3>
            <p>{c.offer.ourEngineersTakeYour}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.yourProductInstalledIn}
                  </li>
                  <li>{c.offer.signInThroughTheir}
                  </li>
                  <li>{c.offer.securityQuestionnairesAndArchitecture}
                  </li>
                  <li>{c.offer.aGoLivePlan}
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
                    </svg>{c.offer.fasterGoLive}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.roadmapOnTrack}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.dealsThatClose}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.terraform}
              </i>
              <i>{c.offer.kubernetes}
              </i>
              <i>{c.offer.helm}
              </i>
              <i>{c.offer.okta}
              </i>
              <i>{c.offer.entraID}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutACustomer}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02CustomiseAnd}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.problem.customiseAndConnect}
            </span>
            <span className="fs">{c.offer.customise}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.customerBuildSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.theirApprovalFlow}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "100%" }} />
                </i>
                <em className="s">{c.offer.s100}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.sAPOrders}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "70%" }} />
                </i>
                <em className="s">{c.offer.s70}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.aIDocuments}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "40%" }} />
                </i>
                <em className="s">{c.offer.s40}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.everyCustomerWantsIt}
            </h3>
            <p>{c.offer.weBuildWhatEach}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.customerWorkflowsFieldsReports}
                  </li>
                  <li>{c.offer.connectorsToSAPSalesforce}
                  </li>
                  <li>{c.offer.theirDataImportedAnd}
                  </li>
                  <li>{c.offer.extensionPointsAddedTo}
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
                    </svg>{c.offer.whatTheyAskedFor}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.oneVersionToUpgrade}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.reusableConnectors}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.yourSDK}
              </i>
              <i>{c.offer.webhooks}
              </i>
              <i>{c.offer.rEST}
              </i>
              <i>{c.offer.kafka}
              </i>
              <i>{c.offer.airbyte}
              </i>
              <i>{c.offer.langGraph}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutCustomisation}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03RunThe}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.problem.runTheRollout}
            </span>
            <span className="fs">{c.offer.run}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.customerWeekSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.upgradeToV43}
                  </b>
                </div>
                <em className="w">{c.offer.due}
                </em>
                <em className="n">{c.offer.done}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.secondLineTickets}
                  </b>
                </div>
                <em className="w">{c.offer.open}
                </em>
                <em className="n">{c.offer.closed}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.usageReview}
                  </b>
                </div>
                <em className="w">{c.offer.draft}
                </em>
                <em className="n">{c.offer.sent}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.newRequests}
                  </b>
                </div>
                <em className="w">{c.offer.open}
                </em>
                <em className="n">{c.offer.sorted}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.liveCustomersPullingYour}
            </h3>
            <p>{c.offer.weRunEachCustomer}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.monitoringAndUpgradesCustomer}
                  </li>
                  <li>{c.offer.secondLineSupportAlongside}
                  </li>
                  <li>{c.offer.usageReviewsAheadOf}
                  </li>
                  <li>{c.offer.customerRequestsSortedAnd}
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
                    </svg>{c.offer.smoothRenewals}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.calmUpgrades}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.aSortedBacklog}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.datadog}
              </i>
              <i>{c.offer.pagerDuty}
              </i>
              <i>{c.offer.argoCD}
              </i>
              <i>{c.offer.linear}
              </i>
              <i>{c.offer.jira}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutRunningYour}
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
          <b>{c.offer.aIFirstEngineerLed}
          </b>{" "}{c.offer.aIDraftsDeploymentCode}
        </p>{" "}
        <div className="lr6 rv">
          <p className="nx6-k">{c.offer.facingASecurityReview}
          </p>
          <a className="tl" href="/tech-startups/cybersecurity-and-ai-security">
            <span>{c.offer.cybersecurityAndAISecurity}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.offer.needMoreHandsOn}
          </p>
          <a className="tl" href="/tech-startups/product-and-software-engineering">
            <span>{c.offer.productAndSoftwareEngineering}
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
