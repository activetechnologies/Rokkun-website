/* build-ai-first-software · desktop · section "offer". Words live in src/content/pages/build-ai-first-software.ts. */
import LinkedText from '@/components/shared/LinkedText';
import { content } from '@/content/pages/build-ai-first-software';

const c = content.sections;

export default function Offer() {
  return (
    <section className="sec sky" id="offer">{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.offer.whatWeBuild}
            </p>
            <h2 className="h2" data-rv="">{c.offer.webMobileAndEnterprise}
            </h2>
          </div>{" "}
          <p data-rv="">{c.offer.designedBuiltTestedAnd}
          </p>
        </div>{" "}
        <div className="bento" id="bento">{" "}
          <article className="bt bt-a" data-k="a">{" "}
            <div className="bt-top">
              <span className="num">{"01"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.webAppsPortalsAnd}
            </h3>
            <p className="q">{c.offer.canCustomersPartnersAnd}
            </p>{" "}
            <div className="bt-ui g1" role="img" aria-label={c.offer.illustrationACustomerPortal}>{" "}
              <div className="g1-web">
                <div className="g1-bar">
                  <i />
                  <i />
                  <i />
                  <span>{c.offer.portalYourcompanyCom}
                  </span>
                </div>{" "}
                <div className="g1-in">
                  <p className="g1-k">{c.offer.yourOrders}
                  </p>
                  <p className="g1-t">{c.offer.order4821}
                  </p>{" "}
                  <ol className="g1-st">
                    <li>{c.offer.placed}
                    </li>
                    <li>{c.offer.confirmed}
                    </li>
                    <li>{c.offer.onItsWay}
                    </li>
                    <li>{c.offer.delivered}
                    </li>
                  </ol>{" "}
                  <div className="g1-ask">
                    <span className="g-ai">{c.top.aI}
                    </span>
                    <span>{c.offer.canIChangeThe}
                    </span>
                  </div>{" "}
                  <p className="g1-ans">{c.offer.yesAnyDayBefore}{" "}
                    <em>{c.offer.fromYourDeliveryPolicy}
                    </em>
                  </p>
                </div>
              </div>{" "}
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.reactNextJsFlutter}{" "}
                <span className="more">{c.offer.more}
                </span>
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
                  </span>{c.offer.webAppsPortalsAnd}
                </p>
                <ul>
                  <li>{c.offer.customerAndPartnerPortals}
                  </li>
                  <li>{c.offer.iOSAndAndroidApps}
                  </li>
                  <li>{c.offer.connectedToYourCRM}
                  </li>
                  <li>{c.offer.aIThatAnswersFrom}
                  </li>
                </ul>
              </div>
            </div>{" "}
          </article>{" "}
          <article className="bt bt-b" data-k="b">{" "}
            <div className="bt-top">
              <span className="num">{"02"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.internalToolsAndEnterprise}
            </h3>
            <p className="q">{c.offer.canYourTeamsStop}
            </p>{" "}
            <div className="bt-ui g2" role="img" aria-label={c.offer.illustrationAPurchaseApproval}>{" "}
              <div className="g2-h">
                <p>{c.offer.purchaseApprovals}
                </p>
                <span>{c.offer.replaces3Spreadsheets}
                </span>
              </div>{" "}
              <div className="g2-cols">{" "}
                <div className="g2-c" data-c="0">
                  <p className="g2-ch">{c.offer.requested}
                  </p>
                  <div className="g2-card g2-mv">
                    <b>{c.offer.pO1182}
                    </b>
                    <span>{c.offer.packaging4200}
                    </span>
                    <em className="g2-ai">{c.offer.aIRiskLow}
                    </em>
                    <em className="g2-ok">{c.offer.approved}
                    </em>
                  </div>
                  <div className="g2-card">
                    <b>{c.offer.pO1183}
                    </b>
                    <span>{c.offer.officeSupplies860}
                    </span>
                  </div>
                </div>{" "}
                <div className="g2-c" data-c="1">
                  <p className="g2-ch">{c.offer.inReview}
                  </p>
                  <div className="g2-card">
                    <b>{c.offer.pO1179}
                    </b>
                    <span>{c.offer.equipmentLease12500}
                    </span>
                  </div>
                </div>{" "}
                <div className="g2-c" data-c="2">
                  <p className="g2-ch">{c.offer.approved}
                  </p>
                  <div className="g2-card g2-dn">
                    <b>{c.offer.pO1175}
                    </b>
                    <span>{c.offer.courier1900}
                    </span>
                  </div>
                </div>{" "}
              </div>{" "}
              <p className="g2-f">
                <span />{c.offer.everyChangeLoggedAnd}
              </p>{" "}
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.nETJavaNodeJs}{" "}
                <span className="more">{c.offer.more}
                </span>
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
                  </span>{c.offer.internalToolsAndEnterprise}
                </p>
                <ul>
                  <li>{c.offer.operationsPortalsApprovalWorkflows}
                  </li>
                  <li>{c.offer.customCRMCaseManagement}
                  </li>
                  <li>{c.offer.dashboardsOnOneAgreed}
                  </li>
                  <li>{c.offer.aIThatScoresRisk}
                  </li>
                </ul>
              </div>
            </div>{" "}
          </article>{" "}
          <article className="bt bt-c" data-k="c">{" "}
            <div className="bt-top">
              <span className="num">{"03"}
              </span>
              <span className="live">
                <i />{c.offer.sample}
              </span>
            </div>{" "}
            <h3>{c.offer.aINativeProductsAnd}
            </h3>
            <p className="q">{c.offer.canAIDoThe}
            </p>{" "}
            <div className="bt-ui g3" role="img" aria-label={c.offer.illustrationAnAIAgent}>{" "}
              <div className="g3-doc">
                <p className="g3-fn">{c.offer.supplierContractPdf}
                </p>
                <div className="g3-ln">
                  <i />
                  <i className="h" />
                  <i />
                  <i className="s" />
                  <i />
                  <i className="h" />
                  <i />
                  <i className="s" />
                  <i />
                  <i className="h" />
                  <i />
                  <i className="s" />
                </div>
                <span className="g3-scan" />
              </div>{" "}
              <div className="g3-ag">
                <p className="g3-k">
                  <span className="g-ai">{c.top.aI}
                  </span>{c.offer.contractReviewAgent}
                </p>{" "}
                <ul>
                  <li>{c.offer.read14Pages}
                  </li>
                  <li>{c.offer.flagged3Clauses}
                  </li>
                  <li>{c.offer.checkedAgainstYourTerms}
                  </li>
                  <li>{c.offer.draftedASummary}
                  </li>
                </ul>{" "}
                <div className="g3-ap">
                  <span>{c.offer.waitingForLegal}
                  </span>
                  <b>{c.top.approve}
                  </b>
                </div>{" "}
                <p className="g3-u">{c.offer.usageAndCostTracked}
                </p>
              </div>{" "}
            </div>{" "}
            <div className="bt-foot">
              <p className="bw">
                <span className="lb">{c.offer.builtWith}
                </span>{c.offer.pythonLangGraphMCPAWS}{" "}
                <span className="more">{c.offer.more}
                </span>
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
                  </span>{c.offer.aINativeProductsAnd}
                </p>
                <ul>
                  <li>{c.offer.agentWorkspacesAndCopilots}
                  </li>
                  <li>{c.offer.agentsThatDraftAnd}
                  </li>
                  <li>{c.offer.saaSProductsWithUsage}
                  </li>
                  <li>{c.offer.everyAgentActionLogged}
                  </li>
                </ul>
              </div>
            </div>{" "}
          </article>{" "}
        </div>{" "}
        <div className="bstrip" data-rv="">
          <p className="bs-vn">
            <b>{c.offer.buildBuyOrConnect}
            </b>{" "}<LinkedText text={c.offer.ifAProductAlready} />
          </p>
          <p className="bs-l">
            <a href="/ai-transformation/prepare-your-data-and-systems" className="lk">
              <span>{c.offer.prepareYourDataAnd}
              </span>{" "}
              <b aria-hidden="true">{"→"}
              </b>
            </a>
            <a href="/ai-first-software/modernise" className="lk">
              <span>{c.offer.moderniseExistingSystems}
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
