/* homepage · single · section "work". Words live in src/content/pages/homepage.ts. */
import { href } from '@/lib/href';
import { industryRoute } from '@/content/site/industries';
import { content } from '@/content/pages/homepage';
import SvgGraphicd7f46cf6 from '@/components/graphics/SvgGraphicd7f46cf6';

const c = content.sections;

export default function Work() {
  return (
    <section className="cs" id="work" aria-labelledby="csh">{" "}
      <div className="csh">
        <div>
          <p className="k">{c.work.caseStudies}
          </p>
          <h2 id="csh">
            <span>{c.work.whatChanged}
            </span>{" "}
            <span>{c.work.afterWeShipped}
            </span>
          </h2>
        </div>
        <div>
          <p className="lead">{c.work.realSystemsJudgedBy}
          </p>
          <a className="lk" href={href('case-studies')}>
            <span>{c.work.seeAllCaseStudies}
            </span>
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>
      </div>{" "}
      <div className="cfm">
        <div className="cfp">{" "}
          <div className="fr">{" "}
            <article className="se se1">
              <div className="tx">
                <div>
                  <p className="cx">{c.work.manufacturing}
                  </p>
                  <h3>{c.work.pressesThatShowStaff}
                  </h3>
                  <p className="cp">{c.work.camerasSpotDebrisOn}
                  </p>
                </div>
                <div className="tl">
                  <p className="cr">
                    <b>{c.work.s19To10}
                    </b>
                    <em>{c.work.defectivePartsWithinSix}
                    </em>
                  </p>
                  <a className="lk" href={href(industryRoute('manufacturing'))}>
                    <span>{c.work.seeAIForManufacturing}
                    </span>
                    <b aria-hidden="true">{"→"}
                    </b>
                  </a>
                </div>
              </div>
              <p className="vh">{c.work.illustrationOfAMonitoring}
              </p>
              <div className="pc">
                <div className="zm">
                  <div className="sc" aria-hidden="true">
                    <div className="sb0">
                      <i />
                      <b>{c.work.pressLine}
                      </b>
                      <span className="on">{c.work.live}
                      </span>
                      <span>{c.work.history}
                      </span>
                      <em>{c.work.sampleScreen}
                      </em>
                    </div>{" "}
                    <div className="s1b">
                      <div className="cam">
                        <div className="cmi">
                          <SvgGraphicd7f46cf6 />
                          <span className="sp" />
                          <span className="bx" />
                          <span className="bl">{c.work.debrisZone4}
                          </span>
                        </div>
                      </div>{" "}
                      <ul className="pr">
                        <li>
                          <b>{c.work.press05}
                          </b>
                          <span className="ok">{c.work.clean}
                          </span>
                        </li>
                        <li>
                          <b>{c.work.press06}
                          </b>
                          <span className="ok">{c.work.clean}
                          </span>
                        </li>
                        <li className="on">
                          <b>{c.work.press07}
                          </b>
                          <span className="am">{c.work.needsCleaning}
                          </span>
                        </li>
                        <li>
                          <b>{c.work.press08}
                          </b>
                          <span>{c.work.notChecked}
                          </span>
                        </li>
                        <li>
                          <b>{c.work.press09}
                          </b>
                          <span className="ok">{c.work.clean}
                          </span>
                        </li>
                      </ul>
                    </div>{" "}
                    <div className="zs">
                      <span>{c.work.zone1}
                        <b>{c.work.s98}
                        </b>
                      </span>
                      <span>{c.work.zone2}
                        <b>{c.work.s96}
                        </b>
                      </span>
                      <span>{c.work.zone3}
                        <b>{c.work.s97}
                        </b>
                      </span>
                      <span className="am">{c.work.zone4}
                        <b>{c.work.s41}
                        </b>
                      </span>
                      <span>{c.work.zone5}
                        <b>{c.work.s95}
                        </b>
                      </span>
                    </div>{" "}
                  </div>
                </div>
              </div>
            </article>{" "}
            <article className="se se2">
              <div className="tx">
                <div>
                  <p className="cx">{c.work.financialServices}
                  </p>
                  <h3>{c.work.aCRMTheFirm}
                  </h3>
                  <p className="cp">{c.work.weRebuiltASaaS}
                  </p>
                </div>
                <div className="tl">
                  <p className="cr">
                    <b>{c.work.s40}
                    </b>
                    <em>{c.work.lowerRunningCost}
                    </em>
                  </p>
                  <a className="lk" href={href('modernise-existing-systems')}>
                    <span>{c.work.seeHowWeModernise}
                    </span>
                    <b aria-hidden="true">{"→"}
                    </b>
                  </a>
                </div>
              </div>
              <p className="vh">{c.work.illustrationOfACRM}
              </p>
              <div className="pc">
                <div className="zm">
                  <div className="sc" aria-hidden="true">
                    <div className="sb0">
                      <i />
                      <b>{c.work.customerCases}
                      </b>
                      <em>{c.work.sampleScreen}
                      </em>
                    </div>{" "}
                    <div className="s2w">
                      <ul className="ql">
                        <li>
                          <b>{c.work.case2038}
                          </b>
                          <span>{c.work.assessment}
                          </span>
                        </li>
                        <li className="on">
                          <b>{c.work.case2041}
                          </b>
                          <span>{c.work.planAgreed}
                          </span>
                        </li>
                        <li>
                          <b>{c.work.case2044}
                          </b>
                          <span>{c.work.enquiry}
                          </span>
                        </li>
                        <li>
                          <b>{c.work.case2047}
                          </b>
                          <span>{c.work.planAgreed}
                          </span>
                        </li>
                        <li>
                          <b>{c.work.case2052}
                          </b>
                          <span>{c.work.closed}
                          </span>
                        </li>
                      </ul>
                      <div className="s2b">
                        <ol>
                          <li className="dn">{c.work.enquiry}
                          </li>
                          <li className="dn">{c.work.assessment}
                          </li>
                          <li className="on">{c.work.planAgreed}
                          </li>
                          <li>{c.work.closed}
                          </li>
                        </ol>{" "}
                        <div className="pl">
                          <p>
                            <b>{c.work.paymentPlan}
                            </b>
                            <span>{c.work.s9Of24Paid}
                            </span>
                          </p>
                          <div className="pb">
                            <i className="f" style={{ "height": "10.0%" }} />
                            <i className="f" style={{ "height": "13.9%" }} />
                            <i className="f" style={{ "height": "17.8%" }} />
                            <i className="f" style={{ "height": "21.7%" }} />
                            <i className="f" style={{ "height": "25.7%" }} />
                            <i className="f" style={{ "height": "29.6%" }} />
                            <i className="f" style={{ "height": "33.5%" }} />
                            <i className="f" style={{ "height": "37.4%" }} />
                            <i className="f" style={{ "height": "41.3%" }} />
                            <i style={{ "height": "45.2%" }} />
                            <i style={{ "height": "49.1%" }} />
                            <i style={{ "height": "53.0%" }} />
                            <i style={{ "height": "57.0%" }} />
                            <i style={{ "height": "60.9%" }} />
                            <i style={{ "height": "64.8%" }} />
                            <i style={{ "height": "68.7%" }} />
                            <i style={{ "height": "72.6%" }} />
                            <i style={{ "height": "76.5%" }} />
                            <i style={{ "height": "80.4%" }} />
                            <i style={{ "height": "84.3%" }} />
                            <i style={{ "height": "88.3%" }} />
                            <i style={{ "height": "92.2%" }} />
                            <i style={{ "height": "96.1%" }} />
                            <i style={{ "height": "100.0%" }} />
                          </div>
                        </div>{" "}
                        <ul className="tk">
                          <li>
                            <i />
                            <b>{c.work.sendThePlanSummary}
                            </b>
                            <span className="ok">{c.work.done}
                            </span>
                          </li>
                          <li>
                            <i />
                            <b>{c.work.callAboutMarchPayment}
                            </b>
                            <span className="am">{c.work.today}
                            </span>
                          </li>
                          <li>
                            <i />
                            <b>{c.work.reviewAffordability}
                            </b>
                            <span>{c.work.s12April}
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>{" "}
            <article className="se se3">
              <div className="tx">
                <div>
                  <p className="cx">{c.work.recruitment}
                  </p>
                  <h3>{c.work.aJobPortalThat}
                  </h3>
                  <p className="cp">{c.work.aIReadsEachProfile}
                  </p>
                </div>
                <div className="tl">
                  <p className="cr soon">
                    <b>{c.work.resultToCome}
                    </b>
                    <em>{c.work.awaitingTheConfirmedFigure}
                    </em>
                  </p>
                  <a className="lk" href={href(industryRoute('recruitment'))}>
                    <span>{c.work.seeAIForRecruitment}
                    </span>
                    <b aria-hidden="true">{"→"}
                    </b>
                  </a>
                </div>
              </div>
              <p className="vh">{c.work.illustrationOfAJob}
              </p>
              <div className="pc">
                <div className="zm">
                  <div className="sc" aria-hidden="true">
                    <div className="sb0">
                      <i />
                      <b>{c.work.dataEngineer}
                      </b>
                      <em>{c.work.sampleScreen}
                      </em>
                    </div>{" "}
                    <div className="s3w">
                      <ul className="ql">
                        <li className="on">
                          <b>{c.work.candidate118}
                          </b>
                          <span>{c.work.s94Match}
                          </span>
                        </li>
                        <li>
                          <b>{c.work.candidate073}
                          </b>
                          <span>{c.work.s88Match}
                          </span>
                        </li>
                        <li>
                          <b>{c.work.candidate142}
                          </b>
                          <span>{c.work.s81Match}
                          </span>
                        </li>
                        <li>
                          <b>{c.work.candidate009}
                          </b>
                          <span>{c.work.s76Match}
                          </span>
                        </li>
                        <li>
                          <b>{c.work.candidate211}
                          </b>
                          <span>{c.work.s72Match}
                          </span>
                        </li>
                      </ul>
                      <div className="fit">
                        <p>
                          <b>{c.work.candidate118}
                          </b>
                          <span>{c.work.s94Match}
                          </span>
                        </p>
                        <div className="rd">
                          <svg viewBox="0 0 400 400">
                            <polygon className="rg" points="200.0,40.0 352.2,150.6 294.0,329.4 106.0,329.4 47.8,150.6" />
                            <polygon className="rg" points="200.0,80.0 314.1,162.9 270.5,297.1 129.5,297.1 85.9,162.9" />
                            <polygon className="rg" points="200.0,120.0 276.1,175.3 247.0,264.7 153.0,264.7 123.9,175.3" />
                            <polygon className="rg" points="200.0,160.0 238.0,187.6 223.5,232.4 176.5,232.4 162.0,187.6" />
                            <path className="rg" d="M200 200L200.0 40.0M200 200L352.2 150.6M200 200L294.0 329.4M200 200L106.0 329.4M200 200L47.8 150.6" />
                            <polygon className="rc" points="200.0,46.4 327.8,158.5 286.5,319.1 134.2,290.6 63.0,155.5" />
                            <polygon className="rl" points="200.0,75.2 294.3,169.3 265.8,290.6 143.6,277.7 99.6,167.4" />
                            <g className="rp">
                              <rect x="195.5" y="41.9" width="9" height="9" />
                              <rect x="323.3" y="154.0" width="9" height="9" />
                              <rect x="282.0" y="314.6" width="9" height="9" />
                              <rect x="129.7" y="286.1" width="9" height="9" />
                              <rect x="58.5" y="151.0" width="9" height="9" />
                            </g>
                            <text x="200" y="23" textAnchor="middle">{"Skills"}
                            </text>
                            <text x="372" y="148" textAnchor="start">{"Experience"}
                            </text>
                            <text x="306" y="350" textAnchor="start">{"Languages"}
                            </text>
                            <text x="94" y="350" textAnchor="end">{"Location"}
                            </text>
                            <text x="28" y="148" textAnchor="end">{"Start date"}
                            </text>
                          </svg>
                        </div>
                        <p className="lg0">
                          <span className="ka">{c.work.candidate}
                          </span>
                          <span className="kb">{c.work.whatTheRoleNeeds}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>{" "}
            <span className="dv" aria-hidden="true" />{" "}
          </div>{" "}
          <div className="pg" role="group" aria-label={c.work.goToACase}>
            <button type="button">
              <i aria-hidden="true" />
              <span className="gx">{c.work.manufacturing}
              </span>
              <span className="rsl">
                <b>{c.work.s19To10}
                </b>
                <em>{c.work.defectivePartsWithinSix}
                </em>
              </span>
            </button>
            <button type="button">
              <i aria-hidden="true" />
              <span className="gx">{c.work.financialServices}
              </span>
              <span className="rsl">
                <b>{c.work.s40}
                </b>
                <em>{c.work.lowerRunningCost}
                </em>
              </span>
            </button>
            <button type="button">
              <i aria-hidden="true" />
              <span className="gx">{c.work.recruitment}
              </span>
              <span className="rsl soon">
                <b>{c.work.resultToCome}
                </b>
                <em>{c.work.awaitingTheConfirmedFigure}
                </em>
              </span>
            </button>
          </div>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
