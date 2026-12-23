/* put-ai-to-work · mobile · section "offer". Words live in src/content/pages/put-ai-to-work.ts. */
import { content } from '@/content/pages/put-ai-to-work';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.build.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.build.everyKindOfAI}
          </h2>
          <p className="ld rv">{c.build.threeOfferingsOneFor}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show31Applied}>
            <b>{c.build.s31}
            </b>
            <span>{c.offer.appliedAI}
            </span>
          </button>
          <div className="viz vz-doc" aria-hidden="true">
            <span className="vz-t">{c.offer.supplierInvoiceSample}
            </span>
            <div className="dc">
              <div className="dc-p">
                <i style={{ "--w": "62%" }} />
                <i style={{ "--w": "40%" }} className="f f0" />
                <i style={{ "--w": "78%" }} />
                <i style={{ "--w": "54%" }} className="f f1" />
                <i style={{ "--w": "70%" }} />
                <i style={{ "--w": "36%" }} className="f f2" />
              </div>
              <ul className="dc-x">
                <li className="x0">
                  <span>{c.offer.supplier}
                  </span>
                  <b>{c.offer.northwindLtd}
                  </b>
                  <em>{c.offer.s99}
                  </em>
                </li>
                <li className="x1">
                  <span>{c.offer.invoiceTotal}
                  </span>
                  <b>{c.offer.s482000}
                  </b>
                  <em>{c.offer.s98}
                  </em>
                </li>
                <li className="x2">
                  <span>{c.offer.lineItems}
                  </span>
                  <b>{c.offer.s6Of6}
                  </b>
                  <em>{c.offer.s97}
                  </em>
                </li>
              </ul>
            </div>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.build.isItAccurateEnough}
            </h3>
            <p>{c.build.modelsThatReadDocuments}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.build.documentAIAndOCR}
                  </li>
                  <li>{c.build.computerVision}
                  </li>
                  <li>{c.build.rAGAndEnterpriseSearch}
                  </li>
                  <li>{c.build.conversationalAndVoiceAI}
                  </li>
                  <li>{c.build.predictiveML}
                  </li>
                  <li>{c.build.reinforcementLearningAndFine}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.build.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.modelsTestedOnYour}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.accuracySpeedAndCost}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.build.builtWith}
              </span>
              <i>{c.offer.pyTorch}
              </i>
              <i>{c.offer.huggingFace}
              </i>
              <i>{c.offer.openAI}
              </i>
              <i>{c.offer.claude}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutAppliedAI}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show32Agents}>
            <b>{c.build.s32}
            </b>
            <span>{c.flow.agents}
            </span>
          </button>
          <div className="viz vz-agt" aria-hidden="true">
            <span className="vz-t">{c.offer.agentRunSample}
            </span>
            <ol className="ag" id="ag" />
            <span className="vz-n ag-s">
              <i />
              <span id="ags">{c.offer.withinSetLimits}
              </span>
            </span>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.build.canItActSafely}
            </h3>
            <p>{c.build.agentsThatRunMulti}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.build.multiStepAgents}
                  </li>
                  <li>{c.build.deepAgents}
                  </li>
                  <li>{c.build.multiAgentSystems}
                  </li>
                  <li>{c.build.humanInTheLoop}
                  </li>
                  <li>{c.build.mCPAndToolConnections}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.build.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.agentsRunningInYour}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.approvalStepsAtYour}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.testsForEveryPath}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.build.builtWith}
              </span>
              <i>{c.offer.langGraph}
              </i>
              <i>{c.offer.mCP}
              </i>
              <i>{c.offer.crewAI}
              </i>
              <i>{c.offer.autoGen}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutAgents}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show33Platform}>
            <b>{c.build.s33}
            </b>
            <span>{c.offer.platform}
            </span>
          </button>
          <div className="viz vz-rel" aria-hidden="true">
            <span className="vz-t">{c.offer.releaseGateSample}
            </span>
            <div className="rl">
              <div className="rl-r" id="rl">
                <span className="rl-v">{c.offer.version14}
                </span>
                <span className="rl-c">
                  <b id="rln">{"0"}
                  </b>{" "}{c.offer.s420Cases}
                </span>
                <span className="rl-b">
                  <i />
                </span>
                <span className="rl-s" id="rls">{c.offer.testing}
                </span>
              </div>
              <div className="rl-o">
                <span>{c.offer.liveTraffic}
                </span>
                <span className="rl-tr">
                  <i className="o" />
                  <i className="n" id="rlw" />
                </span>
                <span className="rl-l">
                  <em id="rlo">{c.offer.s100OnV13}
                  </em>
                </span>
              </div>
            </div>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.build.willItRunReliably}
            </h3>
            <p>{c.build.whereYourAIRuns}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.build.evaluationGates}
                  </li>
                  <li>{c.build.stagedReleaseAndRollback}
                  </li>
                  <li>{c.build.versionedPromptsAndModels}
                  </li>
                  <li>{c.build.tracingAndCostTracking}
                  </li>
                  <li>{c.build.yourCloudOrOn}
                  </li>
                </ul>
              </div>
              <div className="yg yc4">
                <span>{c.build.youGet}
                </span>
                <div className="yl4">
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.productionSetupInYour}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.releasePipelineWithTest}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.rollbackAndRecoveryRunbooks}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.build.builtWith}
              </span>
              <i>{c.offer.kubernetes}
              </i>
              <i>{c.offer.terraform}
              </i>
              <i>{c.offer.gitHubActions}
              </i>
              <i>{c.offer.langSmith}
              </i>
            </p>
            <a className="tl" href="/contact">
              <span>{c.offer.askAboutPlatformAnd}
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
          <b>{c.build.modelNeutral}
          </b>{" "}{c.build.weWorkWithOpenAI}
        </p>{" "}
        <p className="wl-n rv">
          <b>{c.build.dataCantLeaveYour}
          </b>
          <a className="tl" href="/contact">
            <span>{c.offer.askAboutPrivateAnd}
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
