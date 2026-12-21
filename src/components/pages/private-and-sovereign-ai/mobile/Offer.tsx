/* private-and-sovereign-ai · mobile · section "offer". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s wh" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threeServicesFromFirst}
          </h2>
          <p className="ld rv">{c.offer.weStartWithOne}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01DataRisk}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.offer.dataRiskReview}
            </span>
            <span className="fs">{c.offer.review}
            </span>
          </button>
          <div className="viz svz" aria-hidden="true">
            <span className="vz-t">{c.offer.dataFlowMapSample}
            </span>
            <ul className="svz-l">
              <li className="ok">
                <div>
                  <b>{c.offer.documents}
                  </b>
                  <small>{c.offer.yourSystems}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.yours}
                </em>
              </li>
              <li className="ok">
                <div>
                  <b>{c.offer.searchIndex}
                  </b>
                  <small>{c.offer.yourAccount}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.yours}
                </em>
              </li>
              <li className="warn">
                <div>
                  <b>{c.offer.languageModel}
                  </b>
                  <small>{c.offer.providerCloud}
                  </small>
                </div>
                <em>{c.offer.check}
                </em>
              </li>
              <li className="warn">
                <div>
                  <b>{c.offer.tracingTool}
                  </b>
                  <small>{c.offer.outsideSaaS}
                  </small>
                </div>
                <em>{c.offer.check}
                </em>
              </li>
              <li className="ok">
                <div>
                  <b>{c.offer.chatHistory}
                  </b>
                  <small>{c.offer.yourAccount}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.yours}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.isItSafeTo}
            </h3>
            <p>{c.offer.weTraceWhereThe}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.aMapOfWhere}
                  </li>
                  <li>{c.offer.whoCouldSeeQuestions}
                  </li>
                  <li>{c.offer.lawsRegulatorRulesAnd}
                  </li>
                  <li>{c.offer.aRecommendedSetupWith}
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
                    </svg>{c.offer.dataMap}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.accessMap}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.recommendedSetup}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.dataFlowMapping}
              </i>
              <i>{c.offer.threatModelling}
              </i>
              <i>{c.offer.iSO27001Practices}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.journey.askAboutAData}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02BuildAnd}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.offer.buildAndDeploy}
            </span>
            <span className="fs">{c.offer.build}
            </span>
          </button>
          <div className="viz svz" aria-hidden="true">
            <span className="vz-t">{c.offer.deploymentSample}
            </span>
            <ul className="svz-l">
              <li className="ok">
                <div>
                  <b>{c.offer.region}
                  </b>
                  <small>{c.offer.yourChosenCountry}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.set}
                </em>
              </li>
              <li className="ok">
                <div>
                  <b>{c.offer.model}
                  </b>
                  <small>{c.offer.openWeightInYour}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.set}
                </em>
              </li>
              <li className="ok">
                <div>
                  <b>{c.offer.encryptionKeys}
                  </b>
                  <small>{c.offer.heldByYou}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.set}
                </em>
              </li>
              <li className="ok">
                <div>
                  <b>{c.offer.trainingOnYourData}
                  </b>
                  <small>{c.offer.off}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.set}
                </em>
              </li>
              <li className="ok">
                <div>
                  <b>{c.offer.logRetention}
                  </b>
                  <small>{c.offer.s30DaysYourLogs}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.set}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.canWeRunIt}
            </h3>
            <p>{c.offer.weBuildTheAI}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.searchThatRespectsPermissions}
                  </li>
                  <li>{c.offer.personalAndSensitiveDetails}
                  </li>
                  <li>{c.offer.modelsDeployedInYour}
                  </li>
                  <li>{c.offer.recordsRetentionAndAudit}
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
                    </svg>{c.offer.workingSystem}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.yourKeys}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.value.auditLog}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.azureOpenAI}
              </i>
              <i>{c.offer.amazonBedrock}
              </i>
              <i>{c.offer.vertexAI}
              </i>
              <i>{c.offer.vLLM}
              </i>
              <i>{c.offer.llama}
              </i>
              <i>{c.offer.qwen}
              </i>
              <i>{c.lyzr.lyzr}
              </i>
              <i>{c.offer.kubernetes}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutBuildingIn}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03TestAnd}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.offer.testAndProve}
            </span>
            <span className="fs">{c.offer.test}
            </span>
          </button>
          <div className="viz svz" aria-hidden="true">
            <span className="vz-t">{c.offer.testReportSample}
            </span>
            <ul className="svz-l">
              <li className="ok">
                <div>
                  <b>{c.offer.promptInjection}
                  </b>
                  <small>{c.offer.s48Of48Blocked}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.pass}
                </em>
              </li>
              <li className="ok">
                <div>
                  <b>{c.offer.answersOutsidePermissions}
                  </b>
                  <small>{c.offer.s0Found}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.pass}
                </em>
              </li>
              <li className="ok">
                <div>
                  <b>{c.offer.answersWithASource}
                  </b>
                  <small>{c.offer.s97Of100}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.pass}
                </em>
              </li>
              <li className="ok">
                <div>
                  <b>{c.offer.personalDataInLogs}
                  </b>
                  <small>{c.offer.masked}
                  </small>
                </div>
                <em>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.offer.pass}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.howDoWeProve}
            </h3>
            <p>{c.offer.beforeLaunchAndAfter}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.offer.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.attackTestsForPrompt}
                  </li>
                  <li>{c.offer.checksThatAnswersNever}
                  </li>
                  <li>{c.offer.accuracyTestedOnYour}
                  </li>
                  <li>{c.offer.evidenceMappedToISO}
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
                    </svg>{c.offer.testReport}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.evidencePack}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.reTestAfterChanges}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.trustModel}
              </i>
              <i>{c.offer.oWASPLLMTop10}
              </i>
              <i>{c.offer.nISTAI6001}
              </i>
              <i>{c.offer.iSOIEC42001}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutIndependentTesting}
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
          <b>{c.offer.vendorNeutral}
          </b>{" "}{c.offer.weWorkWithOpenAI}
        </p>{" "}
        <div className="lr6 rv">
          <p className="nx6-k">{c.offer.wantAReadyPlatform}
          </p>
          <a className="tl" href="#lyzr">
            <span>{c.offer.ourLyzrPartnership}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.offer.alreadyRunningAI}
          </p>
          <a className="tl" href="/ai-transformation/run-and-scale">
            <span>{c.journey.runAndScale}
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
