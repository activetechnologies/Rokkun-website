/* run-and-scale · mobile · section "offer". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';
import { href } from '@/lib/href';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.build.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.takeAIFromOne}
          </h2>
          <p className="ld rv">{c.offer.scalingAIBreaksIn}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show41Governance}>
            <b>{c.layer.s41}
            </b>
            <span>{c.build.governance}
            </span>
          </button>
          <div className="viz vz-reg" aria-hidden="true">
            <span className="vz-t">{c.offer.agentRegistrySample}
            </span>
            <ul className="rg4">{" "}
              <li>
                <b>{c.offer.supplierPaymentsAgent}
                </b>
                <small>{c.offer.financeActsWithinLimits}
                </small>
                <em>{c.offer.limit10000}
                </em>
              </li>{" "}
              <li>
                <b>{c.offer.claimsTriageAgent}
                </b>
                <small>{c.offer.insuranceOperationsActsWith}
                </small>
                <em>{c.offer.limit2500}
                </em>
              </li>{" "}
              <li>
                <b>{c.top.helpdeskAgent}
                </b>
                <small>{c.offer.otherVendorGoverned}
                </small>
                <em>{c.offer.readOnly}
                </em>
              </li>
            </ul>{" "}
            <div className="rq4">
              <span>{c.offer.paySupplier}{" "}
                <b>{c.offer.s12400}
                </b>
              </span>
              <span className="st5">{c.offer.checkingLimit}
              </span>
            </div>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.build.canWeTrustIt}
            </h3>
            <p>{c.offer.everyAISystemGets}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.build.agentRegistry}
                  </li>
                  <li>{c.build.identityAndLeastPrivilege}
                  </li>
                  <li>{c.build.policyEnforcementAndAutonomy}
                  </li>
                  <li>{c.build.releaseTesting}
                  </li>
                  <li>{c.build.auditTrail}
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
                    </svg>{c.offer.riskRegister}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.assuranceReports}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.releaseCriteria}
                  </em>
                </div>
              </div>
            </div>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutGovernance}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show42Rollout}>
            <b>{c.build.s42}
            </b>
            <span>{c.build.rollout}
            </span>
          </button>
          <div className="viz vz-rol" aria-hidden="true">
            <span className="vz-t">{c.offer.teamByTeamRollout}
            </span>
            <p className="rl4-k">
              <span>{c.offer.team}
              </span>
              <span>{c.build.shadow}
              </span>
              <span>{c.build.assist}
              </span>
              <span>{c.top.live}
              </span>
            </p>
            <ul className="rl4">{" "}
              <li>
                <b>{c.offer.procurement}
                </b>
                <span className="sg">
                  <i />
                  <i />
                  <i />
                </span>
              </li>{" "}
              <li>
                <b>{c.offer.finance}
                </b>
                <span className="sg">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ru">{c.offer.reusesTheERPConnector}
                </span>
              </li>{" "}
              <li>
                <b>{c.top.customerService}
                </b>
                <span className="sg">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="ru">{c.offer.reusesThePlatformAnd}
                </span>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.build.howDoesTheNext}
            </h3>
            <p>{c.offer.aIRolledOutTeam}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.build.sharedPlatform}
                  </li>
                  <li>{c.build.stagedRollout}
                  </li>
                  <li>{c.build.adoptionAndTraining}
                  </li>
                  <li>{c.build.operatingModelAndOwnership}
                  </li>
                  <li>{c.build.handover}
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
                    </svg>{c.offer.rolloutPlan}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.trainingMaterials}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.handoverDocuments}
                  </em>
                </div>
              </div>
            </div>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutRollout}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show43Operations}>
            <b>{c.layer.s43}
            </b>
            <span>{c.top.operations}
            </span>
          </button>
          <div className="viz vz-ops" aria-hidden="true">
            <span className="vz-t">{c.offer.referralIntakeCorrectionRate}
            </span>
            <div className="mo4">
              <svg viewBox="0 0 280 96" preserveAspectRatio="none">
                <path className="ax" d="M0 88H280" />
                <path className="ln" d="M0 70 L40 68 L80 71 L120 66 L150 30 L170 26 L200 52 L240 74 L280 80" />
                <circle className="al" cx="150" cy="30" r="5" />
                <circle className="fx" cx="200" cy="52" r="5" />
              </svg>{" "}
              <p className="mo4-l">
                <span className="st5 wt">{c.offer.formChangedOwnerAlerted}
                </span>
                <span className="st5 ok">{c.offer.fixTestedAndReleased}
                </span>
              </p>
            </div>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.build.howDoWeSee}
            </h3>
            <p>{c.offer.everyStepOfEvery}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.build.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.build.tracingAndObservability}
                  </li>
                  <li>{c.build.monitoringAndAlerts}
                  </li>
                  <li>{c.build.orchestrationAndAIGateway}
                  </li>
                  <li>{c.build.continuousImprovement}
                  </li>
                  <li>{c.build.managedOperations}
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
                    </svg>{c.offer.liveDashboardsPerUse}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.aIGatewayInYour}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.improvementBacklog}
                  </em>
                </div>
              </div>
            </div>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutOperations}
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
          <button className="cb" type="button" data-d="-1" aria-label={c.offer.previousOffering}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 8H3M7 4L3 8l4 4" />
            </svg>
          </button>
          <button className="cb" type="button" data-d="1" aria-label={c.offer.nextOffering}>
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
          <b>{c.build.sizedToWhereYou}
          </b>{" "}{c.build.mostClientsStartWith}
        </p>{" "}
        <p className="wl-n rv">
          <b>{c.build.dataCantLeaveYour}
          </b>
          <a className="tl" href="#contact">
            <span>{c.offer.askAboutPrivateAnd}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </p>{" "}
        <p className="wl-n rv">
          <b>{c.build.runningPhysicalAssets}
          </b>
          <a className="tl" href={href('digital-twin-physical-assets')}>
            <span>{c.build.seeDigitalTwins}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </p>{" "}
      </div>{" "}
    </section>
  );
}
