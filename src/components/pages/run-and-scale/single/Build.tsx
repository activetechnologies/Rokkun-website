/* run-and-scale · single · section "build". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.financeAsksWhichAgents}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.anHRScreeningAgent}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.aLendingAgentApproves}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.aNewModelVersion}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.aCustomerDisputesA}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.financesInvoiceAgentReuses}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.aHospitalGroupRuns}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.claimsHandlersLearnThat}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.businessOwnersBringTheir}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.anInternalPlatformTeam}
                            </div>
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
                  <p className="hb-full">{c.layer.observabilityOrchestrationAndContinuous}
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.aWrongDeliveryDate}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.referralIntakeCorrectionsRise}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.routineQueriesGoTo}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.aFineTunedSmaller}
                            </div>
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
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.referralIntakeRunsUnder}
                            </div>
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
            <a href="#top" className="lk">
              <span>{c.build.privateAndSovereignAI}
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
