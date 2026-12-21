/* ai-engineering · desktop · section "offer". Words live in src/content/pages/ai-engineering.ts. */
import { content } from '@/content/pages/ai-engineering';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec sky" id="offer">{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.offer.whatWeDo}
            </p>
            <h2 className="h2" data-rv="">{c.offer.threeWaysInFrom}
            </h2>
          </div>{" "}
          <p data-rv="">{c.offer.startFromZeroAdd}
          </p>
        </div>{" "}
        <div className="bento" id="bento">{" "}
          <article className="bt" data-k="0" id="offer-1">{" "}
            <div className="bt-top">
              <span className="num">{"01"}
              </span>
              <span className="live">
                <i />{c.top.sample}
              </span>
            </div>{" "}
            <h3>{c.problem.buildAINative}
            </h3>
            <p className="q">{c.offer.buildingAProductWhere}
            </p>{" "}
            <div className="bt-ui ae1" role="img" aria-label={c.offer.illustrationEachTaskRouted}>
              <p className="dv-h">
                <span>{c.offer.modelRoutingSample}
                </span>
                <b>{c.offer.routing}
                </b>
              </p>
              <ul className="ae1-l">
                <li>
                  <span>{c.offer.summariseAContract}
                  </span>
                  <b className="l">{c.offer.largeModel}
                  </b>
                </li>
                <li>
                  <span>{c.offer.tagASupportTicket}
                  </span>
                  <b className="s">{c.offer.smallModel}
                  </b>
                </li>
                <li>
                  <span>{c.offer.findAClause}
                  </span>
                  <b className="n">{c.offer.searchNoModel}
                  </b>
                </li>
                <li>
                  <span>{c.offer.draftAReply}
                  </span>
                  <b className="l">{c.offer.largeModel}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.openAIAnthropicGeminiLangGraph}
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
                  </span>{c.problem.buildAINative}
                </p>
                <ul>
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
            </div>{" "}
          </article>
          <article className="bt" data-k="1" id="offer-2">{" "}
            <div className="bt-top">
              <span className="num">{"02"}
              </span>
              <span className="live">
                <i />{c.top.sample}
              </span>
            </div>{" "}
            <h3>{c.problem.addAIToYour}
            </h3>
            <p className="q">{c.offer.addingAnAIFeature}
            </p>{" "}
            <div className="bt-ui ae2" role="img" aria-label={c.offer.illustrationAFeatureRolled}>
              <p className="dv-h">
                <span>{c.offer.featureFlagSample}
                </span>
                <b>{c.offer.rollingOut}
                </b>
              </p>
              <ul className="ae2-l">
                <li>
                  <span>{c.offer.internalTeam}
                  </span>
                  <i>
                    <em style={{ "--w": "100%" }} />
                  </i>
                  <b>{c.offer.s100}
                  </b>
                </li>
                <li>
                  <span>{c.offer.betaAccounts}
                  </span>
                  <i>
                    <em style={{ "--w": "25%" }} />
                  </i>
                  <b>{c.offer.s25}
                  </b>
                </li>
                <li>
                  <span>{c.offer.allAccounts}
                  </span>
                  <i>
                    <em style={{ "--w": "10%" }} />
                  </i>
                  <b>{c.offer.s10}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.yourStackPostgreSQLPinecone}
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
                  </span>{c.problem.addAIToYour}
                </p>
                <ul>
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
            </div>{" "}
          </article>
          <article className="bt" data-k="2" id="offer-3">{" "}
            <div className="bt-top">
              <span className="num">{"03"}
              </span>
              <span className="live">
                <i />{c.top.sample}
              </span>
            </div>{" "}
            <h3>{c.problem.prototypeToProduction}
            </h3>
            <p className="q">{c.offer.haveAPrototypeThat}
            </p>{" "}
            <div className="bt-ui ae3" role="img" aria-label={c.offer.illustrationFailuresOnReal}>
              <p className="dv-h">
                <span>{c.offer.failuresOn50Real}
                </span>
                <b>{c.offer.beforeFixes}
                </b>
              </p>
              <ul className="ae3-l">
                <li>
                  <span>{c.offer.wrongFileRetrieved}
                  </span>
                  <b data-a="14" data-b="3">{c.offer.s14}
                  </b>
                </li>
                <li>
                  <span>{c.offer.scannedTableMisread}
                  </span>
                  <b data-a="9" data-b="1">{"9"}
                  </b>
                </li>
                <li>
                  <span>{c.offer.answeredWithoutEvidence}
                  </span>
                  <b data-a="11" data-b="2">{c.offer.s11}
                  </b>
                </li>
                <li>
                  <span>{c.offer.tooSlow}
                  </span>
                  <b data-a="7" data-b="0">{"7"}
                  </b>
                </li>
              </ul>
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.arizeAIWeightsBiases}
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
                  </span>{c.problem.prototypeToProduction}
                </p>
                <ul>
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
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">
          <p className="bs-vn">
            <b>{c.offer.modelNeutral}
            </b>{" "}{c.offer.weWorkWithOpenAI}
          </p>
          <p className="bs-l">
            <span>{c.offer.isDataTheBlocker}
            </span>
            <a href="/tech-startups/data-engineering" className="lk">
              <span>{c.offer.dataEngineering}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
          </p>
          <p className="bs-l">
            <span>{c.offer.needTheProductAround}
            </span>
            <a href="/tech-startups/product-and-software-engineering" className="lk">
              <span>{c.offer.productEngineering}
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
