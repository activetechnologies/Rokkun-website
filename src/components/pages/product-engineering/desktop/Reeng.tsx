/* product-engineering · desktop · section "reeng". Words live in src/content/pages/product-engineering.ts. */
import { content } from '@/content/pages/product-engineering';

const c = content.sections;

export default function Reeng() {
  return (
    <section className="sec" id="reeng">{" "}
      <span className="sep" aria-hidden="true" />{" "}
      <div className="wrap">{" "}
        <div className="qhead">
          <div>
            <p className="eb" data-rv="">{c.reeng.reEngineering}
            </p>
            <h2 className="h2" data-rv="">{c.reeng.rebuildWhatSlowsYou}
            </h2>
          </div>{" "}
          <p data-rv="">{c.reeng.bigBangRewritesStall}
          </p>
        </div>{" "}
        <div className="rgx" id="rgx" data-s="0">{" "}
          <ol className="rgx-l" role="tablist" aria-label={c.reeng.stagesOfReEngineering} data-rv="">
            <i className="rgx-rl" aria-hidden="true">
              <i />
            </i>
            <li className="rgx-s on" data-k="0">
              <button type="button" role="tab" id="rgxt0" aria-selected="true" tabIndex={0} aria-controls="rgxm">
                <small>{"01"}
                </small>
                <b>{c.reeng.map}
                </b>
              </button>{" "}
              <div className="rgx-d">
                <div>
                  <p>{c.reeng.weReadTheCode}
                  </p>
                  <p className="rgx-w">
                    <span className="rgx-k ai">{c.reeng.aISpeedsUp}
                    </span>
                    <span>{c.reeng.mapsDependenciesAndDead}
                    </span>
                  </p>
                  <p className="rgx-w">
                    <span className="rgx-k en">{c.reeng.ourEngineerDecides}
                    </span>
                    <span>{c.reeng.picksWhatToFix}
                    </span>
                  </p>
                </div>
              </div>
            </li>
            <li className="rgx-s" data-k="1">
              <button type="button" role="tab" id="rgxt1" aria-selected="false" tabIndex={-1} aria-controls="rgxm">
                <small>{"02"}
                </small>
                <b>{c.reeng.protect}
                </b>
              </button>{" "}
              <div className="rgx-d">
                <div>
                  <p>{c.reeng.beforeAnythingMovesWe}
                  </p>
                  <p className="rgx-w">
                    <span className="rgx-k ai">{c.reeng.aISpeedsUp}
                    </span>
                    <span>{c.reeng.writesTestsFromCurrent}
                    </span>
                  </p>
                  <p className="rgx-w">
                    <span className="rgx-k en">{c.reeng.ourEngineerDecides}
                    </span>
                    <span>{c.reeng.setsWhatMustNever}
                    </span>
                  </p>
                </div>
              </div>
            </li>
            <li className="rgx-s" data-k="2">
              <button type="button" role="tab" id="rgxt2" aria-selected="false" tabIndex={-1} aria-controls="rgxm">
                <small>{"03"}
                </small>
                <b>{c.reeng.replace}
                </b>
              </button>{" "}
              <div className="rgx-d">
                <div>
                  <p>{c.reeng.eachPainfulModuleIs}
                  </p>
                  <p className="rgx-w">
                    <span className="rgx-k ai">{c.reeng.aISpeedsUp}
                    </span>
                    <span>{c.reeng.draftsTheNewCode}
                    </span>
                  </p>
                  <p className="rgx-w">
                    <span className="rgx-k en">{c.reeng.ourEngineerDecides}
                    </span>
                    <span>{c.reeng.reviewsEveryChangeRuns}
                    </span>
                  </p>
                </div>
              </div>
            </li>
            <li className="rgx-s" data-k="3">
              <button type="button" role="tab" id="rgxt3" aria-selected="false" tabIndex={-1} aria-controls="rgxm">
                <small>{"04"}
                </small>
                <b>{c.reeng.retire}
                </b>
              </button>{" "}
              <div className="rgx-d">
                <div>
                  <p>{c.reeng.onceTheNewPart}
                  </p>
                  <p className="rgx-w">
                    <span className="rgx-k ai">{c.reeng.aISpeedsUp}
                    </span>
                    <span>{c.reeng.findsCodeNobodyCalls}
                    </span>
                  </p>
                  <p className="rgx-w">
                    <span className="rgx-k en">{c.reeng.ourEngineerDecides}
                    </span>
                    <span>{c.reeng.signsOffEachRemoval}
                    </span>
                  </p>
                </div>
              </div>
            </li>
          </ol>{" "}
          <div className="rgx-stage" data-rv="">
            <div className="rgx-c" id="rgxm" role="tabpanel" aria-labelledby="rgxt0" aria-live="polite">{" "}
              <div className="rgx-hd">
                <b>{c.reeng.yourCodebase}
                </b>
                <span className="rgx-tag">{c.reeng.illustrative}
                </span>
              </div>{" "}
              <div className="rgx-fr">{" "}
                <div className="rgx-old">
                  <p className="rgx-fl">{c.reeng.currentCodebase}
                  </p>
                  <ul className="rgx-g">
                    <li className="rgx-m" style={{ "--i": "0" }}>
                      <span>{c.reeng.signIn}
                      </span>
                      <em className="rgx-tg" aria-hidden="true">
                        <i className="rgx-ck">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                      </em>
                    </li>
                    <li className="rgx-m hot" style={{ "--i": "1" }}>
                      <span>{c.reeng.checkout}
                      </span>
                      <em className="rgx-tg" aria-hidden="true">
                        <i className="rgx-ck">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                      </em>
                    </li>
                    <li className="rgx-m" style={{ "--i": "2" }}>
                      <span>{c.reeng.search}
                      </span>
                      <em className="rgx-tg" aria-hidden="true">
                        <i className="rgx-ck">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                      </em>
                    </li>
                    <li className="rgx-m hot" style={{ "--i": "3" }}>
                      <span>{c.reeng.bookings}
                      </span>
                      <em className="rgx-tg" aria-hidden="true">
                        <i className="rgx-ck">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                      </em>
                    </li>
                    <li className="rgx-m" style={{ "--i": "4" }}>
                      <span>{c.reeng.notifications}
                      </span>
                      <em className="rgx-tg" aria-hidden="true">
                        <i className="rgx-ck">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                      </em>
                    </li>
                    <li className="rgx-m hot" style={{ "--i": "5" }}>
                      <span>{c.reeng.reports}
                      </span>
                      <em className="rgx-tg" aria-hidden="true">
                        <i className="rgx-ck">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                      </em>
                    </li>
                    <li className="rgx-m" style={{ "--i": "6" }}>
                      <span>{c.reeng.profiles}
                      </span>
                      <em className="rgx-tg" aria-hidden="true">
                        <i className="rgx-ck">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                      </em>
                    </li>
                    <li className="rgx-m" style={{ "--i": "7" }}>
                      <span>{c.reeng.messaging}
                      </span>
                      <em className="rgx-tg" aria-hidden="true">
                        <i className="rgx-ck">
                          <svg viewBox="0 0 12 12" aria-hidden="true">
                            <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                          </svg>
                        </i>
                      </em>
                    </li>
                  </ul>
                </div>{" "}
                <div className="rgx-new">
                  <p className="rgx-fl">{c.reeng.newModules}
                  </p>
                  <ul className="rgx-g n">
                    <li className="rgx-n" style={{ "--i": "0" }}>
                      <span>{c.reeng.checkout}
                      </span>
                    </li>
                    <li className="rgx-n" style={{ "--i": "1" }}>
                      <span>{c.reeng.bookings}
                      </span>
                    </li>
                    <li className="rgx-n" style={{ "--i": "2" }}>
                      <span>{c.reeng.reports}
                      </span>
                    </li>
                  </ul>{" "}
                  <div className="rgx-tr">
                    <span>{c.reeng.trafficOnNewModules}
                    </span>
                    <i aria-hidden="true">
                      <em />
                    </i>
                  </div>
                </div>{" "}
              </div>{" "}
              <div className="rgx-key">
                <span className="k-hot">
                  <i aria-hidden="true" />{c.reeng.slowsReleases}
                </span>
                <span className="k-cov">
                  <i aria-hidden="true">
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                    </svg>
                  </i>{c.reeng.coveredByTests}
                </span>
              </div>{" "}
              <div className="rgx-rel">
                <span>{c.reeng.releases}
                </span>
                <ol>
                  <li style={{ "--i": "0" }}>{c.reeng.v23}
                  </li>
                  <li style={{ "--i": "1" }}>{c.reeng.v24}
                  </li>
                  <li style={{ "--i": "2" }}>{c.reeng.v25}
                  </li>
                  <li style={{ "--i": "3" }}>{c.reeng.v26}
                  </li>
                  <li style={{ "--i": "4" }}>{c.reeng.v27}
                  </li>
                  <li style={{ "--i": "5" }}>{c.reeng.v28}
                  </li>
                  <li style={{ "--i": "6" }}>{c.reeng.v29}
                  </li>
                  <li style={{ "--i": "7" }}>{c.reeng.v210}
                  </li>
                </ol>
              </div>{" "}
              <p className="rgx-st">
                <i aria-hidden="true">
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.6 6.2l2.2 2.2 4.6-4.9" />
                  </svg>
                </i>
                <span id="rgxS" data-s={"[\"Three modules cause most of the pain\", \"Risky parts covered by tests\", \"Traffic moving to the new modules\", \"Old code retired, features shipped throughout\"]"}>{c.reeng.threeModulesCauseMost}
                </span>
              </p>{" "}
            </div>
          </div>{" "}
        </div>{" "}
        <div className="rgx-o" data-rv="">
          <p className="rgx-oh">{c.reeng.threeWaysToModernise}
          </p>
          <ol className="rgx-og" data-stagger="">
            <li>
              <small>{"01"}
              </small>
              <h3>{c.reeng.refactorInPlace}
              </h3>
              <p>{c.reeng.theDesignHoldsAnd}
              </p>
            </li>
            <li>
              <small>{"02"}
              </small>
              <h3>{c.reeng.rePlatform}
              </h3>
              <p>{c.reeng.theCodeIsFine}
              </p>
            </li>
            <li>
              <small>{"03"}
              </small>
              <h3>{c.reeng.rebuildAModule}
              </h3>
              <p>{c.reeng.onePartBlocksEverything}
              </p>
            </li>
          </ol>
        </div>{" "}
        <div className="qfoot rgx-f" data-rv="">
          <a href="/contact" className="lk">
            <span>{c.reeng.askForACode}
            </span>{" "}
            <b aria-hidden="true">{"→"}
            </b>
          </a>
        </div>{" "}
      </div>{" "}
    </section>
  );
}
