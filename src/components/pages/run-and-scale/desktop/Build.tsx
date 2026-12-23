/* run-and-scale · desktop · section "build". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';
import { href } from '@/lib/href';

const c = content.sections;

export default function Build() {
  return (
    <section className="sec sky" id="build">{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div>
            <p className="eb" data-rv="">{c.build.whatWeDo}
            </p>
            <h2 className="h2" data-rv="">{c.build.threeOfferingsThatTake}
            </h2>
          </div>{" "}
          <p data-rv="">{c.build.scalingAIBreaksIn}
          </p>
        </div>{" "}
        <p className="wd-size" data-rv="">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 1.8l5 2v4.1c0 3-2.1 5.2-5 6.3-2.9-1.1-5-3.3-5-6.3V3.8z" />
            <path d="M5.8 8.2l1.6 1.6 3-3.2" />
          </svg>
          <span>
            <b>{c.build.sizedToWhereYou}
            </b>{" "}{c.build.mostClientsStartWith}
          </span>
        </p>{" "}
        <div className="ac hbw" id="hbw" data-rv="">
          <div className="hbs" role="tablist" aria-label={c.build.offerings}>
            <button className="hb on" role="tab" aria-selected="true" aria-controls="hbp0" data-i="0">
              <span className="hb-top">
                <span className="ac-n">{c.layer.s41}
                </span>
                <span className="hb-tag">{c.build.trust}
                </span>
                <span className="ac-plus" aria-hidden="true">
                  <i>{"+"}
                  </i>
                </span>
              </span>
              <span className="ac-t">{c.build.governance}
              </span>
              <span className="hb-q">{c.build.canWeTrustIt}
              </span>
            </button>
            <button className="hb" role="tab" aria-selected="false" aria-controls="hbp1" data-i="1">
              <span className="hb-top">
                <span className="ac-n">{c.build.s42}
                </span>
                <span className="hb-tag">{c.build.reach}
                </span>
                <span className="ac-plus" aria-hidden="true">
                  <i>{"+"}
                  </i>
                </span>
              </span>
              <span className="ac-t">{c.build.rollout}
              </span>
              <span className="hb-q">{c.build.howDoesTheNext}
              </span>
            </button>
            <button className="hb" role="tab" aria-selected="false" aria-controls="hbp2" data-i="2">
              <span className="hb-top">
                <span className="ac-n">{c.layer.s43}
                </span>
                <span className="hb-tag">{c.build.runWell}
                </span>
                <span className="ac-plus" aria-hidden="true">
                  <i>{"+"}
                  </i>
                </span>
              </span>
              <span className="ac-t">{c.top.operations}
              </span>
              <span className="hb-q">{c.build.howDoWeSee}
              </span>
            </button>
          </div>
          <div className="hb-ps">
            <div className="hb-p on" role="tabpanel" id="hbp0">
              <div className="ac-grid hb-g">
                <div>
                  <p className="hb-full">{c.build.aISecurityAssuranceAnd}
                  </p>
                  <p className="ac-d">{c.build.weGiveEveryAI}
                  </p>{" "}
                  <div className="ac-meta">
                    <div>
                      <b>{c.build.whyItsNeededAt}
                      </b>
                      <span>{c.build.atTwentySystemsAcross}
                      </span>
                    </div>
                    <div>
                      <b>{c.build.whatChangesForYou}
                      </b>
                      <span>{c.build.youKnowWhatAI}
                      </span>
                    </div>
                    <div>
                      <b>{c.offer.youGet}
                      </b>
                      <span>{[c.offer.riskRegister, c.offer.assuranceReports, c.offer.releaseCriteria].join(' · ')}
                      </span>
                    </div>
                    <div className="wm">
                      <b>{c.build.youCanMeasure}
                      </b>
                      <span>{c.build.shareOfAISystems}
                      </span>
                    </div>
                  </div>
                </div>{" "}
                <div>
                  <div className="ac-offs">
                    <div className="ac-lab">{c.build.whatWeBuild}
                    </div>
                    <div className="ac-o" aria-expanded="true">
                      <button type="button">
                        <span className="i">{"01"}
                        </span>
                        <span className="t">{c.build.agentRegistry}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.oneListOfEvery}
                            <ul className="yc">
                              <li>{c.build.owner}
                              </li>
                              <li>{c.build.version}
                              </li>
                              <li>{c.build.whatItCanReach}
                              </li>
                              <li>{c.build.autonomyLevel}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"02"}
                        </span>
                        <span className="t">{c.build.identityAndLeastPrivilege}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.eachAgentHasIts}
                            <ul className="yc">
                              <li>{c.build.ownIdentity}
                              </li>
                              <li>{c.build.shortLivedCredentials}
                              </li>
                              <li>{c.build.leastPrivilegeAccess}
                              </li>
                              <li>{c.build.fieldMasking}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"03"}
                        </span>
                        <span className="t">{c.build.policyEnforcementAndAutonomy}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.approvalGatesAndLimits}
                            <ul className="yc">
                              <li>{c.build.approvalGates}
                              </li>
                              <li>{c.build.limitsAtTheGateway}
                              </li>
                              <li>{c.build.autonomyRaisedInSteps}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"04"}
                        </span>
                        <span className="t">{c.build.releaseTesting}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.promptInjectionDataLeakage}
                            <ul className="yc">
                              <li>{c.build.promptInjection}
                              </li>
                              <li>{c.build.dataLeakage}
                              </li>
                              <li>{c.build.unsafeToolUse}
                              </li>
                              <li>{c.build.pastFailures}
                              </li>
                              <li>{c.build.modelUpgrades}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"05"}
                        </span>
                        <span className="t">{c.build.auditTrail}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.everyActionRecordedWith}
                            <ul className="yc">
                              <li>{c.build.agent}
                              </li>
                              <li>{c.build.version}
                              </li>
                              <li>{c.build.ruleApplied}
                              </li>
                              <li>{c.build.approver}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="ac-bw">
                    <b>{c.build.builtWith}
                    </b>{" "}{c.build.trustModelOWASPTop10}
                  </p>
                </div>
              </div>
            </div>
            <div className="hb-p" role="tabpanel" id="hbp1">
              <div className="ac-grid hb-g">
                <div>
                  <p className="hb-full">{c.build.rolloutAdoptionAndOperational}
                  </p>
                  <p className="ac-d">{c.build.weTurnTheFirst}
                  </p>{" "}
                  <div className="ac-meta">
                    <div>
                      <b>{c.build.whyItsNeededAt}
                      </b>
                      <span>{c.build.withoutASharedPlatform}
                      </span>
                    </div>
                    <div>
                      <b>{c.build.whatChangesForYou}
                      </b>
                      <span>{c.build.eachNewUseCase}
                      </span>
                    </div>
                    <div className="wm">
                      <b>{c.build.youCanMeasure}
                      </b>
                      <span>{c.build.timeAndCostTo}
                      </span>
                    </div>
                  </div>
                </div>{" "}
                <div>
                  <div className="ac-offs">
                    <div className="ac-lab">{c.build.whatWeBuild}
                    </div>
                    <div className="ac-o" aria-expanded="true">
                      <button type="button">
                        <span className="i">{"01"}
                        </span>
                        <span className="t">{c.build.sharedPlatform}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.connectorsMCPServersRetrieval}
                            <ul className="yc">
                              <li>{c.build.connectors}
                              </li>
                              <li>{c.build.mCPServers}
                              </li>
                              <li>{c.build.retrieval}
                              </li>
                              <li>{c.build.testSets}
                              </li>
                              <li>{c.build.deploymentTemplates}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"02"}
                        </span>
                        <span className="t">{c.build.stagedRollout}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.shadowThenAssistThen}
                            <ul className="yc">
                              <li>{c.build.shadow}
                              </li>
                              <li>{c.build.assist}
                              </li>
                              <li>{c.build.liveWithinLimits}
                              </li>
                              <li>{c.build.featureFlags}
                              </li>
                              <li>{c.build.oneSwitchRollback}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"03"}
                        </span>
                        <span className="t">{c.build.adoptionAndTraining}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.roleBasedTrainingOn}
                            <ul className="yc">
                              <li>{c.build.reviewing}
                              </li>
                              <li>{c.build.correcting}
                              </li>
                              <li>{c.build.escalating}
                              </li>
                              <li>{c.build.internalChampions}
                              </li>
                              <li>{c.build.feedbackChannel}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"04"}
                        </span>
                        <span className="t">{c.build.operatingModelAndOwnership}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.whoOwnsEachSystem}
                            <ul className="yc">
                              <li>{c.build.systemOwners}
                              </li>
                              <li>{c.build.changeApproval}
                              </li>
                              <li>{c.build.incidentResponse}
                              </li>
                              <li>{c.build.useCaseIntake}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"05"}
                        </span>
                        <span className="t">{c.build.handover}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.codeInfrastructureAsCode}
                            <ul className="yc">
                              <li>{c.build.code}
                              </li>
                              <li>{c.build.infrastructureAsCode}
                              </li>
                              <li>{c.build.runbooks}
                              </li>
                              <li>{c.build.testSets}
                              </li>
                              <li>{c.build.documentation}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="ac-bw">
                    <b>{c.build.builtWith}
                    </b>{" "}{c.build.terraformKubernetesGitHubActions}
                  </p>
                </div>
              </div>
            </div>
            <div className="hb-p" role="tabpanel" id="hbp2">
              <div className="ac-grid hb-g">
                <div>
                  <p className="hb-full">{c.build.observabilityOrchestrationAndContinuous}
                  </p>
                  <p className="ac-d">{c.build.weBuildAnObservability}
                  </p>{" "}
                  <div className="ac-meta">
                    <div>
                      <b>{c.build.whyItsNeededAt}
                      </b>
                      <span>{c.build.acrossTeamsAnswersDrift}
                      </span>
                    </div>
                    <div>
                      <b>{c.build.whatChangesForYou}
                      </b>
                      <span>{c.build.theLongerItRuns}
                      </span>
                    </div>
                    <div className="wm">
                      <b>{c.build.youCanMeasure}
                      </b>
                      <span>{c.build.costPerCorrectOutcome}
                      </span>
                    </div>
                  </div>
                </div>{" "}
                <div>
                  <div className="ac-offs">
                    <div className="ac-lab">{c.build.whatWeBuild}
                    </div>
                    <div className="ac-o" aria-expanded="true">
                      <button type="button">
                        <span className="i">{"01"}
                        </span>
                        <span className="t">{c.build.tracingAndObservability}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.everyRunRecordedStep}
                            <ul className="yc">
                              <li>{c.build.inputs}
                              </li>
                              <li>{c.build.sources}
                              </li>
                              <li>{c.build.modelAndToolCalls}
                              </li>
                              <li>{c.build.approvals}
                              </li>
                              <li>{c.gap.cost}
                              </li>
                              <li>{c.build.time}
                              </li>
                              <li>{c.build.outcome}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"02"}
                        </span>
                        <span className="t">{c.build.monitoringAndAlerts}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.qualityDriftLatencyAnd}
                            <ul className="yc">
                              <li>{c.build.quality}
                              </li>
                              <li>{c.build.drift}
                              </li>
                              <li>{c.build.latency}
                              </li>
                              <li>{c.gap.cost}
                              </li>
                              <li>{c.build.alertsToOwners}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"03"}
                        </span>
                        <span className="t">{c.build.orchestrationAndAIGateway}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.routesWorkBetweenAgents}
                            <ul className="yc">
                              <li>{c.build.agentRouting}
                              </li>
                              <li>{c.build.rightSizedModels}
                              </li>
                              <li>{c.build.providerFailover}
                              </li>
                              <li>{c.build.budgetsPerTeam}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"04"}
                        </span>
                        <span className="t">{c.build.continuousImprovement}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.correctionsBecomeTestsThe}
                            <ul className="yc">
                              <li>{c.build.prompt}
                              </li>
                              <li>{c.build.retrieval}
                              </li>
                              <li>{c.build.routing}
                              </li>
                              <li>{c.build.fineTuning}
                              </li>
                              <li>{c.build.distillation}
                              </li>
                              <li>{c.build.reinforcementLearning}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"05"}
                        </span>
                        <span className="t">{c.build.managedOperations}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.onCallIncidentResponse}
                            <ul className="yc">
                              <li>{c.build.onCall}
                              </li>
                              <li>{c.build.incidentResponse}
                              </li>
                              <li>{c.build.sLAsPerUseCase}
                              </li>
                              <li>{c.build.costAndPerformanceReviews}
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="ac-bw">
                    <b>{c.build.builtWith}
                    </b>{" "}{c.build.openTelemetryLangSmithArizeGrafana}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>{" "}
        <div className="bstrip" data-rv="">{" "}
          <p className="bs-vn">
            <b>{c.build.modelNeutral}
            </b>{" "}{c.build.weWorkWithOpenAI}
          </p>{" "}
          <p className="bs-l">
            <span>{c.build.dataCantLeaveYour}
            </span>
            <a href={href('private-and-sovereign-ai')} className="lk">
              <span>{c.build.privateAndSovereignAI}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>{" "}
          <p className="bs-l">
            <span>{c.build.runningPhysicalAssets}
            </span>
            <a href={href('digital-twin-physical-assets')} className="lk">
              <span>{c.build.digitalTwins}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
