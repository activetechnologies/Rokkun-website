/* qa-engineering · desktop · section "covlant". Words live in src/content/pages/qa-engineering.ts. */
import { content } from '@/content/pages/qa-engineering';
import SvgGraphic06a14cc7 from '@/components/graphics/SvgGraphic06a14cc7';

const c = content.sections;

export default function Covlant() {
  return (
    <section className="sec grey" id="covlant">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead st-head">
          <div>
            <p className="eb" data-rv="">{c.covlant.endToEndTesting}
            </p>
            <h2 className="h2" data-rv="">{c.covlant.testWhatChangedOn}
            </h2>
          </div>{" "}
          <p className="st-lead" data-rv="">{c.covlant.wePartnerWithCovlant}
          </p>
        </div>{" "}
        <div className="cv" id="cv">
          <div className="cv-main" data-rv="">
            <div className="cv-card">
              <div className="cv-pr">
                <span className="cv-pi">
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <circle cx="4.5" cy="3.5" r="1.6" />
                    <circle cx="4.5" cy="12.5" r="1.6" />
                    <circle cx="11.5" cy="12.5" r="1.6" />
                    <path d="M4.5 5.1v5.8M11.5 10.9V7a2.5 2.5 0 0 0-2.5-2.5H7.2" />
                    <path d="M8.6 3 7 4.5 8.6 6" />
                  </svg>
                </span>
                <p>
                  <small>{c.covlant.pullRequest482Sample}
                  </small>
                  <b>{c.covlant.changeHowDiscountsAre}
                  </b>
                </p>
              </div>
              <div className="cv-tb" role="tablist" aria-label={c.covlant.howAPullRequest}>
                <button type="button" role="tab" className="cv-t on" id="cvt0" aria-selected="true" tabIndex={0} aria-controls="cvp" data-k="0">
                  <small>{"01"}
                  </small>
                  <b>{c.covlant.mapTheChange}
                  </b>
                  <span>{c.covlant.covlant}
                  </span>
                  <i className="cv-pg" aria-hidden="true" />
                </button>
                <button type="button" role="tab" className="cv-t" id="cvt1" aria-selected="false" tabIndex={-1} aria-controls="cvp" data-k="1">
                  <small>{"02"}
                  </small>
                  <b>{c.covlant.pickAndWriteTests}
                  </b>
                  <span>{c.covlant.covlant}
                  </span>
                  <i className="cv-pg" aria-hidden="true" />
                </button>
                <button type="button" role="tab" className="cv-t" id="cvt2" aria-selected="false" tabIndex={-1} aria-controls="cvp" data-k="2">
                  <small>{"03"}
                  </small>
                  <b>{c.covlant.reviewAndShip}
                  </b>
                  <span>{c.covlant.rokkunEngineer}
                  </span>
                  <i className="cv-pg" aria-hidden="true" />
                </button>
              </div>
              <div className="cv-bd" id="cvp" role="tabpanel" aria-labelledby="cvt0" aria-live="polite">
                <div className="cv-ds">
                  <p className="cv-d on" data-k="0">
                    <small>{c.covlant.covlant}
                    </small>
                    <span>{c.covlant.itsCodeGraphALive}
                    </span>
                  </p>
                  <p className="cv-d" data-k="1">
                    <small>{c.covlant.covlant}
                    </small>
                    <span>{c.covlant.qualityAgentsPickThe}
                    </span>
                  </p>
                  <p className="cv-d" data-k="2">
                    <small>{c.covlant.rokkunEngineer}
                    </small>
                    <span>{c.covlant.ourQAEngineerReviews}
                    </span>
                  </p>
                </div>
                <div className="cv-st" role="img" aria-label={c.covlant.illustrationASamplePull}>
                  <div className="cv-v cv-v0" data-v="0">
                    <div className="cv-g">
                      <p className="cv-file">
                        <svg viewBox="0 0 16 16" aria-hidden="true">
                          <path d="M4 1.8h5.5L12.5 5v9.2H4Z" />
                          <path d="M9.5 1.8V5h3" />
                        </svg>
                        <span>{c.covlant.pricing}
                          <wbr />{c.covlant.discountsTs}
                        </span>
                        <em>{c.covlant.changed}
                        </em>
                      </p>
                      <svg className="cv-wire" viewBox="0 0 120 224" preserveAspectRatio="none" aria-hidden="true">
                        <path className="on" d="M 0 112.0 C 60 112.0, 60 20, 120 20" />
                        <path className="on" d="M 0 112.0 C 60 112.0, 60 66, 120 66" />
                        <path className="on" d="M 0 112.0 C 60 112.0, 60 112, 120 112" />
                        <path className="" d="M 0 112.0 C 60 112.0, 60 158, 120 158" />
                        <path className="" d="M 0 112.0 C 60 112.0, 60 204, 120 204" />
                      </svg>
                      <ul className="cv-fl">
                        <li className="on" style={{ "--i": "0" }}>
                          <span>{c.covlant.checkout}
                          </span>
                          <em>{c.covlant.affected}
                          </em>
                        </li>
                        <li className="on" style={{ "--i": "1" }}>
                          <span>{c.covlant.bookingSummary}
                          </span>
                          <em>{c.covlant.affected}
                          </em>
                        </li>
                        <li className="on" style={{ "--i": "2" }}>
                          <span>{c.covlant.refunds}
                          </span>
                          <em>{c.covlant.affected}
                          </em>
                        </li>
                        <li className="" style={{ "--i": "3" }}>
                          <span>{c.covlant.search}
                          </span>
                          <em>{c.covlant.notAffected}
                          </em>
                        </li>
                        <li className="" style={{ "--i": "4" }}>
                          <span>{c.covlant.profile}
                          </span>
                          <em>{c.covlant.notAffected}
                          </em>
                        </li>
                      </ul>
                    </div>
                    <p className="cv-cap">{c.covlant.codeGraph3Of5}
                    </p>
                  </div>
                  <div className="cv-v cv-v1" data-v="1">
                    <ul className="cv-tl">
                      <li style={{ "--i": "0" }}>
                        <span>{c.covlant.unit}
                        </span>
                        <b>{c.covlant.s14Selected}
                        </b>
                        <i />
                      </li>
                      <li style={{ "--i": "1" }}>
                        <span>{c.covlant.integration}
                        </span>
                        <b>{c.covlant.s9Selected}
                        </b>
                        <i />
                      </li>
                      <li style={{ "--i": "2" }}>
                        <span>{c.covlant.aPI}
                        </span>
                        <b>{c.covlant.s11Selected}
                        </b>
                        <em>{c.covlant.s2New}
                        </em>
                      </li>
                      <li style={{ "--i": "3" }}>
                        <span>{c.covlant.uIEndToEnd}
                        </span>
                        <b>{c.covlant.s4Selected}
                        </b>
                        <em>{c.covlant.s2New}
                        </em>
                      </li>
                    </ul>
                    <p className="cv-sum">
                      <span>{c.covlant.s38Of1240}
                      </span>
                      <span>{c.covlant.s4NewTestsReviewed}
                      </span>
                    </p>
                  </div>
                  <div className="cv-v cv-v2" data-v="2">
                    <ul className="cv-rl">
                      <li style={{ "--i": "0" }}>
                        <span>{c.covlant.unit}
                        </span>
                        <em className="cv-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                          <span>{c.covlant.passed}
                          </span>
                        </em>
                      </li>
                      <li style={{ "--i": "1" }}>
                        <span>{c.covlant.integration}
                        </span>
                        <em className="cv-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                          <span>{c.covlant.passed}
                          </span>
                        </em>
                      </li>
                      <li style={{ "--i": "2" }}>
                        <span>{c.covlant.aPI}
                        </span>
                        <em className="cv-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                          <span>{c.covlant.passed}
                          </span>
                        </em>
                      </li>
                      <li style={{ "--i": "3" }}>
                        <span>{c.covlant.uIEndToEnd}
                        </span>
                        <em className="cv-ok">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                          <span>{c.covlant.passed}
                          </span>
                        </em>
                      </li>
                    </ul>
                    <p className="cv-done">
                      <span className="cv-av" aria-hidden="true">{c.covlant.r}
                      </span>
                      <span>{c.covlant.signedOffByA}
                      </span>
                      <em>
                        <svg viewBox="0 0 12 12" aria-hidden="true">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                        <span>{c.covlant.readyToMerge}
                        </span>
                      </em>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div data-rv="">
            <div className="cv-side">
              <p className="cv-k">{c.covlant.inPartnershipWith}
              </p>
              <a className="cv-lg" href="https://covlant.ai" target="_blank" rel="noopener" aria-label={c.covlant.covlantOpensCovlantAi}>
                <span className="cv-wm" aria-hidden="true">
                  <SvgGraphic06a14cc7 />
                </span>
              </a>
              <ul className="cv-fx">
                <li>
                  <small>{c.covlant.everyLayer}
                  </small>
                  <span>{c.covlant.unitIntegrationAPIAnd}
                  </span>
                </li>
                <li>
                  <small>{c.covlant.yourRepository}
                  </small>
                  <span>{c.covlant.gitHubGitLabOrBitbucket}
                  </span>
                </li>
                <li>
                  <small>{c.covlant.yourLanguages}
                  </small>
                  <span>{c.covlant.javaScriptTypeScriptPythonC}
                  </span>
                </li>
                <li>
                  <small>{c.covlant.yourSetup}
                  </small>
                  <span>{c.covlant.managedCloudOrOn}
                  </span>
                </li>
              </ul>
              <p className="cv-n">{c.covlant.covlantIsAnIndependent}
              </p>
              <p className="cv-lk">
                <a href="#offer-1" className="lk">
                  <span>{c.covlant.seeTestAutomation}
                  </span>{" "}
                  <b aria-hidden="true">{"→"}
                  </b>
                </a>
              </p>
            </div>
          </div>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
