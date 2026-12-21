/* ai-engineering · mobile · section "offer". Words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Offer() {
  return (
    <section className="s gy" id="offer" data-ch="What we do">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.offer.whatWeDo}
          </span>
          <h2 className="h2 kt">{c.offer.threeWaysInFrom}
          </h2>
          <p className="ld rv">{c.offer.startFromZeroAdd}
          </p>
        </div>{" "}
      </div>{" "}
      <div className="otr deck" id="otr">{" "}
        <article className="oc2 k0">
          <button className="fold" type="button" style={{ "--k": "0" }} aria-label={c.offer.show01BuildAI}>
            <b>{"01"}
            </b>
            <span className="fl0">{c.problem.buildAINative}
            </span>
            <span className="fs">{c.offer.build}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.modelRoutingSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.summariseAContract}
                  </b>
                </div>
                <em className="l">{c.offer.largeModel}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.tagASupportTicket}
                  </b>
                </div>
                <em className="s">{c.offer.smallModel}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.findAClause}
                  </b>
                </div>
                <em className="n">{c.offer.searchNoModel}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.draftAReply}
                  </b>
                </div>
                <em className="l">{c.offer.largeModel}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.buildingAProductWhere}
            </h3>
            <p>{c.offer.weBuildTheProduct}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.capabilities.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.architectureThatLetsYou}
                  </li>
                  <li>{c.offer.retrievalAgentsAndTool}
                  </li>
                  <li>{c.offer.webAndMobileApp}
                  </li>
                  <li>{c.offer.evaluationAndMonitoringFrom}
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
                    </svg>{c.offer.workingProduct}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.testSet}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.costPerUserModel}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.openAI}
              </i>
              <i>{c.offer.anthropic}
              </i>
              <i>{c.offer.gemini}
              </i>
              <i>{c.tech.langGraph}
              </i>
              <i>{c.tech.mCP}
              </i>
              <i>{c.offer.python}
              </i>
              <i>{c.offer.nextJs}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutBuildingAI}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k1">
          <button className="fold" type="button" style={{ "--k": "1" }} aria-label={c.offer.show02AddAI}>
            <b>{"02"}
            </b>
            <span className="fl0">{c.problem.addAIToYour}
            </span>
            <span className="fs">{c.offer.add}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.featureFlagSample}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.internalTeam}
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
                  <b>{c.offer.betaAccounts}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "25%" }} />
                </i>
                <em className="s">{c.offer.s25}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.allAccounts}
                  </b>
                </div>
                <i className="aez-b">
                  <s style={{ "--w": "10%" }} />
                </i>
                <em className="s">{c.offer.s10}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.addingAnAIFeature}
            </h3>
            <p>{c.offer.weBuildTheFeature}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.capabilities.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.featureScopedAgainstYour}
                  </li>
                  <li>{c.offer.permissionAwareRetrievalAcross}
                  </li>
                  <li>{c.offer.integrationWithYourAPIs}
                  </li>
                  <li>{c.offer.rolloutBehindFeatureFlags}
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
                    </svg>{c.offer.shippedFeature}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.yourCodebase}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.rolloutPlan}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.offer.yourStack}
              </i>
              <i>{c.offer.postgreSQL}
              </i>
              <i>{c.tech.pinecone}
              </i>
              <i>{c.tech.langSmith}
              </i>
              <i>{c.tech.helicone}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutAddingAI}
              </span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>{" "}
        <article className="oc2 k2">
          <button className="fold" type="button" style={{ "--k": "2" }} aria-label={c.offer.show03PrototypeTo}>
            <b>{"03"}
            </b>
            <span className="fl0">{c.problem.prototypeToProduction}
            </span>
            <span className="fs">{c.offer.harden}
            </span>
          </button>
          <div className="viz aez" aria-hidden="true">
            <span className="vz-t">{c.offer.failuresOn50Real}
            </span>
            <ul className="aez-l">
              <li>
                <div>
                  <b>{c.offer.wrongFileRetrieved}
                  </b>
                </div>
                <em className="w">{c.offer.s14}
                </em>
                <em className="n">{"3"}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.scannedTableMisread}
                  </b>
                </div>
                <em className="w">{"9"}
                </em>
                <em className="n">{"1"}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.answeredWithoutEvidence}
                  </b>
                </div>
                <em className="w">{c.offer.s11}
                </em>
                <em className="n">{"2"}
                </em>
              </li>
              <li>
                <div>
                  <b>{c.offer.tooSlow}
                  </b>
                </div>
                <em className="w">{"7"}
                </em>
                <em className="n">{"0"}
                </em>
              </li>
            </ul>
          </div>{" "}
          <div className="oc2-b">
            <h3>{c.offer.haveAPrototypeThat}
            </h3>
            <p>{c.offer.weMeasureThePrototype}
            </p>
            <div className="oc4-k">
              <div className="wb">
                <span>{c.capabilities.whatWeBuild}
                </span>
                <ul className="wb4">
                  <li>{c.offer.aBaselineOn20}
                  </li>
                  <li>{c.offer.fixesToDataRetrieval}
                  </li>
                  <li>{c.offer.guardrailsFallbacksAndCost}
                  </li>
                  <li>{c.offer.monitoringAndAnImprovement}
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
                    </svg>{c.offer.evaluationReport}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.productionRelease}
                  </em>
                  <em>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>{c.offer.runbook}
                  </em>
                </div>
              </div>
            </div>
            <p className="bw bw4">
              <span>{c.offer.builtWith}
              </span>
              <i>{c.tech.arizeAI}
              </i>
              <i>{c.tech.weightsBiases}
              </i>
              <i>{c.tech.openTelemetry}
              </i>
              <i>{c.tech.vLLM}
              </i>
              <i>{c.tech.grafana}
              </i>
            </p>
            <a className="tl" href="#contact">
              <span>{c.offer.askAboutYourPrototype}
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
          <b>{c.offer.modelNeutral}
          </b>{" "}{c.offer.weWorkWithOpenAI}
        </p>{" "}
        <div className="lr6 rv">
          <p className="nx6-k">{c.offer.isDataTheBlocker}
          </p>
          <a className="tl" href="/tech-startups/data-engineering">
            <span>{c.offer.dataEngineering}
            </span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
          <p className="nx6-k">{c.offer.needTheProductAround}
          </p>
          <a className="tl" href="/tech-startups/product-and-software-engineering">
            <span>{c.offer.productEngineering}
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
