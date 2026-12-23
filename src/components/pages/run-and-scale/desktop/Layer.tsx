/* run-and-scale · desktop · section "layer". Words live in src/content/pages/run-and-scale.ts. */
import { content } from '@/content/pages/run-and-scale';

const c = content.sections;

export default function Layer() {
  return (
    <section className="sec" id="layer">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="head">
          <div style={{ "maxWidth": "700px" }}>
            <p className="eb" data-rv="">{c.layer.theApproach}
            </p>
            <h2 className="h2" data-rv="">{c.layer.everyAgentWeBuild}
            </h2>
          </div>{" "}
          <p data-rv="">{c.layer.theSixLayersYou}
          </p>
        </div>{" "}
        <div className="oxs" data-rv="">
          <div className="oxs-l">
            <ul className="oxs-k">
              <li>
                <i className="k-built" aria-hidden="true" />
                <div>
                  <b>{c.layer.builtEarlier}
                  </b>
                  <span>{c.layer.theSixLayersFrom}
                  </span>
                </div>
              </li>
              <li>
                <i className="k-lit" aria-hidden="true" />
                <div>
                  <b>{c.layer.addedHere}
                  </b>
                  <span>{c.layer.theOutcomeLayerAnd}
                  </span>
                </div>
              </li>
            </ul>
            <ul className="oxs-o">
              <li>
                <em>{c.layer.s41}
                </em>{c.layer.governAndAssureSecurity}
              </li>
              <li>
                <em>{c.layer.s43}
                </em>{c.layer.runAndAssureObservability}
              </li>
            </ul>
          </div>
          <div className="oxs-g">
            <div className="ox-p3" data-say={"{\"Integrations\": \"A supplier invoice arrives from the ERP\", \"Data and ontology\": \"Matched to one supplier and PO record\", \"Context and knowledge\": \"The contract and coding rules are attached\", \"Decision layer\": \"Rules match the PO and the price\", \"Agents and workflows\": \"An agent drafts the exception, a person approves\", \"Applications\": \"Shown in the AP queue, then posted to the ERP\", \"Outcome\": \"Cost per invoice tracked against the baseline\"}"}>
              <svg className="ox-w3" aria-hidden="true">
                <defs>
                  <linearGradient id="oxg34" x1="0" x2="1">
                    <stop offset="0" stopColor="#F2C894" />
                    <stop offset=".5" stopColor="#7FD0D8" />
                    <stop offset="1" stopColor="#386AF8" />
                  </linearGradient>
                </defs>
                <path className="ox-w3b" />
                <path className="ox-w3p" stroke="url(#oxg34)" />
                <circle className="ox-w3d" r="4" />
              </svg>
              <div className="ox-o3 ox-lit" data-k="Outcome" style={{ "--d": "6" }}>
                <span className="ox-t3">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M3 15l4-5 3 3 6-7M12 6h4v4" />
                  </svg>
                </span>
                <b>{c.layer.outcomeLayer}
                </b>
                <span>{c.layer.everyAgentAgainstIts}
                </span>
                <em className="ox-pf3">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>{c.layer.checkedAgainstItsBaseline}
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
                  <p className="ox-r3">{c.layer.theWork}{" "}
                    <span>{c.layer.putAIToWork}
                    </span>
                  </p>
                  <ol className="ox-g3">
                    <li className="ox-c3 ox-built" data-k="Decision layer" style={{ "--d": "3" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <circle cx="5" cy="10" r="2" />
                          <circle cx="15" cy="5" r="2" />
                          <circle cx="15" cy="15" r="2" />
                          <path d="M7 10h3l3-4M10 10l3 4" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.layer.decisionLayer}
                        </b>
                        <small>{c.layer.bestMethodPerStep}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-built" data-k="Agents and workflows" style={{ "--d": "4" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <rect x="3" y="3" width="6" height="6" rx="1.5" />
                          <rect x="11" y="11" width="6" height="6" rx="1.5" />
                          <path d="M9 6h3a2 2 0 0 1 2 2v3" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.layer.agentsAndWorkflows}
                        </b>
                        <small>{c.layer.whoDoesWhichStep}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-built" data-k="Applications" style={{ "--d": "5" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <rect x="3" y="4" width="14" height="12" rx="2" />
                          <path d="M3 8h14M6 6h.01M8 6h.01" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.layer.applications}
                        </b>
                        <small>{c.layer.wherePeopleUseAI}
                        </small>
                      </span>
                    </li>
                  </ol>
                  <div className="ox-gap3" />
                  <p className="ox-r3 ox-r3f">{c.layer.foundation}{" "}
                    <span>{c.layer.getAIReady}
                    </span>
                  </p>
                  <ol className="ox-g3">
                    <li className="ox-c3 ox-built" data-k="Context and knowledge" style={{ "--d": "0" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M4 4h5a2 2 0 0 1 2 2v11a2 2 0 0 0-2-2H4zM16 4h-3a2 2 0 0 0-2 2v11a2 2 0 0 1 2-2h3z" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.layer.contextAndKnowledge}
                        </b>
                        <small>{c.layer.documentsAndRules}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-built" data-k="Data and ontology" style={{ "--d": "1" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <ellipse cx="10" cy="5" rx="6" ry="2.4" />
                          <path d="M4 5v10c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4V5M4 10c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.layer.dataAndOntology}
                        </b>
                        <small>{c.layer.oneGovernedPlatform}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-built" data-k="Integrations" style={{ "--d": "2" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M7 10V6M13 10V6M5 10h10v2a5 5 0 0 1-10 0zM10 17v2" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.layer.integrations}
                        </b>
                        <small>{c.layer.cRMERPFilesAPIs}
                        </small>
                      </span>
                    </li>
                  </ol>
                </div>
                <div className="ox-ra3">
                  <p className="ox-r3">{c.layer.threeRails}
                  </p>
                  <ol className="ox-rl3 ox-sp-lit">
                    <li className="ox-c3 ox-lit" data-k="Govern" style={{ "--d": "7" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M10 3l6 2.5v4.5c0 3.5-2.6 6.2-6 7-3.4-.8-6-3.5-6-7V5.5z" />
                          <path d="M7.5 10l1.8 1.8 3.4-3.6" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.layer.govern}
                        </b>
                        <small>{c.layer.whatAIMayDo}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-lit" data-k="Assure" style={{ "--d": "8" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M15.5 8A6 6 0 0 0 5 6.2M4.5 12A6 6 0 0 0 15 13.8" />
                          <path d="M5 3v3.2h3.2M15 17v-3.2h-3.2" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.layer.assure}
                        </b>
                        <small>{c.layer.proofItWorks}
                        </small>
                      </span>
                    </li>
                    <li className="ox-c3 ox-lit" data-k="Run" style={{ "--d": "9" }}>
                      <span className="ox-t3">
                        <svg viewBox="0 0 20 20" aria-hidden="true">
                          <path d="M3 10h3l2-5 4 10 2-5h3" />
                        </svg>
                      </span>
                      <span className="ox-x3">
                        <b>{c.layer.run}
                        </b>
                        <small>{c.layer.liveAndAffordable}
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
        <p className="cl-note oxs-n" data-rv="">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 1.8l5 2v4.1c0 3-2.1 5.2-5 6.3-2.9-1.1-5-3.3-5-6.3V3.8z" />
            <path d="M5.8 8.2l1.6 1.6 3-3.2" />
          </svg>{c.layer.theGovernRailCovers}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
