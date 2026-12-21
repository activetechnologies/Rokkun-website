/* private-and-sovereign-ai · desktop · section "offer". Words live in src/content/pages/private-and-sovereign-ai.ts. */
import { content } from '@/content/pages/private-and-sovereign-ai';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec sky" id="offer">{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.offer.whatWeDo}
            </p>
            <h2 className="h2" data-rv="">{c.offer.threeServicesFromFirst}
            </h2>
          </div>{" "}
          <p data-rv="">{c.offer.weStartWithOne}
          </p>
        </div>{" "}
        <div className="bento" id="bento">{" "}
          <article className="bt" data-k="0">{" "}
            <div className="bt-top">
              <span className="num">{"01"}
              </span>
              <span className="live">
                <i />{c.top.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.dataRiskReview}
            </h3>
            <p className="q">{c.offer.isItSafeTo}
            </p>{" "}
            <div className="bt-ui sv1" role="img" aria-label={c.offer.illustrationADataFlow}>
              <p className="dv-h">
                <span>{c.offer.dataFlowMapSample}
                </span>
                <b id="sv1n">{c.offer.mapping}
                </b>
              </p>
              <ul className="sv1-l">
                <li className="ok">
                  <span>{c.offer.documents}
                  </span>
                  <small>{c.offer.yourSystems}
                  </small>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.yours}
                  </em>
                </li>
                <li className="ok">
                  <span>{c.offer.searchIndex}
                  </span>
                  <small>{c.offer.yourAccount}
                  </small>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.yours}
                  </em>
                </li>
                <li className="warn">
                  <span>{c.offer.languageModel}
                  </span>
                  <small>{c.offer.providerCloud}
                  </small>
                  <em>{c.offer.check}
                  </em>
                </li>
                <li className="warn">
                  <span>{c.offer.tracingTool}
                  </span>
                  <small>{c.offer.outsideSaaS}
                  </small>
                  <em>{c.offer.check}
                  </em>
                </li>
                <li className="ok">
                  <span>{c.offer.chatHistory}
                  </span>
                  <small>{c.offer.yourAccount}
                  </small>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.yours}
                  </em>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.dataFlowMappingThreat}
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"01"}
                  </span>{c.offer.dataRiskReview}
                </p>
                <ul>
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
            </div>{" "}
          </article>
          <article className="bt" data-k="1">{" "}
            <div className="bt-top">
              <span className="num">{"02"}
              </span>
              <span className="live">
                <i />{c.top.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.buildAndDeploy}
            </h3>
            <p className="q">{c.offer.canWeRunIt}
            </p>{" "}
            <div className="bt-ui sv2" role="img" aria-label={c.offer.illustrationADeploymentChecklist}>
              <p className="dv-h">
                <span>{c.offer.deploymentSample}
                </span>
                <b id="sv2n">{c.offer.s0Of5Set}
                </b>
              </p>
              <ul className="sv2-l">
                <li>
                  <span>{c.offer.region}
                  </span>
                  <b>{c.offer.yourChosenCountry}
                  </b>
                  <em className="sv2-t">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </em>
                </li>
                <li>
                  <span>{c.offer.model}
                  </span>
                  <b>{c.offer.openWeightInYour}
                  </b>
                  <em className="sv2-t">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </em>
                </li>
                <li>
                  <span>{c.offer.encryptionKeys}
                  </span>
                  <b>{c.offer.heldByYou}
                  </b>
                  <em className="sv2-t">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </em>
                </li>
                <li>
                  <span>{c.offer.trainingOnYourData}
                  </span>
                  <b>{c.offer.off}
                  </b>
                  <em className="sv2-t">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </em>
                </li>
                <li>
                  <span>{c.offer.logRetention}
                  </span>
                  <b>{c.offer.s30DaysYourLogs}
                  </b>
                  <em className="sv2-t">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </em>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.azureOpenAIAmazonBedrock}
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"02"}
                  </span>{c.offer.buildAndDeploy}
                </p>
                <ul>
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
            </div>{" "}
          </article>
          <article className="bt" data-k="2">{" "}
            <div className="bt-top">
              <span className="num">{"03"}
              </span>
              <span className="live">
                <i />{c.top.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.testAndProve}
            </h3>
            <p className="q">{c.offer.howDoWeProve}
            </p>{" "}
            <div className="bt-ui sv3" role="img" aria-label={c.offer.illustrationAnIndependentTest}>
              <p className="dv-h">
                <span>{c.offer.testReportSample}
                </span>
                <b id="sv3n">{c.offer.running}
                </b>
              </p>
              <ul className="sv3-l">
                <li>
                  <span>{c.offer.promptInjection}
                  </span>
                  <b>{c.offer.s48Of48Blocked}
                  </b>
                </li>
                <li>
                  <span>{c.offer.answersOutsidePermissions}
                  </span>
                  <b>{c.offer.s0Found}
                  </b>
                </li>
                <li>
                  <span>{c.offer.answersWithASource}
                  </span>
                  <b>{c.offer.s97Of100}
                  </b>
                </li>
                <li>
                  <span>{c.offer.personalDataInLogs}
                  </span>
                  <b>{c.offer.masked}
                  </b>
                </li>
              </ul>
              <p className="sv3-f">
                <svg viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                </svg>
                <span>{c.offer.readyForGoLive}
                </span>
              </p>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.trustModelOWASPLLMTop}
              </p>
              <button className="bt-more" aria-expanded="false">{c.offer.whatWeDeliver}{" "}
                <i aria-hidden="true">{"+"}
                </i>
              </button>
            </div>{" "}
            <div className="bt-det">
              <div>
                <button className="bt-x" aria-label={c.offer.close}>{"×"}
                </button>
                <p className="dh">
                  <span>{"03"}
                  </span>{c.offer.testAndProve}
                </p>
                <ul>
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
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">
          <p className="bs-vn">
            <b>{c.offer.vendorNeutral}
            </b>{" "}{c.offer.weWorkWithOpenAI}
          </p>
          <p className="bs-l">
            <span>{c.offer.wantAReadyPlatform}
            </span>
            <a href="#lyzr" className="lk">
              <span>{c.offer.ourLyzrPartnership}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
          <p className="bs-l">
            <span>{c.offer.alreadyRunningAI}
            </span>
            <a href="/ai-transformation/run-and-scale" className="lk">
              <span>{c.journey.runAndScale}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
