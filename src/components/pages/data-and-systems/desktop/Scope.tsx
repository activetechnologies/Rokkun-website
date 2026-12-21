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
          <p data-rv="" style={{ "margin": "22px 0 0", "fontSize": "17px", "lineHeight": "1.65" }}>{c.scope.weDontStartWith}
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
    </section>
  );
}
