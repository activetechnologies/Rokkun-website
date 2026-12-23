/* home · single · section "insights". Words live in src/content/pages/home.ts. */
import { content } from '@/content/pages/home';
import SvgGraphic9635e1a3 from '@/components/graphics/SvgGraphic9635e1a3';

const c = content.sections;

export default function Insights() {
  return (
    <section id="insights" className="ix">
      <div className="wrap">{" "}
        <div className="ix-head">{" "}
          <div>
            <div className="eyebrow">{c.insights.researchAndInsights}
            </div>
            <h2 className="ix-h2">{c.insights.whereEngineeringIsHeading}
            </h2>
          </div>{" "}
          <p className="rk-lead ix-sub">{c.insights.researchEmergingTrendsAnd}
          </p>{" "}
        </div>{" "}
        <div className="ix-body">{" "}
          <a className="ix-feat" id="ixFeat" href="#insights" aria-live="polite" />{" "}
          <div className="ix-col">
            <ol className="ix-list" id="ixList" />
          </div>{" "}
        </div>{" "}
        <div className="hm-m hx2" id="hmIns">{" "}
          <div className="hx2-bar">
            <span className="hx2-ct">
              <b id="hx2N">{"01"}
              </b>{" "}{c.insights.s05}
            </span>
            <span className="hx2-hint">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 13V3M4 7l4-4 4 4" />
              </svg>
              <span>{c.insights.swipeUpForThe}
              </span>
            </span>
            <span className="hx2-nv">
              <button type="button" id="hx2Up" aria-label={c.insights.previousPaper}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 13V3M4 7l4-4 4 4" />
                </svg>
              </button>
              <button type="button" id="hx2Dn" aria-label={c.insights.nextPaper}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 3v10M4 9l4 4 4-4" />
                </svg>
              </button>
            </span>
          </div>{" "}
          <div className="hx2-wrap">{" "}
            <div className="hx2-deck" id="hx2Deck" tabIndex={0} aria-label={c.insights.whitePapersOneAt}>{" "}
              <article className="hx2-c" aria-label={c.insights.s1Of5}>
                <a href="#insights">
                  <span className="hx2-cov">
                    <svg viewBox="-72 -40 144 150" width="46%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ "display": "block", "maxHeight": "100%", "margin": "auto" }}>
                      <g transform="translate(0 45)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                      <g transform="translate(0 30)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                      <g transform="translate(0 15)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                      <g transform="translate(0 0)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#E9EFFE" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#E9EFFE" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                    </svg>
                  </span>
                  <span className="hx2-b">
                    <span className="hx2-m">
                      <em>{c.insights.strategy}
                      </em>{" "}{c.insights.whitePaper12Min}
                    </span>
                    <b className="hx2-t">{c.insights.fromPreAITo}
                    </b>
                    <span className="hx2-s">{c.insights.howAGrowingEnterprise}
                    </span>
                    <span className="hx2-go">
                      <span>{c.insights.readTheWhitePaper}
                      </span>
                      <i aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </i>
                    </span>
                  </span>
                </a>
              </article>{" "}
              <article className="hx2-c" aria-label={c.insights.s2Of5}>
                <a href="#insights">
                  <span className="hx2-cov">
                    <svg viewBox="-72 -40 144 150" width="46%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ "display": "block", "maxHeight": "100%", "margin": "auto" }}>
                      <g transform="translate(0 30)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                      <g transform="translate(0 15)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                      <g transform="translate(0 0)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#E9EFFE" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#E9EFFE" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                    </svg>
                  </span>
                  <span className="hx2-b">
                    <span className="hx2-m">
                      <em>{c.edge.engineering}
                      </em>{" "}{c.insights.whitePaper10Min}
                    </span>
                    <b className="hx2-t">{c.insights.builtWithAIBuilt}
                    </b>
                    <span className="hx2-s">{c.insights.whySoftwareDesignedFor}
                    </span>
                    <span className="hx2-go">
                      <span>{c.insights.readTheWhitePaper}
                      </span>
                      <i aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </i>
                    </span>
                  </span>
                </a>
              </article>{" "}
              <article className="hx2-c" aria-label={c.insights.s3Of5}>
                <a href="#insights">
                  <span className="hx2-cov">
                    <svg viewBox="-72 -40 144 150" width="46%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ "display": "block", "maxHeight": "100%", "margin": "auto" }}>
                      <g transform="translate(0 15)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                      <g transform="translate(0 0)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#E9EFFE" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#E9EFFE" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                    </svg>
                  </span>
                  <span className="hx2-b">
                    <span className="hx2-m">
                      <em>{c.insights.operations}
                      </em>{" "}{c.insights.whitePaper9Min}
                    </span>
                    <b className="hx2-t">{c.insights.whyMostAIPilots}
                    </b>
                    <span className="hx2-s">{c.insights.theModelIsRarely}
                    </span>
                    <span className="hx2-go">
                      <span>{c.insights.readTheWhitePaper}
                      </span>
                      <i aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </i>
                    </span>
                  </span>
                </a>
              </article>{" "}
              <article className="hx2-c" aria-label={c.insights.s4Of5}>
                <a href="#insights">
                  <span className="hx2-cov">
                    <SvgGraphic9635e1a3 />
                  </span>
                  <span className="hx2-b">
                    <span className="hx2-m">
                      <em>{c.insights.strategy}
                      </em>{" "}{c.insights.whitePaper8Min}
                    </span>
                    <b className="hx2-t">{c.insights.measuringAIByCost}
                    </b>
                    <span className="hx2-s">{c.insights.tokensAreTheWrong}
                    </span>
                    <span className="hx2-go">
                      <span>{c.insights.readTheWhitePaper}
                      </span>
                      <i aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </i>
                    </span>
                  </span>
                </a>
              </article>{" "}
              <article className="hx2-c" aria-label={c.insights.s5Of5}>
                <a href="#insights">
                  <span className="hx2-cov">
                    <svg viewBox="-72 -40 144 150" width="46%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ "display": "block", "maxHeight": "100%", "margin": "auto" }}>
                      <g transform="translate(0 30)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                      <g transform="translate(0 15)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                      <g transform="translate(0 0)">
                        <polygon points="-60,0 0,30 0,42 -60,12" fill="#E9EFFE" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,30 60,0 60,12 0,42" fill="#FFFFFF" stroke="#7FA6FB" strokeWidth="1" />
                        <polygon points="0,-30 60,0 0,30 -60,0" fill="#E9EFFE" stroke="#7FA6FB" strokeWidth="1.2" />
                      </g>
                    </svg>
                  </span>
                  <span className="hx2-b">
                    <span className="hx2-m">
                      <em>{c.insights.governance}
                      </em>{" "}{c.insights.whitePaper11Min}
                    </span>
                    <b className="hx2-t">{c.insights.governanceForEnterpriseAI}
                    </b>
                    <span className="hx2-s">{c.insights.ownersSignOffsAnd}
                    </span>
                    <span className="hx2-go">
                      <span>{c.insights.readTheWhitePaper}
                      </span>
                      <i aria-hidden="true">
                        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 8h10M9 4l4 4-4 4" />
                        </svg>
                      </i>
                    </span>
                  </span>
                </a>
              </article>{" "}
            </div>{" "}
            <div className="hx2-rail" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>{" "}
          </div>{" "}
          <a className="hx2-all" href="#insights">
            <span>{c.insights.allInsights}
            </span>
            <i aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </i>
          </a>{" "}
        </div>{" "}
      </div>
    </section>
  );
}
