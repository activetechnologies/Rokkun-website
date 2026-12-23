/* put-ai-to-work · desktop · section "build". Words live in src/content/pages/put-ai-to-work.ts. */
import LinkedText from '@/components/shared/LinkedText';
import { content } from '@/content/pages/put-ai-to-work';
import { href } from '@/lib/href';

const c = content.sections;

export default function Build() {
  return (
    <section className="sec sky" id="build">{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div style={{ "maxWidth": "720px" }}>
            <p className="eb" data-rv="">{c.build.whatWeDo}
            </p>
            <h2 className="h2 xl" data-rv="">{c.build.everyKindOfAI}
            </h2>
          </div>{" "}
          <p data-rv="">{c.build.threeOfferingsOneFor}
          </p>
        </div>{" "}
        <div className="ac hbw" id="hbw" data-rv="">
          <div className="hbs" role="tablist" aria-label={c.build.offerings}>
            <button className="hb on" role="tab" aria-selected="true" aria-controls="hbp0" data-i="0">
              <span className="hb-top">
                <span className="ac-n">{c.build.s31}
                </span>
                <span className="hb-tag">{c.build.accuracy}
                </span>
                <span className="ac-plus" aria-hidden="true">
                  <i>{"+"}
                  </i>
                </span>
              </span>
              <span className="ac-t">{c.build.appliedAIAndML}
              </span>
              <span className="hb-q">{c.build.isItAccurateEnough}
              </span>
            </button>
            <button className="hb" role="tab" aria-selected="false" aria-controls="hbp1" data-i="1">
              <span className="hb-top">
                <span className="ac-n">{c.build.s32}
                </span>
                <span className="hb-tag">{c.build.safeAction}
                </span>
                <span className="ac-plus" aria-hidden="true">
                  <i>{"+"}
                  </i>
                </span>
              </span>
              <span className="ac-t">{c.flow.agents}
              </span>
              <span className="hb-q">{c.build.canItActSafely}
              </span>
            </button>
            <button className="hb" role="tab" aria-selected="false" aria-controls="hbp2" data-i="2">
              <span className="hb-top">
                <span className="ac-n">{c.build.s33}
                </span>
                <span className="hb-tag">{c.build.reliability}
                </span>
                <span className="ac-plus" aria-hidden="true">
                  <i>{"+"}
                  </i>
                </span>
              </span>
              <span className="ac-t">{c.build.platformAndDevOps}
              </span>
              <span className="hb-q">{c.build.willItRunReliably}
              </span>
            </button>
          </div>
          <div className="hb-ps">
            <div className="hb-p on" role="tabpanel" id="hbp0">
              <div className="ac-grid hb-g">
                <div>
                  <p className="hb-full">{c.build.appliedAIMLAnd}
                  </p>
                  <p className="ac-d">{c.build.modelsThatReadDocuments}
                  </p>{" "}
                  <div className="ac-meta">
                    <div className="wm">
                      <b>{c.build.youGet}
                      </b>
                      <span>{c.build.aIComponentsTestedOn}
                      </span>
                    </div>
                    <div className="wm">
                      <b>{c.build.builtWith}
                      </b>
                      <span>{c.build.pyTorchHuggingFaceOpenAI}
                      </span>
                    </div>
                  </div>
                </div>{" "}
                <div>
                  <div className="ac-offs">
                    <div className="ac-lab">{c.build.whatWeBuild6}
                    </div>
                    <div className="ac-o" aria-expanded="true">
                      <button type="button">
                        <span className="i">{"01"}
                        </span>
                        <span className="t">{c.build.documentAIAndOCR}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.readScansPDFsAnd}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.pullTotalsAndLine}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"02"}
                        </span>
                        <span className="t">{c.build.computerVision}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.inspectDetectAndClassify}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.spotDefectsOnA}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"03"}
                        </span>
                        <span className="t">{c.build.rAGAndEnterpriseSearch}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.answersFromYourApproved}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.aPolicyQuestionAnswered}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"04"}
                        </span>
                        <span className="t">{c.build.conversationalAndVoiceAI}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.chatAndVoiceThat}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.supplierQueriesAnsweredBy}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"05"}
                        </span>
                        <span className="t">{c.build.predictiveML}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.forecastingScoringAndAnomaly}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.flagTransactionsLikelyTo}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"06"}
                        </span>
                        <span className="t">{c.build.reinforcementLearningAndFine}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.modelsThatImproveFrom}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.anAgentLearnsWhich}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hb-p" role="tabpanel" id="hbp1">
              <div className="ac-grid hb-g">
                <div>
                  <p className="hb-full">{c.build.agentEngineeringAndOrchestration}
                  </p>
                  <p className="ac-d">{c.build.agentsThatRunMulti}
                  </p>{" "}
                  <div className="ac-meta">
                    <div className="wm">
                      <b>{c.build.youGet}
                      </b>
                      <span>{c.build.agentsWorkflowDefinitionsTool}
                      </span>
                    </div>
                    <div className="wm">
                      <b>{c.build.builtWith}
                      </b>
                      <span>{c.build.langGraphMCPCrewAIAutoGen}
                      </span>
                    </div>
                  </div>
                </div>{" "}
                <div>
                  <div className="ac-offs">
                    <div className="ac-lab">{c.build.whatWeBuild5}
                    </div>
                    <div className="ac-o" aria-expanded="true">
                      <button type="button">
                        <span className="i">{"01"}
                        </span>
                        <span className="t">{c.build.multiStepAgents}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.agentsThatCarryA}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.checkAClaimQuery}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"02"}
                        </span>
                        <span className="t">{c.build.deepAgents}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.agentsThatPlanInvestigate}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.traceWhyAMachine}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"03"}
                        </span>
                        <span className="t">{c.build.multiAgentSystems}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.severalSpecialisedAgentsThat}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.oneAgentReadsContracts}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"04"}
                        </span>
                        <span className="t">{c.build.humanInTheLoop}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.approvalsReviewQueuesAnd}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.paymentsAboveALimit}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"05"}
                        </span>
                        <span className="t">{c.build.mCPAndToolConnections}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.agentsConnectedToYour}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.anAgentReadsThe}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hb-p" role="tabpanel" id="hbp2">
              <div className="ac-grid hb-g">
                <div>
                  <p className="hb-full">{c.build.aIPlatformEngineeringDevOps}
                  </p>
                  <p className="ac-d">{c.build.whereYourAIRuns}
                  </p>{" "}
                  <div className="ac-meta">
                    <div className="wm">
                      <b>{c.build.youGet}
                      </b>
                      <span>{c.build.productionSetupInYour}
                      </span>
                    </div>
                    <div className="wm">
                      <b>{c.build.builtWith}
                      </b>
                      <span>{c.build.kubernetesTerraformGitHubActions}
                      </span>
                    </div>
                  </div>
                </div>{" "}
                <div>
                  <div className="ac-offs">
                    <div className="ac-lab">{c.build.whatWeBuild5}
                    </div>
                    <div className="ac-o" aria-expanded="true">
                      <button type="button">
                        <span className="i">{"01"}
                        </span>
                        <span className="t">{c.build.evaluationGates}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.aReleaseGoesOut}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.version14BlockedUntil}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"02"}
                        </span>
                        <span className="t">{c.build.stagedReleaseAndRollback}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.newVersionsReachA}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.s10OfCasesOn}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"03"}
                        </span>
                        <span className="t">{c.build.versionedPromptsAndModels}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.codePromptsModelSettings}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.knowExactlyWhatProduced}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"04"}
                        </span>
                        <span className="t">{c.build.tracingAndCostTracking}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.everyCaseTracedAcross}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.costPerCorrectCase}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ac-o" aria-expanded="false">
                      <button type="button">
                        <span className="i">{"05"}
                        </span>
                        <span className="t">{c.build.yourCloudOrOn}
                        </span>
                        <span className="p" aria-hidden="true">{"+"}
                        </span>
                      </button>
                      <div className="b">
                        <div>
                          <div className="w">{c.build.environmentsInYourCloud}
                            <div className="y">
                              <b>{c.build.forExample}
                              </b>{" "}{c.build.dataStaysInYour}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>{" "}
        <div className="bstrip" data-rv="">{" "}
          <p className="bs-vn">
            <b>{c.build.modelNeutral}
            </b>{" "}<LinkedText text={c.build.weWorkWithOpenAI} />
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
        </div>{" "}
      </div>{" "}
    </section>
  );
}
