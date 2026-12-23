/* product-engineering · mobile · section "reeng". Words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';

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
          <p className="ld rv">{c.reeng.bigBangRewritesStall}
          </p>
        </div>{" "}
        <div className="rk-ct rv">
          <div className="rk-ct-tr" tabIndex={-1} aria-label={c.reeng.stagesOfReEngineering}>
            <article className="rk-ct-c" data-k="0">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"01"}
                  </b>{" "}{c.reeng.s04}
                </p>
                <h3>{c.reeng.map}
                </h3>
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
              </div>
            </article>
            <article className="rk-ct-c" data-k="1">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"02"}
                  </b>{" "}{c.reeng.s04}
                </p>
                <h3>{c.reeng.protect}
                </h3>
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
              </div>
            </article>
            <article className="rk-ct-c" data-k="2">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"03"}
                  </b>{" "}{c.reeng.s04}
                </p>
                <h3>{c.reeng.replace}
                </h3>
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
              </div>
            </article>
            <article className="rk-ct-c" data-k="3">
              <div className="rk-ct-t">
                <p className="rk-ct-n">
                  <b>{"04"}
                  </b>{" "}{c.reeng.s04}
                </p>
                <h3>{c.reeng.retire}
                </h3>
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
              </div>
            </article>
          </div>
          <div className="rk-ct-ctl">
            <button type="button" className="rk-ct-pv" aria-label={c.reeng.previous}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M13 8H3M7 4L3 8l4 4" />
              </svg>
            </button>
            <button type="button" className="rk-ct-nx" aria-label={c.offer.next}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </button>
            <span className="rk-ct-cn">{c.reeng.s1Of4}
            </span>
          </div>
        </div>{" "}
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
        <a className="tl" href="/contact">
          <span>{c.reeng.askForACode}
          </span>
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </a>{" "}
      </div>{" "}
    </section>
  );
}
