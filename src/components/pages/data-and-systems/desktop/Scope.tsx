/* data-and-systems · desktop · section "scope". Words live in src/content/pages/data-and-systems.ts. */
import { content } from '@/content/pages/data-and-systems';

const c = content.sections;

export default function Scope() {
  return (
    <section className="sec grey" id="scope">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap ugrid">{" "}
        <div>{" "}
          <p className="eb" data-rv="">{c.scope.howWeScopeIt}
          </p>{" "}
          <h2 className="h2" data-rv="">{c.scope.scopedToOneUse}
          </h2>{" "}
          <p className="rk-lead" data-rv="" style={{ "margin": "22px 0 0", "fontSize": "17px", "lineHeight": "1.65" }}>{c.scope.weDontStartWith}
          </p>{" "}
        </div>{" "}
        <div className="ig" id="ig" aria-label={c.scope.illustrationUseCase1}>{" "}
          <div className="ig-row">
            <p className="ig-h">
              <b>{c.scope.useCase1}
              </b>
              <span>{c.top.invoiceProcessing}
              </span>
            </p>
            <div className="ig-plate">
              <div className="bk nw" style={{ "--d": "0ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 4.5h4.5a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2H14" />
                    <circle cx="2.5" cy="4.5" r="1.3" />
                    <circle cx="13.5" cy="11.5" r="1.3" />
                  </svg>
                </i>
                <span>{c.scope.pipelines}
                </span>
              </div>
              <div className="bk nw" style={{ "--d": "90ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5" />
                  </svg>
                </i>
                <span>{c.scope.metricDefinitions}
                </span>
              </div>
              <div className="bk nw" style={{ "--d": "180ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <rect x="3.5" y="7" width="9" height="7" rx="1.5" />
                    <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
                  </svg>
                </i>
                <span>{c.scope.accessRules}
                </span>
              </div>
              <div className="bk nw" style={{ "--d": "270ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M6 2v3.5M10 2v3.5M4 5.5h8V8a4 4 0 0 1-8 0z" />
                    <path d="M8 12v2.5" />
                  </svg>
                </i>
                <span>{c.scope.eRPIntegration}
                </span>
              </div>
              <div className="bk nw" style={{ "--d": "360ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 1.8l5 2v4.1c0 3-2.1 5.2-5 6.3-2.9-1.1-5-3.3-5-6.3V3.8z" />
                    <path d="M5.8 8.2l1.6 1.6 3-3.2" />
                  </svg>
                </i>
                <span>{c.scope.qualityChecks}
                </span>
              </div>
              <div className="bk nw" style={{ "--d": "450ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 1.5h5.5L12.5 4.5v10h-8.5z" />
                    <path d="M6.5 8h4M6.5 10.5h4" />
                  </svg>
                </i>
                <span>{c.scope.documentIndex}
                </span>
              </div>
            </div>
          </div>{" "}
          <div className="ig-links" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>{" "}
          <div className="ig-row">
            <p className="ig-h">
              <b>{c.scope.useCase2}
              </b>
              <span>{c.scope.supplierQueries}
              </span>
            </p>
            <div className="ig-plate">
              <div className="bk ru" style={{ "--d": "1250ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 4.5h4.5a2 2 0 0 1 2 2v3a2 2 0 0 0 2 2H14" />
                    <circle cx="2.5" cy="4.5" r="1.3" />
                    <circle cx="13.5" cy="11.5" r="1.3" />
                  </svg>
                </i>
                <span>{c.scope.pipelines}
                </span>
              </div>
              <div className="bk ru" style={{ "--d": "1360ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5" />
                  </svg>
                </i>
                <span>{c.scope.metricDefinitions}
                </span>
              </div>
              <div className="bk ru" style={{ "--d": "1470ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <rect x="3.5" y="7" width="9" height="7" rx="1.5" />
                    <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
                  </svg>
                </i>
                <span>{c.scope.accessRules}
                </span>
              </div>
              <div className="bk ru" style={{ "--d": "1580ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M6 2v3.5M10 2v3.5M4 5.5h8V8a4 4 0 0 1-8 0z" />
                    <path d="M8 12v2.5" />
                  </svg>
                </i>
                <span>{c.scope.eRPIntegration}
                </span>
              </div>
              <div className="bk ru" style={{ "--d": "1690ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M8 1.8l5 2v4.1c0 3-2.1 5.2-5 6.3-2.9-1.1-5-3.3-5-6.3V3.8z" />
                    <path d="M5.8 8.2l1.6 1.6 3-3.2" />
                  </svg>
                </i>
                <span>{c.scope.qualityChecks}
                </span>
              </div>
              <div className="bk ac" style={{ "--d": "2000ms" }}>
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <circle cx="8" cy="5.5" r="2.6" />
                    <path d="M3 14c.6-2.8 2.6-4.3 5-4.3s4.4 1.5 5 4.3" />
                  </svg>
                </i>
                <span>{c.scope.cRMIntegration}
                </span>
              </div>
            </div>
          </div>{" "}
          <p className="ikl">
            <span>
              <i className="s1" />{c.scope.builtNew}
            </span>
            <span>
              <i className="s2" />{c.scope.reused}
            </span>
            <span>
              <i className="s3" />{c.scope.newForUseCase}
            </span>
            <em>{c.scope.illustration}
            </em>
          </p>{" "}
        </div>{" "}
      </div>{" "}
      <div className="wrap oxs-sub">{" "}
        <div className="head">
          <div style={{ "maxWidth": "680px" }}>
            <p className="eb" data-rv="">{c.scope.rokkunONICX}
            </p>
            <h3 className="oxs-h3" data-rv="">{c.scope.theFoundationEveryAgent}
            </h3>
          </div>{" "}
          <p data-rv="">{c.scope.whatWeBuildHere}
          </p>
        </div>{" "}
        <div className="oxs oxg" data-rv="">
          <ul className="oxs-k">
            <li>
              <i className="k-lit" aria-hidden="true" />
              <div>
                <b>{c.scope.builtHere}
                </b>
                <span>{c.scope.integrationsDataAndOntology}
                </span>
              </div>
            </li>
            <li>
              <i className="k-faint" aria-hidden="true" />
              <div>
                <b>{c.scope.comesInPutAI}
                </b>
                <span>{c.scope.theDecisionLayerAgents}
                </span>
              </div>
            </li>
            <li>
              <i className="k-faint" aria-hidden="true" />
              <div>
                <b>{c.scope.comesInRunAnd}
                </b>
                <span>{c.scope.governAssureRunAnd}
                </span>
              </div>
            </li>
          </ul>
          <div className="oxs-g">
            <div className="ox-p3" data-say={"{\"Integrations\": \"An invoice arrives from the ERP\", \"Data and ontology\": \"Matched to one supplier and PO record\", \"Context and knowledge\": \"The contract and coding rules are attached\"}"}>
              <svg className="ox-w3" aria-hidden="true">
                <defs>
                  <linearGradient id="oxg32" x1="0" x2="1">
                    <stop offset="0" stopColor="#F2C894" />
                    <stop offset=".5" stopColor="#7FD0D8" />
                    <stop offset="1" stopColor="#386AF8" />
                  </linearGradient>
                </defs>
                <path className="ox-w3b" />
                <path className="ox-w3p" stroke="url(#oxg32)" />
                <circle className="ox-w3d" r="4" />
              </svg>
              <div className="ox-o3 ox-faint" data-k="Outcome" style={{ "--d": "6" }}>
                <span className="ox-t3">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 15l4-5 3 3 6-7M12 6h4v4" />
                  </svg>
                </span>
                <b>{c.scope.outcomeLayer}
                </b>
                <span>{c.scope.comesInRunAnd}
                </span>
                <em className="ox-pf3">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.scope.checkedAgainstItsBaseline}
                </em>
              </div>
              <div className="ox-v3 ox-top">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="ox-b3">
                <div className="ox-s3">
                  <p className="ox-r3">{c.scope.theWork}{" "}
                    <span>{c.ready.putAIToWork}
                    </span>
                  </p>
                  <ol className="ox-g3">
                    <li className="ox-c3 ox-faint" data-k="Decision layer" style={{ "--d": "3" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <circle cx="5" cy="10" r="2" />
                          <circle cx="15" cy="5" r="2" />
                          <circle cx="15" cy="15" r="2" />
                          <path d="M7 10h3l3-4M10 10l3 4" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.scope.decisionLayer}
                        </b>
                        <small>{c.scope.comesInPutAI}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-faint" data-k="Agents and workflows" style={{ "--d": "4" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <rect x="3" y="3" width="6" height="6" rx="1.5" />
                          <rect x="11" y="11" width="6" height="6" rx="1.5" />
                          <path d="M9 6h3a2 2 0 0 1 2 2v3" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.scope.agentsAndWorkflows}
                        </b>
                        <small>{c.scope.comesInPutAI}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-faint" data-k="Applications" style={{ "--d": "5" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <rect x="3" y="4" width="14" height="12" rx="2" />
                          <path d="M3 8h14M6 6h.01M8 6h.01" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.scope.applications}
                        </b>
                        <small>{c.scope.comesInPutAI}
                        </small>
                      </span>
                    </li>
                  </ol>
                  <div className="ox-gap3" />
                  <p className="ox-r3 ox-r3f">{c.scope.foundation}{" "}
                    <span>{c.scope.getAIReady}
                    </span>
                  </p>
                  <ol className="ox-g3">
                    <li className="ox-c3 ox-lit" data-k="Context and knowledge" style={{ "--d": "0" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M4 4h5a2 2 0 0 1 2 2v11a2 2 0 0 0-2-2H4zM16 4h-3a2 2 0 0 0-2 2v11a2 2 0 0 1 2-2h3z" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.scope.contextAndKnowledge}
                        </b>
                        <small>{c.scope.documentsAndRules}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-lit" data-k="Data and ontology" style={{ "--d": "1" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <ellipse cx="10" cy="5" rx="6" ry="2.4" />
                          <path d="M4 5v10c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4V5M4 10c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.scope.dataAndOntology}
                        </b>
                        <small>{c.scope.oneGovernedPlatform}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-lit" data-k="Integrations" style={{ "--d": "2" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M7 10V6M13 10V6M5 10h10v2a5 5 0 0 1-10 0zM10 17v2" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.scope.integrations}
                        </b>
                        <small>{c.scope.cRMERPFilesAPIs}
                        </small>
                      </span>
                    </li>
                  </ol>
                </div>
                <div className="ox-ra3">
                  <p className="ox-r3">{c.scope.threeRails}
                  </p>
                  <ol className="ox-rl3 ox-sp-faint">
                    <li className="ox-c3 ox-faint" data-k="Govern" style={{ "--d": "7" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M10 3l6 2.5v4.5c0 3.5-2.6 6.2-6 7-3.4-.8-6-3.5-6-7V5.5z" />
                          <path d="M7.5 10l1.8 1.8 3.4-3.6" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.scope.govern}
                        </b>
                        <small>{c.scope.comesAtScale}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-faint" data-k="Assure" style={{ "--d": "8" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M15.5 8A6 6 0 0 0 5 6.2M4.5 12A6 6 0 0 0 15 13.8" />
                          <path d="M5 3v3.2h3.2M15 17v-3.2h-3.2" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.scope.assure}
                        </b>
                        <small>{c.scope.comesInThePilot}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-faint" data-k="Run" style={{ "--d": "9" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M3 10h3l2-5 4 10 2-5h3" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.scope.run}
                        </b>
                        <small>{c.scope.comesInThePilot}
                        </small>
                      </span>
                    </li>
                  </ol>
                </div>
              </div>
              <p className="ox-st3">
                <i />
                <span>{" "}
                </span>
              </p>
            </div>
          </div>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
