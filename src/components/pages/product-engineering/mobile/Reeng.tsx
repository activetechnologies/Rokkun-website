/* product-engineering · mobile · section "reeng". Words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';
import OpenRows, { OpenRow } from '@/components/shared/OpenRows';

const c = content.sections;

export default function Reeng() {
  return (
    <section className="s wh" id="reeng" data-ch="Re-engineering">{" "}
      <div className="w">{" "}
        <div className="hd">
          <span className="eb rv">{c.reeng.reEngineering}
          </span>
          <h2 className="h2 kt">{c.reeng.rebuildWhatSlowsYou}
          </h2>
          <p className="ld rv st-lead">{c.reeng.bigBangRewritesStall}
          </p>
        </div>{" "}
        <OpenRows>
<OpenRow group="reeng-1" n="01" title={c.reeng.map} open>
<p className="rk-ct-d">{c.reeng.weReadTheCode}
                </p>
                <div className="rgw">
                  <p>
                    <span>{c.reeng.aISpeedsUp}
                    </span>
                    <b>{c.reeng.mapsDependenciesAndDead}
                    </b>
                  </p>
                  <p>
                    <span>{c.reeng.ourEngineerDecides}
                    </span>
                    <b>{c.reeng.picksWhatToFix}
                    </b>
                  </p>
                </div>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.reeng.yourCodebase}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="rgm" data-s="0">
                    <div className="rgm-fr">
                      <div className="rgm-old">
                        <p>{c.reeng.currentCodebase}
                        </p>
                        <ul className="rgm-g">
                          <li className="rgm-m">
                            <span>{c.reeng.signIn}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.checkout}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.search}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.bookings}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.notifications}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.reports}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.profiles}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.messaging}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                        </ul>
                      </div>
                      <div className="rgm-new">
                        <p>{c.reeng.newModules}
                        </p>
                        <ul className="rgm-g n">
                          <li className="rgm-n">
                            <span>{c.reeng.checkout}
                            </span>
                          </li>
                          <li className="rgm-n">
                            <span>{c.reeng.bookings}
                            </span>
                          </li>
                          <li className="rgm-n">
                            <span>{c.reeng.reports}
                            </span>
                          </li>
                        </ul>
                        <div className="rgm-tr">
                          <span>{c.reeng.trafficOnNewModules}
                          </span>
                          <i>
                            <em />
                          </i>
                        </div>
                      </div>
                    </div>
                    <div className="rgm-key">
                      <span className="k-hot">
                        <i />{c.reeng.slowsReleases}
                      </span>
                      <span className="k-cov">
                        <i>
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.reeng.coveredByTests}
                      </span>
                    </div>
                    <div className="rgm-rel">
                      <span>{c.reeng.releases}
                      </span>
                      <ol>
                        <li>{c.reeng.v23}
                        </li>
                        <li>{c.reeng.v24}
                        </li>
                        <li>{c.reeng.v25}
                        </li>
                        <li>{c.reeng.v26}
                        </li>
                        <li>{c.reeng.v27}
                        </li>
                        <li>{c.reeng.v28}
                        </li>
                        <li>{c.reeng.v29}
                        </li>
                        <li>{c.reeng.v210}
                        </li>
                      </ol>
                    </div>
                    <p className="rgm-st">
                      <i>
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                      </i>
                      <span>{c.reeng.threeModulesCauseMost}
                      </span>
                    </p>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="reeng-1" n="02" title={c.reeng.protect}>
<p className="rk-ct-d">{c.reeng.beforeAnythingMovesWe}
                </p>
                <div className="rgw">
                  <p>
                    <span>{c.reeng.aISpeedsUp}
                    </span>
                    <b>{c.reeng.writesTestsFromCurrent}
                    </b>
                  </p>
                  <p>
                    <span>{c.reeng.ourEngineerDecides}
                    </span>
                    <b>{c.reeng.setsWhatMustNever}
                    </b>
                  </p>
                </div>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.reeng.yourCodebase}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="rgm" data-s="1">
                    <div className="rgm-fr">
                      <div className="rgm-old">
                        <p>{c.reeng.currentCodebase}
                        </p>
                        <ul className="rgm-g">
                          <li className="rgm-m">
                            <span>{c.reeng.signIn}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.checkout}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.search}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.bookings}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.notifications}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.reports}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.profiles}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.messaging}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                        </ul>
                      </div>
                      <div className="rgm-new">
                        <p>{c.reeng.newModules}
                        </p>
                        <ul className="rgm-g n">
                          <li className="rgm-n">
                            <span>{c.reeng.checkout}
                            </span>
                          </li>
                          <li className="rgm-n">
                            <span>{c.reeng.bookings}
                            </span>
                          </li>
                          <li className="rgm-n">
                            <span>{c.reeng.reports}
                            </span>
                          </li>
                        </ul>
                        <div className="rgm-tr">
                          <span>{c.reeng.trafficOnNewModules}
                          </span>
                          <i>
                            <em />
                          </i>
                        </div>
                      </div>
                    </div>
                    <div className="rgm-key">
                      <span className="k-hot">
                        <i />{c.reeng.slowsReleases}
                      </span>
                      <span className="k-cov">
                        <i>
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.reeng.coveredByTests}
                      </span>
                    </div>
                    <div className="rgm-rel">
                      <span>{c.reeng.releases}
                      </span>
                      <ol>
                        <li>{c.reeng.v23}
                        </li>
                        <li>{c.reeng.v24}
                        </li>
                        <li>{c.reeng.v25}
                        </li>
                        <li>{c.reeng.v26}
                        </li>
                        <li>{c.reeng.v27}
                        </li>
                        <li>{c.reeng.v28}
                        </li>
                        <li>{c.reeng.v29}
                        </li>
                        <li>{c.reeng.v210}
                        </li>
                      </ol>
                    </div>
                    <p className="rgm-st">
                      <i>
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                      </i>
                      <span>{c.reeng.riskyPartsCoveredBy}
                      </span>
                    </p>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="reeng-1" n="03" title={c.reeng.replace}>
<p className="rk-ct-d">{c.reeng.eachPainfulModuleIs}
                </p>
                <div className="rgw">
                  <p>
                    <span>{c.reeng.aISpeedsUp}
                    </span>
                    <b>{c.reeng.draftsTheNewCode}
                    </b>
                  </p>
                  <p>
                    <span>{c.reeng.ourEngineerDecides}
                    </span>
                    <b>{c.reeng.reviewsEveryChangeRuns}
                    </b>
                  </p>
                </div>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.reeng.yourCodebase}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="rgm" data-s="2">
                    <div className="rgm-fr">
                      <div className="rgm-old">
                        <p>{c.reeng.currentCodebase}
                        </p>
                        <ul className="rgm-g">
                          <li className="rgm-m">
                            <span>{c.reeng.signIn}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.checkout}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.search}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.bookings}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.notifications}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.reports}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.profiles}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.messaging}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                        </ul>
                      </div>
                      <div className="rgm-new">
                        <p>{c.reeng.newModules}
                        </p>
                        <ul className="rgm-g n">
                          <li className="rgm-n">
                            <span>{c.reeng.checkout}
                            </span>
                          </li>
                          <li className="rgm-n">
                            <span>{c.reeng.bookings}
                            </span>
                          </li>
                          <li className="rgm-n">
                            <span>{c.reeng.reports}
                            </span>
                          </li>
                        </ul>
                        <div className="rgm-tr">
                          <span>{c.reeng.trafficOnNewModules}
                          </span>
                          <i>
                            <em />
                          </i>
                        </div>
                      </div>
                    </div>
                    <div className="rgm-key">
                      <span className="k-hot">
                        <i />{c.reeng.slowsReleases}
                      </span>
                      <span className="k-cov">
                        <i>
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.reeng.coveredByTests}
                      </span>
                    </div>
                    <div className="rgm-rel">
                      <span>{c.reeng.releases}
                      </span>
                      <ol>
                        <li>{c.reeng.v23}
                        </li>
                        <li>{c.reeng.v24}
                        </li>
                        <li>{c.reeng.v25}
                        </li>
                        <li>{c.reeng.v26}
                        </li>
                        <li>{c.reeng.v27}
                        </li>
                        <li>{c.reeng.v28}
                        </li>
                        <li>{c.reeng.v29}
                        </li>
                        <li>{c.reeng.v210}
                        </li>
                      </ol>
                    </div>
                    <p className="rgm-st">
                      <i>
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                      </i>
                      <span>{c.reeng.trafficMovingToThe}
                      </span>
                    </p>
                  </div>
                </div>
              </div></OpenRow>
<OpenRow group="reeng-1" n="04" title={c.reeng.retire}>
<p className="rk-ct-d">{c.reeng.onceTheNewPart}
                </p>
                <div className="rgw">
                  <p>
                    <span>{c.reeng.aISpeedsUp}
                    </span>
                    <b>{c.reeng.findsCodeNobodyCalls}
                    </b>
                  </p>
                  <p>
                    <span>{c.reeng.ourEngineerDecides}
                    </span>
                    <b>{c.reeng.signsOffEachRemoval}
                    </b>
                  </p>
                </div>
<div className="rk-ct-s" aria-hidden="true">
                <div className="rk-ct-bar">
                  <span className="rk-ct-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rk-ct-ttl">
                    <b>{c.reeng.yourCodebase}
                    </b>
                  </span>
                  <span className="rk-ct-smp">{c.offer.sample}
                  </span>
                </div>
                <div className="rk-ct-cv">
                  <div className="rgm" data-s="3">
                    <div className="rgm-fr">
                      <div className="rgm-old">
                        <p>{c.reeng.currentCodebase}
                        </p>
                        <ul className="rgm-g">
                          <li className="rgm-m">
                            <span>{c.reeng.signIn}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.checkout}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.search}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.bookings}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.notifications}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m hot">
                            <span>{c.reeng.reports}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.profiles}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                          <li className="rgm-m">
                            <span>{c.reeng.messaging}
                            </span>
                            <em className="rgm-tg" aria-hidden="true">
                              <svg viewBox="0 0 12 12">
                                <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                              </svg>
                            </em>
                          </li>
                        </ul>
                      </div>
                      <div className="rgm-new">
                        <p>{c.reeng.newModules}
                        </p>
                        <ul className="rgm-g n">
                          <li className="rgm-n">
                            <span>{c.reeng.checkout}
                            </span>
                          </li>
                          <li className="rgm-n">
                            <span>{c.reeng.bookings}
                            </span>
                          </li>
                          <li className="rgm-n">
                            <span>{c.reeng.reports}
                            </span>
                          </li>
                        </ul>
                        <div className="rgm-tr">
                          <span>{c.reeng.trafficOnNewModules}
                          </span>
                          <i>
                            <em />
                          </i>
                        </div>
                      </div>
                    </div>
                    <div className="rgm-key">
                      <span className="k-hot">
                        <i />{c.reeng.slowsReleases}
                      </span>
                      <span className="k-cov">
                        <i>
                          <svg viewBox="0 0 12 12">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>{c.reeng.coveredByTests}
                      </span>
                    </div>
                    <div className="rgm-rel">
                      <span>{c.reeng.releases}
                      </span>
                      <ol>
                        <li>{c.reeng.v23}
                        </li>
                        <li>{c.reeng.v24}
                        </li>
                        <li>{c.reeng.v25}
                        </li>
                        <li>{c.reeng.v26}
                        </li>
                        <li>{c.reeng.v27}
                        </li>
                        <li>{c.reeng.v28}
                        </li>
                        <li>{c.reeng.v29}
                        </li>
                        <li>{c.reeng.v210}
                        </li>
                      </ol>
                    </div>
                    <p className="rgm-st">
                      <i>
                        <svg viewBox="0 0 12 12">
                          <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                        </svg>
                      </i>
                      <span>{c.reeng.oldCodeRetiredFeatures}
                      </span>
                    </p>
                  </div>
                </div>
              </div></OpenRow>
</OpenRows>{" "}
        <div className="rgo rv">
          <p className="rgo-h">{c.reeng.threeWaysToModernise}
          </p>
          <ol>
            <li>
              <small>{"01"}
              </small>
              <b>{c.reeng.refactorInPlace}
              </b>
              <p>{c.reeng.theDesignHoldsAnd}
              </p>
            </li>
            <li>
              <small>{"02"}
              </small>
              <b>{c.reeng.rePlatform}
              </b>
              <p>{c.reeng.theCodeIsFine}
              </p>
            </li>
            <li>
              <small>{"03"}
              </small>
              <b>{c.reeng.rebuildAModule}
              </b>
              <p>{c.reeng.onePartBlocksEverything}
              </p>
            </li>
          </ol>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
