/* homepage · single · section "work". Words live in src/content/pages/homepage.ts. */
import { href } from '@/lib/href';
import { content } from '@/content/pages/homepage';
import { caseById, type ArtId } from '@/content/pages/case-studies';
import SvgGraphicd7f46cf6 from '@/components/graphics/SvgGraphicd7f46cf6';

const c = content.sections;
const story = (id: ArtId) => href(caseById(id).route!);

const zoneScores = [[c.work.zone1, c.work.score1], [c.work.zone2, c.work.score2], [c.work.zone3, c.work.score3], [c.work.zone4, c.work.score4], [c.work.zone5, c.work.score5]];
const caseNotes = [[c.work.sendThePlanSummary, c.work.done], [c.work.callAboutMarchPayment, c.work.today], [c.work.reviewAffordability, c.work.s12April]];
const matches = [[c.work.candidate118Name, c.work.match118], [c.work.candidate073Name, c.work.match073], [c.work.candidate142Name, c.work.match142], [c.work.candidate009Name, c.work.match009], [c.work.candidate211Name, c.work.match211]];

/** On phones the result stands in the picture, beside the drawing, so the section fits one screen; elsewhere it is hidden there. */
const Result = ({ figure, words }: { figure: string; words: string }) => (
  <p className="rs">
    <b>{figure}
    </b>
    <em>{words}
    </em>
  </p>
);

export default function Work() {
  return (
    <section className="cs" id="work" aria-labelledby="csh">{" "}
      <i className="st-arr" aria-hidden="true" />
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
        <div className="st-side">
          <p className="lead st-lead">{c.work.realSystemsJudgedBy}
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
                    <b>{c.work.s15To11}
                    </b>
                    <em>{c.work.defectivePartsWithinSix}
                    </em>
                  </p>
                  <a className="lk" href={story('press')}>
                    <span>{c.work.readTheStory}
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
                    <Result figure={c.work.s15To11} words={c.work.defectivePartsWithinSix} />
                    <div className="ig">
                      <p>
                        <b>{c.work.press07}
                        </b>
                        <span>{c.work.needsCleaning}
                        </span>
                      </p>
                      <div className="cam">
                        <div className="cmi">
                          <SvgGraphicd7f46cf6 />
                          <span className="bx" />
                          <span className="bl">{c.work.debrisZone4}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="is zo">
                      <p>{c.work.cleanlinessByZone}
                      </p>
                      <ul>
                        {zoneScores.map(([name, score], k) => (
                          <li key={name} className={k === 3 ? 'lo' : undefined} style={{ '--v': score }}>
                            <span>{name}
                            </span>
                            <b>{score}
                            </b>
                          </li>
                        ))}
                      </ul>
                    </div>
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
                  <a className="lk" href={story('debt')}>
                    <span>{c.work.readTheStory}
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
                    <Result figure={c.work.s40} words={c.work.lowerRunningCost} />
                    <div className="ig">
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
                      <ol>
                          <li className="dn">{c.work.enquiry}
                          </li>
                          <li className="dn">{c.work.assessment}
                          </li>
                          <li className="on">{c.work.planAgreed}
                          </li>
                          <li>{c.work.closed}
                          </li>
                        </ol>
                    </div>
                    <div className="is">
                      <p>{c.work.case2041}
                      </p>
                      <ul>
                        {caseNotes.map(([name, due]) => (
                          <li key={name}>
                            <b>{name}
                            </b>
                            <span>{due}
                            </span>
                          </li>
                        ))}
                      </ul>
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
                  <p className="cr">
                    <b>{c.work.s95}
                    </b>
                    <em>{c.work.companiesFoundWithinAWeek}
                    </em>
                  </p>
                  <a className="lk" href={story('portal')}>
                    <span>{c.work.readTheStory}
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
                    <Result figure={c.work.s95} words={c.work.companiesFoundWithinAWeek} />
                    <div className="ig">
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
                    <div className="is">
                      <p>{c.work.matchWithTheRole}
                      </p>
                      <ul>
                        {matches.map(([name, score], k) => (
                          <li key={name} className={k ? undefined : 'bst'} style={{ '--v': score }}>
                            <span>{name}
                            </span>
                            <b>{score}%
                            </b>
                          </li>
                        ))}
                      </ul>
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
              <b className="vc" aria-hidden="true">{"→"}
              </b>
              <span className="rsl">
                <b>{c.work.s15To11}
                </b>
                <em>{c.work.defectivePartsWithinSix}
                </em>
              </span>
            </button>
            <button type="button">
              <i aria-hidden="true" />
              <span className="gx">{c.work.financialServices}
              </span>
              <b className="vc" aria-hidden="true">{"→"}
              </b>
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
              <b className="vc" aria-hidden="true">{"→"}
              </b>
              <span className="rsl">
                <b>{c.work.s95}
                </b>
                <em>{c.work.companiesFoundWithinAWeek}
                </em>
              </span>
            </button>
          </div>{" "}
        </div>
      </div>{" "}
    </section>
  );
}
