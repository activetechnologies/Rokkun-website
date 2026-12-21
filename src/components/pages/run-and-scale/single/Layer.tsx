/* run-and-scale · single · section "layer". Words live in src/content/pages/run-and-scale.ts. */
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
            <h2 className="h2" data-rv="">{c.layer.oneControlLayerFor}
            </h2>
          </div>{" "}
          <p data-rv="">{c.layer.insteadOfEachTeam}
          </p>
        </div>{" "}
        <div className="cl" id="cl" data-rv="">{" "}
          <div className="cl-stage" id="clStage">{" "}
            <svg className="cl-svg" id="clSvg" aria-hidden="true" />{" "}
            <div className="cl-main">{" "}
              <div className="cl-top">
                <button className="cl-n cl-t" data-k="team" aria-pressed="false">
                  <small>{c.layer.finance}
                  </small>
                </button>
                <button className="cl-n cl-t" data-k="team" aria-pressed="false">
                  <small>{c.top.operations}
                  </small>
                </button>
                <button className="cl-n cl-t" data-k="team" aria-pressed="false">
                  <small>{c.top.customerService}
                  </small>
                </button>
                <button className="cl-n cl-t cl-v" data-k="team" aria-pressed="false">
                  <small>{c.layer.otherVendorsAgents}
                  </small>
                </button>
              </div>{" "}
              <div className="cl-gw" id="clGw">
                <span className="cl-gl">{c.layer.controlLayer}
                </span>{" "}
                <button className="cl-n cl-s" data-k="id" aria-pressed="false">
                  <i>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <rect x="2" y="3" width="12" height="10" rx="1.5" />
                      <circle cx="6" cy="7.3" r="1.6" />
                      <path d="M3.8 11c.4-1.2 1.2-1.8 2.2-1.8s1.8.6 2.2 1.8M9.8 6.5h2.6M9.8 9h2.6" />
                    </svg>
                  </i>
                  <b>{c.layer.identityAndPermissions}
                  </b>
                  <span className="cl-o o41">{c.layer.s41}
                  </span>
                </button>
                <button className="cl-n cl-s" data-k="pol" aria-pressed="false">
                  <i>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M8 1.8l5 2v4.1c0 3-2.1 5.2-5 6.3-2.9-1.1-5-3.3-5-6.3V3.8z" />
                      <path d="M5.8 8.2l1.6 1.6 3-3.2" />
                    </svg>
                  </i>
                  <b>{c.layer.policyAndApprovals}
                  </b>
                  <span className="cl-o o41">{c.layer.s41}
                  </span>
                </button>
                <button className="cl-n cl-s" data-k="rt" aria-pressed="false">
                  <i>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="3" cy="8" r="1.6" />
                      <circle cx="13" cy="3.5" r="1.6" />
                      <circle cx="13" cy="12.5" r="1.6" />
                      <path d="M4.6 8h3l3.8-4.2M7.6 8l3.8 4.2" />
                    </svg>
                  </i>
                  <b>{c.layer.routingAndCost}
                  </b>
                  <span className="cl-o o43">{c.layer.s43}
                  </span>
                </button>{" "}
              </div>{" "}
              <div className="cl-bot">
                <button className="cl-n cl-b" data-k="mod" aria-pressed="false">
                  <i>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <rect x="4" y="4" width="8" height="8" rx="1.5" />
                      <path d="M6 1.5V4M10 1.5V4M6 12v2.5M10 12v2.5M1.5 6H4M1.5 10H4M12 6h2.5M12 10h2.5" />
                    </svg>
                  </i>
                  <b>{c.layer.models}
                  </b>
                </button>
                <button className="cl-n cl-b" data-k="tool" aria-pressed="false">
                  <i>
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M9.8 2.2a3.3 3.3 0 0 0-3.9 4.4L2 10.5V14h3.5l3.9-3.9a3.3 3.3 0 0 0 4.4-3.9l-2 2-2.2-.6-.6-2.2z" />
                    </svg>
                  </i>
                  <b>{c.layer.toolsAndSystems}
                  </b>
                </button>
              </div>{" "}
            </div>{" "}
            <div className="cl-side">
              <button className="cl-n cl-r" data-k="tr" aria-pressed="false">
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 4h5M4 8h7M6 12h8" />
                    <circle cx="2" cy="4" r=".6" />
                  </svg>
                </i>
                <b>{c.layer.tracing}
                </b>
                <span className="cl-o o43">{c.layer.s43}
                </span>
              </button>
              <button className="cl-n cl-r" data-k="imp" aria-pressed="false">
                <i>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M3 8a5 5 0 0 1 8.7-3.4M13 8a5 5 0 0 1-8.7 3.4" />
                    <path d="M11.9 1.9v2.9H9M4.1 14.1v-2.9H7" />
                  </svg>
                </i>
                <b>{c.layer.testingAndImprovement}
                </b>
                <span className="cl-o o43">{c.layer.s43}
                </span>
              </button>
              <span className="cl-lp">{c.layer.backIntoTheLayer}
              </span>
            </div>{" "}
          </div>{" "}
          <div className="cl-cap" id="clCap" aria-live="polite">
            <div>
              <span className="cl-ct">{c.layer.howItWorks}
              </span>
              <p>{c.layer.requestsFlowFromEach}
              </p>
            </div>
            <div className="cl-leg">
              <span>
                <span className="cl-o o41">{c.layer.s41}
                </span>{c.layer.securityAssuranceAndGovernance}
              </span>
              <span>
                <span className="cl-o o43">{c.layer.s43}
                </span>{c.layer.observabilityOrchestrationAndContinuous}
              </span>
            </div>
          </div>{" "}
        </div>{" "}
        <p className="cl-note" data-rv="">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 1.8l5 2v4.1c0 3-2.1 5.2-5 6.3-2.9-1.1-5-3.3-5-6.3V3.8z" />
            <path d="M5.8 8.2l1.6 1.6 3-3.2" />
          </svg>{c.layer.ourOwnAgentsCarry}
        </p>{" "}
      </div>{" "}
    </section>
  );
}
